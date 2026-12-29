/* ══ Núcleo de la 8265: símplex pequeño, cortes, Benders, columnas, lagrangiana y bloques. Lógica pura. ══ */
/* máx c·x con A x ≤ b, x ≥ 0 y b ≥ 0. Regla de Bland. Devuelve z, x y los precios duales y */
function simplex(c, A, b) {
  const m = A.length, n = c.length, T = A.map((f, i) => [...f, ...A.map((_f, k) => k === i ? 1 : 0), b[i]]), z = [...c.map(v => -v), ...new Array(m + 1).fill(0)], B = A.map((_f, i) => n + i), e = 1e-9;
  for (let it = 0; it < 5000; it++) { const j = z.findIndex((v, k) => k < n + m && v < -e); if (j < 0) break; let r = -1, q = Infinity; T.forEach((f, i) => { if (f[j] > e) { const t = f[n + m] / f[j]; if (t < q - e || (Math.abs(t - q) <= e && B[i] < B[r])) { q = t; r = i; } } }); if (r < 0) return null; const p = T[r][j]; T[r] = T[r].map(v => v / p); T.forEach((f, i) => { if (i !== r && Math.abs(f[j]) > 1e-12) { const k = f[j]; for (let h = 0; h <= n + m; h++) f[h] -= k * T[r][h]; } }); const k = z[j]; for (let h = 0; h <= n + m; h++) z[h] -= k * T[r][h]; B[r] = j; }
  const x = new Array(n).fill(0); B.forEach((v, i) => { if (v < n) x[v] = T[i][n + m]; }); return {z: z[n + m], x, y: z.slice(n, n + m)};
}
/* polígonos: restricciones [a, b, c] con a·x + b·y ≤ c */
function poligono(R, M = 12) { let P = [[0, 0], [M, 0], [M, M], [0, M]]; R.forEach(([a, b, c]) => { const g = p => c - a * p[0] - b * p[1], Q = []; P.forEach((u, i) => { const v = P[(i + 1) % P.length], gu = g(u), gv = g(v); if (gu >= -1e-9) Q.push(u); if ((gu > 1e-9 && gv < -1e-9) || (gu < -1e-9 && gv > 1e-9)) { const t = gu / (gu - gv); Q.push([u[0] + t * (v[0] - u[0]), u[1] + t * (v[1] - u[1])]); } }); P = Q; }); return P; }
const mejorV = (P, c) => P.reduce((m, p) => { const z = c[0] * p[0] + c[1] * p[1]; return !m || z > m.z + 1e-9 ? {z, p} : m; }, null);
function enteros(R, M = 12) { const S = []; for (let x = 0; x <= M; x++) for (let y = 0; y <= M; y++) if (R.every(([a, b, c]) => a * x + b * y <= c + 1e-9)) S.push([x, y]); return S; }
/* corte de Chvátal-Gomory: combina con pesos u ≥ 0 y redondea hacia abajo */
const corteCG = (R, u) => [0, 1, 2].map(k => Math.floor(suma(R.map((r, i) => r[k] * u[i])) + 1e-9));
const REG0 = [[4, 6, 29], [8, 2, 26]], OBJ0 = [5, 6];
/* mochila 0-1 con cortes de recubrimiento C: Σ x ≤ |C| − 1 */
const mochLP = (v, w, W, cor = []) => simplex(v, [w, ...v.map((_v, i) => v.map((_u, j) => i === j ? 1 : 0)), ...cor.map(C => v.map((_v, j) => C.includes(j) ? 1 : 0))], [W, ...v.map(() => 1), ...cor.map(C => C.length - 1)]);
function mochIP(v, w, W) { let m = {z: 0, x: v.map(() => 0)}; for (let s = 0; s < 1 << v.length; s++) { const x = v.map((_v, i) => s >> i & 1); if (suma(x.map((t, i) => t * w[i])) <= W) { const z = suma(x.map((t, i) => t * v[i])); if (z > m.z) m = {z, x}; } } return m; }
const esRecub = (C, w, W) => suma(C.map(i => w[i])) > W, esMinimo = (C, w, W) => esRecub(C, w, W) && C.every(i => !esRecub(C.filter(j => j !== i), w, W));
/* localización: c[i][j], coste fijo f. Débil con M ≥ nº de clientes; fuerte por su dual */
const locDebil = (c, f, M) => suma(c[0].map((_v, j) => Math.min(...c.map(r => r[j] + f / M))));
function locFuerte(c, f) { const n = c.length, m = c[0].length, N = m + n * m, A = [], b = []; c.forEach((r, i) => { r.forEach((v, j) => { const g = new Array(N).fill(0); g[j] = 1; g[m + i * m + j] = -1; A.push(g); b.push(v); }); }); c.forEach((_r, i) => { const g = new Array(N).fill(0); for (let j = 0; j < m; j++) g[m + i * m + j] = 1; A.push(g); b.push(f); }); return simplex([...new Array(m).fill(1), ...new Array(n * m).fill(0)], A, b).z; }
function locOpt(c, f) { let m = null; for (let s = 1; s < 1 << c.length; s++) { const S0 = c.map((_r, i) => i).filter(i => s >> i & 1), z = f * S0.length + suma(c[0].map((_v, j) => Math.min(...S0.map(i => c[i][j])))); if (!m || z < m.z - 1e-9) m = {z, S: S0}; } return m; }
/* Benders de una variable: mín f·y + E[q·máx(0, d − y)], escenarios [d, p] */
const recurso = (y, q, E) => suma(E.map(([d, p]) => p * q * Math.max(0, d - y)));
const corteB = (y, q, E) => { const m = -q * suma(E.filter(([d]) => d > y).map(([, p]) => p)); return {m, b: recurso(y, q, E) - m * y}; };
function maestro(f, K, Y) { const th = y => Math.max(0, ...K.map(k => k.m * y + k.b)); const C = [0, Y]; const L0 = [...K, {m: 0, b: 0}]; L0.forEach((a, i) => L0.forEach((b, j) => { if (j > i && Math.abs(a.m - b.m) > 1e-12) { const y = (b.b - a.b) / (a.m - b.m); if (y > 0 && y < Y) C.push(y); } })); return C.sort((a, b) => a - b).reduce((m, y) => { const z = f * y + th(y); return !m || z < m.z - 1e-9 ? {z, y} : m; }, null); }
const optBenders = (f, q, E) => [0, ...E.map(e => e[0])].map(y => ({y, z: f * y + recurso(y, q, E)})).reduce((a, b) => b.z < a.z - 1e-9 ? b : a);
/* corte de bobinas: maestro mín Σx con Σ a x ≥ d, resuelto por su dual */
const maestroCol = (P, d) => { const r = simplex(d, P, P.map(() => 1)); return {z: r.z, pi: r.x, x: r.y}; };
function patrones(w, W) { const S = []; const rec = (i, a, q) => { if (i === w.length) { if (suma(a)) S.push(a); return; } for (let k = 0; k * w[i] <= q; k++) rec(i + 1, [...a, k], q - k * w[i]); }; rec(0, [], W); return S; }
const valorPat = (a, pi) => suma(a.map((v, i) => v * pi[i]));
const mejorPat = (w, W, pi) => patrones(w, W).reduce((m, a) => { const v = valorPat(a, pi); return !m || v > m.v + 1e-9 ? {a, v} : m; }, null);
/* lagrangiana de la mochila (máximo): L(λ) = λW + Σ máx(0, v − λw), cota superior */
const lagr = (v, w, W, l) => { const x = v.map((t, i) => t - l * w[i] > 1e-9 ? 1 : 0); return {x, z: l * W + suma(v.map((t, i) => Math.max(0, t - l * w[i]))), g: W - suma(x.map((t, i) => t * w[i])), val: suma(x.map((t, i) => t * v[i]))}; };
const lagrMin = (v, w, W) => [0, ...v.map((t, i) => t / w[i])].map(l => ({l, z: lagr(v, w, W, l).z})).reduce((a, b) => b.z < a.z - 1e-9 ? b : a);
/* bloques: componentes conexas de la matriz 0/1 al quitar filas y columnas de enlace */
function bloquesDe(A, fq = [], cq = []) { const m = A.length, n = A[0].length, cf = new Array(m).fill(-1), cc = new Array(n).fill(-1); let k = 0; for (let j0 = 0; j0 < n; j0++) { if (cc[j0] >= 0 || cq.includes(j0)) continue; const pila = [['c', j0]]; cc[j0] = k; while (pila.length) { const [t0, i] = pila.pop(); if (t0 === 'c') for (let f = 0; f < m; f++) { if (A[f][i] && cf[f] < 0 && !fq.includes(f)) { cf[f] = k; pila.push(['f', f]); } } else for (let c = 0; c < n; c++) if (A[i][c] && cc[c] < 0 && !cq.includes(c)) { cc[c] = k; pila.push(['c', c]); } } k++; } return {k, cf, cc}; }
/* genera una matriz con bloques ocultos: tipo 'f' (filas de enlace) o 'c' (columnas de enlace) */
function matrizOculta(r, tipo, nb = 3) { const T0 = 2, n = nb * T0, A = []; for (let b = 0; b < nb; b++) for (let i = 0; i < 2; i++) A.push(Array.from({length: n}, (_x, j) => Math.floor(j / T0) === b && (i === 0 || r() < 0.75 || j % T0 === 0) ? 1 : 0)); if (tipo === 'f') A.push(Array.from({length: n}, (_x, j) => j % T0 === 0 || r() < 0.4 ? 1 : 0)); else A.forEach((f, i) => f.push(i % 2 === 0 || r() < 0.4 ? 1 : 0)); const pf = mezcla(A.map((_f, i) => i), r), pc = mezcla(A[0].map((_f, i) => i), r); return pf.map(i => pc.map(j => A[i][j])); }
/* mochilas del simulador: solo las que tienen brecha de al menos un 3 % y admiten un corte útil */
function instMoch(s) { for (let k = 0; ; k++) { const r = prng(s * 977 + k), w = Array.from({length: 6}, () => entre(r, 4, 14)), v = w.map(p => p * 3 + entre(r, -4, 12)), W = Math.round(suma(w) * 0.5), L = mochLP(v, w, W), O = mochIP(v, w, W); if ((L.z - O.z) / O.z < 0.03) continue; const C = recMin(w, W), viola = (x, S0) => suma(S0.map(i => x[i])) - (S0.length - 1) > 1e-6; if (!C.some(S0 => viola(L.x, S0)) || !C.some(S0 => !viola(L.x, S0))) continue; if (mochLP(v, w, W, C).z - O.z < (L.z - O.z) / 2) return {v, w, W}; } }
const recMin = (w, W) => Array.from({length: 1 << w.length}, (_x, s) => w.map((_p, i) => i).filter(i => s >> i & 1)).filter(C => C.length > 1 && esMinimo(C, w, W));
