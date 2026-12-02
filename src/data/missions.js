import infografiaMission11 from "../assets/infografia-mision-11.png";
export const missions = [
  {
    id: "mission-02",
    code: "MS-002",
    title: "Misión #2",
    date: "",
    dateLabel: "",
    summary: "Práctica de complejidad y medición de tiempos de ejecución.",
    reflection: "23 agosto del 2026\n\nRealmente esta actividad me sirvió no solo para practicar mi comprensión de complejidades, sino también para desempolvar mi conocimiento. Noté que con clases pasadas no había practicado cosas básicas cómo crear un array y no había regresado a C++ desde mi clase de algoritmos y estructura de datos de 3ero. Aunque he de admitir que la misión llegó a ser pesada por partes, fue un “descongelamiento” express de mis habilidades básicas que estoy segura que me van a servir en este curso. Algo que me gustó volver a ver fue una prueba de tiempos de ejecución tan evidente. Cuando no generó códigos que se tomen el tiempo solos y me lo muestren es fácil pensar que mi computadora lo hace todo en el mismo tiempo porque lo hace en menos de medio segundo. Sin embargo, ver la cifra de los microsegundos variar tanto me recordó la importancia de cuidar el tiempo, pues ahora fueron máximo un millón de datos, pero en el futuro pueden ser miles de millones y ahí es donde la complejidad temporal hará su magia.",
    algorithmIds: []
  },
  {
    id: "mission-03",
    code: "MS-003",
    title: "Misión #3",
    date: "",
    dateLabel: "",
    summary: "Experimentación con Merge Sort y Quick Sort de dos y tres particiones.",
    reflection: "30 agosto del 2026\n\nEn esta misión trabajamos mucho con merge sort y quick sort. Aquí no pude solamente ver lo que ya habíamos platicado en clase (sobre como el quick sort tiene un caso peor muy feo), sino que también pude observar que pasa cuando se intentan usar 3 particiones en vez de 2 en ambos algoritmos. Para un caso “regular” donde los elementos están inicialmente muy desordenados, si son muchísimos los datos, la realidad es que tal vez si convenga usar un quick sort en 3 particiones. Sin embargo, si los datos están muy ordenados, el quick sort no es buena idea, ni en 2 ni en 3 particiones. En cuanto al merge sort, realmente la diferencia entre 2 y 3 particiones está a favor de las 2 particiones. En cualquier caso donde las 3 particiones ganen, la ganancia es tan poca a comparación del esfuerzo que realmente me cuesta encontrar un caso en el que valga la pena 100% usar alguno de estos algoritmos modificados. En fin, fue un buen experimento que me ayudó a entender un poco más los algoritmos y prestar atención a por qué fueron diseñados así.",
    algorithmIds: [
      "merge-sort",
      "quick-sort"
    ]
  },
  {
    id: "mission-04",
    code: "MS-004",
    title: "Misión #4",
    date: "",
    dateLabel: "",
    summary: "Búsqueda de una solución para el problema de llenado de cisternas.",
    reflection: "6 septiembre del 2026\n\nEn esta misión tuvimos la oportunidad de nosotros visualizar la solución al problema de llenado de cisternas desde cero nosotros mismos. La verdad es que la primera vez que leí el problema no encontré la solución (ni la segunda, ni la tercera). Pasé algunos días pensando en cuál podría ser la solución más adecuada pues tenía varias ideas. Sin embargo, no fue hasta que, con parte de mi gremio, nos metimos al recurso de canvas y obtuvimos una pista ahí mismo que empezaron a surgir ideas más atinadas. Yo había pensado ya en una idea que hiciera uso de búsqueda binaria pero le hacia falta una parte clave: hacer solo los calculos necesarios. Mientras que mi idea tenía en las bases buscar la altura en la cual se pudiera almacenar la cantidad de agua necesaria por medio de una búsqueda binaria, también hacia uso de muchas más operaciones de las necesarias. Sin embargo fue una de las bases necesarias para que llegara a la solución adecuada. Finalmente, he de decir que la parte más díficil fue esa: pensar en la solución. Pues al ya tenerla, la programación fue mucho más simple y solo necesitaría depurar errores sencillos.",
    algorithmIds: []
  },
  {
    id: "mission-06",
    code: "MS-006",
    title: "Misión #6",
    date: "",
    dateLabel: "",
    summary: "Aplicación del algoritmo de Floyd en aviación.",
    reflection: "4 octubre del 2026\n\nEn mi opinión, esta ha sido una de las misiones más divertidas de todo el curso. No sé si es porque pude ver una aplicación real del algoritmo de Floyd o porque el algoritmo ha sido uno de los que más he entendido, pero realmente me divertí construyendo la solución y viendo paso a paso cómo crecía. Además, me gusto que en los casos de prueba grandes, no solo podías comprobar que la respuesta que se diera fuera la correcta, sino que el resultado era más que un simple número: era un camino. Aprendí bastante, más especificamente de como reconstruir dicho camino, pero también me gustó finalmente implementar esas 4 famosas líneas de pseudocódigo y verlas funcionar.",
    algorithmIds: []
  },
  {
    id: "mission-07",
    code: "MS-007",
    title: "Misión #7",
    date: "",
    dateLabel: "",
    summary: "Triangulación con programación dinámica.",
    reflection: "11 octubre del 2026\n\nEsta misión fue un reto totalmente. Me acuerdo de haber leído el problema por primera vez y no saber ni por dónde empezar, pero poco a poco, y con las estrategias del profesor, contruí un camino para recorrer. Tenías que pensar en cómo dividir el problema y cómo ibas a explorar las opciones para construir la solución óptima. Claramente, no me salió a la primera, pero los problemas que me enfrentaba solo me mostraban caminos que no había considerado. Después de que implementé la solución me di cuenta de que no fue mi implementación favorita, pero que no era desconocida pues su estructura era demasiado parecida a algoritmos que hemos practicado en clase y que realmente no tenía nada que temer.",
    algorithmIds: []
  },
  {
    id: "mission-08",
    code: "MS-008",
    title: "Misión #8",
    date: "",
    dateLabel: "",
    summary: "Enseñanza del problema de la Subsecuencia Común Más Larga.",
    reflection: "24 octubre del 2026\n\nEsta misión me tomó un poquito más de tiempo porque distribuí las cargas en varios días. Sin embargo, me divertí haciendola porque el problema de la Subsecuencia Común Más Larga siento que es uno de esos problemas dónde puedes visualizar super fácil cómo funciona la programación dinámica y una vez que entendiste, es super fácil recordar. Me gustó no solo resolver un problema específico, sino tener que indagar y cuestionarme el porque de todo para poder explicarlo a otros. Al final creo que lo que más me ayudo fue los apoyos visuales y hacer una pequeña implementación en C++ que dejé en los créditos. Fue una buena experiencia donde no me sentí presionada a llegar a un objetivo super específico, pero donde si aprendí y me rete a cuestionar y entender más que solo repetir.",
    algorithmIds: []
  },
  {
    id: "mission-09",
    code: "MS-009",
    title: "Misión #9",
    date: "",
    dateLabel: "",
    summary: "Prim, Kruskal, Heap y Union-Find.",
    reflection: "12 noviembre del 2026\n\nEn esta misión no teníamos que programas todo desde cero. Más bien el profesor nos daba el código y era nuestro trabajo entenderlo y modificarlo. Para eso primero tuvimos que entender Heap y Union-Find. Con heap no tuve problema porque los había trabajado antes, pero con Union-Find si me costó un poquito más. Sin embargo, una vez que entendí cómo funcionaba, fue muy fácil modificar el código y adaptarlo a lo que necesitábamos. Me gustó mucho la misión porque no solo se trataba de programar, sino de entender y aplicar conceptos que ya habíamos visto en clase. Algo que si me costó más fueron las pruebas. Fueron bastantes e interpretarlas me costaba un poco más por ratos.",
    algorithmIds: ["prim", "kruskal"]
  },
  {
    id: "mission-10",
    code: "MS-010",
    title: "Misión #10",
    date: "",
    dateLabel: "",
    summary: "Problema de la mochila con Branch and Bound.",
    reflection: "21 noviembre del 2026\n\nEsta misión fue un reto para mi. Para empezar ya me sentía un poco cansada con la parte de branch and bound por la experiencia con la autoevaluación. Sin embargo, me gustó que tuve la oportunidad de seguir practicando. En particular ninguno de los códigos que prepare fueron muy difíciles de programar. Pero tuve muchisimos problemas con la cota porque era demasiado optimista y no me generaba muy buenas podas. Después de mucha práctica y de leer mucho sobre el tema, finalmente logré hacer una cota más realista y que me generara mejores podas. Me gustó mucho la misión porque me permitió practicar y mejorar mis habilidades en branch and bound, pero también me permitió aprender a ser más paciente y a no rendirme ante los problemas.",
    algorithmIds: ["mochila-bnb"]
  },
  {
    id: "mission-11",
    code: "MS-011",
    title: "Misión #11",
    date: "",
    dateLabel: "",
    summary: "Hill Climbing y Exploración de algoritmos adicionales.",
    reflection: "2 diciembre del 2026\n\nYo creo que el algoritmo que más me sorprendió fue el de Reservoir Sampling. Esto es debido a que me hizo cuestionarme realmente cómo algo que esta randomizado puede ser tan consistente. Es decir, si estoy randomizando un número para decidir si dejar un valor en la muestra o eliminarlo, está extraño que las probabilidades sean consistentes siempre.\nSin embargo, yo creo que el más valioso para mi carrera sería el de Page Rank pues tiene una aplicación bastante directa en la programación, más específicamente, en los buscadores. Aún así considero que los algoritmos tienen una forma increíble de incorporarse a varios problemas y me puedo topar con cualquiera en mi vida profesional intentando resolver algún problema.\nDescubrí que muchos algoritmos no son complicados de entender y cuya razón de ser no es demasiado específica. Es decir, los algoritmos que habíamos visto en clase tenían un problema específico que resolver. Mi algoritmo, por ejemplo, es bastante abierto a moldearse a la aplicación que necesites. Además, el algoritmo de Reservoir Sampling es cómo un algoritmo de apoyo y no muchas veces será el centro del problema.\nLo que más aprendí con enseñar un algoritmo es que no hay mejor manera de aprender que teniendo que enseñar. Esto es debido a que no me preguntaba simplemente el qué, el cuándo y el cómo. Sino que tenía que buscar la forma de simplificarlo y razonarlo para que lo pueda explicar en mis propias palabras. Es esta misma teoría que me hace pensar que estas otras estrategas hicieron lo mismo y, por lo tanto, la explicación que me llegó era clara, conscisa y representada de una forma que cualquiera pueda entender, especialmente considerando que estamos en el mismo nivel educativo y, por lo tanto, tenemos contextos académicos similares.",
    algorithmIds: ["hill-climbing"],
    resources: {
        video: {
            type: "youtube",
            url: "https://www.youtube.com/embed/1nzZEJhW2rg",
            title: "Video explicativo"
        },
        infographic: {
          url: infografiaMission11,
          title: "Infografía de la misión"
      }
    }
  }
];
