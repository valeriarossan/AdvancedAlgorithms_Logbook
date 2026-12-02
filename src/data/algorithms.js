export const algorithms =[
  {
    id: "sequential-search",
    code: "ALG-001",
    name: "Búsqueda secuencial",
    category: "Búsqueda",
    paradigm: "Brute Force",
    description: "Busca un elemento recorriendo los elementos de una colección uno por uno hasta encontrarlo o agotar la colección.",
    input: "Un arreglo A de n elementos y un valor objetivo x.",
    output: "El índice donde aparece x, o -1 si no está presente.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    stable: "No aplica.",
    steps: [
      "Iniciar desde el primer elemento.",
      "Comparar cada elemento con el valor objetivo.",
      "Devolver el índice si hay coincidencia.",
      "Si se llega al final, devolver -1."
    ],
    pseudocode: "SEQUENTIAL-SEARCH(A, x)\nfor i = 0 to length(A) - 1\n  if A[i] == x\n    return i\nreturn -1",
    classIds: [
      "class-02"
    ],
    sources: [
      "https://www.geeksforgeeks.org/dsa/linear-search/"
    ]
  },
  {
    id: "binary-search",
    code: "ALG-002",
    name: "Búsqueda binaria",
    category: "Búsqueda",
    paradigm: "Divide and Conquer",
    description: "Encuentra un elemento en una colección ordenada descartando la mitad del intervalo de búsqueda en cada iteración.",
    input: "Un arreglo A ordenado y un valor objetivo x.",
    output: "El índice de x, o -1 si no está presente.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1) en la versión iterativa",
    stable: "No aplica.",
    steps: [
      "Definir los límites izquierdo y derecho.",
      "Calcular el punto medio.",
      "Comparar el elemento medio con el objetivo.",
      "Reducir el intervalo a la mitad correspondiente hasta encontrarlo o agotar el intervalo."
    ],
    pseudocode: "BINARY-SEARCH(A, x)\nleft = 0\nright = length(A) - 1\nwhile left <= right\n  mid = floor((left + right) / 2)\n  if A[mid] == x\n    return mid\n  if A[mid] < x\n    left = mid + 1\n  else\n    right = mid - 1\nreturn -1",
    classIds: [],
    sources: [
      "https://www.geeksforgeeks.org/dsa/binary-search/"
    ]
  },
  {
    "id": "merge-sort",
    "code": "ALG-003",
    "name": "Merge Sort",
    "category": "Ordenamiento",
    "paradigm": "Divide y vencerás",
    "description": "Ordena una colección dividiéndola recursivamente y combinando las partes ordenadas.",
    "input": "Un arreglo de n elementos.",
    "output": "El mismo conjunto de elementos ordenado.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "stable": "Sí, en la implementación estándar.",
    "steps": [
      "Dividir los datos en dos mitades.",
      "Ordenar las mitades.",
      "Combinar las mitades ordenadas."
    ],
    pseudocode: "MERGE-SORT(A)\nif length(A) <= 1\n  return A\n\nleft = MERGE-SORT(first half of A)\nright = MERGE-SORT(second half of A)\n\nreturn MERGE(left, right)",
    classIds: [
      "class-05",
      "class-06"
    ],
    sources: [
      "https://www.geeksforgeeks.org/dsa/merge-sort/"
    ]
  },
  {
    "id": "quick-sort",
    "code": "ALG-004",
    "name": "Quick Sort",
    "category": "Ordenamiento",
    "paradigm": "Divide y vencerás",
    "description": "Ordena una colección seleccionando un pivote, particionando los elementos alrededor de él y ordenando recursivamente las particiones.",
    "input": "Un arreglo de n elementos.",
    "output": "El arreglo ordenado en el mismo espacio, según la implementación.",
    "timeComplexity": "Promedio: O(n log n); peor caso: O(n²)",
    "spaceComplexity": "Promedio: O(log n) por la recursión; peor caso: O(n)",
    "stable": "No",
    "steps": [
      "Elegir un pivote.",
      "Particionar los datos.",
      "Ordenar las particiones."
    ],
    "pseudocode": "QUICK-SORT(A, low, high)\nif low < high\n  p = PARTITION(A, low, high)\n  QUICK-SORT(A, low, p - 1)\n  QUICK-SORT(A, p + 1, high)",
    "classIds": [
      "class-05",
      "class-06"
    ],
    "sources": [
      "https://www.geeksforgeeks.org/dsa/quick-sort-algorithm/"
    ]
  },
  {
    "id": "strassen",
    "code": "ALG-005",
    "name": "Algoritmo de Strassen",
    "category": "Multiplicación de matrices",
    "paradigm": "Divide y vencerás",
    "description": "Multiplica matrices cuadradas usando siete multiplicaciones recursivas de submatrices en lugar de las ocho de la división clásica.",
    "input": "Dos matrices compatibles.",
    "output": "La matriz producto.",
    "timeComplexity": "O(n^log₂7) ≈ O(n^2.807)",
    "spaceComplexity": "Comúnmente O(n²) de espacio auxiliar o más por temporales/recursión.",
    "stable": "No aplica",
    "steps": [
      "Dividir cada matriz en cuatro submatrices.",
      "Calcular siete productos intermedios mediante sumas y restas.",
      "Combinar esos productos para obtener las cuatro partes de la matriz resultado.",
      "Reunir las partes en la matriz final."
    ],
    "pseudocode": "STRASSEN(A, B)\nif size(A) <= threshold\n  return standard-matrix-multiply(A, B)\n\nPartition A into A11, A12, A21, A22\nPartition B into B11, B12, B21, B22\nCompute the seven Strassen products M1 ... M7\nCombine M1 ... M7 into C11, C12, C21, C22\nreturn C",
    "classIds": [
      "class-07"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/Strassen_algorithm"
    ]
  },
  {
    "id": "karatsuba",
    "code": "ALG-006",
    "name": "Karatsuba (multiplicación de enteros grandes)",
    "category": "Aritmética de enteros grandes",
    "paradigm": "Divide y vencerás",
    "description": "Multiplica enteros grandes dividiendo cada número en partes altas y bajas y reduciendo de cuatro a tres las multiplicaciones recursivas.",
    "input": "Dos enteros grandes.",
    "output": "El producto de los enteros.",
    "timeComplexity": "O(n^log₂3) ≈ O(n^1.585)",
    "spaceComplexity": "Comúnmente O(n).",
    "stable": "No aplica",
    "steps": [
      "Dividir cada número en una parte alta y una parte baja.",
      "Calcular el producto de las partes bajas, el de las partes altas y un producto combinado.",
      "Obtener el término cruzado mediante restas.",
      "Combinar los resultados con las potencias adecuadas de la base."
    ],
    "pseudocode": "KARATSUBA(x, y)\nif x or y has few digits\n  return x * y\nSplit x into a * B^m + b\nSplit y into c * B^m + d\nz0 = KARATSUBA(b, d)\nz2 = KARATSUBA(a, c)\nz1 = KARATSUBA(a + b, c + d) - z2 - z0\nreturn z2 * B^(2*m) + z1 * B^m + z0",
    "classIds": [
      "class-07"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/Karatsuba_algorithm"
    ]
  },
  {
    "id": "closest-pair",
    "code": "ALG-007",
    "name": "Par más cercano (Closest Pair)",
    "category": "Geometría computacional",
    "paradigm": "Divide y vencerás",
    "description": "Encuentra el par de puntos con la menor distancia euclidiana entre un conjunto de puntos del plano.",
    "input": "Un conjunto P de n puntos en el plano.",
    "output": "El par de puntos cuya distancia es mínima.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n) en una implementación estándar con arreglos auxiliares.",
    "stable": "No aplica",
    "steps": [
      "Ordenar los puntos por coordenada x.",
      "Dividir los puntos en mitades.",
      "Resolver recursivamente cada mitad.",
      "Examinar la franja cercana a la línea divisoria y comparar los puntos relevantes por coordenada y."
    ],
    "pseudocode": "CLOSEST-PAIR(P)\nSort P by x-coordinate\nreturn SOLVE(P)\n\nSOLVE(P)\nif length(P) <= 3\n  return brute-force minimum distance\nDivide P into left and right halves\nd = min(SOLVE(left), SOLVE(right))\nstrip = points within distance d of dividing line\nCheck strip points in y-order\nreturn minimum distance found",
    "classIds": [
      "class-08"
    ],
    "sources": [
      "https://www.geeksforgeeks.org/dsa/closest-pair-of-points-using-divide-and-conquer-algorithm/"
    ]
  },
  {
    "id": "convex-hull",
    "code": "ALG-008",
    "name": "Convex Hull (casco convexo)",
    "category": "Geometría computacional",
    "paradigm": "Divide y vencerás",
    "description": "Construye el menor polígono convexo que contiene todos los puntos de un conjunto.",
    "input": "Un conjunto P de n puntos en el plano.",
    "output": "Los vértices del casco convexo ordenados alrededor de su frontera.",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "stable": "",
    "steps": [],
    "pseudocode": "CONVEX-HULL(P)\n  Ordenar los puntos de P por coordenada x\n  Dividir P en dos subconjuntos de igual tamaño: Izquierda y Derecha\n  Si P cumple la condición de caso base:\n    Resolver directamente el casco convexo de P\n  HIzq = CONVEX-HULL(Izquierda)\n  HDer = CONVEX-HULL(Derecha)\n  Encontrar la tangente superior entre HIzq y HDer\n  Encontrar la tangente inferior entre HIzq y HDer\n  Unir ambos cascos convexos usando las tangentes\n  Eliminar los segmentos que quedan en el interior del polígono\n  Devolver el casco convexo resultante",
    "classIds": [
      "class-08"
    ],
    "sources": [
    ]
  },
  {
  "id": "binomial-coefficient",
  "code": "ALG-009",
  "name": "Coeficiente binomial",
  "category": "Coeficiente binomial",
  "paradigm": "Programación dinámica",
  "description": "Calcula el coeficiente binomial C(n, k), que cuenta las formas de elegir k elementos de un conjunto de n elementos, reutilizando subresultados.",
  "input": "Enteros n y k, con 0 ≤ k ≤ n.",
  "output": "El coeficiente binomial C(n, k).",
  "timeComplexity": "O(nk)",
  "spaceComplexity": "O(nk) utilizando una matriz de programación dinámica.",
  "stable": "",
  "steps": [
    "Crear una matriz B para almacenar los resultados de los subproblemas.",
    "Establecer B[i, j] = 1 cuando j = 0 o j = i.",
    "Calcular los demás valores mediante B[i, j] = B[i-1, j-1] + B[i-1, j].",
    "Resolver los subproblemas en orden ascendente, reutilizando los resultados previamente calculados.",
    "Devolver B[n, k]."
  ],
  "pseudocode": "BINOMIAL(n, k)\nCrear matriz B[0..n][0..k]\nfor i = 0 to n\n  for j = 0 to min(i, k)\n    if j = 0 or j = i\n      B[i][j] = 1\n    else\n      B[i][j] = B[i-1][j-1] + B[i-1][j]\nreturn B[n][k]",
  "classIds": [],
  "sources": []
  },
  {
    "id": "floyd-warshall",
    "code": "ALG-010",
    "name": "Algoritmo de Floyd",
    "category": "Caminos más cortos en grafos",
    "paradigm": "Programación dinámica",
    "description": "Calcula las distancias mínimas entre todos los pares de vértices de un grafo ponderado, siempre que no existan ciclos negativos alcanzables que invaliden las distancias.",
    "input": "Matriz de adyacencias de un grafo ponderado.",
    "output": "Matriz de distancias mínimas.",
    "timeComplexity": "O(n³)",
    "spaceComplexity": "O(n²)",
    "stable": "",
    "steps": [
      "Inicializar la matriz con los pesos de las aristas, cero en la diagonal e infinito cuando no hay arista.",
      "Considerar cada vértice k como posible intermediario.",
      "Para cada par i, j, comparar la distancia actual con dist[i][k] + dist[k][j].",
      "Actualizar la distancia si la ruta por k es más corta."
    ],
    "pseudocode": "D = matriz de adyacencias\nfor k = 1 to n do\n  for i = 1 to n do\n    for j = 1 to n do\n      D[i,j] = minimo(D[i,j], D[i,k] + D[k,j])",
    "classIds": ["class-12", "class-13"],
    "sources": []
  },
  {
    "id": "godbole",
    "code": "ALG-011",
    "name": "Algoritmo de Godbole (multiplicación encadenada de matrices)",
    "category": "Multiplicación encadenada de matrices",
    "paradigm": "Programación dinámica",
    "description": "Encuentra la asociación óptima para multiplicar una secuencia de matrices; no multiplica las matrices.",
    "input": "Dimensiones d₀, d₁, …, dₙ de las matrices.",
    "output": "Cantidad mínima de multiplicaciones escalares.",
    "timeComplexity": "O(n³)",
    "spaceComplexity": "O(n²)",
    "stable": "No aplica",
    "steps": [
      "Inicializar D[i,i] = 0.",
      "Calcular subproblemas por diagonales crecientes.",
      "Para cada intervalo, probar los puntos de división y conservar el mínimo."
    ],
    "pseudocode": "for i = 1 to n do D[i,i] = 0\nfor diag = 1 to n-1 do\n  for i = 1 to n-diag do\n    j = i + diag\n    D[i,j] = minimo(i, j, D, d)\nreturn D[1,n]",
    "classIds": ["class-14"],
    "sources": []
  },
  {
    "id": "gilbert-moore",
    "code": "ALG-012",
    "name": "Gilbert y Moore (ABB óptimo)",
    "category": "Árbol binario de búsqueda óptimo",
    "paradigm": "Programación dinámica",
    "description": "Encuentra el ABB que minimiza el promedio de búsqueda cuando se conocen las probabilidades de búsqueda de las llaves.",
    "input": "Llaves ordenadas y sus probabilidades de búsqueda.",
    "output": "El ABB con promedio de búsqueda mínimo.",
    "timeComplexity": "O(n³)",
    "spaceComplexity": "O(n²)",
    "stable": "",
    "steps": [
      "Definir Aᵢ,ⱼ como el promedio mínimo de búsqueda para las llaves de dᵢ a dⱼ.",
      "Evaluar posibles raíces y combinar los promedios óptimos de los subárboles.",
      "Conservar el mínimo."
    ],
    "pseudocode": "",
    "classIds": ["class-15"],
    "sources": []
  },
  {
    "id": "traveling-salesman",
    "code": "ALG-013",
    "name": "Problema del viajero",
    "category": "Optimización combinatoria",
    "paradigm": "Programación dinámica",
    "description": "Busca la ruta óptima que recorre n puntos, pasa una sola vez por cada uno y regresa al origen.",
    "input": "Grafo ponderado representado por su matriz W.",
    "output": "Ciclo hamiltoniano de costo mínimo.",
    "timeComplexity": "O(n² · 2ⁿ)",
    "spaceComplexity": "O(n · 2ⁿ)",
    "stable": "",
    "steps": [
      "Definir D[vᵢ, A] como el costo de la ruta óptima de vᵢ al origen pasando por los vértices de A.",
      "Usar D[vᵢ, ∅] = W[i,1] como caso base.",
      "Calcular cada estado probando los vértices siguientes de A y conservando el costo mínimo."
    ],
    "pseudocode": "",
    "classIds": ["class-16", "class-17"],
    "sources": []
  },
  {
    "id": "prim",
    "code": "ALG-014",
    "name": "Prim",
    "category": "Árbol de extensión mínima",
    "paradigm": "Algoritmo voraz",
    "description": "Construye un árbol de expansión mínima creciendo desde un vértice y agregando repetidamente la arista de menor peso que conecta el árbol con un vértice aún no incluido.",
    "input": "Un grafo no dirigido y ponderado.",
    "output": "Árbol de extensión mínima.",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "",
    "stable": "",
    "steps": [
      "Iniciar con un vértice en Y.",
      "Seleccionar el vértice fuera de Y más cercano a alguno de los vértices en Y.",
      "Agregar el vértice y la arista correspondiente.",
      "Terminar cuando Y = V."
    ],
    "pseudocode": "S = ∅\nY = {v1}\nwhile Y != V:\n  seleccionar el vértice de V-Y más cercano a un vértice en Y\n  agregar el vértice a Y\n  agregar la arista correspondiente a S",
    "classIds": ["class-17", "class-18"],
    "sources": []
  },
  {
    "id": "kruskal",
    "code": "ALG-015",
    "name": "Kruskal",
    "category": "Árbol de extensión mínima",
    "paradigm": "Algoritmo voraz",
    "description": "Construye un árbol de expansión mínima procesando las aristas en orden de peso y agregando solo aquellas que no forman un ciclo.",
    "input": "Un grafo no dirigido y ponderado.",
    "output": "Árbol de extensión mínima.",
    "timeComplexity": "O(m log m)",
    "spaceComplexity": "",
    "stable": "",
    "steps": [
      "Ordenar las aristas por peso ascendente.",
      "Seleccionar la arista menos costosa.",
      "Agregarla si conecta vértices de subconjuntos distintos.",
      "Terminar cuando todos los subconjuntos se hayan unido."
    ],
    "pseudocode": "S = ∅\nY = subconjuntos disjuntos, uno por vértice\nordenar las aristas por peso ascendente\nwhile no se haya resuelto el problema:\n  seleccionar la siguiente arista menos costosa\n  si conecta dos subconjuntos distintos:\n    unir los subconjuntos y agregar la arista a S",
    "classIds": ["class-17", "class-18"],
    "sources": []
  },
  {
    "id": "dijkstra",
    "code": "ALG-016",
    "name": "Dijkstra",
    "category": "Árbol del camino más corto",
    "paradigm": "Algoritmo voraz",
    "description": "Obtiene los caminos más cortos desde un vértice inicial hacia el resto de los vértices.",
    "input": "Grafo ponderado y vértice origen.",
    "output": "Árbol del camino más corto desde el origen.",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "",
    "stable": "",
    "steps": [
      "Inicializar la distancia del origen en cero y las demás en infinito.",
      "Extraer de la cola el vértice con distancia tentativa mínima.",
      "Relajar las aristas salientes actualizando distancias y predecesores.",
      "Continuar hasta procesar los vértices alcanzables."
    ],
    "pseudocode": "DIJKSTRA(G, source)\nfor each vertex v\n  dist[v] = infinity\n  previous[v] = undefined\ndist[source] = 0\npush (0, source) into min-priority queue\nwhile queue not empty\n  (d, u) = extract-min(queue)\n  if d != dist[u] continue\n  for each edge (u, v, weight)\n    if dist[u] + weight < dist[v]\n      dist[v] = dist[u] + weight\n      previous[v] = u\n      push (dist[v], v) into queue\nreturn dist, previous",
    "classIds": ["class-19"],
    "sources": []
  },
  {
    "id": "huffman",
    "code": "ALG-017",
    "name": "Código de Huffman",
    "category": "Compresión de datos",
    "paradigm": "Algoritmo voraz",
    "description": "Comprime información sin pérdida asignando códigos binarios de diferente longitud a los símbolos.",
    "input": "Símbolos y sus frecuencias.",
    "output": "Árbol de Huffman y código binario de cada símbolo.",
    "timeComplexity": "",
    "spaceComplexity": "",
    "stable": "",
    "steps": [
      "Identificar los dos nodos de menor frecuencia y unirlos en un nuevo nodo cuya frecuencia sea la suma.",
      "Repetir seleccionando siempre los dos nodos de menor frecuencia.",
      "Cuando se haya unido el último par, asignar 0 y 1 a las ramas del árbol.",
      "El camino desde la raíz hasta cada hoja determina el código del símbolo."
    ],
    "pseudocode": "",
    "classIds": ["class-20"],
    "sources": []
  },
  {
    "id": "mochila",
    "code": "ALG-018",
    "name": "Problema de la mochila",
    "category": "Optimización espacio-valor",
    "paradigm": "Programación dinámica",
    "description": "Determina la combinación de objetos que maximiza el valor total sin exceder la capacidad de la mochila.",
    "input": "Objetos con valor y peso, y capacidad de la mochila.",
    "output": "Conjunto de objetos que maximiza el valor total sin exceder la capacidad.",
    "timeComplexity": "O(min(2^n, nP))",
    "spaceComplexity": "O(nP)",
    "stable": "",
    "steps": [
      "Crear una tabla para almacenar los valores máximos para cada subproblema.",
      "Rellenar la tabla utilizando la relación de recurrencia.",
      "Reconstruir la solución siguiendo los pasos de la tabla."
    ],
    "pseudocode": "V[i,p] = V[i-1,p] si p < peso[i]\nV[i,p] = max(V[i-1,p], V[i-1,p-peso[i]] + valor[i]) si p >= peso[i]",
    "classIds": ["class-21"],
    "sources": []
  },
  {
    "id": "N-Queens",
    "code": "ALG-020",
    "name": "Problema de las N reinas",
    "category": "Backtracking",
    "paradigm": "Backtracking",
    "description": "Colocar N reinas en un tablero de ajedrez de manera que ninguna se ataque mutuamente.",
    "input": "Número de reinas (N).",
    "output": "Posiciones de las reinas en el tablero.",
    "timeComplexity": "O(N!)",
    "spaceComplexity": "O(N)",
    "stable": "",
    "steps": [
      "Iniciar con la primera reina en la primera fila.",
      "Mover la reina a la siguiente columna.",
      "Verificar si la posición es válida (no se ataca a otras reinas).",
      "Si es válida, pasar a la siguiente fila.",
      "Si no es válida, probar otra columna.",
      "Si no hay columnas válidas, retroceder a la fila anterior."
    ],
    "pseudocode": "VERIFICA-NODO(r)\nif (r cumple criterio de selección)\n  if (se obtiene la solución con r)\n    desplegar la solución\n  else\n    for (cada hijo h de r)\n      VERIFICA-NODO(h)",
    "classIds": ["class-22"],
    "sources": []
  },
  {
    "id": "subsets",
    "code": "ALG-021",
    "name": "Sum of Subsets",
    "category": "Backtracking",
    "paradigm": "Backtracking",
    "description": "Obtiene subconjuntos de un conjunto dado que suman un valor objetivo.",
    "input": "Conjunto de números y un valor objetivo.",
    "output": "Subconjuntos que suman el valor objetivo.",
    "timeComplexity": "O(2^N)",
    "spaceComplexity": "O(N)",
    "stable": "",
    "steps": [
      "Iniciar con un subconjunto vacío.",
      "Agregar elementos al subconjunto y verificar la suma.",
      "Si la suma es igual al objetivo, guardar el subconjunto.",
      "Si la suma excede el objetivo, retroceder.",
      "Continuar hasta explorar todas las combinaciones."
    ],
    "pseudocode": "SUM-OF-SUBSETS(i, acum, total)\nif (acum + total >= VALOR and (acum == VALOR or acum + obj[i+1] <= VALOR))\n  if (acum == VALOR)\n    for (k = 1; k <= n; k++)\n      imprimir include[k]\n  else\n    include[i+1] = \"si\"\n    SUM-OF-SUBSETS(i+1, acum + obj[i+1], total - obj[i+1])\n    include[i+1] = \"no\"\n    SUM-OF-SUBSETS(i+1, acum, total - obj[i+1])",
    "classIds": ["class-23"],
    "sources": []
  },
  {
    "id": "colorGraph",
    "code": "ALG-022",
    "name": "Graph Coloring",
    "category": "Backtracking",
    "paradigm": "Backtracking",
    "description": "Asigna colores a los vértices de un grafo de manera que ningún par de vértices adyacentes tengan el mismo color.",
    "input": "Grafo representado por su matriz de adyacencia y un número de colores disponible.",
    "output": "Una asignación de colores a los vértices si es posible, o un mensaje indicando que no es posible.",
    "timeComplexity": "max(O(m^V), O(V·m^V)) donde V es el número de vértices y m es el número de colores.",
    "spaceComplexity": "O(V^2)",
    "stable": "",
    "steps": [
      "Iniciar con el primer vértice y probar asignarle un color.",
      "Continuar con el siguiente vértice y probar asignarle un color.",
      "Si no se puede asignar un color válido, retroceder y probar otro color.",
      "Si se asignan colores a todos los vértices, guardar la solución."
    ],
    "pseudocode": "VALIDO(i)\nint j = 1\nbool sw = true\nwhile (j < i and sw)\n  if (grafo[i-1][j-1] == true and vcolor[i] == vcolor[j])\n    sw = false\n  j++\nreturn sw\n\nCOLOREADO(estado)\nif (VALIDO(estado))\n  if (estado == n)\n    imprimir \"------------------------------------\"\n    for (x = 1; x <= n; x++)\n      imprimir \"Nodo \" + x + \" se pinta del color #\" + vcolor[x]\n  else\n    for (color = 1; color <= m; color++)\n      vcolor[estado+1] = color\n      COLOREADO(estado+1)",
    "classIds": ["class-23"],
    "sources": []
  },
  {
    "id": "ciclo-hamiltoniano-backtracking",
    "code": "ALG-022",
    "name": "Ciclos hamiltonianos",
    "category": "Grafos - Ciclos hamiltonianos",
    "paradigm": "Backtracking",
    "description": "Encuentra ciclos en un grafo que recorren todos sus vértices exactamente una vez y regresan al vértice inicial.",
    "input": "Grafo representado mediante una matriz de adyacencias y vértice inicial.",
    "output": "Uno o varios ciclos hamiltonianos que cumplen las condiciones del grafo.",
    "timeComplexity": "O(n!) en el peor caso como cota de enumeración de rutas; la presentación señala un comportamiento peor que exponencial.",
    "spaceComplexity": "O(n) para almacenar la ruta y la profundidad de recursión.",
    "stable": "",
    "steps": [
      "Establecer el vértice inicial como raíz del árbol de búsqueda.",
      "Generar como candidatos los vértices que todavía no han sido visitados.",
      "Verificar que el siguiente vértice sea adyacente al último vértice de la ruta.",
      "Descartar los vértices que ya aparecen en la ruta.",
      "Continuar recursivamente hasta visitar todos los vértices.",
      "Verificar que el último vértice tenga conexión con el vértice inicial.",
      "Desplegar el ciclo cuando se cumplan todas las condiciones."
    ],
    "pseudocode": "hamiltoniano(nivel):\n  si nivel == n:\n    si existeArista(ruta[n-1], ruta[0]):\n      desplegar ruta + ruta[0]\n    retornar\n  para cada vertice v:\n    si no visitado(v) y existeArista(ruta[nivel-1], v):\n      ruta[nivel] = v\n      marcar v como visitado\n      hamiltoniano(nivel + 1)\n      desmarcar v como visitado",
    "classIds": ["class-25"],
    "sources": []
  },
  {
    "id": "branch-and-bound",
    "code": "ALG-024",
    "name": "Branch and Bound (Ramificar y acotar)",
    "category": "Optimización combinatoria",
    "paradigm": "Branch and Bound",
    "description": "Resuelve problemas de optimización explorando un árbol de soluciones y utilizando cotas para descartar ramas que matemáticamente no pueden mejorar la mejor solución encontrada.",
    "input": "Problema de optimización, árbol de estados, criterio de expansión y función de cálculo de cotas.",
    "output": "Solución óptima del problema de optimización.",
    "timeComplexity": "Exponencial o peor en el peor caso, dependiendo del problema y de la calidad de las cotas.",
    "spaceComplexity": "O(N) para DFS y O(N) en el peor caso para BFS o Best-first, donde N es la cantidad de nodos almacenados o generados.",
    "stable": "",
    "steps": [
      "Representar las posibles soluciones mediante un árbol de búsqueda.",
      "Definir una función que calcule la cota de cada nodo.",
      "Inicializar la mejor solución conocida.",
      "Seleccionar un nodo pendiente de exploración según la estrategia elegida.",
      "Evaluar si el nodo puede mejorar la solución óptima actual.",
      "Podar el nodo cuando su cota demuestre que no puede producir una solución mejor.",
      "Expandir los nodos que cumplen el criterio de selección.",
      "Actualizar la mejor solución cuando se encuentre una alternativa superior.",
      "Terminar cuando no existan más nodos pendientes de explorar."
    ],
    "pseudocode": "branchAndBound(raiz):\n  calcularCota(raiz)\n  insertar(estructura, raiz)\n  mientras estructura no este vacia:\n    nodo = extraerSiguiente(estructura)\n    si valor(nodo) mejora optimo:\n      optimo = valor(nodo)\n    si cumpleCriterioExpansion(nodo):\n      para cada hijo de nodo:\n        calcularCota(hijo)\n        si cota(hijo) puede mejorar optimo:\n          insertar(estructura, hijo)\n  retornar optimo",
    "classIds": ["class-26", "class-27"],
    "sources": []
  },
  {
    "id": "mochila-bnb",
    "code": "ALG-025",
    "name": "Problema de la mochila con Branch and Bound",
    "category": "Optimización espacio-valor",
    "paradigm": "Branch and Bound",
    "description": "Resuelve el problema de la mochila mediante ramificación y acotación, utilizando una cota superior del valor posible para descartar combinaciones que no pueden superar el valor óptimo actual.",
    "input": "Objetos con valor y peso, capacidad máxima y relación valor/peso de cada objeto.",
    "output": "Conjunto de objetos con el mayor valor posible sin exceder la capacidad.",
    "timeComplexity": "O(2^n) en el peor caso.",
    "spaceComplexity": "O(2^n) en el peor caso para almacenar nodos pendientes en BFS o Best-first; O(n) para DFS.",
    "stable": "",
    "steps": [
      "Ordenar los objetos en orden descendente según su relación valor/peso.",
      "Construir un árbol binario de decisiones para incluir o excluir cada objeto.",
      "Calcular el valor y peso acumulados de cada nodo.",
      "Calcular la cota superior sumando el valor acumulado, los objetos restantes que caben y la fracción del siguiente objeto que pueda incluirse.",
      "Descartar nodos cuyo peso acumulado exceda la capacidad.",
      "Descartar nodos cuya cota no sea mayor que el mejor valor encontrado.",
      "Expandir los nodos que todavía pueden producir una solución mejor.",
      "Actualizar el valor óptimo cuando se encuentre una combinación factible superior."
    ],
    "pseudocode": "mochilaBnB(raiz):\n  insertar(estructura, raiz)\n  mientras estructura no este vacia:\n    nodo = extraerSiguiente(estructura)\n    si nodo.peso <= capacidad:\n      si nodo.valor > optimo:\n        optimo = nodo.valor\n      calcular cota del nodo\n      si nodo.cota > optimo:\n        generar hijo incluyendo siguiente objeto\n        generar hijo excluyendo siguiente objeto\n        para cada hijo:\n          calcular peso, valor y cota\n          si hijo.peso <= capacidad y hijo.cota > optimo:\n            insertar(estructura, hijo)\n  retornar optimo",
    "classIds": ["class-26"],
    "sources": []
  },
  {
    "id": "kmp",
    "code": "ALG-027",
    "name": "Knuth-Morris-Pratt (KMP)",
    "category": "Búsqueda de patrones",
    "paradigm": "Preprocesamiento y búsqueda eficiente",
    "description": "Encuentra un patrón dentro de un texto utilizando una tabla de desplazamientos que permite evitar comparaciones innecesarias y continuar la búsqueda sin retroceder en el texto.",
    "input": "Texto de longitud n y patrón de búsqueda de longitud m.",
    "output": "Posición o posiciones donde aparece el patrón dentro del texto.",
    "timeComplexity": "O(n + m)",
    "spaceComplexity": "O(m)",
    "stable": "",
    "steps": [
      "Recibir el patrón que se desea encontrar en el texto.",
      "Preprocesar el patrón para construir una tabla de desplazamientos.",
      "Para cada posición, identificar el desplazamiento válido más grande que respete las coincidencias anteriores y evite repetir la discrepancia conocida.",
      "Comenzar a comparar el patrón con el texto.",
      "Cuando los caracteres coincidan, avanzar en el texto y en el patrón.",
      "Cuando ocurra una discrepancia, consultar la tabla para determinar cuánto desplazar el patrón.",
      "Continuar sin retroceder en el texto.",
      "Cuando todos los caracteres del patrón coincidan, registrar su posición."
    ],
    "pseudocode": "KMP(texto, patron):\n  tabla = preprocesar(patron)\n  i = 0\n  j = 0\n  mientras i < n:\n    si texto[i] == patron[j]:\n      i++\n      j++\n    si j == m:\n      reportar posicion i - m\n      j = tabla[j - 1]\n    sino si i < n y texto[i] != patron[j]:\n      si j != 0:\n        j = tabla[j - 1]\n      sino:\n        i++",
    "classIds": ["class-28"],
    "sources": []
  },
  
  {
    "id": "a-star",
    "code": "ALG-028",
    "name": "Algoritmo A* (A-Star)",
    "category": "Búsqueda de caminos óptimos",
    "paradigm": "Búsqueda informada (voraz + Branch and Bound)",
    "description": "Encuentra una ruta de costo mínimo hacia un objetivo utilizando una función heurística que estima el costo pendiente y orienta la exploración hacia los estados más prometedores.",
    "input": "Grafo o espacio de estados, estado inicial, estado objetivo, costos de transición y función heurística.",
    "output": "Camino de costo mínimo desde el estado inicial hasta el objetivo.",
    "timeComplexity": "O((V + A) log V) según la presentación, en el peor caso.",
    "spaceComplexity": "O(V + A) como estimación para almacenar estados y conexiones.",
    "stable": "",
    "steps": [
      "Definir el estado inicial y el estado objetivo.",
      "Definir una función heurística que estime el costo pendiente hasta el objetivo.",
      "Inicializar el costo acumulado g del estado inicial en cero.",
      "Calcular la función f(n) = g(n) + h(n) para cada estado.",
      "Insertar los estados en una cola priorizada según su valor f(n).",
      "Extraer el estado con menor costo estimado.",
      "Si el estado extraído es el objetivo, reconstruir y devolver la ruta.",
      "Explorar sus vecinos y calcular sus nuevos costos acumulados.",
      "Actualizar los costos y predecesores cuando se encuentre un camino mejor.",
      "Insertar o actualizar los estados en la cola priorizada."
    ],
    "pseudocode": "AStar(origen, objetivo):\n  g[origen] = 0\n  f[origen] = h(origen)\n  insertar(colaPrioridad, origen, f[origen])\n  mientras colaPrioridad no este vacia:\n    actual = extraerMenorF(colaPrioridad)\n    si actual == objetivo:\n      retornar reconstruirCamino(actual)\n    para cada vecino de actual:\n      nuevoCosto = g[actual] + costo(actual, vecino)\n      si vecino no tiene costo o nuevoCosto < g[vecino]:\n        padre[vecino] = actual\n        g[vecino] = nuevoCosto\n        f[vecino] = g[vecino] + h(vecino)\n        insertarOActualizar(colaPrioridad, vecino, f[vecino])\n  retornar SIN_SOLUCION",
    "classIds": ["class-29"],
    "sources": []
  },
  {
    "id": "ALG-029",
    "code": "hill-climbing",
    "name": "Hill Climbing",
    "category": "Mision 11",
    "paradigm": "Búsqueda local / Heurística / Voraz",
    "description": "Algoritmo de optimización que busca una solución buena mediante la exploración iterativa de vecinos, sin necesidad de explorar todas las posibles soluciones. Parte de un punto inicial y avanza hacia el vecino que representa una mejora, hasta llegar a un punto donde sus vecinos son peores.",
    "input": "Un punto o estado inicial, una función objetivo y una función que permita generar y evaluar los vecinos.",
    "output": "Una solución localmente óptima, es decir, un punto cuyos vecinos evaluados no ofrecen una mejora.",
    "timeComplexity": "O(k*b), donde k es el número de iteraciones y b es el número de vecinos evaluados.",
    "spaceComplexity": "O(1)",
    "stable": false,
    "steps": [
      "Elegir un punto aleatorio como estado inicial.",
      "Seleccionar dos puntos vecinos y comparar sus valores.",
      "Elegir el vecino que represente la mejor solución.",
      "Moverse al vecino seleccionado si representa una mejora.",
      "Repetir el proceso hasta llegar a un punto donde los dos vecinos evaluados sean peores.",
      "Devolver el punto alcanzado como solución."
    ],
    "pseudocode": "INICIO\n  actual = generarPuntoInicialAleatorio()\n  MIENTRAS verdadero:\n    vecinos = obtenerDosVecinos(actual)\n    mejorVecino = seleccionarMejor(vecinos)\n    SI evaluar(mejorVecino) es mejor que evaluar(actual):\n      actual = mejorVecino\n    SINO:\n      RETORNAR actual\nFIN",
    "classIds": [],
    "sources": [
      "A00841102_HillClimbing.pdf",
      "https://youtu.be/1nzZEJhW2rg"
    ]
  },
   {
    "id": "ALG-030",
    "code": "reservoir-sampling",
    "name": "Reservoir Sampling",
    "category": "Mision 11",
    "paradigm": "Algoritmo probabilístico / Aleatorizado",
    "description": "(Algoritmo incorporado mediante el Gran Intercambio Algorítmico de ADALGO. Este material fue investigado y elaborado por el autor identificado y se incorpora con su autorización, como evidencia de un intercambio de conocimientos.) Algoritmo que permite seleccionar k elementos al azar de un flujo de datos cuyo tamaño total se desconoce, leyendo cada elemento una sola vez y utilizando memoria limitada. Garantiza que todos los elementos tengan la misma probabilidad de formar parte de la muestra final.",
    "input": "Un flujo de n elementos y el tamaño k de la muestra que se desea obtener.",
    "output": "Un reservorio de k elementos seleccionados aleatoriamente del flujo.",
    "timeComplexity": "O(n), donde n es el número total de elementos del flujo.",
    "spaceComplexity": "O(k), donde k es el tamaño del reservorio.",
    "stable": false,
    "steps": [
      "Crear un reservorio de tamaño k.",
      "Agregar al reservorio los primeros k elementos del flujo.",
      "Para cada elemento posterior, identificar su posición i dentro del flujo, comenzando desde 1.",
      "Generar una selección aleatoria con probabilidad k/i.",
      "Si el elemento es seleccionado, reemplazar uno de los k elementos almacenados, elegido al azar.",
      "Si no es seleccionado, conservar el reservorio sin cambios.",
      "Continuar hasta terminar de recorrer el flujo.",
      "Devolver los k elementos almacenados."
    ],
    "pseudocode": "INICIO\n  reservorio = primeros k elementos del flujo\n  PARA i DESDE k + 1 HASTA n:\n    j = generarEnteroAleatorio(1, i)\n    SI j <= k:\n      reservorio[j] = elemento[i]\n  RETORNAR reservorio\nFIN",
    "classIds": [],
    "sources": [
      "Infografía de datos Resumen Empresa Profesional Moderno Gris y Verde.pdf",
      "https://youtu.be/8AFSraDrsEk",
      "Vitter, J. S. (1985). Random Sampling with a Reservoir. ACM Transactions on Mathematical Software, 11(1), 37–57."
    ]
  },
  {
    "id": "ALG-031",
    "code": "pagerank",
    "name": "PageRank",
    "category": "Mision 11",
    "paradigm": "Algoritmo iterativo / Probabilístico",
    "description": "(Algoritmo incorporado mediante el Gran Intercambio Algorítmico de ADALGO. Este material fue investigado y elaborado por el autor identificado y se incorpora con su autorización, como evidencia de un intercambio de conocimientos.) Algoritmo que calcula la importancia relativa de páginas web mediante el análisis de los enlaces que reciben de otras páginas y la importancia de estas últimas. Asigna mayor relevancia a una página cuando recibe enlaces de otras páginas importantes.",
    "input": "Un grafo dirigido que representa las páginas y sus enlaces, un factor de amortiguamiento d y un criterio de convergencia.",
    "output": "Un valor PageRank para cada página, que representa su importancia relativa dentro de la red.",
    "timeComplexity": "O(t * (n + m)), donde t es el número de iteraciones, n el número de páginas y m el número de enlaces, utilizando listas de adyacencia.",
    "spaceComplexity": "O(n + m), utilizando listas de adyacencia para representar el grafo y vectores para almacenar los valores PageRank.",
    "stable": false,
    "steps": [
      "Representar las páginas web y sus enlaces mediante un grafo dirigido.",
      "Inicializar el valor PageRank de todas las páginas con la misma probabilidad.",
      "Para cada página, calcular su nuevo valor a partir de las páginas que tienen enlaces hacia ella.",
      "Aplicar el factor de amortiguamiento d, que representa la probabilidad de continuar navegando mediante los enlaces disponibles.",
      "Considerar la probabilidad restante de saltar aleatoriamente a cualquier página de la red.",
      "Repetir el cálculo para todas las páginas hasta que los valores prácticamente dejen de cambiar o se alcance el límite de iteraciones.",
      "Devolver los valores PageRank finales."
    ],
    "pseudocode": "INICIO\n  PARA cada pagina p:\n    PR[p] = 1 / n\n  REPETIR:\n    PARA cada pagina p:\n      nuevoPR[p] = (1 - d) / n\n      PARA cada pagina q que enlaza a p:\n        nuevoPR[p] += d * PR[q] / L(q)\n    error = diferencia(nuevoPR, PR)\n    PR = nuevoPR\n  HASTA error < tolerancia O alcanzar limite de iteraciones\n  RETORNAR PR\nFIN",
    "classIds": [],
    "sources": [
      "PageRank_infografico_v3.pdf",
      "https://youtu.be/D1zggTeEFel",
      "Page, L., Brin, S., Motwani, R., & Winograd, T. (1999). The PageRank Citation Ranking: Bringing Order to the Web."
    ]
  }
]