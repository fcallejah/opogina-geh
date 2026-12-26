// Una ficha por práctica: los documentos que cayeron juntos van en la misma ficha.
const practicas = [
  {
    id: "cl-2026-t12-historia", examen: "cl-2026-t12", parte: "Ejercicio 1 de 3", disciplina: "Historia",
    titulo: "Los republicanos españoles de Mauthausen",
    apartados: [
      "A. Clasifique el documento 1 (texto) y el documento 2 atendiendo a su naturaleza, autoría, tema y contexto histórico.",
      "B. Analice el contenido del texto poniéndolo en relación con los documentos 2 y 3.",
      "C. Elabore un comentario en el que relacione el texto con todos los documentos (1 a 5), explicando el fenómeno histórico reflejado y estableciendo una valoración crítica sobre la memoria democrática como herramienta institucional y educativa."
    ],
    documentos: [
      {
        tipo: "Texto", texto: "Fragmento sobre los 6.000 «españoles rojos» de Mauthausen.",
        solucion: "Discurso de August Eigruber, gobernador nazi de Oberdonau, junio de 1941.",
        enlaces: [["Deportados.es", "https://deportados.es/culpables-stalin"]]
      },
      { tipo: "Documento de archivo", texto: "Tabla con los distintivos de los prisioneros de los campos nazis (perspectives.ushmm.org)." },
      { tipo: "Fotografía", texto: "Refugiados ante un «Bureau d’accueil» francés (Arxiu Nacional de Catalunya)." },
      { tipo: "Prensa", texto: "Noticia del homenaje a los españoles de Mauthausen en el 80.º aniversario de la liberación del campo (RTVE.es)." },
      { tipo: "Fotografía", texto: "Placa metálica incrustada en una acera.", solucion: "Stolperstein o «piedra de tropiezo», en memoria de una víctima del nazismo." }
    ]
  },
  {
    id: "cl-2026-t12-geografia", examen: "cl-2026-t12", parte: "Ejercicio 2 de 3", disciplina: "Geografía",
    titulo: "Envejecimiento, despoblación e incendios forestales",
    apartados: [
      "A. Identifique, clasifique y contextualice críticamente el documento 1, atendiendo a su naturaleza, temática y escala de análisis.",
      "B. Analice de manera comparada la información aportada por los documentos 3 y 4. Establezca la relación entre los fenómenos reflejados y el cambio climático. Analice la vegetación que se observa y la evolución del paisaje natural.",
      "C. Elabore un comentario integrado, a partir de todos los documentos (1 a 5), sobre la problemática territorial planteada. Proponga medidas concretas y fundamentadas que contribuyan a la mitigación de la problemática."
    ],
    documentos: [
      { tipo: "Mapa", texto: "Índice de envejecimiento por provincias en 1975 y 2025 (INE)." },
      { tipo: "Gráfico", texto: "Pirámide de población de la provincia de Zamora en 2025, comparada con la nacional (INE)." },
      { tipo: "Mapa", texto: "Localización de los grandes incendios forestales en España en 2025 (MITECO)." },
      { tipo: "Fotografía", texto: "Incendio de Puercas, en Zamora (ICAL)." },
      { tipo: "Fotografía", texto: "Manifestación con el lema «Zamora: aquí no queda nadie más. Somos los que quedamos» (Zamora10)." }
    ]
  },
  {
    id: "cl-2026-t12-arte", examen: "cl-2026-t12", parte: "Ejercicio 3 de 3", disciplina: "Historia del Arte",
    titulo: "Tres obras con calaveras",
    apartados: [
      "A. Identifique y catalogue las tres obras indicando autor, cronología, estilo artístico y contexto histórico.",
      "B. Analice formalmente cada una de las tres obras propuestas, indicando su temática, significado, simbolismo, técnica y valores plásticos.",
      "C. Realice un análisis comparativo de las tres obras, estableciendo relaciones entre su tema, el estilo artístico, el contexto histórico, la personalidad de los autores y la función de cada una."
    ],
    documentos: [
      {
        tipo: "Pintura", imagen: "assets/practicas/cl-2026-t12-arte-1.jpg", ancho: 754, alto: 1000,
        alt: "Esqueleto de medio cuerpo con un cigarrillo encendido entre los dientes",
        solucion: "Vincent van Gogh, Calavera con un cigarrillo encendido, 1885-1886. Museo Van Gogh, Ámsterdam.", credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Vincent_van_Gogh_-_Head_of_a_skeleton_with_a_burning_cigarette_-_Google_Art_Project.jpg"]]
      },
      {
        tipo: "Pintura", imagen: "assets/practicas/cl-2026-t12-arte-2.jpg", ancho: 1000, alto: 799,
        alt: "Varias calaveras amontonadas",
        solucion: "Paul Cézanne, Pirámide de calaveras, hacia 1901. Colección particular.", credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Paul_C%C3%A9zanne,_Pyramid_of_Skulls,_c._1901.jpg"]]
      },
      {
        tipo: "Pintura", imagen: "assets/practicas/cl-2026-t12-arte-3.jpg", ancho: 988, alto: 1000,
        alt: "Esqueleto que apaga una vela sobre un montón de libros, ropajes y objetos de poder",
        solucion: "Juan de Valdés Leal, In ictu oculi, 1670-1672. Hospital de la Caridad, Sevilla.", credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Valdes_Leal_-_In_Ictu_Oculi.jpg"]]
      }
    ]
  },
  {
    id: "cl-2026-fm-historia", examen: "cl-2026-fm", parte: "Ejercicio 1 de 3", disciplina: "Historia",
    titulo: "El debate sobre la conquista de América",
    apartados: [
      "A. Clasifique el texto 1 indicando su naturaleza, tema, autor y contexto histórico.",
      "B. Analice el contenido del texto 1 poniéndolo en relación con las imágenes 1 y 2.",
      "C. Elabore un comentario en el que relacione los textos propuestos (1 y 2), la evolución del conflicto en su contexto histórico y una valoración crítica sobre su proyección en el presente."
    ],
    documentos: [
      {
        nombre: "Texto 1", tipo: "Texto", texto: "Fragmento de un sermón sobre el trato a los indios.",
        solucion: "Sermón de fray Antón Montesino en La Española (1511), recogido por Bartolomé de las Casas en la Historia de las Indias."
      },
      { nombre: "Imagen 1", tipo: "Grabado", texto: "Un hombre atado a un poste en llamas, rodeado de soldados." },
      {
        nombre: "Imagen 2", tipo: "Ilustración", texto: "Enfermos tendidos en esteras.",
        solucion: "Enfermos de viruela en el Códice Florentino, libro XII (siglo XVI)."
      },
      {
        nombre: "Texto 2", tipo: "Texto", texto: "Fragmento que defiende la guerra de conquista.",
        solucion: "Juan Ginés de Sepúlveda, Demócrates segundo o De las justas causas de la guerra contra los indios (década de 1540)."
      }
    ]
  },
  {
    id: "cl-2026-fm-geografia", examen: "cl-2026-fm", parte: "Ejercicio 2 de 3", disciplina: "Geografía",
    titulo: "Gota fría, inundaciones y ocupación del territorio",
    apartados: [
      "A. Identifique, clasifique y contextualice críticamente los documentos 1 y 3 atendiendo a su naturaleza temática y escala de análisis.",
      "B. Analice el episodio meteorológico representado en los documentos 1 y 2 explicando sus características, causas y consecuencias principales. Establezca la relación entre el episodio meteorológico, el cambio climático y la ocupación urbanística del territorio.",
      "C. Elabore un comentario integrado, a partir de todos los documentos (1 a 4) sobre la problemática territorial planteada. Proponga medidas concretas y fundamentadas que contribuyan a la mitigación de la problemática."
    ],
    documentos: [
      { tipo: "Mapa", texto: "Situación atmosférica en superficie el 11 de septiembre de 2019 (Atlas Nacional de España)." },
      { tipo: "Mapa", texto: "Situación atmosférica en altura, a 500 hPa, el 11 de septiembre de 2019 (Atlas Nacional de España)." },
      { tipo: "Mapa", texto: "Zonas inundables con alta probabilidad de origen fluvial, T = 10 años (MITECO)." },
      { tipo: "Imagen de satélite", texto: "Una misma zona urbana en dos momentos (Maxar)." }
    ]
  },
  {
    id: "cl-2026-fm-arte", examen: "cl-2026-fm", parte: "Ejercicio 3 de 3", disciplina: "Historia del Arte",
    titulo: "Tres versiones de un mismo tema bíblico",
    apartados: [
      "A. Identifique y catalogue las obras indicando autor, cronología, estilo artístico y contexto histórico.",
      "B. Analice formalmente cada una de las tres obras propuestas, indicando su temática, significado, simbolismo, técnica y valores plásticos.",
      "C. Realice un análisis comparativo de las obras propuestas, estableciendo relaciones entre su tema, el estilo artístico, el contexto histórico, la personalidad de los autores y la función de cada una."
    ],
    documentos: [
      {
        tipo: "Pintura", imagen: "assets/practicas/cl-2026-fm-arte-1.jpg", ancho: 823, alto: 1000,
        alt: "Dos mujeres sujetan y degüellan a un hombre tendido en una cama",
        solucion: "Artemisia Gentileschi, Judit decapitando a Holofernes, hacia 1620. Galería de los Uffizi, Florencia.", credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Judit_decapitando_a_Holofernes,_por_Artemisia_Gentileschi.jpg"]]
      },
      {
        tipo: "Pintura", imagen: "assets/practicas/cl-2026-fm-arte-2.jpg", ancho: 491, alto: 1000,
        alt: "Mujer de medio cuerpo sobre un fondo dorado",
        solucion: "Gustav Klimt, Judit I, 1901. Österreichische Galerie Belvedere, Viena.", credito: "Dominio público. En el examen aparece con su marco.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Judith_1_(cropped).jpg"]]
      },
      {
        tipo: "Pintura", imagen: "assets/practicas/cl-2026-fm-arte-3.jpg", ancho: 554, alto: 1000,
        alt: "Mujer con un cuchillo en alto junto a otra figura, en la oscuridad",
        solucion: "Francisco de Goya, Judit y Holofernes, 1820-1823. Museo del Prado, Madrid.", credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Judith_y_Holofernes_(Goya).jpg"]]
      }
    ]
  },
  {
    id: "cl-2026-t5-historia", examen: "cl-2026-t5", parte: "Ejercicio 1 de 3", disciplina: "Historia",
    titulo: "Un fuero de la Extremadura castellana",
    apartados: [
      "A. Clasifique el documento 1 atendiendo a su naturaleza, autoría, tema y contexto histórico.",
      "B. Analice el contenido del texto poniéndolo en relación con el documento 2.",
      "C. Elabore un comentario en el que relacione de forma coherente todos los documentos (1 a 3), explicando el fenómeno histórico reflejado, su evolución y las huellas que pueden reconocerse en la actualidad desde el punto de vista institucional, territorial y patrimonial."
    ],
    documentos: [
      {
        tipo: "Texto", texto: "Fragmentos de un fuero confirmado por el rey Alfonso y la reina Inés. El examen oculta el nombre de la villa.",
        solucion: "Fuero de Sepúlveda, confirmado por Alfonso VI en 1076."
      },
      { tipo: "Mapa", texto: "Concejos de villa y tierra y señoríos entre el Duero y el Tajo (J. M.ª Monsalvo Antón)." },
      { tipo: "Fotografía", texto: "Galería porticada." }
    ]
  },
  {
    id: "cl-2026-t5-geografia", examen: "cl-2026-t5", parte: "Ejercicio 2 de 3", disciplina: "Geografía",
    titulo: "El clima de España, hoy y a finales de siglo",
    apartados: [
      "A. Identifique, clasifique y contextualice críticamente el documento 1, atendiendo a su naturaleza, temática y escala de análisis.",
      "B. Analice de manera comparada la información aportada por los documentos 1 y 2. Establezca la relación entre los fenómenos reflejados y el cambio climático.",
      "C. Elabore un comentario integrado, a partir de los documentos, sobre la problemática territorial planteada y su efecto en el paisaje. Proponga medidas concretas y fundamentadas que contribuyan a la mitigación de la problemática."
    ],
    documentos: [
      { tipo: "Mapa", texto: "Clasificación de Köppen, 1980-2016 (El Orden Mundial)." },
      { tipo: "Mapa", texto: "Clasificación climática de Köppen, 2071-2100, con la proyección más extrema, RCP 8.5 (El Orden Mundial)." }
    ]
  },
  {
    id: "cl-2026-t5-arte", examen: "cl-2026-t5", parte: "Ejercicio 3 de 3", disciplina: "Historia del Arte",
    titulo: "Tres figuras que gritan",
    apartados: [
      "A. Identifique y catalogue las tres obras indicando autor, cronología, estilo artístico y contexto histórico.",
      "B. Analice formalmente cada una de las tres obras propuestas, indicando su temática, significado, simbolismo, técnica y valores plásticos.",
      "C. Realice un análisis comparativo de las tres obras, estableciendo relaciones entre su tema, el estilo artístico, el contexto histórico, la personalidad de los autores y la función de cada una."
    ],
    documentos: [
      {
        tipo: "Escultura", imagen: "assets/practicas/cl-2026-t5-arte-1.jpg", ancho: 544, alto: 1000,
        alt: "Busto de mármol de un hombre que grita",
        solucion: "Gian Lorenzo Bernini, Alma condenada, hacia 1619. Embajada de España ante la Santa Sede, Roma.",
        credito: "Foto de Sailko; no es la misma toma del examen.",
        enlaces: [
          ["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Gianlorenzo_bernini,_anima_dannata,_1619_ca._(roma,_palazzo_di_spagna)_03.jpg"],
          ["CC BY 3.0", "https://creativecommons.org/licenses/by/3.0/deed.es"]
        ]
      },
      {
        tipo: "Pintura", texto: "Obra con derechos de autor: se ve en el examen.",
        solucion: "Francis Bacon, Estudio según el retrato del papa Inocencio X de Velázquez, 1953. Des Moines Art Center.",
        enlaces: [["Ver la obra en Flickr", "https://www.flickr.com/photos/artequinvina/9314481329/"]]
      },
      {
        tipo: "Pintura", imagen: "assets/practicas/cl-2026-t5-arte-3.jpg", ancho: 806, alto: 1000,
        alt: "Figura con las manos en la cara sobre un puente, bajo un cielo rojizo",
        solucion: "Edvard Munch, El grito, 1893. Museo Nacional, Oslo.", credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Edvard_Munch,_1893,_The_Scream,_oil,_tempera_and_pastel_on_cardboard,_91_x_73_cm,_National_Gallery_of_Norway.jpg"]]
      }
    ]
  },
  {
    id: "ga-2026-a-geografia", examen: "ga-2026-a", parte: "Opción A", disciplina: "Geografía",
    titulo: "Un mismo lugar visto desde el espacio en dos fechas",
    apartados: ["Análisis y comentario del siguiente documento geográfico. Comentario del documento: hasta 9 puntos; valoración general: hasta 1 punto."],
    documentos: [
      {
        tipo: "Imagen de satélite", imagen: "assets/practicas/ga-2026-a-geografia-1.jpg", ancho: 1024, alto: 870,
        alt: "Dos imágenes de satélite de un mismo territorio, una junto a otra",
        solucion: "El mar de Aral en 1989 (izquierda) y en 2014 (derecha).", credito: "NASA; montaje de Producercunningham. Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:AralSea1989_2014.jpg"]]
      }
    ]
  },
  {
    id: "ga-2026-a-historia", examen: "ga-2026-a", parte: "Opción A", disciplina: "Historia",
    titulo: "Navegación y pesca en el río Muni",
    apartados: ["Análisis y comentario del siguiente documento histórico. Comentario del documento: hasta 9 puntos; valoración general: hasta 1 punto."],
    lectura: [
      "«Los buques franceses disfrutarán, para la entrada por mar en el río Muni, en las aguas territoriales españolas, de todas las facilidades que tengan los buques españoles. En concepto de reciprocidad, los buques españoles serán objeto del mismo trato en aguas territoriales francesas.",
      "La navegación y la pesca serán libres para los súbditos españoles en los ríos Muni y Utamboni.",
      "La policía de la navegación y de la pesca en estos ríos, en las aguas territoriales españolas y francesas, en las inmediaciones de la entrada del río Muni, así como las demás cuestiones relativas a las relaciones entre fronterizos, las disposiciones concernientes al alumbrado, valisaje [sic], arreglo y aprovechamiento de las aguas, serán objeto de Convenios entre los dos Gobiernos.»"
    ],
    documentos: [
      {
        tipo: "Texto", texto: "Tres disposiciones sobre la navegación y la pesca en el río Muni.",
        solucion: "Convenio de 1900 entre España y Francia para delimitar sus posesiones en la costa del Sáhara y en el golfo de Guinea."
      }
    ]
  },
  {
    id: "ga-2026-a-arte", examen: "ga-2026-a", parte: "Opción A", disciplina: "Historia del Arte",
    titulo: "Dos pinturas murales de una misma estancia",
    apartados: [
      "Identificación y clasificación de la imagen 1 (hasta 1 punto).",
      "Encuadre en su contexto histórico, cultural y artístico (hasta 3 puntos).",
      "Análisis y comentario estilístico de ambas imágenes (hasta 5 puntos).",
      "Valoración general (hasta 1 punto)."
    ],
    documentos: [
      {
        nombre: "Imagen 1", tipo: "Pintura", imagen: "assets/practicas/ga-2026-a-arte-1.jpg", ancho: 1100, alto: 579,
        alt: "Bóveda pintada con una abertura fingida al cielo a la que se asoman varias figuras",
        solucion: "Andrea Mantegna, óculo de la Cámara de los Esposos, 1465-1474. Palacio Ducal, Mantua.",
        credito: "Foto de Sailko, girada y recortada; no es la misma toma del examen.",
        enlaces: [
          ["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Andrea_mantegna,_camera_degli_sposi,_1465-74,_volta,_02.jpg"],
          ["CC BY 3.0", "https://creativecommons.org/licenses/by/3.0/deed.es"]
        ]
      },
      {
        nombre: "Imagen 2", tipo: "Pintura", imagen: "assets/practicas/ga-2026-a-arte-2.jpg", ancho: 933, alto: 749,
        alt: "Grupo de personajes de una corte retratados en un muro",
        solucion: "Andrea Mantegna, la corte de los Gonzaga, Cámara de los Esposos, 1465-1474. Palacio Ducal, Mantua.", credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Camera_picta,_la_corte_02.jpg"]]
      }
    ]
  },
  {
    id: "ga-2026-b-geografia", examen: "ga-2026-b", parte: "Opción B", disciplina: "Geografía",
    titulo: "Un mapa temático del mundo",
    apartados: ["Análisis y comentario del siguiente documento geográfico."],
    documentos: [
      {
        tipo: "Mapa", imagen: "assets/practicas/ga-2026-b-geografia-1.png", ancho: 1301, alto: 922,
        alt: "Mapa del mundo que distingue un centro, una periferia y varios núcleos",
        solucion: "«Centro y periferia. Sistema-mundo», de Abel Gil Lobo (2017).", credito: "Se reproduce sin cambios; en la foto del examen no se ven el título ni los topónimos.",
        enlaces: [
          ["El Orden Mundial", "https://elordenmundial.com/mapas-y-graficos/la-teoria-del-centro-periferia/"],
          ["CC BY-NC-ND 2.5 ES", "https://creativecommons.org/licenses/by-nc-nd/2.5/es/"]
        ]
      }
    ]
  },
  {
    id: "ga-2026-b-historia", examen: "ga-2026-b", parte: "Opción B", disciplina: "Historia",
    titulo: "Elogio de un régimen político",
    apartados: ["Análisis y comentario del siguiente documento histórico. Comentario del documento: hasta 9 puntos; valoración general: hasta 1 punto."],
    lectura: [
      "«[...] Antes de pasar a la alabanza de los caídos, describiré primero los principios que nos han llevado a esta posición de poder y las instituciones y las costumbres que nos han hecho grandes. [...] Tenemos un régimen político que no envidia las leyes de nuestros vecinos, pues más bien somos ejemplo para alguno que imitadores de los demás. Se le da el nombre de democracia porque sirve a los intereses de la mayoría y no de unos pocos, pero según las leyes en los litigios privados todos tienen los mismos derechos. En cuanto a la posición, cuando alguien goza de buena reputación el Estado le valora más por sus méritos que porque le toque el turno, y tampoco la pobreza, pese al descrédito que comporta, es óbice para que uno haga bien a su ciudad. [...]»"
    ],
    documentos: [
      {
        tipo: "Texto", texto: "Fragmento de un discurso en honor de los caídos.",
        solucion: "Discurso fúnebre de Pericles, en la Historia de la guerra del Peloponeso de Tucídides (libro II)."
      }
    ]
  },
  {
    id: "ga-2026-b-arte", examen: "ga-2026-b", parte: "Opción B", disciplina: "Historia del Arte",
    titulo: "Un edificio del siglo XX",
    apartados: [
      "Identificación y clasificación de la imagen (hasta 1 punto).",
      "Encuadre en su contexto histórico, cultural y artístico (hasta 3 puntos).",
      "Análisis y comentario estilístico de la imagen (hasta 5 puntos).",
      "Valoración general (hasta 1 punto)."
    ],
    documentos: [
      {
        tipo: "Arquitectura", imagen: "assets/practicas/ga-2026-b-arte-1.jpg", ancho: 1200, alto: 737,
        alt: "Edificio con un gran volumen amarillo en voladizo sobre muros de hormigón",
        solucion: "Centro de Cálculo y Servicios de Caixa Galicia, de Andrés Fernández-Albalat Lois, 1979-1983. Polígono de Pocomaco, A Coruña.", credito: "Fotografía del archivo de Andrés Fernández-Albalat, reproducida con permiso; luz y color restaurados.",
        comentario: [
          "Entonces: la foto muestra el edificio en su estado original, en los años ochenta. Se construyó en dos etapas entre 1979 y 1983. Destaca el contraste entre el basamento de hormigón visto y el volumen cerrado del centro de cálculo, revestido con paneles de poliéster reforzado con fibra de vidrio y aristas curvas. A su lado se añadió un cuerpo acristalado.",
          "Ahora: no debe describirse como si siguiera igual. En 2021 ya se consideraba muy alterado y en abril de 2026 Abanca, su propietaria, inauguró otra reforma, que reorganizó 1.600 m² de interior en espacios abiertos y amplió la capacidad un 20 %. Las fuentes consultadas no detallan qué cambió en las fachadas.",
          "En el comentario: analiza el proyecto original que se ve en la imagen y usa las reformas en la valoración general, para hablar de la fragilidad del patrimonio industrial y terciario reciente."
        ],
        enlaces: [["Ficha en Arquitectura de Galicia", "https://www.arquitectura.gal/obra/centro-de-calculo-e-servizos-de-caixa-galicia"], ["La foto del examen, en el archivo del arquitecto", "https://fernandezalbalat.archivosarquitectos.com/es/original/project/1"],
          ["Historia del edificio (Quincemil, 2021)", "https://www.elespanol.com/quincemil/cultura/conoce-tu-ciudad/20210929/centro-calculo-abanca-coruna-postmodernidad-pocomaco/615690326_0.html"],
          ["La reforma de 2026 (Abanca)", "https://comunicacion.abanca.com/es/noticias/abanca-transforma-el-edificio-de-su-principal-centro-de-datos-en-un-espacio-mas-funcional-eficiente-y-sostenible/"]]
      }
    ]
  },
  {
    id: "md-2018-historia", examen: "md-2018", parte: "Práctico de Historia", disciplina: "Historia",
    titulo: "Un discurso sobre la guerra y la no intervención",
    apartados: ["Realice un comentario del documento histórico que a continuación se expone."],
    documentos: [
      {
        tipo: "Texto", texto: "Fragmentos de un discurso sobre la política de no intervención y el final de la guerra de España. El texto completo está en el PDF.",
        solucion: "Manuel Azaña, discurso «Paz, piedad y perdón», Ayuntamiento de Barcelona, 18 de julio de 1938."
      }
    ]
  },
  {
    id: "md-2018-arte", examen: "md-2018", parte: "Práctico de Historia del Arte", disciplina: "Historia del Arte",
    titulo: "Una escena funeraria ante un paisaje",
    apartados: ["Comenta la imagen atendiendo a su autor, cronología, contexto, así como sus aspectos formales, estilísticos y técnicos y su posible influencia y proyección."],
    documentos: [
      {
        tipo: "Pintura", imagen: "assets/practicas/md-2018-arte-1.jpg", ancho: 792, alto: 1000,
        alt: "Grupo de figuras con túnicas en torno a un lecho, ante una ventana abierta a un paisaje con agua",
        solucion: "Andrea Mantegna, El tránsito de la Virgen, hacia 1462. Museo Nacional del Prado, Madrid.", credito: "Dominio público; imagen tomada del examen.",
        enlaces: [["Ficha del Museo del Prado", "https://www.museodelprado.es/en/the-collection/art-work/the-death-of-the-virgin/6ebfe544-41dd-44ac-a217-d7ba24fc0d48"]]
      }
    ]
  },
  {
    id: "md-2018-geografia", examen: "md-2018", parte: "Práctico de Geografía", disciplina: "Geografía",
    titulo: "Flechas sobre el mapa de España",
    apartados: ["Comente la siguiente imagen."],
    documentos: [
      {
        tipo: "Mapa", imagen: "assets/practicas/md-2018-geografia-1.svg", ancho: 1340, alto: 985,
        alt: "Mapa de España por comunidades autónomas con flechas de doble punta y distinto grosor entre territorios",
        solucion: "Mapa de flujos de España peninsular. Destacan los ejes mediterráneo y del Ebro, la conexión de Madrid con Andalucía y el eje cantábrico.",
        credito: "Redibujo vectorial propio del mapa del examen; la posición y el grosor de las flechas son aproximados. Base: Spain SVG Map, de amCharts, CC BY 4.0, modificada.",
        comentario: ["El examen no da título, leyenda, fuente ni fecha. Por su trazado parece representar flujos de transporte interior, pero no está confirmado: conviene decirlo en el comentario y justificar la interpretación."],
        enlaces: [["Mapa base", "https://www.amcharts.com/svg-maps/spain/"], ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/deed.es"]]
      }
    ]
  }
];
