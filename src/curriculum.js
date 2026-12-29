/* ══ Currículo de la 8265 como datos. RA literales de la guía UMH (es, en). Temas y laboratorios: propuesta pendiente de revisión. ══ */
const CURSO = {codigo: '8265', modulos: [{id: 'A', c: '#1F5673'}, {id: 'B', c: '#A1222B'}]};
const RA = raDe([
  ['Conhecer o estado da arte em métodos de decomposição de problemas de otimização.', _('Explicar qué calcula cada método de descomposición y qué cota da.', 'Explain what each decomposition method computes and what bound it gives.', 'Explicar o que calcula cada método de decomposição e que limite dá.')],
  ['Desenhar estratégias para a resolução de problemas de otimização estruturados de grandes dimensões', _('Reforzar un modelo y ejecutar iteraciones de Benders, columnas y subgradiente.', 'Strengthen a model and run Benders, column and subgradient iterations.', 'Reforçar um modelo e executar iterações de Benders, colunas e subgradiente.')],
  ['Utilizar o algoritmo de decomposição mais adequado a cada tipo de problema', _('Elegir el método según lo que une los bloques: restricciones o variables.', 'Choose the method according to what links the blocks: constraints or variables.', 'Escolher o método segundo o que une os blocos: restrições ou variáveis.')]
]);
const TEMAS = [
  {id: 'A1', mod: 'A', ra: ['RA2'], t: _('Relajación lineal y cortes', 'Linear relaxation and cuts', 'Relaxação linear e cortes')},
  {id: 'A2', mod: 'A', ra: ['RA2'], t: _('Desigualdades de recubrimiento', 'Cover inequalities', 'Desigualdades de cobertura')},
  {id: 'A3', mod: 'A', ra: ['RA2'], t: _('Formulaciones fuertes y débiles', 'Strong and weak formulations', 'Formulações fortes e fracas')},
  {id: 'B1', mod: 'B', ra: ['RA1', 'RA2'], t: _('Descomposición de Benders', 'Benders decomposition', 'Decomposição de Benders')},
  {id: 'B2', mod: 'B', ra: ['RA1', 'RA2'], t: _('Dantzig-Wolfe y generación de columnas', 'Dantzig–Wolfe and column generation', 'Dantzig-Wolfe e geração de colunas')},
  {id: 'B3', mod: 'B', ra: ['RA1', 'RA2'], t: _('Relajación lagrangiana', 'Lagrangian relaxation', 'Relaxação lagrangiana')},
  {id: 'B4', mod: 'B', ra: ['RA1', 'RA3'], t: _('Estructura y elección del método', 'Structure and choice of method', 'Estrutura e escolha do método')}
];
const MISIONES = [
  {id: 'cortes', hub: _('Cortes', 'Cuts', 'Cortes'), ico: 'target', c: '#1F5673', temas: ['A1'], t: _('Recortar sin perder enteros', 'Cutting without losing integers', 'Recortar sem perder inteiros'), d: _('Combina restricciones, redondea y recorta el polígono.', 'Combine constraints, round down and cut the polygon.', 'Combine restrições, arredonde e recorte o polígono.')},
  {id: 'cubre', hub: _('Mochila', 'Knapsack', 'Mochila'), ico: 'briefcase', c: '#0E7C66', temas: ['A2'], t: _('Lo que no cabe junto', 'What does not fit together', 'O que não cabe junto'), d: _('Marca objetos que no caben a la vez y añade el corte.', 'Mark items that do not fit together and add the cut.', 'Marque objetos que não cabem ao mesmo tempo e acrescente o corte.')},
  {id: 'fuerte', hub: _('Formular', 'Formulate', 'Formular'), ico: 'scale', c: '#454A5C', temas: ['A3'], t: _('Una M demasiado grande', 'An M that is too large', 'Um M demasiado grande'), d: _('Arrastra almacenes y compara dos formulaciones del mismo problema.', 'Drag warehouses and compare two formulations of the same problem.', 'Arraste armazéns e compare duas formulações do mesmo problema.')},
  {id: 'benders', hub: _('Benders', 'Benders', 'Benders'), ico: 'route', c: '#A1222B', temas: ['B1'], t: _('Decidir ahora, corregir después', 'Decide now, correct later', 'Decidir agora, corrigir depois'), d: _('Elige una capacidad, mira su coste futuro y añade cortes.', 'Choose a capacity, look at its future cost and add cuts.', 'Escolha uma capacidade, veja o seu custo futuro e acrescente cortes.')},
  {id: 'columnas', hub: _('Columnas', 'Columns', 'Colunas'), ico: 'grid', c: '#8A5A00', temas: ['B2'], t: _('Patrones que valen la pena', 'Patterns that are worth it', 'Padrões que valem a pena'), d: _('Diseña patrones de corte y usa los precios para saber si ayudan.', 'Design cutting patterns and use prices to know whether they help.', 'Desenhe padrões de corte e use os preços para saber se ajudam.')},
  {id: 'lagrange', hub: _('Lagrange', 'Lagrange', 'Lagrange'), ico: 'sliders', c: '#6A4C93', temas: ['B3'], t: _('Poner precio a una restricción', 'Pricing a constraint', 'Pôr preço a uma restrição'), d: _('Mueve el multiplicador y busca la mejor cota.', 'Move the multiplier and look for the best bound.', 'Mova o multiplicador e procure o melhor limite.')},
  {id: 'bloques', hub: _('Bloques', 'Blocks', 'Blocos'), ico: 'layers', c: '#B5452B', temas: ['B4'], t: _('¿Por dónde se parte?', 'Where does it split?', 'Por onde se parte?'), d: _('Marca filas o columnas de enlace hasta que aparezcan los bloques.', 'Mark linking rows or columns until the blocks appear.', 'Marque linhas ou colunas de ligação até aparecerem os blocos.')}
];
const REFS = [...REFS_BASE,
  {txt: 'Nemhauser, G. L. & Wolsey, L. A. (1988). Integer and combinatorial optimization. Wiley. (Bibliografía de la guía docente.)', doi: '10.1002/9781118627372'},
  {txt: 'Schrijver, A. Theory of linear and integer programming. Wiley. (Bibliografía de la guía docente.)'},
  {txt: 'Chvátal, V. (1973). Edmonds polytopes and a hierarchy of combinatorial problems. Discrete Mathematics, 4(4), 305–337.', doi: '10.1016/0012-365X(73)90167-2'},
  {txt: 'Balas, E. (1975). Facets of the knapsack polytope. Mathematical Programming, 8, 146–164.', doi: '10.1007/BF01580440'},
  {txt: 'Benders, J. F. (1962). Partitioning procedures for solving mixed-variables programming problems. Numerische Mathematik, 4, 238–252.', doi: '10.1007/BF01386316'},
  {txt: 'Dantzig, G. B. & Wolfe, P. (1960). Decomposition principle for linear programs. Operations Research, 8(1), 101–111.', doi: '10.1287/opre.8.1.101'},
  {txt: 'Gilmore, P. C. & Gomory, R. E. (1961). A linear programming approach to the cutting-stock problem. Operations Research, 9(6), 849–859.', doi: '10.1287/opre.9.6.849'},
  {txt: 'Fisher, M. L. (1981). The Lagrangian relaxation method for solving integer programming problems. Management Science, 27(1), 1–18.', doi: '10.1287/mnsc.27.1.1'}];
