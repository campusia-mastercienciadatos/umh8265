# umh8265 · Técnicas avanzadas de optimización

Laboratorios interactivos de apoyo a **Técnicas avanzadas de optimización** (UMH 8265, optativa, 3 ECTS), Máster Universitario en Estadística Computacional y Ciencia de Datos para la Toma de Decisiones, Universidad Miguel Hernández de Elche. Un solo fichero (`index.html`): funciona en el navegador, sin cuenta, sin servidor y sin clave de IA.

**Usar la app:** https://campusia-mastercienciadatos.github.io/umh8265/

**Idiomas:** español (por defecto), inglés y portugués (`?lang=en`, `?lang=pt`). Un laboratorio se abre con `?lab=<id>` (`cortes`, `cubre`, `fuerte`, `benders`, `columnas`, `lagrange`, `bloques`).

> *English summary.* Seven labs to strengthen models and decompose them: add cuts to a polygon, look for covers, tighten an M, build Benders cuts, generate columns, move a multiplier and discover the blocks of a matrix. First you predict, then you check, and then you practise with challenges marked by code. Works without an AI key.

## Qué hace

Cada laboratorio sigue el ciclo **predice** (pre-test; el simulador está bloqueado hasta entonces) → **experimenta** (con desafíos que comprueba el código) → **explica** → **practica** (retos generados y corregidos por código). El **simulacro** mezcla retos de todos los laboratorios.

| Laboratorio | Qué se hace | Retos de práctica | Desafíos |
|---|---|---|---|
| Recortar sin perder enteros | Combina restricciones, redondea y recorta el polígono. | 4 tipos | 3 |
| Lo que no cabe junto | Marca objetos que no caben a la vez y añade el corte. | 4 tipos | 3 |
| Una M demasiado grande | Arrastra almacenes y compara dos formulaciones del mismo problema. | 4 tipos | 3 |
| Decidir ahora, corregir después | Elige una capacidad, mira su coste futuro y añade cortes. | 4 tipos | 3 |
| Patrones que valen la pena | Diseña patrones de corte y usa los precios para saber si ayudan. | 4 tipos | 3 |
| Poner precio a una restricción | Mueve el multiplicador y busca la mejor cota. | 4 tipos | 3 |
| ¿Por dónde se parte? | Marca filas o columnas de enlace hasta que aparezcan los bloques. | 4 tipos | 3 |

Además: ruta adaptativa explicada (BKT con olvido), repaso espaciado e intercalado (Leitner), progreso con ganancia de Hake, código equivalente en Python o R, panel del profesorado (`labs.json` validado y análisis de registros anónimos) y ejemplo de demostración.

## Relación con la guía docente

Los resultados de aprendizaje se copian literalmente de la guía de la UMH (validada el 29/06/2026, curso 2026-27); la traducción al portugués es del equipo. **Los temas, textos, retos, pistas y parámetros son propuestas pendientes de revisión por el profesorado**, y la app lo indica en pantalla.

- Las dos unidades de la guía tienen laboratorio: descomposición (cuatro) y refuerzo de modelos (tres).
- La primera unidad se llama «Mathematical Programming» en el temario en español y «Decomposition Methods» en inglés; la app sigue la versión inglesa, que coincide con los resultados de aprendizaje.
- La descripción incluye heurísticas y metaheurísticas, pero ninguna unidad ni resultado las recoge. La app no las trata: están en la app de la asignatura 8261.
- La guía no indica software; el código en Python es una propuesta.
- Evaluación de la guía: examen 50 % y trabajos 50 %. El simulacro de la app no reproduce ese examen.

## Límites

- Problemas de pocas variables, resueltos por enumeración o con un símplex sencillo.
- No se tratan branch-and-price, la descomposición de Benders con cortes de infactibilidad ni la estabilización.
- No se comparan tiempos de cálculo.
- La detección de conceptos busca palabras; no evalúa si el razonamiento es correcto. El filtro del tutor reduce, no elimina, el riesgo de que revele la respuesta.
- No se ha probado con una clave de IA real ni con estudiantes: no hay datos sobre su efecto en el aprendizaje.

## IA y privacidad

La IA es opcional. Con la clave propia del estudiante (OpenAI, Google Gemini o Anthropic Claude) se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6): recibe la solución para orientar y el código quita las frases que la revelen. No pone notas. Todo lo demás se queda en el navegador; antes del primer envío se muestra lo que sale, con correos, teléfonos e identificadores enmascarados (no los nombres propios). El registro para investigación es voluntario y anónimo; publicar resultados exige la aprobación del órgano de ética, consentimiento informado y RGPD.

## Desarrollo

`python3 build.py` monta `index.html`; `node tests/retos_test.cjs` y `node tests/dominio_test.cjs` prueban la lógica. Para adaptarla: `app.json`, `src/curriculum.js` y `src/labs.js`.

## Autoría, licencia y cita

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- Mercedes Landete Ruiz ([0000-0002-5201-0476](https://orcid.org/0000-0002-5201-0476)), Universidad Miguel Hernández de Elche
- Juan Francisco Monge Ivars ([0000-0003-1224-1867](https://orcid.org/0000-0003-1224-1867)), Universidad Miguel Hernández de Elche

Licencia MIT (`LICENSE`). Cita: Borrás Rocher, F., Landete Ruiz, M., Monge Ivars, J. (2026). *umh8265: interactive labs for Advanced optimization techniques (UMH Master's Degree in Computational Statistics and Data Science for Decision Making)* (versión 1.0.0) [Software]. https://doi.org/10.5281/zenodo.25769728 Metadatos en `CITATION.cff`.
