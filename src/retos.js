/* ══ Generadores de retos de la 8265. ══ */
const PLANTILLAS = {cortes: ['redondeo', 'valida', 'brecha', 'pesos'], cubre: ['recub', 'lado', 'viola', 'relaja'], fuerte: ['minm', 'fracc', 'cota', 'cuenta'], benders: ['futuro', 'pendiente', 'corte', 'brechab'], columnas: ['valor', 'entra', 'sobra', 'entero'], lagrange: ['evalua', 'subgrad', 'mejor', 'util'], bloques: ['cuantos', 'enlace', 'metodo', 'quita']};
const TEMA_PL = {cortes: _tm('A1', PLANTILLAS.cortes), cubre: _tm('A2', PLANTILLAS.cubre), fuerte: _tm('A3', PLANTILLAS.fuerte), benders: _tm('B1', PLANTILLAS.benders), columnas: _tm('B2', PLANTILLAS.columnas), lagrange: _tm('B3', PLANTILLAS.lagrange), bloques: _tm('B4', PLANTILLAS.bloques)};
const ABC = 'ABCDEFGH';
const lin = (k, n = ['x', 'y']) => k.map((v, i) => v ? (v === 1 ? '' : v) + n[i] : '').filter(Boolean).join(' + ') || '0';
const pesosTxt = w => w.map((v, i) => `${ABC[i]} ${v}`).join(', ');
const matTxt = A => A.map((f, i) => `R${i + 1}: ${f.map((v, j) => v ? 'x' + (j + 1) : '').filter(Boolean).join(', ')}`).join(' · ');
const GEN = {
  cortes: {
    pre: r => { const O = LABS.cortes.op, k = entre(r, 2, 5), b = k * entre(r, 2, 6) + entre(r, 1, k - 1); return {tipo: 'om', ...om(r, O.valido, [O.pierde, O.igual, O.depende]), a: [k, b, Math.floor(b / k)], solA: [k, num2(R2(b / k)), Math.floor(b / k)], clave: [O.valido], data: {k, b}}; },
    redondeo: r => { const k = entre(r, 2, 5), a = entre(r, 1, 4), c = entre(r, 1, 4), b = k * entre(r, 3, 9) + entre(r, 1, k - 1); return {tipo: 'num', ok: Math.floor(b / k), tolAbs: 0.01, a: [lin([a * k, c * k]), b, k, lin([a, c])], solA: [b, k, num2(R2(b / k)), Math.floor(b / k)], data: {k, a, c, b}}; },
    valida: r => { const O = LABS.cortes.op, R0 = [[entre(r, 1, 6), entre(r, 1, 6), entre(r, 12, 30)]], I = enteros(R0), a = entre(r, 1, 3), c = entre(r, 1, 3), m = Math.max(...I.map(p => a * p[0] + c * p[1])), si = r() < 0.5, b = si ? m + entre(r, 0, 1) : m - 1, p = I.find(q => a * q[0] + c * q[1] === m); return {tipo: 'vf', ok: si, a: [lin(R0[0]), R0[0][2], lin([a, c]), b], solA: [lin([a, c]), m, `(${p.join('; ')})`, si ? O.nopierde : O.sipierde], data: {R0, a, c, b}}; },
    brecha: r => { const e = entre(r, 20, 90), l = R1b(e * (1 + entre(r, 3, 30) / 100)), x = 100 * (l - e) / e; return {tipo: 'num', ok: x, tolAbs: 0.15, unidad: '%', a: [num2(l), e], solA: [num2(l), e, fx(x, 1)], numeros: [x], data: {l, e}}; },
    pesos: r => { const p = entre(r, 1, 4), q = entre(r, 1, 4), s = entre(r, 1, 4), t0 = entre(r, 1, 4), a = [2 * p - (s % 2), 2 * q - (t0 % 2)], c = [s, t0], b1 = entre(r, 9, 25), b2 = entre(r, 9, 25), k = [0, 1].map(i => Math.floor((a[i] + c[i]) / 2)), x = Math.floor((b1 + b2) / 2); return {tipo: 'num', ok: x, tolAbs: 0.01, a: [lin(a), b1, lin(c), b2, lin(k)], solA: [b1, b2, num2((b1 + b2) / 2), x], data: {a, c, b1, b2}}; }
  },
  cubre: {
    pre: r => { const O = LABS.cubre.op, w = [entre(r, 5, 8), entre(r, 5, 8), entre(r, 5, 8)], W = suma(w) - entre(r, 1, 3); return {tipo: 'om', ...om(r, O.dos, [O.tres, O.uno, O.nada]), a: [...w, W], solA: [suma(w), W], clave: [O.dos], data: {w, W}}; },
    recub: r => { const O = LABS.cubre.op, {w, W} = mochReto(r), si = r() < 0.5; let C; let k = 0; do { C = eligeN(r, [0, 1, 2, 3, 4], 3).sort(); } while (esMinimo(C, w, W) !== si && ++k < 200); const s = suma(C.map(i => w[i])), ok = esMinimo(C, w, W); return {tipo: 'vf', ok, a: [pesosTxt(w), W, C.map(i => ABC[i]).join(', ')], solA: [s, W, ok ? O.minimo : s <= W ? O.cabe : O.sobra], data: {w, W, C}}; },
    lado: r => { const n = entre(r, 3, 9), W = entre(r, 20, 60); return {tipo: 'num', ok: n - 1, tolAbs: 0.01, a: [n, W], solA: [n, n - 1], data: {n, W}}; },
    viola: r => { const n = entre(r, 3, 4), x = Array.from({length: n - 1}, () => 1), f = entre(r, 1, 9) / 10; x.push(f); if (r() < 0.5) x[0] = entre(r, 5, 9) / 10; const v = suma(x) - (n - 1); return {tipo: 'num', ok: v, tolAbs: 0.011, a: [une(x.map((t0, i) => cad`${ABC[i]} = ${fx(t0, 1)}`))], solA: [fx(suma(x), 1), n - 1, num2(R2(v))], numeros: [v], data: {x}}; },
    relaja: r => { let w, v, W, o, q, f; do { w = [entre(r, 2, 9), entre(r, 2, 9), entre(r, 2, 9)]; v = w.map(t0 => t0 * entre(r, 2, 9)); o = [0, 1, 2].sort((a, b) => v[b] / w[b] - v[a] / w[a]); W = w[o[0]] + entre(r, 1, 8); f = (W - w[o[0]]) / w[o[1]]; } while (f >= 1 || new Set(v.map((t0, i) => t0 / w[i])).size < 3); const z = v[o[0]] + f * v[o[1]]; return {tipo: 'num', ok: z, tolAbs: 0.05, a: [w.map((p, i) => `${ABC[i]} (${v[i]} €, ${p} kg)`).join(', '), W], solA: [ABC[o[0]], ABC[o[1]], `${W - w[o[0]]}/${w[o[1]]}`, num2(R2(z))], numeros: [z], data: {w, v, W}}; }
  },
  fuerte: {
    pre: r => { const O = LABS.fuerte.op, M = entre(r, 5, 20) * 100; return {tipo: 'om', ...om(r, O.peor, [O.mejor, O.igual, O.otro]), a: [M], solA: [M], clave: [O.peor], data: {M}}; },
    minm: r => { const d = Array.from({length: 4}, () => entre(r, 5, 40)), cap = suma(d) + entre(r, 10, 200); return {tipo: 'num', ok: suma(d), tolAbs: 0.01, a: [d.join('; '), cap], solA: [d.join(' + '), suma(d)], data: {d, cap}}; },
    fracc: r => { const M = entre(r, 2, 20) * 50, x = M * entre(r, 1, 9) / 20, f = entre(r, 1, 20) * 100; return {tipo: 'num', ok: f * x / M, tolAbs: 0.05, a: [num2(x), M, f], solA: [num2(x), M, f, num2(R2(f * x / M))], numeros: [f * x / M], data: {M, x, f}}; },
    cota: r => { const O = LABS.fuerte.op, a = entre(r, 50, 80), b = a + entre(r, 5, 20), z = b + entre(r, 1, 10); return {tipo: 'om', ...om(r, O.formB, [O.formA, O.ninguna, O.falta]), a: [a, b, z], solA: [b, a, z], data: {a, b, z}}; },
    cuenta: r => { const n = entre(r, 3, 20), m = entre(r, 5, 50); return {tipo: 'num', ok: n * m, tolAbs: 0.01, a: [n, m], solA: [n, m, n * m], data: {n, m}}; }
  },
  benders: {
    pre: r => { const O = LABS.benders.op, k = entre(r, 2, 6); return {tipo: 'om', ...om(r, O.inferior, [O.superior, O.exacto, O.nada]), a: [k], solA: [k], clave: [O.inferior], data: {k}}; },
    futuro: r => { const {E, q, y} = bendReto(r), x = recurso(y, q, E); return {tipo: 'num', ok: x, tolAbs: 0.05, a: [y, q, escTxt(E)], solA: [une(E.map(([d, p]) => cad`${fx(p, 1)} · ${q} · ${Math.max(0, d - y)}`), ' + '), num2(R2(x))], numeros: [x], data: {E, q, y}}; },
    pendiente: r => { const {E, q, y} = bendReto(r), k = corteB(y, q, E), P = suma(E.filter(e => e[0] > y).map(e => e[1])); return {tipo: 'num', ok: k.m, tolAbs: 0.05, a: [y, q, escTxt(E)], solA: [num2(R2(P)), q, num2(R2(k.m))], numeros: [k.m], data: {E, q, y}}; },
    corte: r => { const Q = entre(r, 5, 30) * 10, m = -entre(r, 2, 9), y = entre(r, 2, 6) * 10, y2 = y + entre(r, 1, 3) * 5, x = Q + m * (y2 - y); return {tipo: 'num', ok: x, tolAbs: 0.05, a: [y, Q, m, y2], solA: [Q, m, y2, y, x], numeros: [x], data: {Q, m, y, y2}}; },
    brechab: r => { const f = entre(r, 2, 9), y = entre(r, 1, 6) * 10, th = entre(r, 0, 10) * 5, Q = th + entre(r, 1, 12) * 5; return {tipo: 'num', ok: Q - th, tolAbs: 0.05, a: [f, y, th, Q], solA: [f * y + th, f * y + Q, Q - th], numeros: [Q - th], data: {f, y, th, Q}}; }
  },
  columnas: {
    pre: r => { const O = LABS.columnas.op, v = num2(entre(r, 11, 15) / 10); return {tipo: 'om', ...om(r, O.mejora, [O.nomejora, O.entero, O.nose]), a: [v], solA: [v], clave: [O.mejora], data: {v: v}}; },
    valor: r => { const {a, pi} = colReto(r), x = valorPat(a, pi); return {tipo: 'num', ok: x, tolAbs: 0.011, a: [a.join('; '), une(pi.map(p => fx(p, 2)))], solA: [une(a.map((k, i) => cad`${k} · ${fx(pi[i], 2)}`), ' + '), num2(R3(x))], numeros: [x], data: {a, pi}}; },
    entra: r => { const O = LABS.columnas.op, si = r() < 0.5; let c, k = 0; do { c = colReto(r); } while ((valorPat(c.a, c.pi) > 1.001) !== si && ++k < 500); const x = valorPat(c.a, c.pi); return {tipo: 'vf', ok: x > 1 + 1e-9, a: [c.a.join('; '), une(c.pi.map(p => fx(p, 2)))], solA: [num2(R3(x)), x > 1 + 1e-9 ? O.sientra : O.noentra], data: c}; },
    sobra: r => { const w = [entre(r, 35, 48), entre(r, 25, 34), entre(r, 12, 22)], P = patrones(w, 100).filter(a => suma(a) > 1), a = elige(r, P), u = suma(a.map((k, i) => k * w[i])); return {tipo: 'num', ok: 100 - u, tolAbs: 0.01, a: [w.join('; '), a.join('; ')], solA: [a.map((k, i) => `${k} · ${w[i]}`).join(' + '), u, 100 - u], numeros: [100 - u], data: {w, a}}; },
    entero: r => { const e = entre(r, 20, 90), z = e + entre(r, 1, 19) / 20; return {tipo: 'num', ok: e + 1, tolAbs: 0.01, a: [num2(z)], solA: [num2(z), e + 1], data: {z}}; }
  },
  lagrange: {
    pre: r => { const O = LABS.lagrange.op, z = entre(r, 40, 90); return {tipo: 'om', ...om(r, O.nunca, [O.siempre, O.igual, O.nose]), a: [z], solA: [z], clave: [O.nunca], data: {z}}; },
    evalua: r => { const {v, w, W, l} = lagReto(r), L = lagr(v, w, W, l); return {tipo: 'num', ok: L.z, tolAbs: 0.05, a: [lagTxt(v, w), W, num2(l)], solA: [num2(l), W, une(v.map((t0, i) => cad`${ABC[i]}: ${fx(t0 - l * w[i], 1)}`)), num2(R2(L.z))], numeros: [L.z], data: {v, w, W, l}}; },
    subgrad: r => { const {v, w, W, l} = lagReto(r), L = lagr(v, w, W, l); return {tipo: 'num', ok: L.g, tolAbs: 0.05, a: [lagTxt(v, w), W, num2(l)], solA: [L.x.map((t0, i) => t0 ? ABC[i] : '').filter(Boolean).join(', ') || '∅', W, W - L.g, L.g], numeros: [L.g], data: {v, w, W, l}}; },
    mejor: r => { const c = eligeN(r, Array.from({length: 30}, (_x, i) => 50 + i), 4); return {tipo: 'num', ok: Math.min(...c), tolAbs: 0.01, a: [c.join('; ')], solA: [Math.min(...c)], data: {c}}; },
    util: r => { const s = entre(r, 50, 90), c = s + entre(r, 1, 15), x = 100 * (c - s) / c; return {tipo: 'num', ok: x, tolAbs: 0.15, unidad: '%', a: [c, s], solA: [c, s, fx(x, 1)], numeros: [x], data: {c, s}}; }
  },
  bloques: {
    pre: r => { const O = LABS.bloques.op, k = entre(r, 5, 40); return {tipo: 'om', ...om(r, O.dw, [O.benders, O.nada, O.fuerza]), a: [k], solA: [k], clave: [O.dw], data: {k}}; },
    cuantos: r => { const nb = entre(r, 2, 3), A = matrizOculta(r, 'f', nb), i = filaEnlace(A); return {tipo: 'num', ok: bloquesDe(A, [i]).k, tolAbs: 0.01, a: [matTxt(A), i + 1], solA: [grupos(A, [i], []), bloquesDe(A, [i]).k], data: {A, i}}; },
    enlace: r => { let A, U; do { A = matrizOculta(r, 'f', 2); U = A.map((_f, i) => i).filter(i => bloquesDe(A, [i]).k > 1); } while (U.length !== 1); return {tipo: 'om', ...om(r, 'R' + (U[0] + 1), eligeN(r, A.map((_f, i) => i).filter(i => i !== U[0]), 3).map(i => 'R' + (i + 1))), a: [matTxt(A)], solA: ['R' + (U[0] + 1), grupos(A, U, [])], data: {A}}; },
    metodo: r => { const O = LABS.bloques.op, k = entre(r, 0, 1), c = entre(r, 0, 1); return {tipo: 'om', ...om(r, k ? O.benders : O.dw, [k ? O.dw : O.benders, O.nada, O.fuerza]), a: [O.casos[k][c]], solA: [k ? O.porvar : O.porres], data: {k, c}}; },
    quita: r => { let A, U; do { A = matrizOculta(r, 'c', 2); U = A[0].map((_f, j) => j).filter(j => bloquesDe(A, [], [j]).k > 1); } while (U.length !== 1); return {tipo: 'om', ...om(r, 'x' + (U[0] + 1), eligeN(r, A[0].map((_f, i) => i).filter(i => i !== U[0]), 3).map(i => 'x' + (i + 1))), a: [matTxt(A)], solA: ['x' + (U[0] + 1), grupos(A, [], U)], data: {A}}; }
  }
};
const R1b = v => Math.round(v * 10) / 10;
function mochReto(r) { const w = Array.from({length: 5}, () => entre(r, 3, 12)), W = Math.round(suma(w) * (0.4 + r() * 0.15)); return {w, W}; }
function bendReto(r) { const d = eligeN(r, [20, 30, 40, 50, 60, 70, 80, 90], 3).sort((a, b) => a - b), p = elige(r, [[0.2, 0.5, 0.3], [0.3, 0.4, 0.3], [0.5, 0.3, 0.2], [0.1, 0.6, 0.3], [0.2, 0.2, 0.6]]); return {E: d.map((v, i) => [v, p[i]]), q: entre(r, 5, 15), y: d[0] + entre(r, 0, 4) * 5 + 5}; }
const escTxt = E => E.map(([d, p]) => `${d} (${Math.round(p * 100)} %)`).join('; ');
function colReto(r) { return {a: [entre(r, 0, 2), entre(r, 0, 2), entre(r, 0, 3)], pi: [entre(r, 8, 10) / 20, entre(r, 5, 7) / 20, entre(r, 2, 4) / 20]}; }
function lagReto(r) { for (;;) { const w = [entre(r, 2, 8), entre(r, 2, 8), entre(r, 2, 8)], v = [entre(r, 5, 30), entre(r, 5, 30), entre(r, 5, 30)], l = entre(r, 2, 10) / 2, W = Math.round(suma(w) * 0.6); if (v.every((t0, i) => Math.abs(t0 - l * w[i]) > 0.3)) return {v, w, W, l}; } }
const lagTxt = (v, w) => v.map((t0, i) => `${ABC[i]} (${t0} €, ${w[i]} kg)`).join(', ');
const filaEnlace = A => { let m = 0, k = 0; A.forEach((_f, i) => { const b = bloquesDe(A, [i]).k; if (b > k) { k = b; m = i; } }); return m; };
const grupos = (A, f, c) => { const b = bloquesDe(A, f, c); return Array.from({length: b.k}, (_x, g) => '{' + b.cc.map((v, j) => v === g ? 'x' + (j + 1) : '').filter(Boolean).join(', ') + '}').join(' '); };
