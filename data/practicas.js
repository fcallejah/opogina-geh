// Una ficha por práctica: los documentos que cayeron juntos van en la misma ficha.
const practicas = [
  {
    id: "cl-2026-t12-historia",
    examen: "cl-2026-t12",
    parte: "Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Los republicanos españoles de Mauthausen",
    apartados: [
      "A. Clasifique el documento 1 (texto) y el documento 2 atendiendo a su naturaleza, autoría, tema y contexto histórico.",
      "B. Analice el contenido del texto poniéndolo en relación con los documentos 2 y 3.",
      "C. Elabore un comentario en el que relacione el texto con todos los documentos (1 a 5), explicando el fenómeno histórico reflejado y estableciendo una valoración crítica sobre la memoria democrática como herramienta institucional y educativa."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Fragmento sobre los 6000 «españoles rojos» de Mauthausen.",
        lectura: [
          "Preguntad en Mauthausen, junto al Danubio: allí hay un gran campo de concentración. Hay 6.000 españoles rojos, esos revolucionarios españoles que se levantaron contra el fascista, Franco, y lucharon contra España por una España soviética. Ese era su eslogan. Eran dirigidos por generales de la Rusia soviética, oficiales de la Rusia soviética y lucharon con armas de la Rusia soviética. Y cuando España quedó derrotada y Franco venció, se exiliaron a Francia, y cuando ocupamos Francia el año pasado, el señor Pétain nos dio a esos 6.000 españoles rojos y declaró: “No los necesito, no los quiero”. Ofrecimos estos 6.000 españoles al jefe del estado Franco, el caudillo español. Rehusó y declaró que nunca admitiría a esos españoles rojos que lucharon por una España soviética. Entonces ofrecimos los 6.000 españoles rojos a Stalin y a la Rusia soviética, porque son luchadores por una revolución mundial, y el señor Stalin con su Komintern no los aceptó. Ahora están establecidos en Mauthausen estos 6.000 combatientes rojos, trabajadores –trabajadores de fábrica–; allí están para siempre. Al final no podemos iniciar una colonia española. No podemos asentarlos en ninguna parte. ¿Qué se supone que debemos hacer?"
        ],
        solucion: "Discurso de August Eigruber, gobernador nazi de Oberdonau, junio de 1941.",
        enlaces: [["Deportados.es", "https://deportados.es/culpables-stalin"]]
      },
      {
        tipo: "Documento de archivo",
        imagen: "assets/practicas/cl-2026-t12-historia-2.jpg",
        ancho: 693,
        alto: 976,
        alt: "Tabla de triángulos de colores con los distintivos de los prisioneros",
        pie: "Tabla con los distintivos de los prisioneros de los campos nazis (perspectives.ushmm.org).",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2026-t12-historia-3.jpg",
        ancho: 940,
        alto: 631,
        alt: "Multitud de refugiados con equipaje ante una oficina francesa de acogida",
        pie: "Refugiados ante un «Bureau d’accueil» francés (Arxiu Nacional de Catalunya).",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Prensa",
        imagen: "assets/practicas/cl-2026-t12-historia-4.jpg",
        ancho: 956,
        alto: 799,
        alt: "Captura de una noticia de RTVE sobre el homenaje en Mauthausen",
        pie: "Noticia del homenaje a los españoles de Mauthausen en el 80.º aniversario de la liberación del campo (RTVE.es).",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2026-t12-historia-5.jpg",
        ancho: 607,
        alto: 1281,
        alt: "Placa de latón incrustada en el pavimento de una calle",
        pie: "Placa metálica incrustada en una acera.",
        solucion: "_Stolperstein_ o «piedra de tropiezo», en memoria de una víctima del nazismo.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cl-2026-t12-geografia",
    examen: "cl-2026-t12",
    parte: "Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Envejecimiento, despoblación e incendios forestales",
    apartados: [
      "A. Identifique, clasifique y contextualice críticamente el documento 1, atendiendo a su naturaleza, temática y escala de análisis.",
      "B. Analice de manera comparada la información aportada por los documentos 3 y 4. Establezca la relación entre los fenómenos reflejados y el cambio climático. Analice la vegetación que se observa y la evolución del paisaje natural.",
      "C. Elabore un comentario integrado, a partir de todos los documentos (1 a 5), sobre la problemática territorial planteada. Proponga medidas concretas y fundamentadas que contribuyan a la mitigación de la problemática."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2026-t12-geografia-1.jpg",
        ancho: 1300,
        alto: 442,
        alt: "Dos mapas provinciales de España con el índice de envejecimiento en 1975 y 2025",
        pie: "Índice de envejecimiento por provincias en 1975 y 2025 (INE).",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/cl-2026-t12-geografia-2.jpg",
        ancho: 1230,
        alto: 672,
        alt: "Pirámide de población de Zamora con la silueta nacional superpuesta",
        pie: "Pirámide de población de la provincia de Zamora en 2025, comparada con la nacional (INE).",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2026-t12-geografia-3.jpg",
        ancho: 918,
        alto: 630,
        alt: "Mapa de España con los grandes incendios forestales de 2025, concentrados en el noroeste",
        pie: "Localización de los grandes incendios forestales en España en 2025 (MITECO).",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2026-t12-geografia-4.jpg",
        ancho: 912,
        alto: 639,
        alt: "Llamas altas sobre el matorral y una persona del operativo",
        pie: "Incendio de Puercas, en Zamora (ICAL).",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2026-t12-geografia-5.jpg",
        ancho: 854,
        alto: 646,
        alt: "Cabecera de una manifestación con una pancarta sobre Zamora",
        pie: "Manifestación con el lema «Zamora: aquí no queda nadie más. Somos los que quedamos» (Zamora10).",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cl-2026-t12-arte",
    examen: "cl-2026-t12",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Tres obras con calaveras",
    apartados: [
      "A. Identifique y catalogue las tres obras indicando autor, cronología, estilo artístico y contexto histórico.",
      "B. Analice formalmente cada una de las tres obras propuestas, indicando su temática, significado, simbolismo, técnica y valores plásticos.",
      "C. Realice un análisis comparativo de las tres obras, estableciendo relaciones entre su tema, el estilo artístico, el contexto histórico, la personalidad de los autores y la función de cada una."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2026-t12-arte-1.jpg",
        ancho: 754,
        alto: 1000,
        alt: "Esqueleto de medio cuerpo con un cigarrillo encendido entre los dientes",
        solucion: "Vincent van Gogh, _Calavera con un cigarrillo encendido_, 1885-1886. Museo Van Gogh, Ámsterdam.",
        credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Vincent_van_Gogh_-_Head_of_a_skeleton_with_a_burning_cigarette_-_Google_Art_Project.jpg"]]
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2026-t12-arte-2.jpg",
        ancho: 1000,
        alto: 799,
        alt: "Varias calaveras amontonadas",
        solucion: "Paul Cézanne, _Pirámide de calaveras_, hacia 1901. Colección particular.",
        credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Paul_C%C3%A9zanne,_Pyramid_of_Skulls,_c._1901.jpg"]]
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2026-t12-arte-3.jpg",
        ancho: 988,
        alto: 1000,
        alt: "Esqueleto que apaga una vela sobre un montón de libros, ropajes y objetos de poder",
        solucion: "Juan de Valdés Leal, _In ictu oculi_, 1670-1672. Hospital de la Caridad, Sevilla.",
        credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Valdes_Leal_-_In_Ictu_Oculi.jpg"]]
      }
    ]
  },
  {
    id: "cl-2026-fm-historia",
    examen: "cl-2026-fm",
    parte: "Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "El debate sobre la conquista de América",
    apartados: [
      "A. Clasifique el texto 1 indicando su naturaleza, tema, autor y contexto histórico.",
      "B. Analice el contenido del texto 1 poniéndolo en relación con las imágenes 1 y 2.",
      "C. Elabore un comentario en el que relacione los textos propuestos (1 y 2), la evolución del conflicto en su contexto histórico y una valoración crítica sobre su proyección en el presente."
    ],
    documentos: [
      {
        nombre: "Texto 1",
        tipo: "Texto",
        texto: "Fragmento de un sermón sobre el trato a los indios.",
        lectura: [
          "Llegado el domingo y la hora de predicar, subió en el púlpito el susodicho padre fray Antón Montesino y tomó por tema y fundamento de su sermón, que ya llevaba escripto y firmado de los demás: Ego vox clamantis in deserto. Hecha su introducción y dicho algo de lo que tocaba a la materia del tiempo del Adviento, comenzó a encarecer la esterilidad del desierto de las consciencias de los españoles desta isla y la ceguedad en que vivían; con cuánto peligro andaban de su condenación no advirtiendo los pecados gravísimos en que con tanta insensibilidad estaban continuamente zambullidos y en ellos morían. Luego torna sobre su tema, diciendo así: Para os los dar a cognoscer me he sobido aquí, yo que soy voz de Cristo en el desierto desta isla; y, por tanto, conviene que con atención, no cualquiera sino con todo vuestro corazón y con todos vuestros sentidos, la oigáis; la cual os será la más nueva que nunca oísteis, la más áspera y dura y más espantable y peligrosa que jamás no pensasteis oír. […]",
          "Esta voz (dixo él) os dice que todos estáis en pecado mortal y en él vivís y morís por la crueldad y tiranía que usáis con estas inocentes gentes. Decid, ¿con qué derecho y con qué justicia tenéis en tan cruel y horrible servidumbre aquestos indios? ¿Con qué auctoridad habéis hecho tan detestables guerras a estas gentes que estaban en sus tierras mansas y pacíficas, donde tan infinitas dellas, con muerte y estragos nunca oídos habéis consumido? ¿Cómo los tenéis tan opresos y fatigados, sin dalles de comer ni curallos en sus enfermedades en que, de los excesivos trabajos que les dais, incurren y se os mueren y, por mejor decir, los matáis por sacar y adquirir oro cada día? ¿Y qué cuidado tenéis de quien los doctrine y cognozcan a su Dios y criador, sean baptizados, oigan misa, guarden las fiestas y domingos? ¿Éstos, no son hombres? ¿No tienen ánimas racionales? ¿No sois obligados a amallos como a vosotros mismos? ¿Esto no entendéis? ¿Esto no sentís? ¿Cómo estáis en tanta profundidad de sueño tan letárgico dormidos? Tened por cierto, que en el estado que estáis no os podéis más salvar que los moros o turcos que carecen y no quieren la fe de Jesucristo.",
          "Finalmente, de tal manera explicó la voz que antes había muy encarecido, que los dexó atónitos […]. Concluído su sermón, báxase del púlpito […] y con su compañero vase a su casa pajiza […]."
        ],
        solucion: "Sermón de fray Antón Montesino en La Española (1511), recogido por Bartolomé de las Casas en la _Historia de las Indias_."
      },
      {
        nombre: "Imagen 1",
        tipo: "Grabado",
        imagen: "assets/practicas/cl-2026-fm-historia-2.jpg",
        ancho: 681,
        alto: 562,
        alt: "Hombre atado a un poste en llamas, rodeado de soldados y un fraile",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen 2",
        tipo: "Ilustración",
        imagen: "assets/practicas/cl-2026-fm-historia-3.jpg",
        ancho: 832,
        alto: 555,
        alt: "Viñetas de enfermos tendidos con el cuerpo cubierto de pústulas",
        pie: "Enfermos tendidos en esteras.",
        solucion: "Enfermos de viruela en el Códice Florentino, libro XII (siglo XVI).",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Texto 2",
        tipo: "Texto",
        texto: "Fragmento que defiende la guerra de conquista.",
        lectura: [
          "Con perfecto derecho los españoles imperan sobre estos bárbaros del Nuevo Mundo e islas adyacentes, los cuales en prudencia, ingenio, virtud y humanidad son tan inferiores a los españoles como niños a los adultos y las mujeres a los varones, habiendo entre ellos tanta diferencia como la que va de gentes fieras y crueles a gentes clementísimas.",
          "¿Qué cosa pudo suceder a estos bárbaros más conveniente ni más saludable que el quedar sometidos al imperio de aquellos cuya prudencia, virtud y religión los han de convertir de bárbaros, tales que apenas merecían el nombre de seres humanos, en hombres civilizados en cuanto pueden serlo.",
          "Por muchas causas, pues y muy graves, están obligados estos bárbaros a recibir el imperio de los españoles [...] y a ellos ha de serles todavía más provechoso que a los españoles [...] y si rehusan nuestro imperio (imperium) podrán ser compelidos por las armas a aceptarle, y será esta guerra, como antes hemos declarado con autoridad de grandes filósofos y teólogos, justa por ley natural.",
          "La primera [razón de la justicia de esta guerra de conquista] es que siendo por naturaleza bárbaros, incultos e inhumanos, se niegan a admitir el imperio de los que son más prudentes, poderosos y perfectos que ellos; imperio que les traería grandísimas utilidades, magnas comodidades, siendo además cosa justa por derecho natural que la materia obedezca a la forma."
        ],
        solucion: "Juan Ginés de Sepúlveda, _Demócrates segundo o De las justas causas de la guerra contra los indios_ (década de 1540)."
      }
    ]
  },
  {
    id: "cl-2026-fm-geografia",
    examen: "cl-2026-fm",
    parte: "Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Gota fría, inundaciones y ocupación del territorio",
    apartados: [
      "A. Identifique, clasifique y contextualice críticamente los documentos 1 y 3 atendiendo a su naturaleza temática y escala de análisis.",
      "B. Analice el episodio meteorológico representado en los documentos 1 y 2 explicando sus características, causas y consecuencias principales. Establezca la relación entre el episodio meteorológico, el cambio climático y la ocupación urbanística del territorio.",
      "C. Elabore un comentario integrado, a partir de todos los documentos (1 a 4) sobre la problemática territorial planteada. Proponga medidas concretas y fundamentadas que contribuyan a la mitigación de la problemática."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2026-fm-geografia-1.jpg",
        ancho: 960,
        alto: 710,
        alt: "Mapa de isobaras con un anticiclón en el Atlántico",
        pie: "Situación atmosférica en superficie el 11 de septiembre de 2019 (Atlas Nacional de España).",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2026-fm-geografia-2.jpg",
        ancho: 918,
        alto: 680,
        alt: "Mapa de altura con una bolsa de aire frío sobre el sureste peninsular",
        pie: "Situación atmosférica en altura, a 500 hPa, el 11 de septiembre de 2019 (Atlas Nacional de España).",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2026-fm-geografia-3.jpg",
        ancho: 935,
        alto: 897,
        alt: "Mapa con las zonas inundables en rojo junto a la costa valenciana",
        pie: "Zonas inundables con alta probabilidad de origen fluvial, T = 10 años (MITECO).",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Imagen de satélite",
        imagen: "assets/practicas/cl-2026-fm-geografia-4.jpg",
        ancho: 767,
        alto: 1031,
        alt: "Dos vistas aéreas de la misma zona urbana, antes y después de una inundación",
        pie: "Una misma zona urbana en dos momentos (Maxar).",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cl-2026-fm-arte",
    examen: "cl-2026-fm",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Tres versiones de un mismo tema bíblico",
    apartados: [
      "A. Identifique y catalogue las obras indicando autor, cronología, estilo artístico y contexto histórico.",
      "B. Analice formalmente cada una de las tres obras propuestas, indicando su temática, significado, simbolismo, técnica y valores plásticos.",
      "C. Realice un análisis comparativo de las obras propuestas, estableciendo relaciones entre su tema, el estilo artístico, el contexto histórico, la personalidad de los autores y la función de cada una."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2026-fm-arte-1.jpg",
        ancho: 823,
        alto: 1000,
        alt: "Dos mujeres sujetan y degüellan a un hombre tendido en una cama",
        solucion: "Artemisia Gentileschi, _Judit decapitando a Holofernes_, hacia 1620. Galería de los Uffizi, Florencia.",
        credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Judit_decapitando_a_Holofernes,_por_Artemisia_Gentileschi.jpg"]]
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2026-fm-arte-2.jpg",
        ancho: 491,
        alto: 1000,
        alt: "Mujer de medio cuerpo sobre un fondo dorado",
        solucion: "Gustav Klimt, _Judit I_, 1901. Österreichische Galerie Belvedere, Viena.",
        credito: "Dominio público. En el examen aparece con su marco.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Judith_1_(cropped).jpg"]]
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2026-fm-arte-3.jpg",
        ancho: 554,
        alto: 1000,
        alt: "Mujer con un cuchillo en alto junto a otra figura, en la oscuridad",
        solucion: "Francisco de Goya, _Judit y Holofernes_, 1820-1823. Museo del Prado, Madrid.",
        credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Judith_y_Holofernes_(Goya).jpg"]]
      }
    ]
  },
  {
    id: "cl-2026-t5-historia",
    examen: "cl-2026-t5",
    parte: "Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Un fuero de la Extremadura castellana",
    apartados: [
      "A. Clasifique el documento 1 atendiendo a su naturaleza, autoría, tema y contexto histórico.",
      "B. Analice el contenido del texto poniéndolo en relación con el documento 2.",
      "C. Elabore un comentario en el que relacione de forma coherente todos los documentos (1 a 3), explicando el fenómeno histórico reflejado, su evolución y las huellas que pueden reconocerse en la actualidad desde el punto de vista institucional, territorial y patrimonial."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Fragmentos de un fuero confirmado por el rey Alfonso y la reina Inés. El examen oculta el nombre de la villa.",
        lectura: [
          "[...] Yo Alfonso, rey y mi mujer Inés, nos place y conviene, no por ningún mandato de gentes ni por ningún artículo de amonestamiento, sino por nuestra libre voluntad, nos place confirmar a [...] su fuero, que tuvo en tiempo antiguo de mi abuelo y en tiempo de los condes Fernán González y del conde Garci Fernández y del conde don Sancho [García], de sus términos y de sus juicios y de sus pleitos y de sus prendas y de sus pobladores y de todos sus fueros que existieron antes, en el tiempo de mi abuelo y de los condes aquí nombrados. Yo don Alfonso rey y mi mujer doña Inés confirmamos lo que aquí oímos de este fuero, así como fue antes de mi.",
          "1. Y estos son sus términos: desde Pirón hasta el Soto de Salcedón, y del requejo de la Moma hasta el castro de Frades y de Fuente Tejuela como tiene con Serrezuela hasta el Linar del Conde y como tiene el río de Aza hasta Aillón derecho a la sierra. [...]",
          "3. Yo el rey Alfonso otorgo y doy a los hombres de [...] este término: de Lozoya hasta aquí cuanto tuvo Buitrago bajo su poder, les doy todo, lo corroboro y lo confirmo para siempre [...]",
          "5. Y los hombres que quisieran tomar prenda en “requa” o en otra parte antes de ir y tomarla delante de su juez, paguen 60 sueldos de multa y dupliquen aquella prenda.[...]",
          "8. Y no paguen portazgo en ningún mercado.",
          "9. Si algún hombre quisiera ir a [...] antes de un mes ningún hombre sea osado de tocar su casa.",
          "10. Y si algún hombre de [...] matara a un hombre de otra parte de Castilla, pague la octava parte.",
          "11. Y si algún hombre de Castilla matara a un hombre de [...] pague cada uno según su fuero.",
          "12. El que matare merino, el concejo no pague sino dos pieles de conejo.",
          "13. Y si algún hombre de [...] matara a otro de Castilla y huyera más allá del Duero, ningún hombre lo persiga.",
          "14. La calonia por hurto se pague hasta el total.",
          "15. Quien quiera registrar una casa a causa de un hurto, vaya al juez y reclame al sayón del concejo y registre, y si lo hallara allí y si no le es permitido el registro, hágalo pechar por hurto y las novenas a palacio; y si nada encontrara, aquellos de la casa no hagan ningún juicio más.",
          "17. Y si algún hombre trajera de otra parte mujer ajena, o hija ajena, o alguna cosa de sus correrías y las introdujera en [...], nadie se las reclame. [...]",
          "18. Si algún hombre del modo que aquí nombramos quisiera perseguir a un homicida y lo matara antes de llegar al Duero, pague 300 sueldos y sea homicida. [...]",
          "20. Quien encuentre algo enterrado, no entregue nada al rey o al señor.",
          "21. Si el señor hiciera un agravio a alguien y el concejo no le ayudara a recuperar su derecho, lo pague el concejo. [...]",
          "28. Todo hombre que habite en [...] no tenga mañería, y si no tuviera parientes que le herede el concejo y que se den limosnas por su alma. [...]",
          "30. Y al fonsado del rey, si quieren ir, que no vayan sino los caballeros a no ser que fuera a asedio del rey o pelea campal, y a esto vayan caballeros y los vecinos peones. [...]",
          "34. Y cuando venga el rey de la ciudad, no se haga fuerza en las casas de los vecinos para tener posada, si no es voluntad de éstos recibirles.",
          "35. Todo caballero que quisiere, que no sea quien nos haga guerra, con su casa y su heredad.",
          "Yo el rey Alfonso, y mi mujer doña Inés, mandamos hacer esta carta y la oímos leer y la otorgamos. Si algún rey, o conde, o algún hombre de los nuestros o de los extraños quisiera quebrantar este escrito, sea maldito por Dios omnipotente y permanezca extrañado de la santa Iglesia y sea anatema y con Judas traidor a Dios descienda al infierno inferior. Yo el rey Alfonso y mi mujer la reina Inés traemos testigos para corroborarlo."
        ],
        solucion: "Fuero de Sepúlveda, confirmado por Alfonso VI en 1076."
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2026-t5-historia-2.jpg",
        ancho: 1300,
        alto: 820,
        alt: "Mapa de concejos y señoríos entre el Duero y el Tajo",
        pie: "Concejos de villa y tierra y señoríos entre el Duero y el Tajo (J. M.ª Monsalvo Antón).",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2026-t5-historia-3.jpg",
        ancho: 731,
        alto: 970,
        alt: "Interior de una galería porticada con arcos sobre columnas pareadas",
        pie: "Galería porticada.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cl-2026-t5-geografia",
    examen: "cl-2026-t5",
    parte: "Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "El clima de España, hoy y a finales de siglo",
    apartados: [
      "A. Identifique, clasifique y contextualice críticamente el documento 1, atendiendo a su naturaleza, temática y escala de análisis.",
      "B. Analice de manera comparada la información aportada por los documentos 1 y 2. Establezca la relación entre los fenómenos reflejados y el cambio climático.",
      "C. Elabore un comentario integrado, a partir de los documentos, sobre la problemática territorial planteada y su efecto en el paisaje. Proponga medidas concretas y fundamentadas que contribuyan a la mitigación de la problemática."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2026-t5-geografia-1.jpg",
        ancho: 1072,
        alto: 700,
        alt: "Mapa climático de España, 1980-2016",
        pie: "Clasificación de Köppen, 1980-2016 (El Orden Mundial).",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2026-t5-geografia-2.jpg",
        ancho: 1108,
        alto: 723,
        alt: "Mapa climático de España proyectado para 2071-2100, con más zonas áridas",
        pie: "Clasificación climática de Köppen, 2071-2100, con la proyección más extrema, RCP 8.5 (El Orden Mundial).",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cl-2026-t5-arte",
    examen: "cl-2026-t5",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Tres figuras que gritan",
    apartados: [
      "A. Identifique y catalogue las tres obras indicando autor, cronología, estilo artístico y contexto histórico.",
      "B. Analice formalmente cada una de las tres obras propuestas, indicando su temática, significado, simbolismo, técnica y valores plásticos.",
      "C. Realice un análisis comparativo de las tres obras, estableciendo relaciones entre su tema, el estilo artístico, el contexto histórico, la personalidad de los autores y la función de cada una."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/cl-2026-t5-arte-1.jpg",
        ancho: 544,
        alto: 1000,
        alt: "Busto de mármol de un hombre que grita",
        solucion: "Gian Lorenzo Bernini, _Alma condenada_, hacia 1619. Embajada de España ante la Santa Sede, Roma.",
        credito: "Foto de Sailko; no es la misma toma del examen.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Gianlorenzo_bernini,_anima_dannata,_1619_ca._(roma,_palazzo_di_spagna)_03.jpg"], ["CC BY 3.0", "https://creativecommons.org/licenses/by/3.0/deed.es"]]
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2026-t5-arte-2.jpg",
        ancho: 620,
        alto: 823,
        alt: "Figura papal que grita sentada en un trono, entre líneas verticales",
        solucion: "Francis Bacon, _Estudio según el retrato del papa Inocencio X de Velázquez_, 1953. Des Moines Art Center.",
        credito: "© The Estate of Francis Bacon. Imagen tomada del examen.",
        enlaces: [["Ver la obra en Flickr", "https://www.flickr.com/photos/artequinvina/9314481329/"]]
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2026-t5-arte-3.jpg",
        ancho: 806,
        alto: 1000,
        alt: "Figura con las manos en la cara sobre un puente, bajo un cielo rojizo",
        solucion: "Edvard Munch, _El grito_, 1893. Museo Nacional, Oslo.",
        credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Edvard_Munch,_1893,_The_Scream,_oil,_tempera_and_pastel_on_cardboard,_91_x_73_cm,_National_Gallery_of_Norway.jpg"]]
      }
    ]
  },
  {
    id: "ga-2026-a-geografia",
    examen: "ga-2026-a",
    parte: "Opción A",
    disciplina: "Geografía",
    titulo: "Un mismo lugar visto desde el espacio en dos fechas",
    apartados: [
      "Análisis y comentario del siguiente documento geográfico. Comentario del documento: hasta 9 puntos; valoración general: hasta 1 punto."
    ],
    documentos: [
      {
        tipo: "Imagen de satélite",
        imagen: "assets/practicas/ga-2026-a-geografia-1.jpg",
        ancho: 1024,
        alto: 870,
        alt: "Dos imágenes de satélite de un mismo territorio, una junto a otra",
        solucion: "El mar de Aral en 1989 (izquierda) y en 2014 (derecha).",
        credito: "NASA; montaje de Producercunningham. Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:AralSea1989_2014.jpg"]]
      }
    ]
  },
  {
    id: "ga-2026-a-historia",
    examen: "ga-2026-a",
    parte: "Opción A",
    disciplina: "Historia",
    titulo: "Navegación y pesca en el río Muni",
    apartados: [
      "Análisis y comentario del siguiente documento histórico. Comentario del documento: hasta 9 puntos; valoración general: hasta 1 punto."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Tres disposiciones sobre la navegación y la pesca en el río Muni.",
        lectura: [
          "«Los buques franceses disfrutarán, para la entrada por mar en el río Muni, en las aguas territoriales españolas, de todas las facilidades que tengan los buques españoles. En concepto de reciprocidad, los buques españoles serán objeto del mismo trato en aguas territoriales francesas.",
          "La navegación y la pesca serán libres para los súbditos españoles en los ríos Muni y Utamboni.",
          "La policía de la navegación y de la pesca en estos ríos, en las aguas territoriales españolas y francesas, en las inmediaciones de la entrada del río Muni, así como las demás cuestiones relativas a las relaciones entre fronterizos, las disposiciones concernientes al alumbrado, valisaje [sic], arreglo y aprovechamiento de las aguas, serán objeto de Convenios entre los dos Gobiernos.»"
        ],
        solucion: "Convenio de 1900 entre España y Francia para delimitar sus posesiones en la costa del Sáhara y en el golfo de Guinea."
      }
    ]
  },
  {
    id: "ga-2026-a-arte",
    examen: "ga-2026-a",
    parte: "Opción A",
    disciplina: "Historia del Arte",
    titulo: "Dos pinturas murales de una misma estancia",
    apartados: [
      "Identificación y clasificación de la imagen 1 (hasta 1 punto).",
      "Encuadre en su contexto histórico, cultural y artístico (hasta 3 puntos).",
      "Análisis y comentario estilístico de ambas imágenes (hasta 5 puntos).",
      "Valoración general (hasta 1 punto)."
    ],
    documentos: [
      {
        nombre: "Imagen 1",
        tipo: "Pintura",
        imagen: "assets/practicas/ga-2026-a-arte-1.jpg",
        ancho: 1100,
        alto: 579,
        alt: "Bóveda pintada con una abertura fingida al cielo a la que se asoman varias figuras",
        solucion: "Andrea Mantegna, óculo de la Cámara de los Esposos, 1465-1474. Palacio Ducal, Mantua.",
        credito: "Foto de Sailko, girada y recortada; no es la misma toma del examen.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Andrea_mantegna,_camera_degli_sposi,_1465-74,_volta,_02.jpg"], ["CC BY 3.0", "https://creativecommons.org/licenses/by/3.0/deed.es"]]
      },
      {
        nombre: "Imagen 2",
        tipo: "Pintura",
        imagen: "assets/practicas/ga-2026-a-arte-2.jpg",
        ancho: 933,
        alto: 749,
        alt: "Grupo de personajes de una corte retratados en un muro",
        solucion: "Andrea Mantegna, la corte de los Gonzaga, Cámara de los Esposos, 1465-1474. Palacio Ducal, Mantua.",
        credito: "Dominio público.",
        enlaces: [["Wikimedia Commons", "https://commons.wikimedia.org/wiki/File:Camera_picta,_la_corte_02.jpg"]]
      }
    ]
  },
  {
    id: "ga-2026-b-geografia",
    examen: "ga-2026-b",
    parte: "Opción B",
    disciplina: "Geografía",
    titulo: "Un mapa temático del mundo",
    apartados: [
      "Análisis y comentario del siguiente documento geográfico. Comentario del documento: hasta 9 puntos; valoración general: hasta 1 punto."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2026-b-geografia-1.png",
        ancho: 1600,
        alto: 1182,
        alt: "Mapa del mundo que distingue un centro, una periferia y varios núcleos",
        solucion: "_Centro y periferia. Sistema-mundo_, de Abel Gil Lobo (2017).",
        credito: "Se muestra como en el examen, sin título ni topónimos y con la leyenda en gallego y castellano. El mapa original:",
        enlaces: [["El Orden Mundial", "https://elordenmundial.com/mapas-y-graficos/la-teoria-del-centro-periferia/"], ["CC BY-NC-ND 2.5 ES", "https://creativecommons.org/licenses/by-nc-nd/2.5/es/"]]
      }
    ]
  },
  {
    id: "ga-2026-b-historia",
    examen: "ga-2026-b",
    parte: "Opción B",
    disciplina: "Historia",
    titulo: "Elogio de un régimen político",
    apartados: [
      "Análisis y comentario del siguiente documento histórico. Comentario del documento: hasta 9 puntos; valoración general: hasta 1 punto."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Fragmento de un discurso en honor de los caídos.",
        lectura: [
          "«[...] Antes de pasar a la alabanza de los caídos, describiré primero los principios que nos han llevado a esta posición de poder y las instituciones y las costumbres que nos han hecho grandes. [...] Tenemos un régimen político que no envidia las leyes de nuestros vecinos, pues más bien somos ejemplo para alguno que imitadores de los demás. Se le da el nombre de democracia porque sirve a los intereses de la mayoría y no de unos pocos, pero según las leyes en los litigios privados todos tienen los mismos derechos. En cuanto a la posición, cuando alguien goza de buena reputación el Estado le valora más por sus méritos que porque le toque el turno, y tampoco la pobreza, pese al descrédito que comporta, es óbice para que uno haga bien a su ciudad. [...]»"
        ],
        solucion: "Discurso fúnebre de Pericles, en la _Historia de la guerra del Peloponeso_ de Tucídides (libro II)."
      }
    ]
  },
  {
    id: "ga-2026-b-arte",
    examen: "ga-2026-b",
    parte: "Opción B",
    disciplina: "Historia del Arte",
    titulo: "Un edificio del siglo XX",
    apartados: [
      "Identificación y clasificación de la imagen (hasta 1 punto).",
      "Encuadre en su contexto histórico, cultural y artístico (hasta 3 puntos).",
      "Análisis y comentario estilístico de la imagen (hasta 5 puntos).",
      "Valoración general (hasta 1 punto)."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ga-2026-b-arte-1.jpg",
        ancho: 1200,
        alto: 737,
        alt: "Edificio con un gran volumen amarillo en voladizo sobre muros de hormigón",
        solucion: "Centro de Cálculo y Servicios de Caixa Galicia, de Andrés Fernández-Albalat Lois, 1979-1983. Polígono de Pocomaco, A Coruña.",
        credito: "Fotografía del archivo de Andrés Fernández-Albalat, reproducida con permiso; luz y color restaurados.",
        comentario: [
          "Entonces: la foto muestra el edificio en su estado original, en los años ochenta. Se construyó en dos etapas entre 1979 y 1983. Destaca el contraste entre el basamento de hormigón visto y el volumen cerrado del centro de cálculo, revestido con paneles de poliéster reforzado con fibra de vidrio y aristas curvas. A su lado se añadió un cuerpo acristalado.",
          "Ahora: no debe describirse como si siguiera igual. En 2021 ya se consideraba muy alterado y en abril de 2026 Abanca, su propietaria, inauguró otra reforma, que reorganizó 1.600 m² de interior en espacios abiertos y amplió la capacidad un 20 %. Las fuentes consultadas no detallan qué cambió en las fachadas.",
          "En el comentario: analiza el proyecto original que se ve en la imagen y usa las reformas en la valoración general, para hablar de la fragilidad del patrimonio industrial y terciario reciente."
        ],
        enlaces: [["Ficha en Arquitectura de Galicia", "https://www.arquitectura.gal/obra/centro-de-calculo-e-servizos-de-caixa-galicia"], ["La foto del examen, en el archivo del arquitecto", "https://fernandezalbalat.archivosarquitectos.com/es/original/project/1"], ["Historia del edificio (Quincemil, 2021)", "https://www.elespanol.com/quincemil/cultura/conoce-tu-ciudad/20210929/centro-calculo-abanca-coruna-postmodernidad-pocomaco/615690326_0.html"], ["La reforma de 2026 (Abanca)", "https://comunicacion.abanca.com/es/noticias/abanca-transforma-el-edificio-de-su-principal-centro-de-datos-en-un-espacio-mas-funcional-eficiente-y-sostenible/"]]
      }
    ]
  },
  {
    id: "md-2018-historia",
    examen: "md-2018",
    parte: "Práctico de Historia",
    disciplina: "Historia",
    titulo: "Un discurso sobre la guerra y la no intervención",
    apartados: [
      "Realice un comentario del documento histórico que a continuación se expone."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Fragmentos de un discurso sobre la política de no intervención y el final de la guerra de España.",
        lectura: [
          "Las tesis que han prevalecido en el exterior, entre los que se ocupan de nuestro problema, en cuanto problema europeo, consisten en afirmar que es indispensable limitar la guerra de España y extinguir la guerra de España [...] Nosotros no tenemos medios de impedir que desembarquen en España los millares de hombres y millares de toneladas de material de guerra de Italia y Alemania. Incumbe a los demás limitar la guerra de España; extinguir la guerra de España les incumbe a los españoles; pero les incumbe, les incumbirá cuando haya desaparecido de la Península el padrón de ignominia que supone la presencia de los ejércitos extranjeros luchando contra los españoles; antes no.",
          "A todo lo largo de la lamentable historia de la política de no-intervención, está siempre el sacrificio de la República y de los gobiernos republicanos. Del valor moral, de la energía cívica, de la perspicacia política que haya en el fondo de la política de no-intervención, la historia juzgará; pero nosotros estamos autorizados para decir desde ahora que, sin dudar de las buenas intenciones de los demás, tal como ha funcionado y funciona la política de no-intervención ha parecido que el único que no tenía derecho a intervenir en la guerra de España era el Gobierno español. Producto de esta tesis y órgano de esta política son el Comité de Londres y su acuerdo reciente, que todos conocemos.",
          "[...] Las otras fases por que ha ido pasando el problema de España, o están vencidas, o están agotadas. Me refiero, claro está, al pronunciamiento inicial y a la guerra civil de que aquel pronunciamiento fue señal; es un hecho indiscutible que el pronunciamiento militar fracasó; fracasó a las 48 horas y estos dos años en que el poderoso concurso de hombres y material de Alemania y de Italia y la numerosa presencia de la morisma, no han bastado para derrocar por la fuerza a la República.",
          "[...] Y hablando en Madrid al ejército que defiende la capital, un ejército español como todos los nuestros, le dije, sacando a la luz su más íntimo sentir, corroborando por las lágrimas y por los aplausos de aquellos valientes soldados, que estaban luchando en causa propia, y que luchaba por su libertad, pero también por la libertad de los que no quieren la libertad.",
          "[...] Este fenómeno profundo, que se da en todas las guerras, me impide a mí hablar de España en el orden político y moral, porque es un profundo misterio, en este país de las sorpresas y de las reacciones inesperadas, lo que podría resultar el día de mañana en que los españoles, en paz, se pongan a considerar lo que han hecho durante la guerra.",
          "[...] Pero es obligación moral, sobre todos de los que padecen la guerra, cuando se acabe, como nosotros queremos que se acabe, de sacar de la lección y de la musa del escarmiento el mayor bien posible [...] si alguna vez sienten que le hierve la sangre iracunda y otra vez el genio español vuelve a enfurecerse con la intolerancia y el odio y con el apetito de destrucción, que piensen en los muertos y que escuchen su lección: la de esos hombres, que han caído embravecidos en la batalla luchando magnánimamente por un ideal grandioso y que ahora, abrigados en la tierra materna ya no tienen odio, ya no tienen rencor, y nos envían, con los destellos de la luz, tranquila y remota, como la de una estrella, el mensaje de la patria eterna que dice a todos sus hijos: Paz, Piedad y Perdón."
        ],
        solucion: "Manuel Azaña, discurso «Paz, piedad y perdón», Ayuntamiento de Barcelona, 18 de julio de 1938."
      }
    ]
  },
  {
    id: "md-2018-arte",
    examen: "md-2018",
    parte: "Práctico de Historia del Arte",
    disciplina: "Historia del Arte",
    titulo: "Una escena funeraria ante un paisaje",
    apartados: [
      "Comenta la imagen atendiendo a su autor, cronología, contexto, así como sus aspectos formales, estilísticos y técnicos y su posible influencia y proyección."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/md-2018-arte-1.jpg",
        ancho: 792,
        alto: 1000,
        alt: "Grupo de figuras con túnicas en torno a un lecho, ante una ventana abierta a un paisaje con agua",
        solucion: "Andrea Mantegna, _El tránsito de la Virgen_, hacia 1462. Museo Nacional del Prado, Madrid.",
        credito: "Dominio público; imagen tomada del examen.",
        enlaces: [["Ficha del Museo del Prado", "https://www.museodelprado.es/en/the-collection/art-work/the-death-of-the-virgin/6ebfe544-41dd-44ac-a217-d7ba24fc0d48"]]
      }
    ]
  },
  {
    id: "md-2018-geografia",
    examen: "md-2018",
    parte: "Práctico de Geografía",
    disciplina: "Geografía",
    titulo: "Flechas sobre el mapa de España",
    apartados: [
      "Comente la siguiente imagen."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/md-2018-geografia-1.svg",
        ancho: 1760,
        alto: 1300,
        alt: "Mapa de España por comunidades autónomas con flechas de doble punta y distinto grosor entre territorios",
        solucion: "Mapa de flujos de España peninsular. Destacan los ejes mediterráneo y del Ebro, la conexión de Madrid con Andalucía y el eje cantábrico.",
        credito: "Calco vectorial del mapa tal como aparece en el examen, que no indica autor ni fuente.",
        comentario: [
          "El examen no da título, leyenda, fuente ni fecha. Por su trazado parece representar flujos de transporte interior, pero no está confirmado: conviene decirlo en el comentario y justificar la interpretación."
        ]
      }
    ]
  },
  {
    id: "cl-2024-t12-geografia",
    examen: "cl-2024-t12",
    parte: "Ejercicio 1 de 5",
    disciplina: "Geografía",
    titulo: "Dominios litológicos y formas de modelado",
    apartados: [
      "Realice un comentario del siguiente mapa de los dominios litológicos centrándose en el origen del roquedo, las formas de modelado y su relación con los usos del suelo.",
      "En la explicación debe relacionar las formas de modelado con las imágenes que se encuentran a continuación, indicando su número y explicando su posible localización en el mapa."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2024-t12-geografia-1.jpg",
        ancho: 1266,
        alto: 871,
        alt: "Mapa de la península ibérica y los archipiélagos con cuatro dominios litológicos; la leyenda no lleva texto",
        solucion: "Mapa litológico de España: dominio silíceo (rosa), calizo (verde), arcilloso (amarillo) y volcánico (granate).",
        credito: "© Instituto Geográfico Nacional, CC BY 4.0; imagen tomada del examen.",
        nombre: "Mapa",
        enlaces: [["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/deed.es"]]
      },
      {
        nombre: "Imagen 1",
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2024-t12-geografia-2.jpg",
        ancho: 770,
        alto: 562,
        alt: "Ladera cubierta de grandes bloques redondeados",
        solucion: "Modelado granítico: berrocal y bolos.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen 2",
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2024-t12-geografia-3.jpg",
        ancho: 761,
        alto: 600,
        alt: "Rocas claras, estratificadas y con hendiduras",
        solucion: "Modelado kárstico: calizas y lapiaz.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen 3",
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2024-t12-geografia-4.jpg",
        ancho: 747,
        alto: 493,
        alt: "Dos elevaciones de cima plana sobre un valle arbolado",
        solucion: "Relieve horizontal: muelas o mesas.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen 4",
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2024-t12-geografia-5.jpg",
        ancho: 875,
        alto: 571,
        alt: "Crestas y agujas de roca oscura",
        solucion: "Relieve volcánico: diques y roques resaltados por la erosión.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cl-2024-t12-historia",
    examen: "cl-2024-t12",
    parte: "Ejercicios 2 y 3 de 5",
    disciplina: "Historia",
    titulo: "El voto femenino, a debate",
    apartados: [
      "Realice el comentario del siguiente texto histórico donde debe identificar la naturaleza del texto histórico, autor y tema relacionando el contexto histórico con sus ideas principales.",
      "Identifique el período histórico de la imagen y establezca las posibles relaciones entre la misma y el anterior texto trabajado."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Intervención parlamentaria que pide aplazar el voto femenino.",
        solucion: "Victoria Kent, Cortes Constituyentes, 1 de octubre de 1931.",
        lectura: [
          "“Señores Diputados, pido en este momento a la Cámara atención respetuosa para el problema que aquí se debate, porque estimo que no es problema nimio, ni problema que debemos pasar a la ligera; se discute, en este momento, el voto femenino y es significativo que una mujer como yo, que no hago más que rendir un culto fervoroso al trabajo, se levante en la tarde de hoy a decir a la Cámara, sencillamente, que creo que el voto femenino debe aplazarse. Que creo que no es el momento de otorgar el voto a la mujer española. Lo dice una mujer que, en el momento crítico de decirlo, renuncia a un ideal. Quiero significar a la Cámara que el hecho de que dos mujeres, que se encuentran aquí reunidas, opinen de manera diferente, no significa absolutamente nada, porque, dentro de los mismos partidos y de las mismas ideologías, hay opiniones diferentes. […] En este momento vamos a dar o negar el voto a más de la mitad de los individuos españoles y es preciso que las personas que sienten el fervor republicano, el fervor democrático y liberal republicano, nos levantemos aquí para decir: es necesario aplazar el voto femenino.",
          "Y es necesario, Sres. Diputados, aplazar el voto femenino, porque yo necesitaría ver, para variar de criterio, a las madres en la calle pidiendo escuelas para sus hijos; yo necesitaría haber visto en la calle a las madres prohibiendo que sus hijos fueran a Marruecos; yo necesitaría ver a las mujeres españolas unidas todas pidiendo lo que es indispensable para la salud y la cultura de sus hijos. Por esto, Sres. Diputados, por creer que con ello sirvo a la República, como creo que la he servido en la modestia de mis alcances, como me he comprometido a servirla mientras viva, por este estado de conciencia es por lo que me levanto en esta tarde a pedir a la Cámara que despierte la conciencia republicana, que avive la fe liberal y democrática y que aplace el voto para la mujer”."
        ],
        nombre: "Texto"
      },
      {
        nombre: "Imagen",
        tipo: "Cartel",
        imagen: "assets/practicas/cl-2024-t12-historia-2.jpg",
        ancho: 824,
        alto: 632,
        alt: "Cartel verde: «¿Qué democracia quieres para España? De ti depende. 15 junio»",
        solucion: "Elecciones generales del 15 de junio de 1977, en la Transición.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cl-2024-t12-arte",
    examen: "cl-2024-t12",
    parte: "Ejercicios 4 y 5 de 5",
    disciplina: "Historia del Arte",
    titulo: "Tres desnudos femeninos recostados",
    apartados: [
      "Identifique las obras, autores y estilo artístico.",
      "Comente la obra correspondiente a la Imagen 3 y relaciónela con las imágenes 1 y 2, según la evolución de la imagen de la mujer en el arte."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2024-t12-arte-1.jpg",
        ancho: 745,
        alto: 507,
        alt: "Mujer desnuda recostada que mira de frente; detrás, una sirvienta negra con un ramo",
        solucion: "Édouard Manet, _Olympia_, 1863. Museo de Orsay, París.",
        credito: "Dominio público; imagen tomada del examen.",
        nombre: "Imagen 1"
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2024-t12-arte-2.jpg",
        ancho: 652,
        alto: 554,
        alt: "Desnudo sobre una nube blanca contemplado por un hombre vestido de negro",
        solucion: "Paul Cézanne, _Una moderna Olympia_, 1873-1874. Museo de Orsay, París.",
        credito: "Dominio público; imagen tomada del examen.",
        nombre: "Imagen 2"
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2024-t12-arte-3.jpg",
        ancho: 1191,
        alto: 844,
        alt: "Mujer desnuda recostada con un ramillete y un perro a los pies",
        solucion: "Tiziano, _Venus de Urbino_, 1538. Galería Uffizi, Florencia.",
        credito: "Dominio público; imagen tomada del examen.",
        nombre: "Imagen 3"
      }
    ]
  },
  {
    id: "cl-2024-t5-geografia",
    examen: "cl-2024-t5",
    parte: "Ejercicio 1 de 5",
    disciplina: "Geografía",
    titulo: "Dos mapas del tiempo con su topografía de 500 mb",
    apartados: [
      "Comenta los siguientes mapas del tiempo e indica a qué situación atmosférica corresponderían."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2024-t5-geografia-1.jpg",
        ancho: 800,
        alto: 400,
        alt: "Mapas del 20 de marzo de 1982: superficie y altura",
        solucion: "Anticiclón centrado en las islas Británicas y, en altura, una depresión fría aislada (DANA) sobre el sureste peninsular: riesgo de precipitaciones intensas en el Mediterráneo.",
        credito: "Imagen tomada del examen, que no indica la fuente.",
        nombre: "Mapa 1"
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2024-t5-geografia-2.jpg",
        ancho: 620,
        alto: 303,
        alt: "Mapas de verano: superficie y altura",
        solucion: "Situación estival: escaso gradiente de presión en superficie y dorsal cálida de origen subtropical en altura; tiempo seco y caluroso.",
        credito: "Imagen tomada del examen, que no indica la fuente.",
        nombre: "Mapa 2"
      }
    ]
  },
  {
    id: "cl-2024-t5-historia",
    examen: "cl-2024-t5",
    parte: "Ejercicios 2 y 3 de 5",
    disciplina: "Historia",
    titulo: "Un discurso en el Berlín dividido",
    apartados: [
      "Realice el comentario del siguiente texto histórico donde debe identificar la naturaleza del texto histórico, autor y tema relacionando el contexto histórico con sus ideas principales.",
      "Identifique el período histórico de la imagen y establezca las posibles relaciones entre la misma y el anterior texto trabajado."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Discurso en defensa del «mundo libre».",
        solucion: "John F. Kennedy, discurso ante el ayuntamiento de Schöneberg, Berlín Occidental, 26 de junio de 1963.",
        lectura: [
          "Hace dos mil años, no existía mayor orgullo que decir “Civis romanus sum” (Soy un ciudadano romano). Hoy en el mundo de la libertad, no hay mayor orgullo que poder decir “Ich bin ein Berliner” (Soy berlinés). ¡Agradezco a mi intérprete que traduce mi alemán! (Risas)",
          "Hay mucha gente en el mundo que realmente no comprende, o dice no comprender, cuál es la gran diferencia entre el mundo libre y el mundo comunista. Que vengan a Berlín. Hay algunos que dicen que el comunismo es el movimiento del futuro... ¡que vengan a Berlín! Y hay algunos que dicen, en Europa y en otras partes, que podemos trabajar con los comunistas... ¡que vengan a Berlín! Incluso hay unos pocos que dicen que es verdad que el comunismo es un sistema diabólico, pero que permite un progreso económico... Lass’ sie nach Berlin kommen (Que vengan a Berlín)",
          "La libertad se enfrenta a muchas dificultades y la democracia no es perfecta, pero nunca hemos tenido que levantar un muro para encerrar a nuestro pueblo, para impedir que la gente se vaya.",
          "Todos los hombres libres, vivan donde vivan, son ciudadanos de Berlín. Y por lo tanto, como hombre libre, yo digo con orgullo las palabras “Ich bin ein Berliner”."
        ],
        nombre: "Texto"
      },
      {
        nombre: "Imagen",
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2024-t5-historia-2.jpg",
        ancho: 845,
        alto: 537,
        alt: "Pintura mural de dos dirigentes políticos que se besan",
        solucion: "Dmitri Vrúbel, _Dios mío, ayúdame a sobrevivir a este amor mortal_, 1990. Muro de Berlín, East Side Gallery. Representa a Brézhnev y Honecker.",
        credito: "© Dmitri Vrúbel. Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cl-2024-t5-arte",
    examen: "cl-2024-t5",
    parte: "Ejercicios 4 y 5 de 5",
    disciplina: "Historia del Arte",
    titulo: "Tres escenas de fusilamiento",
    apartados: [
      "Identifique las obras, autores y estilo artístico.",
      "Comente la obra correspondiente a la Imagen 3 y relaciónela con las imágenes 1 y 2, explicando el contexto histórico que subyace en cada una de las obras."
    ],
    documentos: [
      {
        nombre: "Imagen 1",
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2024-t5-arte-1.jpg",
        ancho: 775,
        alto: 422,
        alt: "Soldados deshumanizados apuntan a un grupo de mujeres y niños desnudos",
        solucion: "Pablo Picasso, _Masacre en Corea_, 1951. Museo Picasso, París.",
        credito: "© Sucesión Pablo Picasso. Imagen tomada del examen."
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2024-t5-arte-2.jpg",
        ancho: 284,
        alto: 190,
        alt: "Pelotón de espaldas ante un hombre de camisa blanca con los brazos en alto",
        solucion: "Francisco de Goya, _El 3 de mayo en Madrid o Los fusilamientos_, 1814. Museo del Prado, Madrid.",
        credito: "Dominio público; imagen tomada del examen.",
        nombre: "Imagen 2"
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2024-t5-arte-3.jpg",
        ancho: 500,
        alto: 303,
        alt: "Pelotón uniformado que dispara a tres hombres ante un muro",
        solucion: "Édouard Manet, _La ejecución del emperador Maximiliano_, 1868-1869. Kunsthalle, Mannheim.",
        credito: "Dominio público; imagen tomada del examen.",
        nombre: "Imagen 3"
      }
    ]
  },
  {
    id: "cl-2021-t12-historia",
    examen: "cl-2021-t12",
    parte: "Ejercicio 1 de 4",
    disciplina: "Historia",
    titulo: "Los baldíos y la propiedad de la tierra",
    apartados: [
      "a) Identifique el tema, autor y contexto histórico al que alude este texto.",
      "b) Analice y comente su contenido (extracto escrito en su redacción original)."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Informe sobre la enajenación de los baldíos.",
        solucion: "Gaspar Melchor de Jovellanos, _Informe de la Sociedad Económica de Madrid en el expediente de Ley Agraria_, 1795.",
        lectura: [
          "«Si el interés individual es el primer instrumento de la prosperidad de la agricultura, sin duda que ningunas leyes serán mas contrarias á los principios de la Sociedad que aquellas que, en vez de multiplicar, han disminuido este interés, disminuyendo la cantidad de propiedad individual y el número de propietarios particulares. Tales son las que, por una especie de desidia política, han dejado sin dueños ni colonos una preciosa porcion de las tierras cultivables de España, y alejando de ellas el trabajo de sus individuos han defraudado al Estado de todo el producto que el interés individual pudiera sacar de ellas. Tales son los baldíos.",
          "(...) Para esta enajenacion no propondrá la Sociedad ninguno de aquellos planes y sistemas de que tanto se habla en el expediente de Ley Agraria. Redúzcanse á propiedad particular los baldíos, y el Estado logrará un bien incalculable. Vendidos á dinero ó á renta, repartidos en enfiteusis ó en foro, enajenados en grandes ó en pequeñas porciones, la utilidad de la operacion puede ser mas ó menos grande ó mas ó menos pronta pero siempre será infalible, porque el interés de los adquirientes establecerá al cabo en estas tierras aquella division, aquel cultivo que según sus fondos y sus fuerzas y según las circunstancias del clima y suelo en que estuvieren sean mas convenientes; y cierto que si las leyes les dejaren obrar, no hay que temer que tomen el partido menos provechoso.",
          "Por otra parte, un método general y uniforme tendria muchos inconvenientes por la diferencia local de las provincias. Los repartimientos favorecen mas inmediatamente la poblacion, pero depositan las tierras en personas pobres é incapaces de hacer en ellas mejoras y establecimientos útiles por falta de capitales. Las ventas, por el contrario, llevándolas á poder de los ricos favorecen la acumulacion de la propiedad y provocan en los territorios despoblados al establecimiento de las labores inmensas, cuyo cultivo es siempre malo y dispendioso. Las infeudaciones hechas por el público y para el público tienen el inconveniente de ser embarazosas en su establecimiento y administracion, expuestas á fraudes y colusiones y tanto menos útiles á los progresos del cultivo cuanto, dividiendo el dominio del fondo del de la superficie, menguan la propiedad y por consiguiente el interés de los agentes de la agricultura.",
          "Es por lo mismo necesario acomodar las providencias á la situacion de cada provincia, y preferir en cada una las mas convenientes.»"
        ]
      }
    ]
  },
  {
    id: "cl-2021-t12-geografia",
    examen: "cl-2021-t12",
    parte: "Ejercicio 2 de 4",
    disciplina: "Geografía",
    titulo: "Relieves, mapas mudos, escala y demografía",
    apartados: [
      "a) Identifique estas dos formas de relieve e indique, a su vez, un lugar o una zona del planeta en la que es más habitual que se encuentren.",
      "b) Reconozca el país cuya capital se indica (n.º 1) y los 5 países limítrofes con sus respectivas capitales (asocie cada país con el número que figura en el mapa).",
      "c) Calcule la distancia real en kilómetros que separa -en línea recta- a las capitales de estos dos países africanos.",
      "d) Anote el resultado con el nombre de los dos países y las capitales que corresponden a los puntos señalados con chinchetas.",
      "e) Comente este mapa indicando la temática a la que hace referencia."
    ],
    documentos: [
      {
        nombre: "Imagen n.º 1",
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2021-t12-geografia-3.jpg",
        ancho: 753,
        alto: 552,
        alt: "Montaña de roca clara con los estratos inclinados",
        solucion: "Relieve plegado de una cordillera alpina.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen n.º 2",
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2021-t12-geografia-4.jpg",
        ancho: 747,
        alto: 546,
        alt: "Isla con un cono volcánico y un lago interior, vista desde el aire",
        solucion: "Relieve volcánico: cráter o caldera con lago. Parece el volcán Taal (Filipinas), en el Cinturón de Fuego del Pacífico.",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2021-t12-geografia-1.svg",
        ancho: 1100,
        alto: 730,
        alt: "Mapa mudo de Asia central con cinco países numerados y Taskent señalada",
        solucion: "1, Uzbekistán (Taskent); 2, Kazajistán (Astaná); 3, Kirguistán (Biskek); 4, Tayikistán (Dusambé); 5, Turkmenistán (Asjabad). El quinto país limítrofe, Afganistán (Kabul), no lleva número.",
        credito: "Dibujo vectorial propio a partir del examen.",
        nombre: "Mapa del apartado b"
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2021-t12-geografia-2.svg",
        ancho: 1100,
        alto: 1160,
        alt: "Mapa mudo de África con dos chinchetas, una distancia de 8 cm y la escala 1:78 000 000",
        solucion: "8 cm × 78 000 000 = 624 000 000 cm, es decir, 6240 km. Son Senegal (Dakar) y Kenia (Nairobi).",
        credito: "Dibujo vectorial propio a partir del examen.",
        nombre: "Mapa de los apartados c y d"
      },
      {
        nombre: "Mapa del apartado e",
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2021-t12-geografia-5.jpg",
        ancho: 1300,
        alto: 942,
        alt: "Mapa provincial de España con la variación de la población entre 2015 y 2020",
        pie: "«El mapa demográfico de España por provincias»: variación porcentual de la población entre julio de 2015 y julio de 2020 (Cinco Días, con datos del INE).",
        solucion: "Mapa de coropletas: crecen Madrid, Girona y los archipiélagos; pierden más población León y Zamora.",
        credito: "© Belén Trincado / Cinco Días, con datos del INE. Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cl-2021-t12-arte",
    examen: "cl-2021-t12",
    parte: "Ejercicio 3 de 4",
    disciplina: "Historia del Arte",
    titulo: "Cuatro obras para identificar y un bodegón",
    apartados: [
      "a) Indique el autor, título/tema, estilo artístico y cronología de estas obras de arte.",
      "b) Comente esta obra de arte conforme a procedimientos al uso."
    ],
    documentos: [
      {
        nombre: "Imagen n.º 1",
        tipo: "Arquitectura",
        imagen: "assets/practicas/cl-2021-t12-arte-1.jpg",
        ancho: 732,
        alto: 483,
        alt: "Edificio de madera y vidrio de perfil curvo",
        solucion: "ALA Architects, Biblioteca Central Oodi, Helsinki, 2018.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen n.º 2",
        tipo: "Arquitectura",
        imagen: "assets/practicas/cl-2021-t12-arte-2.jpg",
        ancho: 786,
        alto: 486,
        alt: "Vivienda blanca de volúmenes horizontales entre árboles",
        solucion: "Ludwig Mies van der Rohe, villa Tugendhat, Brno, 1928-1930.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen n.º 3",
        tipo: "Escultura",
        imagen: "assets/practicas/cl-2021-t12-arte-3.jpg",
        ancho: 381,
        alto: 525,
        alt: "Busto femenino de cabello suelto y camisa entreabierta",
        solucion: "Gian Lorenzo Bernini, _Costanza Bonarelli_, hacia 1636-1638. Museo del Bargello, Florencia.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen n.º 4",
        tipo: "Relieve",
        imagen: "assets/practicas/cl-2021-t12-arte-4.jpg",
        ancho: 789,
        alto: 474,
        alt: "Relieve dorado con figuras ante una arquitectura en perspectiva",
        solucion: "Lorenzo Ghiberti, historia de Jacob y Esaú, Puerta del Paraíso del baptisterio de Florencia, 1425-1452.",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2021-t12-arte-5.jpg",
        ancho: 1300,
        alto: 884,
        alt: "Bodegón con flores, copa dorada, frutos secos, rosquillas y jarra de peltre",
        solucion: "Clara Peeters, _Bodegón con flores, copa de plata dorada, almendras, frutos secos, dulces, panecillos, vino y jarra de peltre_, 1611. Museo del Prado, Madrid.",
        credito: "Dominio público; imagen tomada del examen.",
        nombre: "Obra del apartado b"
      }
    ]
  },
  {
    id: "cl-2021-covid-historia",
    examen: "cl-2021-covid",
    parte: "Ejercicio 1 de 4",
    disciplina: "Historia",
    titulo: "Un acuerdo de paz religiosa en el Imperio",
    apartados: [
      "a) Identifique el tema, autor y contexto histórico al que alude este texto.",
      "b) Analice y comente su contenido (extracto escrito en su redacción original).",
      "c) Complete el mapa histórico asociado al texto, indicando los países señalados con números."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Fragmento de un acuerdo entre príncipes.",
        solucion: "Paz de Augsburgo, 1555, entre Fernando I, en nombre de Carlos V, y los príncipes protestantes.",
        lectura: [
          "«12.ª La resolución en materia de religión y fe deberá buscarse por vías adecuadas y propias, puesto que, sin una paz duradera, no es posible lograr una decisión amigable y cristiana de la cuestión religiosa. Y por ello nos, los consejeros de los electores, por cuenta de tales electores, los príncipes presentes y los enviados y embajadores, ora seculares, ora eclesiásticos, de los príncipes ausentes, hemos elaborado este acuerdo, con el fin de restablecer la paz amadísima, de disipar en el Imperio la peligrosa desconfianza, y de impedir la destrucción final, de otro modo inminente, de esta honrada nación. A fin de facilitar una resolución final, cristiana y amigable de la escisión religiosa, hemos aceptado el guardar fidelidad permanente a este acuerdo, tal como se formula en los artículos arriba citados, para siempre e inviolablemente, observarlo fielmente, hasta tanto no sea conseguida una ordenación definitiva, cristiana y amigable de la religión y de la fe.",
          "Pero hasta tanto tal ordenación no advenga al Imperio, por medio de un concilio general, de una asamblea nacional o de conferencias y tratados, este tratado de paz permanecerá válido en cada uno de sus artículos y puntos, en espera de una decisión final en materia de religión y fe. Entonces se concluirá y establecerá en la forma arriba expuesta; o en cualquier otra, una paz perpetua, durable, incondicional y eterna. (...)»"
        ],
        nombre: "Texto"
      },
      {
        nombre: "Mapa",
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2021-covid-historia-2.jpg",
        ancho: 1218,
        alto: 891,
        alt: "Mapa de Europa en el siglo XVI con la división religiosa en colores",
        solucion: "Mapa de la división religiosa de Europa en el siglo XVI: en verde, el luteranismo; en ocre, el anglicanismo; en rosa, el calvinismo; en amarillo, el catolicismo; en rojo, Rusia ortodoxa y el Imperio turco. La copia conservada no deja leer la numeración.",
        credito: "Imagen tomada del examen. El examen cita como fuente jcdonceld.blogspot.com."
      }
    ]
  },
  {
    id: "cl-2021-covid-geografia",
    examen: "cl-2021-covid",
    parte: "Ejercicios 2 y 4 de 4",
    disciplina: "Geografía",
    titulo: "Climogramas, husos horarios, transportes y tiempo",
    apartados: [
      "2.a) Identifique estos dos diagramas ombrotérmicos (climogramas) e indique el paisaje natural con el cual es más habitual que se asocien.",
      "2.b) Calcule la diferencia horaria que existe -en función de los husos horarios- entre las capitales de los dos países destacados en el mapa.",
      "2.c) Anote junto al resultado el nombre de los 2 países y las 2 capitales que corresponden a los puntos señalados con chinchetas.",
      "2.d) Según este mapa (sin tener en cuenta los ajustes horarios de primavera y de otoño), si una persona viaja desde Madrid a Georgetown, en un trayecto de 5 horas en avión, que parte a las 10:00 hs. AM, ¿qué hora GMT será al llegar a su lugar de destino?",
      "2.e) Comente este mapa indicando la temática a la que hace referencia.",
      "4. Plantee cómo trabajaría esta imagen de modo que estudiantes de 3.º ESO puedan interpretar adecuadamente su contenido, contemplando estrategias y recursos, competencias clave, trabajo colaborativo y relación con otras asignaturas."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/cl-2021-covid-geografia-1.svg",
        ancho: 1240,
        alto: 480,
        alt: "Dos climogramas: uno con lluvias todo el año e invierno bajo cero y otro con verano seco",
        solucion: "1, continental húmedo: bosque caducifolio y mixto. 2, mediterráneo: bosque y matorral esclerófilos.",
        credito: "Redibujo vectorial propio; los valores se han leído sobre el gráfico del examen y son aproximados. El original procede de un libro de texto de Santillana.",
        nombre: "Climogramas"
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2021-covid-geografia-2.jpg",
        ancho: 1300,
        alto: 754,
        alt: "Mapamundi de husos horarios con chinchetas en América del Sur y el sureste asiático",
        solucion: "Bolivia (La Paz, sede del Gobierno; Sucre, capital constitucional; UTC−4) y Filipinas (Manila; UTC+8): 12 horas de diferencia. En el apartado d, si Madrid se sitúa en el huso del meridiano de Greenwich, como en el mapa, se llega a las 15:00 GMT; con la hora oficial española de invierno (GMT+1) serían las 14:00 GMT.",
        credito: "Imagen tomada del examen.",
        nombre: "Husos horarios"
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2021-covid-geografia-3.jpg",
        ancho: 1300,
        alto: 701,
        alt: "Mapa de ejes de transporte que unen ciudades de la península ibérica con Francia e Italia",
        solucion: "Red transeuropea de transporte (TEN-T): corredor Atlántico, en amarillo, y corredor Mediterráneo, en verde.",
        credito: "Mapa de la Comisión Europea, recortado; imagen tomada del examen.",
        nombre: "Mapa del apartado e"
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2021-covid-geografia-4.jpg",
        ancho: 1300,
        alto: 850,
        alt: "Mapa de isobaras del Atlántico y Europa occidental",
        solucion: "Borrasca profunda al oeste de la península ibérica: flujo del suroeste, templado y húmedo, con viento y lluvia, sobre todo en la fachada atlántica.",
        credito: "© AEMET; imagen tomada del examen.",
        nombre: "Mapa del tiempo"
      }
    ]
  },
  {
    id: "cl-2021-covid-arte",
    examen: "cl-2021-covid",
    parte: "Ejercicio 3 de 4",
    disciplina: "Historia del Arte",
    titulo: "Cuatro obras para identificar y un paisaje",
    apartados: [
      "a) Indique el autor, título/tema, estilo artístico y cronología de estas obras de arte.",
      "b) Comente esta obra de arte conforme a procedimientos al uso."
    ],
    documentos: [
      {
        nombre: "Imagen n.º 1",
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2021-covid-arte-1.jpg",
        ancho: 783,
        alto: 486,
        alt: "Vista elevada de Madrid con un cielo amarillento",
        solucion: "Antonio López, _Madrid desde Torres Blancas_, 1974-1982. Realismo.",
        credito: "© Antonio López, VEGAP. Imagen tomada del examen."
      },
      {
        nombre: "Imagen n.º 2",
        tipo: "Arquitectura",
        imagen: "assets/practicas/cl-2021-covid-arte-2.jpg",
        ancho: 714,
        alto: 489,
        alt: "Templo sobre podio con pórtico corintio",
        solucion: "Maison Carrée, Nimes, finales del siglo I a. C. - principios del I d. C.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen n.º 3",
        tipo: "Escultura",
        imagen: "assets/practicas/cl-2021-covid-arte-3.jpg",
        ancho: 825,
        alto: 474,
        alt: "Móvil de piezas planas de colores suspendidas de alambres",
        solucion: "Alexander Calder, móvil. Arte cinético, siglo XX.",
        credito: "© Calder Foundation. Imagen tomada del examen."
      },
      {
        nombre: "Imagen n.º 4",
        tipo: "Relieve",
        imagen: "assets/practicas/cl-2021-covid-arte-4.jpg",
        ancho: 717,
        alto: 489,
        alt: "Imposta con aves y roleos sobre un capitel en el que un hombre alza un cuchillo ante un altar",
        solucion: "Capitel del sacrificio de Isaac, iglesia de San Pedro de la Nave (El Campillo, Zamora), finales del siglo VII. Arte visigodo; la cronología se discute.",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2021-covid-arte-5.jpg",
        ancho: 1300,
        alto: 974,
        alt: "Tren que avanza por un puente envuelto en lluvia y vapor",
        solucion: "J. M. W. Turner, _Lluvia, vapor y velocidad. El gran ferrocarril del Oeste_, 1844. National Gallery, Londres.",
        credito: "Dominio público; imagen tomada del examen.",
        nombre: "Obra del apartado b"
      }
    ]
  },
  {
    id: "cl-2021-t5-historia",
    examen: "cl-2021-t5",
    parte: "Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Una nueva política hacia el Este",
    apartados: [
      "a) Identifique el tema, autor y contexto histórico al que alude este texto.",
      "b) Analice y comente su contenido (extracto del texto original)."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Declaración de gobierno sobre las relaciones entre las dos Alemanias.",
        solucion: "Willy Brandt, declaración de gobierno ante el Bundestag, 28 de octubre de 1969: la _Ostpolitik_.",
        lectura: [
          "Estamos decididos a salvaguardar la seguridad de la RFA y la cohesión de la nación alemana, a mantener la paz y a cooperar en un orden de paz europeo, a extender los derechos de bienestar de nuestro pueblo, así como a desarrollar nuestro país de forma que su posición en el mundo de mañana sea reconocida y asegurada. La política de este gobierno se sitúa bajo el signo de continuidad y bajo el signo de la renovación.",
          "Este gobierno presupone que solo se puede responder de una manera definitiva a las preguntas que han nacido, para el pueblo alemán, desde la segunda guerra mundial y de traición nacional del régimen hitleriano sino en el cuadro (marco) de un orden de paz europeo. (...)",
          "Los alemanes no sólo están unidos por su lengua y su historia, con su esplendor y su miseria, todos nosotros estamos en nuestra casa, en Alemania. Tenemos tareas y una responsabilidad común: la paz entre nosotros y la paz en Europa.",
          "Veinte años después de la fundación de la República Federal Alemana y la R.D.A. debemos evitar que las dos partes de la nación alemana se conviertan en extrañas la una a la otra: queda el objetivo de llegar a una vida en común mediante una vecindad ordenada.",
          "Aquí no se trata solamente de un interés alemán, porque también tiene su importancia para la paz en Europa y para las relaciones Este-Oeste. Nuestra actitud y la de nuestros amigos, respecto de las relaciones internacionales de la RDA, depende en buena parte de la actitud de Berlín-Este. Desde luego nosotros no queremos aminorar para nuestros compatriotas las ventajas del comercio internacional y las de los cambios culturales. (...)",
          "Uniéndose a la política de su predecesor, el gobierno federal declara que la voluntad de llegar a acuerdos valederos para la renuncia a la fuerza o la amenaza de la fuerza se aplique también a la R.D.A. (...)"
        ]
      }
    ]
  },
  {
    id: "cl-2021-t5-geografia",
    examen: "cl-2021-t5",
    parte: "Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Relieves, Oriente Próximo, escala y pirámide",
    apartados: [
      "a) Identifique estas dos formas de relieve e indique, a su vez, un lugar o una zona del planeta en la que es más habitual que se encuentren.",
      "b) Reconozca los países y las capitales que se indican en este mapa (asocie cada país con el número que figura en el mapa).",
      "c) Calcule la distancia real en kilómetros que separa -en línea recta- a las capitales de estos dos países africanos.",
      "d) Anote el resultado con el nombre de los dos países y las capitales que corresponden a los puntos señalados con chinchetas.",
      "e) Comente esta pirámide de población de España, conforme a la técnica correspondiente."
    ],
    documentos: [
      {
        nombre: "Imagen n.º 1",
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2021-t5-geografia-3.jpg",
        ancho: 744,
        alto: 507,
        alt: "Lengua de hielo que desciende entre montañas hasta el agua",
        solucion: "Glaciar de valle; zonas de alta latitud o alta montaña.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen n.º 2",
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2021-t5-geografia-4.jpg",
        ancho: 756,
        alto: 492,
        alt: "Ladera cubierta de bloques angulosos",
        solucion: "Acumulación de bloques por gelifracción (canchal o río de piedras), propia de medios periglaciares y de alta montaña.",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2021-t5-geografia-1.jpg",
        ancho: 1032,
        alto: 954,
        alt: "Mapa mudo de Oriente Próximo con cinco países numerados",
        solucion: "1, Líbano (Beirut); 2, Jordania (Amán); 3, Irak (Bagdad); 4, Siria (Damasco); 5, Catar (Doha).",
        credito: "Imagen tomada del examen.",
        nombre: "Mapa del apartado b"
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2021-t12-geografia-2.svg",
        ancho: 1100,
        alto: 1160,
        alt: "Mapa mudo de África con dos chinchetas, una distancia de 8 cm y la escala 1:78 000 000",
        solucion: "8 cm × 78 000 000 = 6240 km. Son Senegal (Dakar) y Kenia (Nairobi).",
        credito: "Dibujo vectorial propio a partir del examen.",
        nombre: "Mapa de los apartados c y d"
      },
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/cl-2021-t5-geografia-2.svg",
        ancho: 1100,
        alto: 625,
        alt: "Pirámide de población de España en 2020",
        solucion: "Pirámide regresiva: base estrecha, máxima anchura entre los 40 y los 49 años por la generación del _baby boom_ y la inmigración, y cúspide ancha con predominio femenino.",
        credito: "Dibujo vectorial propio a partir del examen.",
        nombre: "Pirámide"
      }
    ]
  },
  {
    id: "cl-2021-t5-arte",
    examen: "cl-2021-t5",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Dos perros, un campo de color y una fiera",
    apartados: [
      "a) Indique el autor, título/tema, estilo artístico y cronología de estas obras de arte.",
      "b) Comente la imagen n.º 1 siguiendo la técnica que se aplica en estos casos."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2021-t5-arte-1.jpg",
        ancho: 1011,
        alto: 648,
        alt: "Dos perros atados junto a unas escopetas",
        solucion: "Francisco de Goya, _Perros en traílla_, 1775. Museo del Prado, Madrid.",
        credito: "Dominio público; imagen tomada del examen.",
        nombre: "Imagen n.º 1"
      },
      {
        nombre: "Imagen n.º 2",
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2021-t5-arte-2.jpg",
        ancho: 636,
        alto: 927,
        alt: "Bandas horizontales naranja, negra, blanca y rosa",
        solucion: "Mark Rothko, _White Center (Yellow, Pink and Lavender on Rose)_, 1950.",
        credito: "© Kate Rothko Prizel y Christopher Rothko. Imagen tomada del examen."
      },
      {
        nombre: "Imagen n.º 3",
        tipo: "Escultura",
        imagen: "assets/practicas/cl-2021-t5-arte-3.jpg",
        ancho: 711,
        alto: 486,
        alt: "Felino de piedra con las fauces abiertas",
        solucion: "Leona de Baena (Córdoba), escultura ibérica de caliza, siglos VI-V a. C. Museo Arqueológico Nacional, Madrid. Identificada por su descripción publicada: echada sobre un plinto, hocico plano, dientes cúbicos y colmillos apuntados.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cl-2018-historia",
    examen: "cl-2018",
    parte: "Comentario de texto histórico",
    disciplina: "Historia",
    titulo: "La sucesión de los condados",
    apartados: [
      "Comentario de 1 texto histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Disposiciones sobre la herencia de condados y honores.",
        solucion: "Capitular de Quierzy, Carlos el Calvo, 877.",
        lectura: [
          "Si muriese el conde y su hijo estuviese con nosotros, nuestro hijo con nuestros otros fieles ordene, entre los que fueren más familiares y más próximos, el que con los ministeriales de este condado y el obispo provea del condado, hasta que se nos notifique. Mas si tuviere un hijo pequeño, éste, con los ministeriales de dicho condado y el obispo en cuya parroquia habitare, provea del condado hasta que nos llegue la noticia. Pero si no tuviere hijo, nuestro hijo con nuestros otros fieles ordene el que, con los ministeriales del mismo condado y el obispo provea del condado, en tanto se haga nuestro mandato sobre ello. Y por esto nadie se sienta airado, si este condado lo damos a otro al que Nos quisiéramos, y no al que hasta entonces proveyó de él. Lo mismo ha de hacerse respecto de nuestros vasallos. Y queremos y expresamente mandamos, que tanto los obispos como los abades y condes y también nuestros otros fieles procuren guardar lo mismo a sus hombres; y tanto de los obispados como de las abadías, se ocupen el obispo vecino y el conde, para que por nosotros no se disipen las cosas y derechos eclesiásticos y nadie impida hacer limosna con ellos. Y si lo intentare, según las leyes humanas componga esto, y según las leyes eclesiásticas satisfaga a la iglesia que lesionó, y satisfaga nuestra multa, según la clase de su culpa y a Nos placiere.",
          "Si alguno de nuestros fieles después de nuestra muerte, movido por amor a Dios y a nosotros, quisiere renunciar al siglo y tuviere hijo o pariente que sirva para la cosa pública, sus honores pueda dárselos a él como mejor quiera. Y si quisiese vivir tranquilamente en su alodio nadie se atreva a causarle cualquier dificultad, ni por otro alguno se le reclame nada, a no ser para que vaya a defender la patria."
        ]
      }
    ]
  },
  {
    id: "cl-2018-arte",
    examen: "cl-2018",
    parte: "Comentario de obras de arte",
    disciplina: "Historia del Arte",
    titulo: "Un busto, un pabellón y una miniatura",
    apartados: [
      "Comentario de 3 obras de arte."
    ],
    documentos: [
      {
        nombre: "Arte A",
        tipo: "Escultura",
        imagen: "assets/practicas/cl-2018-arte-1.jpg",
        ancho: 490,
        alto: 805,
        alt: "Hombre calvo de rostro demacrado, con túnica",
        solucion: "Donatello, el profeta Habacuc, llamado lo Zuccone, hacia 1423-1435. Museo dell’Opera del Duomo, Florencia.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Arte B",
        tipo: "Arquitectura",
        imagen: "assets/practicas/cl-2018-arte-2.jpg",
        ancho: 1440,
        alto: 1028,
        alt: "Maqueta de un edificio racionalista con una escalera exterior",
        solucion: "Josep Lluís Sert y Luis Lacasa, Pabellón de la República Española en la Exposición Internacional de París, 1937. Maqueta de Jorge Brunet, 1978. Museo Reina Sofía.",
        credito: "Maqueta del examen, en una fotografía mayor. © Museo Nacional Centro de Arte Reina Sofía, AS06432. Se incluye como cita, para su comentario."
      },
      {
        tipo: "Miniatura",
        imagen: "assets/practicas/cl-2018-arte-3.jpg",
        ancho: 267,
        alto: 264,
        alt: "Miniatura de un guerrero con cota de malla y un joven que corta la cabeza a otro",
        solucion: "David y Goliat, miniatura de la Biblia románica de San Isidoro de León, de 1162. Identificación muy probable: la letra y las armas son del siglo XII, no de la biblia mozárabe del año 960, que se guarda en el mismo lugar.",
        credito: "Dominio público; imagen tomada del examen.",
        nombre: "Arte C"
      }
    ]
  },
  {
    id: "cl-2018-geografia",
    examen: "cl-2018",
    parte: "Comentario de imágenes de geografía",
    disciplina: "Geografía",
    titulo: "Un sumidero y una cliserie",
    apartados: [
      "Comentario de 2 imágenes de geografía."
    ],
    documentos: [
      {
        nombre: "Geografía A",
        tipo: "Fotografía",
        imagen: "assets/practicas/cl-2018-geografia-1.jpg",
        ancho: 422,
        alto: 562,
        alt: "Agua de un arroyo que se precipita por un hundimiento del terreno",
        solucion: "Sumidero o ponor, forma kárstica de absorción.",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/cl-2018-geografia-2.jpg",
        ancho: 1296,
        alto: 509,
        alt: "Corte de una montaña con la vegetación escalonada en las vertientes sur y norte",
        solucion: "Cliserie de una montaña del interior peninsular: encinar y alcornocal en las zonas bajas, melojar en la umbría y matorral en la cumbre. Muestra el efecto de la altitud y de la orientación.",
        credito: "Imagen tomada del examen, que no indica la fuente.",
        nombre: "Geografía B"
      }
    ]
  },
  {
    id: "md-2021-ap-historia",
    examen: "md-2021-ap",
    parte: "Práctica de Historia",
    disciplina: "Historia",
    titulo: "Consejos a un rey de muchos reinos",
    apartados: [
      "Realice un análisis y comentario del documento histórico que a continuación se expone."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Memorial dirigido al rey.",
        solucion: "_Gran Memorial_ del conde-duque de Olivares a Felipe IV, 1624.",
        lectura: [
          "“Tenga Vuestra Majestad por el negocio más importante de su monarquía el hacerse rey de España; quiero decir, Señor, que no se contente Vuestra Majestad con ser rey de Portugal, de Aragón, de Valencia, conde de Barcelona, sino que trabaje y piense con consejo maduro y secreto por reducir estos reinos de que se compone España al estilo y las leyes de Castilla [...].",
          "Tres son, Señor, los caminos que a Vuestra Majestad le puede ofrecer la ocasión y la atención en esta parte, y aunque muy diferentes, podría la disposición de Vuestra Majestad juntarlos y que, sin parecerlo, se ayudasen el uno al otro. El primero, señor, y el más dificultoso de conseguir, pero el mejor pudiendo ser, sería que Vuestra Majestad favoreciese los de aquellos reinos introduciéndolos en Castilla, casándolos en ella y los de acá allá. [...] por la admisión a los oficios y dignidades de Castilla se olvidasen de los corazones de manera que aquellos privilegios [...]. El segundo sería si hallándose Vuestra Majestad con alguna gruesa armada y gente desocupada introdujese el tratar de estas materias por vía de negociación, dándole la mano a aquel poder con la inteligencia y procurando que, obrando mucho la fuerza, se desconozca lo más que se pudiere, disponiendo como sucedido acaso, lo que tocare a las armas y al poder. El tercer camino, aunque no con medio tan justificadero pero el más eficaz, sería que, hallándose Vuestra Majestad con esta fuerza que dije, fuera en persona como a visitar aquel reino donde hubiere de hacer el efecto y hacer que se ocasione algún tumulto popular grande, y con este pretexto meter la gente, y con ocasión de sosiego general y prevención en adelante, como por nueva conquista, asentar y disponer las leyes en la conformidad de las de Castilla, y de esta misma manera irlo ejecutando en los otros reinos.”"
        ]
      }
    ]
  },
  {
    id: "md-2021-ap-arte",
    examen: "md-2021-ap",
    parte: "Práctico de Historia del Arte",
    disciplina: "Historia del Arte",
    titulo: "Un gran edificio de hierro y vidrio",
    apartados: [
      "Comente la obra, atendiendo a su autor, cronología, contexto, así como a sus aspectos formales estilísticos y técnicos, y su posible influencia y proyección."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/md-2021-ap-arte-1.jpg",
        ancho: 886,
        alto: 578,
        alt: "Grabado de un edificio de hierro y cristal con una gran bóveda y público delante",
        solucion: "Joseph Paxton, Crystal Palace, Londres, Exposición Universal de 1851.",
        credito: "Dominio público; imagen tomada del examen."
      }
    ]
  },
  {
    id: "md-2021-ap-geografia",
    examen: "md-2021-ap",
    parte: "Práctico de Geografía",
    disciplina: "Geografía",
    titulo: "Un pueblo al pie de una fortaleza",
    apartados: [
      "Realice el análisis y comentario del paisaje."
    ],
    documentos: [
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/md-2021-ap-geografia-1.jpg",
        ancho: 1300,
        alto: 978,
        alt: "Caserío compacto con naves, campos cultivados, una ancha franja de bosque y llanura al fondo, desde una fortaleza",
        solucion: "Paisaje rural de llanura con poblamiento concentrado, regadío y una extensa masa de pinar, visto desde una fortaleza. El examen no indica el lugar. Podría ser Íscar (Valladolid), en Tierra de Pinares: por confirmar.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "md-2021-historia",
    examen: "md-2021",
    parte: "Práctico de Historia",
    disciplina: "Historia",
    titulo: "De Vasco de Gama a la independencia de Mozambique",
    apartados: [
      "Realice un análisis y comentario del documento histórico que a continuación se expone."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Con la llegada del navegante Vasco de Gama en 1498 a la isla de Mozambique, durante su ruta comercial hacia las Indias, comenzó la incursión de Portugal en el África Oriental. A partir de entonces, desde los enclaves costeros controlados por comerciantes musulmanes, los militares portugueses avanzaron hacia el sur (Sofala) y se adentraron hacia las tierras del interior en busca de las minas de oro. Durante siglos, se expandieron territorialmente, fundaron ciudades a lo largo del río Zambeze, cristianizaron a los oriundos que habitaban la región y, finalmente, consiguieron dominar al poderoso Imperio Mwenemutapa en 1629. A partir de entonces, militares portugueses y compañías privadas comenzaron a implantar un férreo sistema colonial en Mozambique, que fue internacionalmente reconocido en la Conferencia de Berlín en 1885, y llegó a convertirse, al igual que Angola y Guinea Bissau, en Provincia de Ultramar de Portugal en 1951.",
          "En aquellos años, y a pesar de los planes de desarrollo para extender las infraestructuras nacionales y mejorar la economía, las ideologías comunistas y anticoloniales, junto a los movimientos de liberación, comenzaron a calar entre las tribus y comunidades nativas. En 1964, el Frente de Liberación de Mozambique (FRELIMO) —especialmente fuerte en la zona rural del centro y norte del país, y liderado, entre otros, por Samora Machel— declaró la guerra a Portugal, cuyo poder se limitaba entonces a las grandes ciudades; entre ellas, la capital Maputo.",
          "Comenzó así una larga y cruenta «guerra de guerrillas» por la independencia —que en Lisboa denominaron campañas ultramarinas, pues nunca consideraron colonias a las 5 provincias africanas, sino parte de la nación «pluricontinental y multirracial»—, que exigió a la metrópoli el refuerzo militar para doblegar a los rebeldes de FRELIMO, apoyados con armas y financiación de la URSS y la República de China.",
          "Sin embargo, el final de la guerra no se resolvió en el estancado frente de batalla, sino que fue propiciado por la Revolución de los Claveles de 1974 en Lisboa y el derrocamiento del Estado Novo fundado por Salazar en 1933. Así, el nuevo gobierno revolucionario de Lisboa, sustentado en un ideario socialista y proclive a los movimientos guerrilleros con igual pensamiento, dio orden de regresar a los militares de ultramar y declaró la independencia de Mozambique el 25 de junio de 1975."
        ],
        solucion: "Fuente secundaria reciente; el examen no indica el autor. Se han corregido dos erratas del enunciado: «Solafa» por Sofala y «el tribus» por las tribus. Matiz para el comentario: la guerra colonial también se libró en Angola y en Guinea, y la Conferencia de Berlín se clausuró en febrero de 1885."
      }
    ]
  },
  {
    id: "md-2021-arte",
    examen: "md-2021",
    parte: "Práctico de Historia del Arte",
    disciplina: "Historia del Arte",
    titulo: "La fachada y las bóvedas de una catedral",
    apartados: [
      "Comente la obra, atendiendo a su autor, cronología, contexto, así como a sus aspectos formales estilísticos y técnicos, y su posible influencia y proyección."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/md-2021-arte-1.jpg",
        ancho: 1013,
        alto: 1300,
        alt: "Fachada entre dos torres y vista interior de la cúpula y las bóvedas",
        solucion: "Catedral de Jaén. Trazas de Andrés de Vandelvira, siglo XVI; fachada de Eufrasio López de Rojas, iniciada en 1667.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "md-2021-geografia",
    examen: "md-2021",
    parte: "Práctico de Geografía",
    disciplina: "Geografía",
    titulo: "Población y densidad por provincias",
    apartados: [
      "Realice el análisis y comentario del mapa, relacionando los fenómenos mostrados y aportando soluciones."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/md-2021-geografia-1.jpg",
        ancho: 1500,
        alto: 1132,
        alt: "Mapa provincial de España con la densidad en colores y la población total en círculos",
        solucion: "Mapa de coropletas y símbolos proporcionales, 2015. Contraste entre Madrid y la periferia litoral, densas, y el interior despoblado.",
        credito: "© Instituto Geográfico Nacional, CC BY 4.0; imagen tomada del examen.",
        enlaces: [["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/deed.es"]]
      }
    ]
  },
  {
    id: "md-2023-e-historia",
    examen: "md-2023-e",
    parte: "Ejercicio de Historia",
    disciplina: "Historia",
    titulo: "La casa de un castro vettón",
    apartados: [
      "Comentario de la fuente, según los criterios del examen: localización, análisis y contenidos específicos."
    ],
    documentos: [
      {
        nombre: "Texto",
        tipo: "Estudio arqueológico",
        lectura: [
          "Toda esta concepción del espacio doméstico, su organización y su diferente tratamiento estructural, pone de manifiesto unos conocimientos técnicos y organizativos desconocidos hasta el momento en el mundo vettón y sitúan a estos, al menos en los momentos finales de su desarrollo, en un claro proceso de transformación, que ya se intuía, coincidente con el denominado proceso de oppidización de los castros vettones.",
          "Lo que sí parece cierto es que todos estos elementos novedosos en la arquitectura doméstica no parecen ser originarios de la zona, sino que tienen aires claramente orientales. La tradición constructiva en este espacio geográfico se ligaba más a la utilización exclusiva del adobe y tapial en el levantamiento de los muros, en las que las distintas dependencias se articulan en el interior del espacio techado siguiendo el modelo de El Raso, que al modelo descrito en la casa «C». No podemos dejar de señalar que esta vivienda se apoya en la muralla meridional del primer recinto, lo que supone que la superficie delimitada por el muro perimetral se sitúa por encima de los 250 metros cuadrados, lo que supone a su vez que nos encontraríamos ante la vivienda más grande de las conocidas en el mundo vettón."
        ],
        solucion: "Francisco Javier González-Tablas Sastre, 2008. El examen no nombra el yacimiento: es el castro de La Mesa de Miranda (Chamartín, Ávila), donde el mismo autor estudia la casa «C» en un artículo de 2009. Trata del proceso de formación de los _oppida_.",
        enlaces: [["Leer el artículo de 2009, con los planos de la casa «C»", "https://revistas.usal.es/uno/index.php/0514-7336/article/download/7209/7282/25542"]]
      },
      {
        nombre: "Planta de la vivienda",
        tipo: "Plano",
        imagen: "assets/practicas/md-2023-e-historia-1.jpg",
        ancho: 1143,
        alto: 1036,
        alt: "Planta de una casa con patio, puerta al norte, ocho estancias numeradas y la muralla al sur",
        solucion: "Planta de la casa «C»: patio de entrada, ocho estancias alrededor de una sala central con hogar y muro sur junto a la muralla. Los puntos sitúan los hallazgos.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "md-2023-e-geografia",
    examen: "md-2023-e",
    parte: "Ejercicio de Geografía",
    disciplina: "Geografía",
    titulo: "Hidrograma de una estación de aforo",
    apartados: [
      "Comentario de la fuente, según los criterios del examen: localización, análisis y contenidos específicos."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/md-2023-e-geografia-1.svg",
        ancho: 1000,
        alto: 560,
        alt: "Coeficientes mensuales de caudal con máximo en mayo y mínimo en septiembre",
        solucion: "Máximo en mayo y junio por la fusión de la nieve y estiaje de agosto a octubre: régimen nivopluvial. Módulo: 26,58 m³/s; caudal relativo: 19,10 l/s/km².",
        credito: "Redibujo vectorial propio con los datos del examen."
      }
    ]
  },
  {
    id: "md-2023-e-arte",
    examen: "md-2023-e",
    parte: "Ejercicio de Historia del Arte",
    disciplina: "Historia del Arte",
    titulo: "Una torre de hormigón",
    apartados: [
      "Comentario de la fuente, según los criterios del examen: localización, análisis y contenidos específicos."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/md-2023-e-arte-1.jpg",
        ancho: 1300,
        alto: 1295,
        alt: "Torre de hormigón formada por cilindros y balcones circulares",
        solucion: "Francisco Javier Sáenz de Oiza, Torres Blancas, Madrid, 1964-1969. Organicismo y brutalismo.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "md-2023-r-arte",
    examen: "md-2023-r",
    parte: "Documento artístico",
    disciplina: "Historia del Arte",
    titulo: "La gran ciudad en llamas",
    apartados: [
      "El examen no añade instrucciones: «Documento de tipo artístico»."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/md-2023-r-arte-1.jpg",
        ancho: 1300,
        alto: 1290,
        alt: "Multitud y edificios en rojos intensos, con planos que se cruzan",
        solucion: "George Grosz, _Metrópolis_, 1916-1917. Museo Nacional Thyssen-Bornemisza, Madrid.",
        credito: "© Estate of George Grosz. Imagen tomada del examen."
      }
    ]
  },
  {
    id: "md-2023-r-historia",
    examen: "md-2023-r",
    parte: "Documento histórico",
    disciplina: "Historia",
    titulo: "«Jamás, jamás, jamás»",
    apartados: [
      "El examen no añade instrucciones: «Documento de tipo histórico»."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Discurso del ministro de la Guerra ante las Cortes.",
        solucion: "Juan Prim, Cortes Constituyentes, febrero de 1869, tras la revolución de 1868.",
        lectura: [
          "“El Sr. Ministro de la Guerra tiene la palabra:",
          "Parecerá innecesario, Sres. Diputados, que después de haber hablado el Sr.Presidente del Gobierno, todavía provisional, se levante a hablar el Ministro de la Guerra, con tanta menos razón, cuanto que no podré decir sino que estoy completamente de acuerdo con lo manifestado por S. S. Pero el acto es solemne, la Cámara va a empezar sus trabajos, que deben regenerar el país: ¡ahora o nunca, señores Diputados! Y he creído que no estaría de más el dirigiros la palabra, siquiera sea por pocos momentos.",
          "El Gobierno provisional tiene en esta Cámara muchos y muy buenos amigos personales y políticos; los tiene en los bancos de enfrente, que le harán tal vez cruda oposición; enemigos personales no creo que tengamos ni uno solo. Ya nos iremos conociendo; pero entre tanto, dignaos todos aceptar mi parabién y cordial saludo.",
          "He dicho que estaba perfectamente de acuerdo con el Sr. Duque de Valencia. (Sensación de asombro). Siento haber confundido el nombre de mi ilustre amigo el Sr. Duque de la Torre con el magnate de otros tiempos, que fue siempre mi enemigo. Pero ya no existe. ¡Paz a los muertos, y Dios le perdone como le perdono yo! (Bravo; bien.)",
          "He dicho, pues, que estaba de acuerdo con el Sr. Duque de la Torre. Pero este acuerdo no es de hoy, ni empezó el día que se constituyó el Gobierno provisional: viene de más lejos. Este perfecto acuerdo parte desde el día que, viendo el vilipendio en que vivía la patria, puestas las manos sobre el puño de nuestras espadas, juramos por el honor consagrar nuestro reposo, nuestras fortunas y nuestras vidas, si necesario fuese, al triunfo de la libertad de la patria, entonces escarnecida y mancillada.",
          "Sí, Sres. Diputados: nosotros en primer término, ayudados por nuestros compañeros y amigos, preparamos la mina revolucionaria: el ilustre Sr. Topete le aplicó la mecha, que era lo más difícil, y la mina estalló con tal estrépito, que aquella dinastía secular quedó hecha trizas y desapareció para siempre de nuestra España. (Bien, bien.)",
          "Bien sé yo que en asuntos políticos de tanta monta parecerá indiscreto el aplicar la palabra siempre, como no debe aplicarse la palabra jamás; pero es tal la convicción que tengo de que la dinastía de Borbón se ha hecho imposible en España, que no vacilo en decir que no volverá jamás. (Estrepitosos aplausos.)",
          "La historia nos presenta varios casos de reyes que habiendo sido arrojados de sus tronos volvieron a conquistarlos; pero no conozco un solo caso en que los reyes hayan sido despedidos a impulsos de una opinión tan unánime, como que bastaron doce días para que no quedara ni un girón de su bandera; y de ahí parte mi convicción, la más profunda, de que la dinastía caída no volverá jamás, jamás, jamás. (Bravo, bravo).",
          "(…)Si el camino que hemos de seguir es llano y es despejado, en cualquier puesto estaré bien; pero si el camino estuviese lleno de abrojos y precipicios y peligros, en este caso yo os pediré para el noble Duque de la Torre, para el ilustre Sr. Topete y para mí, el puesto de honor: nos permitiréis que marchemos a la cabeza de ese movimiento, y yo os aseguro que vuestras esperanzas no serán defraudadas. (Bravo, bien; aplausos.)”."
        ]
      }
    ]
  },
  {
    id: "md-2023-r-geografia",
    examen: "md-2023-r",
    parte: "Documento geográfico",
    disciplina: "Geografía",
    titulo: "Precipitación media anual en España",
    apartados: [
      "El examen no añade instrucciones: «Documento de tipo geográfico»."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/md-2023-r-geografia-1.jpg",
        ancho: 1035,
        alto: 758,
        alt: "Mapa de España con la precipitación media anual en colores",
        solucion: "Mapa de isoyetas: contraste entre la España húmeda, al norte y en las montañas, y la seca, con mínimos en el sureste y en parte de Canarias.",
        credito: "© Instituto Geográfico Nacional, CC BY 4.0; imagen tomada del examen.",
        enlaces: [["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/deed.es"]]
      }
    ]
  },
  {
    id: "md-2025-arte",
    examen: "md-2025",
    parte: "Documento artístico",
    disciplina: "Historia del Arte",
    titulo: "Un grupo de seis hombres de bronce",
    apartados: [
      "El examen no añade instrucciones: «Documento de tipo artístico»."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/md-2025-arte-1.jpg",
        ancho: 1300,
        alto: 976,
        alt: "Grupo de bronce de hombres con túnicas y gestos de abatimiento",
        solucion: "Auguste Rodin, _Los burgueses de Calais_, 1884-1889.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "md-2025-historia",
    examen: "md-2025",
    parte: "Documento histórico",
    disciplina: "Historia",
    titulo: "¿Vender o arrendar los bienes nacionales?",
    apartados: [
      "El examen no añade instrucciones: «Documento de tipo histórico»."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Alegato a favor de la enfiteusis.",
        solucion: "Álvaro Flórez Estrada, crítica a la desamortización de Mendizábal, 1836.",
        lectura: [
          "“(…) La cuestión que hay que resolver es la siguiente: ¿el gobierno debe pagar de una vez toda su deuda dando fincas en lugar de dinero, o convendrá que arriende en enfiteusis todas estas fincas y reparta su renta entre los acreedores? Hacer ver que el segundo método es el único justo, (…) y por consiguiente, ventajoso al sostén del trono (…)",
          "Con el plan de venta, todas las clases de la sociedad quedan altamente perjudicadas; solo ganan los especuladores en la degradación del ser humano; solo ganan los hombres habituados a enriquecerse escandalosamente en pocos días, sin más trabajo que el de especular sobre la ignorancia y la miseria de los pueblos, sobre la injusticia y desfachatez de los gobernantes.",
          "En cambio, con el sistema enfitéutico, todas las familias de la clase proletaria serían dueñas del dominio útil de la tierra que cultivasen, y, por consiguiente, interesadas en sostener las reformas y el trono (…), pues en ellas verían cifrado su bienestar. (…) La enfiteusis es un sistema que, creando a favor del colono una casi propiedad, forma una clase de individuos tan industriosos y tan ricos como si fuesen propietarios. Este solo sistema es el que, inspirando al labrador una completa confianza, le estimula a cultivar la tierra ajena como si fuera propia”."
        ]
      }
    ]
  },
  {
    id: "md-2025-geografia",
    examen: "md-2025",
    parte: "Documento geográfico",
    disciplina: "Geografía",
    titulo: "Corte geológico de la sierra a Arganda",
    apartados: [
      "El examen no añade instrucciones: «Documento de tipo geográfico»."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/md-2025-geografia-1.jpg",
        ancho: 1659,
        alto: 936,
        alt: "Bloque geológico desde los Montes Carpetanos hasta Arganda, con nombres, números y leyenda",
        solucion: "Corte geológico de la sierra de Guadarrama y la cuenca de Madrid: bloques del zócalo levantados y hundidos por fallas (_horst_ y _graben_) y relleno sedimentario horizontal rematado por la caliza del páramo.",
        credito: "Dibujo del examen rehecho por OPÓgina para verlo más nítido, con las mismas rocas, fallas, números y nombres. El original, que no indica la fuente, está en el PDF."
      }
    ]
  },
  {
    id: "vc-2025-historia",
    examen: "vc-2025",
    parte: "Primera prueba, parte B · Historia",
    disciplina: "Historia",
    titulo: "La respuesta de los indios",
    apartados: [
      "Con los documentos que se relacionan a continuación, desde un enfoque competencial y contextualizado, realice un análisis crítico de los mismos, considere su interrelación en una visión globalizadora, su conexión con el conocimiento del entorno social, geográfico y cultural y el posible uso didáctico de los documentos en el aula."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Reflexión sobre la conquista de América.",
        solucion: "Michel de Montaigne, «De los carruajes», _Ensayos_, libro III, 1588.",
        lectura: [
          "“…Nos hemos servido de la ignorancia de los indígenas para mejor plegarlos a la tradición, la lujuria, la avaricia y toda suerte de inhumanidad y crueldad, a imagen y ejemplo de nuestras costumbres. ¿Quién puso nunca tan alto precio al servicio de la mercadería y del negocio? Tantas ciudades arrasadas, tantas naciones exterminadas, tantos millones de personas acuchilladas, la más rica y bella parte del Mundo destruida en aras del comercio de las perlas y la pimienta.",
          "Algunos españoles, navegando en busca de riquezas mineras, desembarcaron en una comarca fértil y agradable, muy poblada, y dirigieron a sus habitantes los discursos acostumbrados: ellos eran gentes pacíficas que venían de lejos, enviados por el Rey de Castilla, a quien el Papa, representante de Dios en la Tierra, había otorgado el dominio sobre las Indias. Que si ellos querían ser tributarios suyos serían bien tratados. También les hablaban de la creencia en un solo dios y de la verdad de nuestra religión, aconsejándoles que la aceptaran y añadiendo algunas amenazas.",
          "La respuesta de los indios fue: Que si eran pacíficos, no tenían aspecto de tales. Que su rey debía ser muy pobre y necesitado, puesto que tenía que pedir, y que quien le había otorgado el dominio de sus tierras debía ser hombre amante de querellas, pues daba lo que no era suyo a riesgo de suscitar cuestiones con los primitivos poseedores. Que oro tenían poco, y era cosa que no tenían en ninguna estimación porque no les era de utilidad para la vida que hacían, la cual procuraban que transcurriera en paz y felicidad, así que, podían tomar todo el que encontraran. En cuanto a la doctrina de un dios único, les parecía buena pero no querían cambiar su religión…”"
        ]
      }
    ]
  },
  {
    id: "vc-2025-geografia",
    examen: "vc-2025",
    parte: "Primera prueba, parte B · Geografía",
    disciplina: "Geografía",
    titulo: "La pobreza infantil en la Unión Europea",
    apartados: [
      "Con los documentos que se relacionan a continuación, desde un enfoque competencial y contextualizado, realice un análisis crítico de los mismos, considere su interrelación en una visión globalizadora, su conexión con el conocimiento del entorno social, geográfico y cultural y el posible uso didáctico de los documentos en el aula."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/vc-2025-geografia-1.svg",
        ancho: 960,
        alto: 1040,
        alt: "Barras con el porcentaje de menores en riesgo de pobreza por países de la Unión Europea en 2023",
        solucion: "Indicador AROPE para menores de 18 años. España, con el 34,5 %, es la segunda tras Rumanía y supera en casi diez puntos la media de la Unión (24,8 %).",
        credito: "Redibujo vectorial propio, con los países en castellano. Datos: Eurostat (ilc_pecs01), CC BY 4.0."
      }
    ]
  },
  {
    id: "vc-2025-arte",
    examen: "vc-2025",
    parte: "Primera prueba, parte B · Arte",
    disciplina: "Historia del Arte",
    titulo: "Una pareja de bronce con cetro",
    apartados: [
      "Con los documentos que se relacionan a continuación, desde un enfoque competencial y contextualizado, realice un análisis crítico de los mismos, considere su interrelación en una visión globalizadora, su conexión con el conocimiento del entorno social, geográfico y cultural y el posible uso didáctico de los documentos en el aula."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/vc-2025-arte-1.jpg",
        ancho: 1228,
        alto: 1300,
        alt: "Dos figuras fantásticas sentadas, una con cuernos y otra con cola de sirena",
        solucion: "Max Ernst, _Capricornio_, 1947-1948; fundida en bronce después. Surrealismo.",
        credito: "© Max Ernst, VEGAP. Imagen tomada del examen."
      }
    ]
  },
  {
    id: "an-2025-a-historia",
    examen: "an-2025",
    parte: "Ejercicio 1A",
    disciplina: "Historia",
    titulo: "La tempestad de junio de 1936",
    apartados: [
      "Ejercicio 1: Analice y comente el siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Intervención parlamentaria en respuesta a las derechas.",
        solucion: "Dolores Ibárruri, Cortes, 16 de junio de 1936 (_Diario de Sesiones_).",
        lectura: [
          "[…] Pero antes permítame Su Señoría poner al descubierto la dualidad del juego, es decir, las maniobras de las derechas, que mientras en las calles realizan la provocación, envían aquí unos hombres que, con cara de niños ingenuos, vienen a preguntarle al Gobierno qué pasa y a dónde vamos. Señores de las derechas, vosotros venís aquí a rasgar vuestras vestiduras escandalizados y a cubrir vuestras frentes de ceniza, mientras, [...] alguien, que vosotros conocéis y que nosotros no desconocemos tampoco, manda elaborar uniformes de la Guardia civil con intenciones que vosotros sabéis y que nosotros no ignoramos, y mientras, también, por la frontera de Navarra, Sr. Calvo Sotelo, envueltas en la bandera española, entran armas y municiones […] Como digo, los hechos son mucho más convincentes que las palabras. Yo he de referirme, no solamente a los ocurridos desde el 16 de febrero, sino un poco tiempo más atrás, porque las tempestades de hoy son consecuencia de los vientos de ayer.",
          "¿Qué ocurrió desde el momento en que abandonaron el Poder los elementos verdaderamente republicanos y los socialistas? ¿Qué ocurrió desde el momento en que hombres que, barnizados de un republicanismo embustero, pretextaban querer ampliar la base de la República, ligándoos a vosotros, que sois antirrepublicanos, al Gobierno de España? Pues ocurrió lo siguiente: Los desahucios en el campo se realizaban de manera colectiva; se perseguía a los Ayuntamientos vascos; se restringía el Estatuto de Cataluña; se machacaban y se aplastaban todas las libertades democráticas; no se cumplían las leyes de trabajo; se derogaba, como decía el compañero De Francisco, la ley de Términos municipales; se maltrataba a los trabajadores, y todo esto iba acumulando una cantidad enorme de odios, una cantidad enorme de descontento, que necesariamente tenía que culminar en algo, y ese algo fue el octubre glorioso, el octubre del cual nos enorgullecemos todos los ciudadanos españoles que tenemos sentido político, que tenemos dignidad, que tenemos noción de la responsabilidad de los destinos de España frente a los intentos del fascismo. […] Se produce, como decía antes, el estallido de octubre; octubre glorioso, que significó la defensa instintiva del pueblo frente al peligro fascista; porque el pueblo, con certero instinto de conservación, sabía lo que el fascismo significaba: sabía que le iba en ello, no solamente la vida, sino la libertad y la dignidad, que son siempre más preciadas que la misma vida."
        ]
      }
    ]
  },
  {
    id: "an-2025-b-historia",
    examen: "an-2025",
    parte: "Ejercicio 1B",
    disciplina: "Historia",
    titulo: "La Carrera de Indias",
    apartados: [
      "Ejercicio 1: Analice y comente el siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/an-2025-historia-2.jpg",
        ancho: 1440,
        alto: 916,
        alt: "Mapa de las rutas marítimas entre Sevilla, América, África y Filipinas",
        solucion: "La Carrera de Indias, siglos XVI-XVII: flota de Nueva España, galeones de Tierra Firme, regreso por La Habana, galeón de Manila y tráfico de personas esclavizadas.",
        credito: "© Junta de Andalucía; imagen tomada del examen."
      }
    ]
  },
  {
    id: "an-2025-a-geografia",
    examen: "an-2025",
    parte: "Ejercicio 2A",
    disciplina: "Geografía",
    titulo: "Las cordilleras Béticas y sus depresiones",
    apartados: [
      "Ejercicio 2: Analice y comente el siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/an-2025-geografia-1.jpg",
        ancho: 1500,
        alto: 746,
        alt: "Mapa del relieve y la litología del sureste peninsular",
        solucion: "Sistemas Béticos: Subbética caliza, Penibética silícea, depresiones intrabéticas y del Guadalquivir y borde de Sierra Morena.",
        credito: "Imagen tomada del examen, que no indica la fuente."
      }
    ]
  },
  {
    id: "an-2025-b-geografia",
    examen: "an-2025",
    parte: "Ejercicio 2B",
    disciplina: "Geografía",
    titulo: "El sistema urbano de la Unión Europea",
    apartados: [
      "Ejercicio 2: Analice y comente el siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/an-2025-geografia-2.jpg",
        ancho: 1500,
        alto: 969,
        alt: "Mapa de las ciudades europeas por tamaño y de los grandes ejes urbanos",
        solucion: "Jerarquía y ejes del sistema urbano europeo: cuadrilátero central, diagonal continental, arcos atlántico y mediterráneo y ejes emergentes.",
        credito: "Imagen tomada del examen, que no indica la fuente."
      }
    ]
  },
  {
    id: "an-2025-a-arte",
    examen: "an-2025",
    parte: "Ejercicio 3A",
    disciplina: "Historia del Arte",
    titulo: "Una iglesia con torre, rosetón y pórtico",
    apartados: [
      "Ejercicio 3: Analice y comente la siguiente representación artística."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/an-2025-a-arte-1.jpg",
        ancho: 804,
        alto: 961,
        alt: "Fachada de piedra dorada con torre, rosetón y pórtico de tres arcos",
        solucion: "Iglesia de San Lorenzo, Córdoba, fundada tras la conquista de 1236. Gótico-mudéjar; la torre se transformó en el siglo XVI sobre el alminar.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "an-2025-b-arte",
    examen: "an-2025",
    parte: "Ejercicio 3B",
    disciplina: "Historia del Arte",
    titulo: "Un jardín pintado",
    apartados: [
      "Ejercicio 3: Analice y comente la siguiente representación artística."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/an-2025-arte-2.jpg",
        ancho: 1500,
        alto: 735,
        alt: "Pintura mural con árboles frutales, pájaros y una cerca baja sobre fondo azul",
        solucion: "Pintura de jardín de la villa de Livia en Prima Porta, hacia 30-20 a. C. Segundo estilo. Palazzo Massimo, Roma.",
        credito: "Dominio público; imagen tomada del examen."
      }
    ]
  },
  {
    id: "an-2023-a-historia",
    examen: "an-2023",
    parte: "Ejercicio 1A",
    disciplina: "Historia",
    titulo: "Castillos en la frontera",
    apartados: [
      "1.º ejercicio: Analice y comente el siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/an-2023-historia-1.jpg",
        ancho: 850,
        alto: 601,
        alt: "Mapa antiguo con castillos marcados en rojo y un recuadro ampliado de la sierra",
        solucion: "Castillos de la Banda Gallega, en la sierra norte de Huelva y Sevilla: defensa de la frontera con Portugal en la Baja Edad Media.",
        credito: "El mismo mapa del examen, que no indica la fuente y lo recorta un poco. Blog amodelcastillo.blogspot.com, 2013, sobre un mapa de las provincias de Sevilla y Huelva de 1853. Se incluye como cita, con fines docentes."
      }
    ]
  },
  {
    id: "an-2023-b-historia",
    examen: "an-2023",
    parte: "Ejercicio 1B",
    disciplina: "Historia",
    titulo: "Naciones vivas y naciones moribundas",
    apartados: [
      "1.º ejercicio: Analice y comente el siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Discurso sobre el reparto del mundo.",
        solucion: "Lord Salisbury, Albert Hall, 4 de mayo de 1898 (_The Times_, 5 de mayo de 1898).",
        lectura: [
          "Podemos dividir las naciones del mundo, groso modo, en vivas y moribundas. Por un lado, tenemos grandes países cuyo enorme poder aumenta de año en año, aumentando su riqueza, aumentando su poder, aumentando la perfección de su organización…. Junto a estas espléndidas organizaciones, cuya fuerza nada parece capaz de disminuir…existen un número de comunidades que solo puedo describir como moribundas…principalmente no cristianas",
          "….Por una u otra razón, por necesidades políticas o bajo presiones filantrópicas, las naciones vivas se irán apropiando gradualmente de los territorios de las moribundas y surgirán rápidamente las semillas y las causas de conflicto entre las naciones civilizadas….naturalmente no debemos suponer que a una sola de las naciones vivas se le permita tener el beneficioso monopolio de curar o desmenuzar a esos desafortunados pacientes (risas)…estas cuestiones pueden ocasionar diferencias fatales entre las grandes naciones cuyos poderosos ejércitos se encuentran frente a frente amenazándose….indudablemente no vamos a permitir que Inglaterra quede en situación desventajosa en cualquier reajuste que pueda tener lugar (aplausos). Por otro lado, no sentiremos envidia si el engrandecimiento de un rival elimina la desolación y la esterilidad de regiones en las que nuestros brazos no pueden alargarse. (…)"
        ]
      }
    ]
  },
  {
    id: "an-2023-a-geografia",
    examen: "an-2023",
    parte: "Ejercicio 2A",
    disciplina: "Geografía",
    titulo: "Un pueblo en un paisaje árido",
    apartados: [
      "2.º ejercicio: Analice y comente el siguiente documento gráfico."
    ],
    documentos: [
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/an-2023-a-geografia-1.jpg",
        ancho: 1300,
        alto: 758,
        alt: "Vista aérea de un pueblo al pie de unas lomas acarcavadas sin apenas vegetación",
        solucion: "Paisaje de cárcavas (_badlands_) del sureste árido. Parece Tabernas (Almería), pero el examen no lo indica.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "an-2023-b-geografia",
    examen: "an-2023",
    parte: "Ejercicio 2B",
    disciplina: "Geografía",
    titulo: "Las capitales verdes europeas",
    apartados: [
      "2.º ejercicio: Analice y comente el siguiente documento gráfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/an-2023-b-geografia-1.jpg",
        ancho: 1090,
        alto: 1135,
        alt: "Mapa de Europa con las ciudades distinguidas como Capital Verde",
        solucion: "Premio de la Comisión Europea a la sostenibilidad urbana. Vitoria-Gasteiz lo obtuvo en 2012.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "an-2023-a-arte",
    examen: "an-2023",
    parte: "Ejercicio 3A",
    disciplina: "Historia del Arte",
    titulo: "Un grupo de barro policromado",
    apartados: [
      "3.º ejercicio: Analice y comente la siguiente representación artística."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/an-2023-a-arte-1.jpg",
        ancho: 1300,
        alto: 785,
        alt: "Grupo de barro policromado con la Virgen, el Niño, santas y ángeles",
        solucion: "Luisa Roldán, la Roldana, _Los desposorios místicos de santa Catalina_, finales del siglo XVII. Hispanic Society, Nueva York.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "an-2023-b-arte",
    examen: "an-2023",
    parte: "Ejercicio 3B",
    disciplina: "Historia del Arte",
    titulo: "Un retrato de pincelada espesa",
    apartados: [
      "3.º ejercicio: Analice y comente la siguiente representación artística."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/an-2023-b-arte-1.jpg",
        ancho: 645,
        alto: 1017,
        alt: "Retrato frontal de una mujer mayor con corona, de pincelada muy empastada",
        solucion: "Lucian Freud, _Isabel II_, 2000-2001. Royal Collection.",
        credito: "© The Lucian Freud Archive. Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ex-2025-a-geografia",
    examen: "ex-2025",
    parte: "Opción A · Geografía",
    disciplina: "Geografía",
    titulo: "Ovejas entre paneles solares",
    apartados: [
      "a. Describe y clasifica sus aspectos formales: tipo, clasificación, simbología, tema, localización espacial y temporal.",
      "b. Comenta la información contenida y relaciona con los condicionantes geográficos (físicos y humanos).",
      "c. Desarrolla conclusiones personales sobre las implicaciones que la imagen tiene para explicar la realidad representada, consecuencias y/o posibilidades didácticas del tema.",
      "d. Desarrolla y justifica su posible aplicación didáctica y metodológica aludiendo a la normativa."
    ],
    documentos: [
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/ex-2025-a-geografia-1.jpg",
        ancho: 1300,
        alto: 693,
        alt: "Rebaño de ovejas que pasta entre hileras de paneles solares",
        solucion: "Agrovoltaica: usos ganadero y energético en el mismo suelo.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ex-2025-a-arte",
    examen: "ex-2025",
    parte: "Opción A · Historia del Arte",
    disciplina: "Historia del Arte",
    titulo: "Motocicletas colgadas",
    apartados: [
      "a. Describe y clasifica sus aspectos formales: elementos artísticos, materiales empleados, estilo y rasgos distintivos, cronología, autor, localización espacial y temporal.",
      "b. Comenta las características generales y singulares de la obra representada, su sentido, su estructura interna y su relación con la realidad política, social y económica de la época en la que se realizó.",
      "c. Elabora conclusiones personales sobre la obra representada: influencia en la evolución del arte, el entorno social, político y cultural en que se realizó y/o las posibilidades didácticas.",
      "d. Desarrolla y justifica su posible aplicación didáctica y metodológica aludiendo a la normativa."
    ],
    documentos: [
      {
        tipo: "Instalación",
        imagen: "assets/practicas/ex-2025-a-arte-1.jpg",
        ancho: 1300,
        alto: 867,
        alt: "Motocicletas colgadas en hileras dentro de una nave de piedra y madera",
        solucion: "Wolf Vostell, _El fin de Parzival, según una idea de Salvador Dalí_, 1988. Museo Vostell Malpartida (Cáceres).",
        credito: "© Wolf Vostell, VEGAP. Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ex-2025-a-historia",
    examen: "ex-2025",
    parte: "Opción A · Historia",
    disciplina: "Historia",
    titulo: "«Que sean tratados como vasallos nuestros»",
    apartados: [
      "a. Clasifica la tipología del texto y realiza un análisis del mismo, identificando su fuente, tema principal, partes y posible autoría y localización cronológica.",
      "b. Comenta el contenido principal del texto, su estructura interna, su sentido y contextualiza la situación política, social y económica de la época en la que se escribió.",
      "c. Expón conclusiones personales sobre las implicaciones que el texto comentado ha tenido en la evolución histórica y/o sus posibilidades didácticas.",
      "d. Desarrolla y justifica su posible aplicación didáctica y metodológica aludiendo a la normativa."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Disposiciones sobre el trato a los indios.",
        solucion: "Leyes Nuevas, Barcelona, 20 de noviembre de 1542, promulgadas por Carlos V.",
        lectura: [
          "“Ítem: ordenamos y mandamos que de aquí adelante, por ninguna causa de guerra ni otra alguna, aunque sea so título de rebelión, ni por rescate ni otra manera, no se pueda hacer esclavo indio alguno, y queremos que sean tratados como vasallos nuestros de la corona de Castilla, pues lo son.",
          "Ninguna persona se pueda servir de los indios por vía de naboría, ni tapia, ni otro modo alguno, contra su voluntad.",
          "Como habemos mandado proveer que de aquí adelante por ninguna vía se hagan los indios esclavos, ansí en los que hasta aquí se han hecho contra razón y derecho, y contra las provisiones e instrucciones dadas, ordenamos y mandamos que las abdiencias, llamadas las partes, sin tela de juicio, sumaria y brevemente, sola la verdad sabida, los pongan en libertad, si las personas que los tovieren por esclavos no mostraren título cómo los tienen y poseen legítimamente; y porque a falta de personas que soliciten lo susodicho, los indios no queden por esclavos injustamente, mandamos que las abdiencias pongan personas que sigan por los indios esta causa, y se paguen de penas de cámara, y sean hombres de confianza y diligencia.",
          "Ítem: mandamos que sobre el cargar de los dichos indios, las abdiencias tengan especial cuidado que no se carguen; y en caso que esto en algunas partes no se pueda excusar, sea de tal manera que de la carga inmoderada no se siga peligro en la vida, salud y conservación de los dichos indios; y que contra su voluntad dellos y sin se lo pagar, en ningún caso se permita que se puedan cargar, castigando muy gravemente al que lo contrario hiciere; y en esto no ha de haber remisión por respeto de persona alguna.",
          "Porque nos ha sido hecha relación que de la pesquería de las perlas haberse hecho sin la buena orden que convenía, se han seguido muertes de muchos indios y negros, mandamos que ningún indio libre sea llevado a la dicha pesquería contra su voluntad, so pena de muerte; y que el obispo y el juez que fuere a Venezuela ordenen lo que les pareciere para que los esclavos que andan en la dicha pesquería, así indios como negros, se conserven, y cesen las muertes; y si les pareciere que no se puede excusar a los dichos indios y negros el peligro de muerte, cese la pesquería de las dichas perlas; porque estimamos en mucho más, como es razón, la conservación de sus vidas, que el interés que nos puede venir de las perlas”."
        ]
      }
    ]
  },
  {
    id: "ex-2025-b-geografia",
    examen: "ex-2025",
    parte: "Opción B · Geografía",
    disciplina: "Geografía",
    titulo: "Un mapa de colores sin leyenda",
    apartados: [
      "a. Describe y clasifica sus aspectos formales: tipo, clasificación, simbología, tema, localización espacial y temporal.",
      "b. Comenta la información contenida y relaciona con los condicionantes geográficos (físicos y humanos).",
      "c. Desarrolla conclusiones personales sobre las implicaciones que la imagen tiene para explicar la realidad representada, consecuencias y/o posibilidades didácticas del tema.",
      "d. Desarrolla y justifica su posible aplicación didáctica y metodológica aludiendo a la normativa."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ex-2025-b-geografia-1.jpg",
        ancho: 640,
        alto: 439,
        alt: "Mapa de España con el territorio dividido en colores, sin leyenda",
        solucion: "Mapa litológico sin leyenda. En verde, el dominio silíceo; en rojo, el calizo; en amarillo, el arcilloso; en azul, el volcánico. Identificarlo es parte del ejercicio.",
        credito: "Imagen tomada del examen, que no indica la fuente."
      }
    ]
  },
  {
    id: "ex-2025-b-arte",
    examen: "ex-2025",
    parte: "Opción B · Historia del Arte",
    disciplina: "Historia del Arte",
    titulo: "La planta de una iglesia de tres ábsides",
    apartados: [
      "a. Describe y clasifica sus aspectos formales: elementos artísticos, materiales empleados, estilo y rasgos distintivos, cronología, autor, localización espacial y temporal.",
      "b. Comenta las características generales y singulares de la obra representada, su sentido, su estructura interna y su relación con la realidad política, social y económica de la época en la que se realizó.",
      "c. Elabora conclusiones personales sobre la obra representada: influencia en la evolución del arte, el entorno social, político y cultural en que se realizó y/o las posibilidades didácticas.",
      "d. Desarrolla y justifica su posible aplicación didáctica y metodológica aludiendo a la normativa."
    ],
    documentos: [
      {
        tipo: "Plano",
        imagen: "assets/practicas/ex-2025-b-arte-1.svg",
        ancho: 900,
        alto: 725,
        alt: "Planta de una iglesia con tres capillas separadas en la cabecera",
        solucion: "Santa Lucía del Trampal, Alcuéscar (Cáceres). Tres capillas exentas y crucero; se discute si es visigoda (siglo VII) o mozárabe (siglos VIII-IX).",
        credito: "Calco vectorial de la planta del examen, que no indica la fuente."
      }
    ]
  },
  {
    id: "ex-2025-b-historia",
    examen: "ex-2025",
    parte: "Opción B · Historia",
    disciplina: "Historia",
    titulo: "Un hombre solo en el banco del Gobierno",
    apartados: [
      "a. Clasifica la imagen histórica y realiza un análisis identificando su naturaleza, tipo, circunstancia, fuente, tema y localización cronológica.",
      "b. Comenta el contenido principal, su sentido y contextualiza la situación política, social y económica de la época.",
      "c. Expón conclusiones personales sobre las implicaciones que ha tenido en la evolución histórica y/o sus posibilidades didácticas.",
      "d. Desarrolla y justifica su posible aplicación didáctica y metodológica aludiendo a la normativa."
    ],
    documentos: [
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/ex-2025-b-historia-1.jpg",
        ancho: 1300,
        alto: 378,
        alt: "Un hombre solo sentado en el banco azul del Congreso, vacío",
        solucion: "Adolfo Suárez, presidente del Gobierno, solo en el banco azul del Congreso el 25 de septiembre de 1979. Fotografía de Marisa Flórez, _El País_. No es del 23-F, con el que suele confundirse.",
        credito: "© Marisa Flórez / El País. Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ex-2023-a-geografia",
    examen: "ex-2023",
    parte: "Opción A · Geografía",
    disciplina: "Geografía",
    titulo: "La red ferroviaria española",
    apartados: [
      "a. Describe y clasifica sus aspectos formales: tipo, clasificación, simbología, tema, localización espacial y temporal.",
      "b. Comenta la información contenida y relaciona con los condicionantes geográficos (físicos y humanos).",
      "c. Desarrolla conclusiones personales sobre las implicaciones que la imagen tiene para explicar la realidad representada, consecuencias y/o posibilidades didácticas del tema."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ex-2023-a-geografia-1.jpg",
        ancho: 1800,
        alto: 1156,
        alt: "Mapa de la red ferroviaria española",
        solucion: "Red radial de alta velocidad con centro en Madrid, junto a la red convencional de ancho ibérico y la de ancho métrico, sobre todo en el norte. Mapa de Adif.",
        credito: "© Adif. Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ex-2023-a-arte",
    examen: "ex-2023",
    parte: "Opción A · Historia del Arte",
    disciplina: "Historia del Arte",
    titulo: "Un monasterio fortificado",
    apartados: [
      "a. Describe y clasifica sus aspectos formales: elementos artísticos, materiales empleados, estilo y rasgos distintivos, cronología, autor, localización espacial y temporal.",
      "b. Comenta las características generales y singulares de la obra representada, su sentido, su estructura interna y su relación con la realidad política, social y económica de la época en la que se realizó.",
      "c. Elabora conclusiones personales sobre la obra representada: influencia en la evolución del arte, el entorno social, político y cultural en que se realizó y/o las posibilidades didácticas."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ex-2023-a-arte-1.jpg",
        ancho: 1300,
        alto: 866,
        alt: "Fachada de gran riqueza decorativa entre torres almenadas",
        solucion: "Real Monasterio de Santa María de Guadalupe (Cáceres), siglos XIV-XV. Gótico-mudéjar.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ex-2023-a-historia",
    examen: "ex-2023",
    parte: "Opción A · Historia",
    disciplina: "Historia",
    titulo: "Cuatro disposiciones adicionales",
    apartados: [
      "a. Clasifica la tipología del texto y realiza un análisis del mismo, identificando su fuente, tema principal, partes y posible autoría y localización cronológica.",
      "b. Comenta el contenido principal del texto, su estructura interna, su sentido y contextualiza la situación política, social y económica de la época en la que se escribió.",
      "c. Expón conclusiones personales sobre las implicaciones que el texto comentado ha tenido en la evolución histórica y/o sus posibilidades didácticas."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Disposiciones adicionales de una ley fundamental.",
        solucion: "Constitución española de 1978, disposiciones adicionales.",
        lectura: [
          "Primera: La Constitución ampara y respeta los derechos históricos de los territorios forales. La actualización general de dicho régimen foral se llevará a cabo, en su caso, en el marco de la Constitución y de los Estatutos de Autonomía.",
          "Segunda: La declaración de mayoría de edad contenida en el artículo 12 de esta Constitución no perjudica las situaciones amparadas por los derechos forales en el ámbito del Derecho privado.",
          "Tercera: La modificación del régimen económico y fiscal del archipiélago canario requerirá informe previo de la Comunidad Autónoma o, en su caso, del órgano provisional autonómico.",
          "Cuarta: En las Comunidades Autónomas donde tengan su sede más de una Audiencia Territorial, los Estatutos de Autonomía respectivos podrán mantener las existentes, distribuyendo las competencias entre ellas, siempre de conformidad con lo previsto en la ley orgánica del poder judicial y dentro de la unidad e independencia de éste."
        ]
      }
    ]
  },
  {
    id: "ex-2023-b-geografia",
    examen: "ex-2023",
    parte: "Opción B · Geografía",
    disciplina: "Geografía",
    titulo: "España en 1950 y en 2022: dos pirámides",
    apartados: [
      "a. Describe y clasifica sus aspectos formales: tipo, clasificación, simbología, tema, localización espacial y temporal.",
      "b. Comenta la información contenida y relaciona con los condicionantes geográficos (físicos y humanos).",
      "c. Desarrolla conclusiones personales sobre las implicaciones que la imagen tiene para explicar la realidad representada, consecuencias y/o posibilidades didácticas del tema."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/ex-2023-b-geografia-1.jpg",
        ancho: 2573,
        alto: 1592,
        alt: "Pirámides de población de España en 1950 y 2022",
        solucion: "De una pirámide aún joven, con las muescas de la guerra civil y la posguerra, a otra regresiva y envejecida, ensanchada entre los 40 y los 59 años.",
        credito: "PopulationPyramid.net, CC BY 3.0 IGO; imagen tomada del examen."
      }
    ]
  },
  {
    id: "ex-2023-b-arte",
    examen: "ex-2023",
    parte: "Opción B · Historia del Arte",
    disciplina: "Historia del Arte",
    titulo: "Un arco de cuatro frentes",
    apartados: [
      "a. Describe y clasifica sus aspectos formales: elementos artísticos, materiales empleados, estilo y rasgos distintivos, cronología, autor, localización espacial y temporal.",
      "b. Comenta las características generales y singulares de la obra representada, su sentido, su estructura interna y su relación con la realidad política, social y económica de la época en la que se realizó.",
      "c. Elabora conclusiones personales sobre la obra representada: influencia en la evolución del arte, el entorno social, político y cultural en que se realizó y/o las posibilidades didácticas."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ex-2023-b-arte-1.jpg",
        ancho: 1300,
        alto: 952,
        alt: "Arco de granito de cuatro vanos entre ruinas",
        solucion: "Arco cuadrifronte (_tetrapylon_) de Cáparra (Cáceres), finales del siglo I d. C.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ex-2023-b-historia",
    examen: "ex-2023",
    parte: "Opción B · Historia",
    disciplina: "Historia",
    titulo: "Lo que pide el tercer estado",
    apartados: [
      "a. Clasifica la tipología del texto y realiza un análisis del mismo, identificando su fuente, tema principal, partes y posible autoría y localización cronológica.",
      "b. Comenta el contenido principal del texto, su estructura interna, su sentido y contextualiza la situación política, social y económica de la época en la que se escribió.",
      "c. Expón conclusiones personales sobre las implicaciones que el texto comentado ha tenido en la evolución histórica y/o sus posibilidades didácticas."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Peticiones de una parroquia al rey.",
        solucion: "Cuaderno de quejas del tercer estado de Valençay, en Berry, 1789.",
        lectura: [
          "«Los habitantes que componen el tercer estado de esta ciudad y parroquia de Valençay en Berry suplican muy humildemente a Su Majestad. (...)",
          "Que sería necesario suprimir la talla, la capitación y los dos vigésimos. Para reemplazar todos estos impuestos suprimidos, el gobierno establecería un derecho (impuesto) único, (...) haciendo contribuir a los eclesiásticos y a los nobles, que deben estar sujetos a él, igual que el tercer estado. (...)",
          "Que sería conveniente que se diera una subvención suficiente a los señores curas para que no cobraran ningún beneficio. (...)",
          "Que, para pagar las deudas del Estado, no habría otra salida que adueñarse (nacionalizar) de todos los bienes de los frailes y de los monjes que actualmente son inútiles para el servicio divino. (...)",
          "El expediente más sencillo será constituir para cada uno de estos individuos actualmente existentes una pensión honesta y darles su libertad, sin que de aquella puedan recibir más de lo que ellos perciben de esos bienes.»"
        ]
      }
    ]
  },
  {
    id: "ex-2021-a-historia",
    examen: "ex-2021",
    parte: "Opción A · Ejercicio 1",
    disciplina: "Historia",
    titulo: "La cuestión social después de la revolución",
    apartados: [
      "1. Analice y comente el siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Intervención parlamentaria sobre el reparto de tierras en Andalucía y Extremadura.",
        solucion: "Cortes Constituyentes de 1869, tras la revolución de septiembre de 1868. El examen no indica el autor.",
        lectura: [
          "[…] “si nosotros no atendemos esos males, la cuestión social se nos echará encima, sobre todo en las provincias de Andalucía y Extremadura […] Es menester comprender Sres. Diputados, y yo creo que todos lo comprendéis, que el país está saturado de política y hambriento de intereses materiales: porque la situación que hoy atraviesa España es sumamente triste, y las clases proletarias, por más que sea sensible decirlo, no han sido recompensadas ni han obtenido los beneficios que tenían derecho a esperar de la revolución. Es necesario decirlo, porque conocida la verdad, podrá ponerse remedio a los males que siente el país: para las clases proletarias la revolución no ha venido; para la gran masa del país no ha llegado la revolución; para los hombres pudientes, para los propietarios, para los que llenan con los productos de sus fincas las arcas del Tesoro, la revolución es una gran mentira y ha venido siéndolo desde el principio […]",
          "Los proletarios, las masas del pueblo, se encuentran enteramente reducidos a trabajar en campo ajeno. Y esto señores es muy grave, esto ha traído grandísimos conflictos, particularmente desde el mes de septiembre acá; y nosotros, los que vivimos en aquel país, los que hemos estudiado con algún cuidado la situación de las cosas, hemos visto la cuestión social palpitante y no sólo asomar la cabeza, sino desarrollarse de una manera que causaba pavor a las gentes que tenían algo que perder.",
          "[…] Los bienes de propios, los baldíos y los de común aprovechamiento que restan por vender y las fincas declaradas dehesas boyales se repartirán a censo reservativo entre los individuos de la clase necesitada de los pueblos a los que pertenecen”."
        ]
      }
    ]
  },
  {
    id: "ex-2021-a-geografia",
    examen: "ex-2021",
    parte: "Opción A · Ejercicio 2",
    disciplina: "Geografía",
    titulo: "Un clima en doce meses de datos",
    apartados: [
      "2. Realice un análisis y comentario del clima a partir de los siguientes datos."
    ],
    documentos: [
      {
        tipo: "Tabla",
        imagen: "assets/practicas/ex-2021-a-geografia-1.svg",
        ancho: 1100,
        alto: 270,
        alt: "Tabla de temperaturas medias y precipitaciones mensuales",
        solucion: "Hemisferio sur: el mínimo térmico está en julio. Clima subtropical húmedo (Cfa), con lluvias todo el año y máximo en los meses cálidos; compatible con Buenos Aires.",
        credito: "Redibujo vectorial propio con los datos del examen."
      }
    ]
  },
  {
    id: "ex-2021-a-arte",
    examen: "ex-2021",
    parte: "Opción A · Ejercicio 3",
    disciplina: "Historia del Arte",
    titulo: "Una niña que se ha quedado dormida",
    apartados: [
      "3. Analice y comente la siguiente lámina."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ex-2021-a-arte-1.jpg",
        ancho: 501,
        alto: 417,
        alt: "Niña vestida de rojo dormida con la cabeza en la mano y un libro en el regazo",
        solucion: "Francisco de Zurbarán, _La Virgen niña dormida_, hacia 1655. Catedral de Jerez de la Frontera.",
        credito: "Dominio público; imagen tomada del examen."
      }
    ]
  },
  {
    id: "ex-2021-b-historia",
    examen: "ex-2021",
    parte: "Opción B · Ejercicio 1",
    disciplina: "Historia",
    titulo: "Una despedida del poder",
    apartados: [
      "1. Analice y comente el siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Discurso de dimisión.",
        solucion: "Mijaíl Gorbachov, discurso de dimisión como presidente de la URSS, 25 de diciembre de 1991.",
        lectura: [
          "[…] Los acontecimientos han seguido un curso diferente. La política que prevaleció fue la de desmembrar el país y desunir el Estado, algo con lo que no puedo estar de acuerdo. Y después de la reunión de Alma Ata y las decisiones tomadas allí, mi posición en este asunto no ha cambiado. Además, estoy convencido de que decisiones de esa envergadura deberían haberse basado en la consulta de la voluntad popular. Sin embargo, voy a seguir haciendo todo lo que esté a mi alcance para que los acuerdos allí firmados conduzcan al verdadero acuerdo en la sociedad, y voy a facilitar la salida de la crisis y el proceso de reforma.",
          "[…] Más aún, que al respeto no falta juicios contradictorios, superficiales y subjetivos. El destino dispuso que cuando yo me vi al frente del Estado ya estaba claro que el país no marchaba bien.",
          "Tenemos mucho de todo: tierra, petróleo, gas, carbón, metales preciosos, otras riquezas naturales y tampoco Dios nos ofendió en cuanto a inteligencia y talentos, pero vivimos bastante peor que los países desarrollados, nos atrasamos cada vez más con respecto a ellos.",
          "La causa ya se veía: la sociedad se asfixiaba en las tenazas del sistema de autoritarismo burocrático. Condenado a servir a la ideología y a cargar el horrible fardo del armamentismo, estaba al borde de sus posibilidades.",
          "Todos los intentos de reformas parciales y hubo muchos, habían fracasado uno tras otro. El país perdía la perspectiva. Así no se podía vivir. Había que cambiarlo todo radicalmente […]",
          "Me marcho dejando mi puesto con aprehensión, pero también con esperanza, con fe en vosotros, en vuestra sabiduría y fuerza de espíritu. Somos los herederos de una gran civilización, y que renazca en una vida nueva, moderna y digna depende ahora de todos y cada uno de nosotros."
        ]
      }
    ]
  },
  {
    id: "ex-2021-b-geografia",
    examen: "ex-2021",
    parte: "Opción B · Ejercicio 2",
    disciplina: "Geografía",
    titulo: "El caudal de un río a lo largo del año",
    apartados: [
      "2. Analice y comente los siguientes datos."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/ex-2021-b-geografia-1.svg",
        ancho: 1000,
        alto: 560,
        alt: "Caudales medios y coeficientes mensuales con un máximo destacado en marzo",
        solucion: "Caudal relativo de 9,52 l/s/km² e irregularidad acusada: máximo en marzo, segundo máximo en mayo y junio y estiaje en agosto. Sugiere un régimen de alimentación mixta, pluvial con influencia nival. El examen no indica el río.",
        credito: "Redibujo vectorial propio con los datos del examen."
      }
    ]
  },
  {
    id: "ex-2021-b-arte",
    examen: "ex-2021",
    parte: "Opción B · Ejercicio 3",
    disciplina: "Historia del Arte",
    titulo: "Una escena de prisión",
    apartados: [
      "3. Analice y comente la siguiente lámina."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ex-2021-b-arte-1.jpg",
        ancho: 626,
        alto: 420,
        alt: "Hombre de pie envuelto en una manta, con grilletes, junto a otros presos en la penumbra",
        solucion: "Francisco de Goya, _Escena de prisión_, hacia 1808-1812. Óleo sobre tabla. Monasterio de Santa María de Guadalupe (Cáceres). La imagen coincide con la descripción de la Fundación Goya en Aragón.",
        enlaces: [["Fundación Goya en Aragón", "https://fundaciongoyaenaragon.es/eng/obra/escena-de-prision/560"]],
        credito: "Dominio público; imagen tomada del examen."
      }
    ]
  },
  {
    id: "ex-2021-c-historia",
    examen: "ex-2021",
    parte: "Opción C · Ejercicio 1",
    disciplina: "Historia",
    titulo: "Una alocución a la Guardia Civil",
    apartados: [
      "1. Analice y comente el siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Alocución militar al comienzo de la guerra civil.",
        solucion: "Francisco Franco, alocución dirigida a la Guardia Civil, verano de 1936. Texto de propaganda de los sublevados: conviene analizar su lenguaje y su intención.",
        lectura: [
          "“Empiezo por deciros que habéis quedado para el último lugar en mi alocución porque sois precisamente los más preciados en el corazón de los españoles y merecéis ser el broche que cierre mis palabras con España […]",
          "¡Cuánto habéis debido sufrir al ver como se mancillaba la justicia, cómo imperaba el desorden y la violencia en el campo y en las villas, mandados por los delincuentes que ayer habíais detenido!",
          "Yo que vi llorar de rabia a los beneméritos guardias ante el desorden en que la sociedad se debatía, incapaces, por órdenes superiores, para cumplir el reglamento, puedo comprender todos vuestros anhelos. Tú, que has vivido las persecuciones de ciudadanos honrados por el grave delito de no compartir una idea, puedes mejor que otro apreciar lo puro de nuestro alzamiento, que al uniros a él con el entusiasmo que lo hacéis, le ponéis refrento de vuestro prestigioso nombre. Tu esfuerzo y el de este heroico Ejército que hemos alzado, unido al impulso de tanto honrado ciudadano, hará que demos cima a nuestro empeño”."
        ]
      }
    ]
  },
  {
    id: "ex-2021-c-geografia",
    examen: "ex-2021",
    parte: "Opción C · Ejercicio 2",
    disciplina: "Geografía",
    titulo: "Un valle en el mapa topográfico",
    apartados: [
      "2. Analice y comente el siguiente mapa topográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ex-2021-c-geografia-1.jpg",
        ancho: 1261,
        alto: 664,
        alt: "Fragmento de mapa topográfico con curvas de nivel, un río, una carretera y un núcleo urbano",
        solucion: "Valle del Jerte, aguas arriba de Plasencia (Cáceres): valle encajado que sigue la falla de Plasencia, con la N-110 paralela al río.",
        credito: "© Instituto Geográfico Nacional, CC BY 4.0; imagen tomada del examen.",
        enlaces: [["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/deed.es"]]
      }
    ]
  },
  {
    id: "ex-2021-c-arte",
    examen: "ex-2021",
    parte: "Opción C · Ejercicio 3",
    disciplina: "Historia del Arte",
    titulo: "Junto a la cama de una enferma",
    apartados: [
      "3. Analice y comente la siguiente lámina."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ex-2021-c-arte-1.jpg",
        ancho: 800,
        alto: 623,
        alt: "Un médico toma el pulso a una enferma mientras una monja con un niño le ofrece una bebida",
        solucion: "Pablo Picasso, _Ciencia y caridad_, 1897. Museu Picasso, Barcelona.",
        credito: "© Sucesión Pablo Picasso. La misma obra del examen, en una imagen más nítida."
      }
    ]
  },
  {
    id: "pv-2023",
    examen: "pv-2023",
    parte: "Prueba práctica",
    disciplina: "Historia",
    titulo: "Una guía de peregrinos y una gran iglesia",
    apartados: [
      "1. Sitúe la zona geográfica a la que hace referencia el texto y haga un comentario geográfico, sintético pero claro, de esta.",
      "2. Haga el comentario del texto. Pero únicamente la clasificación y el análisis (otorgue a este la importancia que le corresponde). No haga paráfrasis.",
      "3. Realice la descripción de la imagen y su análisis técnico y explique su interpretación en su momento histórico. A través de lo expuesto, sitúela en la Historia del arte y/o identifíquela.",
      "4. Haga un contexto histórico común a ambas cosas.",
      "5. Al realizar una situación de aprendizaje: a) ¿en qué curso integraría su explicación sobre la zona geográfica, el texto y la imagen?; b) ¿cómo los relacionaría y utilizaría para explicar la sociedad en la época?; c) ¿y para explicar la aportación de las fuentes históricas a nuestras materias?"
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "CAPÍTULO VI. Ríos buenos y malos en el Camino.",
          "Por Logroño pasa un río enorme llamado Ebro, de agua sana y rico en peces. Todos los ríos entre Estella y Logroño son malsanos para beber las personas y animales, y sus peces son nocivos. (…) Tanto el pescado como la carne de vaca y de cerdo (…) producen enfermedades a los extranjeros.",
          "Los ríos de agua dulce y sana para beber se conocen vulgarmente por estos nombres: el Pisuerga, que pasa por el puente de Itero; el Carrión, que pasa por Carrión; el Cea, por Sahagún; el Esla, por Mansilla; el Porma, por un enorme puente entre Mansilla y León; el Torío, que pasa por León (…); el Bernesga, en la misma ciudad, pero por la otra parte, es decir, en dirección a Astorga; el Sil, que pasa por Ponferrada en Valverde; el Cúa, por Cacabelos; el Burbia, que discurre por el puente de Villafranca; el Valcarce, que pasa por el valle de su nombre; el Miño, que pasa por Puertomarín; y un río llamado Labacolla, porque en un paraje frondoso por el que pasa, a dos millas de Santiago, los peregrinos de nacionalidad francesa que se dirigían a Santiago se quitaban la ropa y, por amor al Apóstol, solían lavarse no solo sus partes, sino la suciedad de todo el cuerpo. El río Sar, que discurre entre el monte del Gozo y la ciudad de Santiago, se considera salubre. Se considera igualmente salubre el Sarela, que en dirección a poniente corre por la otra parte de la ciudad.",
          "He hecho esta descripción de los ríos para que los peregrinos que van a Santiago traten de evitar beber en los que son mortíferos y puedan elegir los sanos para sí y sus cabalgaduras. (…)",
          "CAPÍTULO VII. Nombre de las regiones y características de las gentes del Camino de Santiago.",
          "(…) Viene luego, cerca de Port de Cize, el territorio de los vascos, con la ciudad de Bayona en la costa, hacia el norte. Es esta una región de lengua bárbara, poblada de bosques, montañosa, falta de pan y vino y de todo género de alimentos excepto el alivio que representan las manzanas, la sidra y la leche. (…)",
          "Las gentes de esta tierra son feroces como es feroz, montaraz y bárbara la misma tierra que habitan. (…) Como legalmente solo pueden cobrar impuestos a los mercaderes, el que cobran a los peregrinos y viajeros es ilegal (…), es decir, el doble. Por lo cual, exigimos y rogamos ardientemente que estos recaudadores, juntamente con el rey de Aragón y demás personas acaudaladas que de ellos reciben el dinero de los tributos, así como aquellos que lo consienten (…), sean diligentemente excomulgados, no solo en sus sedes episcopales, sino también en la basílica de Santiago, en presencia de los peregrinos, mientras no se arrepientan con prolongada y pública penitencia, y moderen sus tributos. Y cualquier prelado que, por afecto o por lucro, pretenda perdonarlos, reciba el golpe de la espada del anatema. (…)",
          "En territorio todavía de los vascos, el Camino de Santiago pasa por un monte muy alto, denominado Port de Cize, bien por ser la puerta de Hispania, o porque por ese monte se transportan las mercancías de un país a otro. (…) Tiene ocho millas de subida y otras ocho de bajada (…). Desde su cumbre pueden verse el mar británico y occidental, así como los confines de tres regiones: Castilla, Aragón y Francia. (…) Junto a este monte, en dirección norte, está el valle llamado Valcarlos. (…) Por él pasan también muchos peregrinos camino de Santiago cuando no quieren escalar el monte. (…) Viene luego Roncesvalles, el lugar donde tuvo lugar el gran combate en el que perecieron el rey Marsilio, Roldán y Oliveros con otros cuarenta mil combatientes cristianos y sarracenos.",
          "Pasado este valle, viene la tierra de los navarros, rica en pan, vino, leche y ganados. Navarros y vascos tienen características semejantes en las comidas, el vestido y la lengua, pero los vascos son de rostro más blanco que los navarros. (…) Son un pueblo bárbaro, diferente de todos los demás en sus costumbres y naturaleza. (…) Sin embargo, se les considera valientes en el campo de batalla, esforzados en el asalto, cumplidores en el pago de los diezmos, perseverantes en sus ofrendas al altar. (…)",
          "Después de su tierra, pasados los montes de Oca, en dirección a Burgos continúa el territorio español con Castilla y Campos. Es una tierra llena de tesoros, de oro, plata, rica en paños y vigorosos caballos, abundante en pan, vino, carne, pescado, leche y miel. Sin embargo, carece de arbolado y está llena de hombres malos y viciosos.",
          "Viene luego la tierra de los gallegos, pasados los confines de León y los puertos de los montes Irago y Cebrero. Es una tierra frondosa, con ríos, prados, de extraordinarios vergeles, buenos frutos y clarísimas fuentes; pero escasa en ciudades, villas y tierras de labor. Es escasa en pan, trigo y vino, pero abundante en pan de centeno y sidra, bien abastecida en ganados y caballerías, en leche y miel, y en pescados de mar, grandes y pequeños; rica en oro, plata, telas, en pieles salvajes y otras riquezas, y hasta muy abundante en valiosas mercancías sarracénicas. Los gallegos son el pueblo que, entre los demás pueblos incultos de Hispania, más se asemeja a nuestra nación gala, si no fuera porque son muy iracundos y litigiosos. (…)",
          "CAPÍTULO XI. De la acogida que hay que brindar a los peregrinos de Santiago.",
          "(…) Volviendo sin recursos en cierta ocasión de Santiago, dos nobles galos pidieron hospedaje por amor de Dios y de Santiago, en la ciudad de Poitiers, desde la casa de Juan de Gautier hasta San Porcario, sin encontrarlo. Al fin se hospedaron en la última casa de aquella calle, junto a la iglesia de San Porcario, en casa de un pobre; y he aquí que, por venganza divina, un voraz incendio abrasó toda la calle desde la casa en que primero habían solicitado hospedaje hasta aquella en la que se hospedaron. Y eran unas mil casas. Pero la casa en que se hospedaron los siervos de Dios, por gracia divina, quedó intacta. Por lo que se debe saber que los peregrinos de Santiago, pobres o ricos, tienen derecho a la hospitalidad y a una acogida respetuosa."
        ],
        solucion: "_Liber Peregrinationis_, libro V del _Liber Sancti Iacobi_ o Códice Calixtino, siglo XII; el examen lo atribuye a Aymeric Picaud. Traducción de Abelardo Moralejo, Casimiro Torres y Julio Feo, actualizada por María José García Blanco, Xunta de Galicia, 2014.",
        nombre: "Texto"
      },
      {
        tipo: "Plano",
        imagen: "assets/practicas/pv-2023-1.svg",
        ancho: 900,
        alto: 974,
        alt: "Planta de una iglesia de cruz latina con girola y capillas radiales",
        solucion: "Planta de la catedral románica de Santiago de Compostela, iniciada hacia 1075: iglesia de peregrinación.",
        credito: "Calco vectorial del plano de Locutus Borg, liberado al dominio público en Wikimedia Commons.",
        nombre: "Imagen"
      }
    ]
  },
  {
    id: "pv-2021-arte",
    examen: "pv-2021",
    parte: "Ejercicio 1",
    disciplina: "Historia del Arte",
    titulo: "Una masacre en colores",
    apartados: [
      "Realice el comentario de esta obra de arte (2,25 puntos)."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/pv-2021-arte-1.jpg",
        ancho: 1300,
        alto: 538,
        alt: "Composición apaisada de figuras rotas, fuego y animales en colores intensos",
        solucion: "José Luis Zumeta, _Homenaje al Gernika de Picasso_, 1999. La firma se lee en la esquina inferior derecha.",
        credito: "© José Luis Zumeta. Imagen tomada del examen. El examen cita como fuente sustatu.eus."
      }
    ]
  },
  {
    id: "pv-2021-geografia",
    examen: "pv-2021",
    parte: "Ejercicio 2",
    disciplina: "Geografía",
    titulo: "La población de origen extranjero en Euskadi",
    apartados: [
      "Realice el comentario del siguiente gráfico (2,25 puntos)."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/pv-2021-geografia-1.svg",
        ancho: 1100,
        alto: 590,
        alt: "Línea con el crecimiento interanual de la población de origen extranjero entre 1998 y 2021",
        solucion: "Crecimiento fuerte hasta 2008, caída con la crisis, saldos negativos en 2013 y 2014, nueva subida hasta 2020 y desplome en 2021, tras la pandemia.",
        credito: "Calco vectorial del gráfico del examen. Fuente: Ikuspegi."
      }
    ]
  },
  {
    id: "pv-2021-historia",
    examen: "pv-2021",
    parte: "Ejercicio 3",
    disciplina: "Historia",
    titulo: "El memorial del obispo de Chiapas",
    apartados: [
      "Realice el comentario del siguiente texto (2,25 puntos)."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Memorial al Consejo de Indias.",
        solucion: "Bartolomé de las Casas, memorial al Consejo de Indias, 1562-1563, según el examen.",
        lectura: [
          "«Muy poderosos y soberanos señores: el obispo que fue de Chiapas besa á V.A. las manos suplico tenga por bien con atención oír cómo ha muchos años que ando en esta real corte y ante este Real Consejo de las Indias, negociando y procurando el remedio de las gentes y naturales de las que llamamos Indias, y que cesen los estragos y matanzas que en ellos se hacen contra toda razón y justicia; y puesto que la voluntad de los reyes ha sido proveerlos de Justicia y conservarlos en ella, y no consentir que les fuesen hechos daños y agravios y así lo han mostrado por sus muchas leyes, pero llegadas allí no se han cumplido, porque los unos y los otros siempre han engañado a los reyes.",
          "Dos especies de tiranía con que han asolado aquellas tan innumerables repúblicas: la una en nuestra primera entrada, que llamaron conquista. La otra fue y es la tiránica gobernación a la que pusieron con nombre repartimientos o encomiendas, por la cual a los reyes naturales habemos violentamente, contra toda razón y justicia, despojado a los señores y súbditos de su libertad y de las vidas.»"
        ]
      }
    ]
  },
  {
    id: "pv-2018-geografia",
    examen: "pv-2018",
    parte: "Ejercicios 1A y 2",
    disciplina: "Geografía",
    titulo: "Una ría entre marismas",
    apartados: [
      "Ejercicio 1: Haga los comentarios de los siguientes documentos (2,5 puntos cada uno).",
      "Ejercicio 2: Utilizando los documentos proporcionados (A+B), desarrolle una propuesta didáctica para un grupo de 1.º de ESO que combine los bloques «La tierra y los medios naturales», «El pasado histórico» y «Expresiones culturales»."
    ],
    documentos: [
      {
        nombre: "Documento A",
        tipo: "Fotografía",
        imagen: "assets/practicas/pv-2018-geografia-1.jpg",
        ancho: 1300,
        alto: 684,
        alt: "Desembocadura de un río con meandros, marismas y pueblos en las orillas",
        solucion: "Ría de Mundaka o de Urdaibai (Bizkaia), reserva de la biosfera. El examen no indica el lugar.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "pv-2018-arte",
    examen: "pv-2018",
    parte: "Ejercicios 1B y 2",
    disciplina: "Historia del Arte",
    titulo: "Bisontes pintados en una pared",
    apartados: [
      "Ejercicio 1: Haga los comentarios de los siguientes documentos (2,5 puntos cada uno).",
      "Ejercicio 2: Utilizando los documentos proporcionados (A+B), desarrolle una propuesta didáctica para un grupo de 1.º de ESO que combine los bloques «La tierra y los medios naturales», «El pasado histórico» y «Expresiones culturales»."
    ],
    documentos: [
      {
        nombre: "Documento B",
        tipo: "Pintura rupestre",
        imagen: "assets/practicas/pv-2018-arte-1.jpg",
        ancho: 1300,
        alto: 896,
        alt: "Bisontes dibujados en negro sobre la roca",
        solucion: "Arte paleolítico franco-cantábrico, Magdaleniense. Parece la cueva de Santimamiñe (Bizkaia); por confirmar.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "pv-2018-historia",
    examen: "pv-2018",
    parte: "Ejercicio 3",
    disciplina: "Historia",
    titulo: "El fin de la convertibilidad del dólar",
    apartados: [
      "Haga el comentario del siguiente texto (2,5 puntos)."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Anuncio presidencial sobre la moneda.",
        solucion: "Richard Nixon, 15 de agosto de 1971: ruptura del sistema de Bretton Woods.",
        lectura: [
          "«En las últimas semanas, los especuladores han estado librando una guerra total contra el dólar americano. La fuerza de la moneda de una nación se basa en la fortaleza de la economía de ese país y la economía de Estados Unidos es de lejos la más fuerte en el mundo. En consecuencia, he ordenado al Secretario del Tesoro que adopte las medidas necesarias para defender el dólar frente a los especuladores.",
          "He ordenado al Secretario Connally que suspenda temporalmente la convertibilidad del dólar en oro u otros activos de reserva, excepto en las cantidades y condiciones que se determine en aras de la estabilidad monetaria y en el mejor interés de los Estados Unidos».",
          "R. Nixon. Discurso a la nación. 15 de agosto 1971."
        ]
      }
    ]
  },
  {
    id: "ga-2025-a-geografia",
    examen: "ga-2025-a",
    parte: "Opción A",
    disciplina: "Geografía",
    titulo: "Seis minerales y once países",
    apartados: [
      "Análisis y comentario del siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/ga-2025-a-geografia-1.jpg",
        ancho: 1400,
        alto: 744,
        alt: "Barras con el porcentaje de producción de seis minerales por países",
        solucion: "Concentración de la producción de minerales críticos para la transición energética en 2022: China domina las tierras raras y el grafito; Australia, el litio; la República Democrática del Congo, el cobalto; Indonesia, el níquel; Chile, el cobre.",
        credito: "Imagen tomada del examen. Datos de la Agencia Internacional de la Energía."
      }
    ]
  },
  {
    id: "ga-2025-a-historia",
    examen: "ga-2025-a",
    parte: "Opción A",
    disciplina: "Historia",
    titulo: "La consagración de un rey",
    apartados: [
      "Análisis y comentario del siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Relato de la unción de un rey franco y su familia.",
        lectura: [
          "El muy floreciente señor Pipino, rey piadoso por la autoridad y el imperio del Papa Zacarías, de santa memoria, y por la unción del santo crisma por mano de los santos sacerdotes de las Galias y por la elección de todos los francos, desde hace tres años que ha sido elevado al trono del reino.",
          "Después, por mano del pontífice Esteban, en un solo día, en la iglesia de los santos mártires (...) como rey y patricio, junto a sus hijos (...), fue ungido y bendecido en nombre de la Santa Trinidad.",
          "Y, en la misma iglesia de los dichos santos mártires, en este único y mismo día, la nobilísima y devotísima (...) cónyuge del ya nombrado florentísimo rey, Berta, ha sido bendecida por el dicho venerable pontífice, revestida de ornamentos reales, por la gracia del Espíritu septiforme.",
          "Al mismo tiempo, ha confirmado por la bendición y la gracia del Espíritu Santo a los príncipes de los francos, conminándolos a todos, so pena de entredicho y excomunión, a nunca pretender elegir rey de otro linaje, sino únicamente de este, que la divina piedad se ha dignado exaltar y, por la intercesión de los santos apóstoles y por la mano de su vicario, el santo pontífice, consagrar y confirmar."
        ],
        solucion: "_Clausula de unctione Pippini_, atribuida a un monje de Saint-Denis, hacia 767. Narra la elección y la unción de Pipino el Breve entre 751 y 754.",
        enlaces: [["Clausula de Pippino (Wikipedia, en inglés)", "https://en.wikipedia.org/wiki/Clausula_de_Pippino"]]
      }
    ]
  },
  {
    id: "ga-2025-a-arte",
    examen: "ga-2025-a",
    parte: "Opción A",
    disciplina: "Historia del Arte",
    titulo: "Una pintura mural con escena de baño",
    apartados: [
      "Identificación.",
      "Encuadre en su contexto histórico, cultural y artístico.",
      "Análisis y comentario estilístico."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ga-2025-a-arte-1.jpg",
        ancho: 1400,
        alto: 859,
        alt: "Fresco muy deteriorado con una mujer casi desnuda junto a una piscina y figuras que miran",
        solucion: "Pinturas murales de Qusayr Amra (Jordania), primera mitad del siglo VIII. Arte omeya.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ga-2025-b-geografia",
    examen: "ga-2025-b",
    parte: "Opción B",
    disciplina: "Geografía",
    titulo: "Un mapa de África con la leyenda en blanco",
    apartados: [
      "Análisis y comentario del siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2025-b-geografia-1.jpg",
        ancho: 908,
        alto: 1148,
        alt: "Mapa de África en tramas de grises, con seis casillas de leyenda sin rotular",
        pie: "Fuente impresa en el examen: Mapa geológico de África, P. Gourou.",
        solucion: "Mapa geológico de África, de Pierre Gourou. Lectura propuesta de la leyenda, de lo más reciente a lo más antiguo: volcánico, cuaternario, terciario, secundario, primario y zócalo precámbrico. Es una deducción de OPÓgina, por confirmar.",
        credito: "Imagen tomada del examen. Pierre Gourou."
      }
    ]
  },
  {
    id: "ga-2025-b-historia",
    examen: "ga-2025-b",
    parte: "Opción B",
    disciplina: "Historia",
    titulo: "Un proyecto para reformar los impuestos",
    apartados: [
      "Análisis y comentario del siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Fragmento de un decreto real sobre las Rentas Provinciales.",
        lectura: [
          "“Bien informado de lo perjudiciales que son al común de mis vasallos las Rentas comprendidas bajo el nombre de Provinciales [...]: hice examinar este importantísimo asumpto [...]. Y haviéndoseme propuesto bien digeridas, controvertidas y aclaradas las reglas, que la prudencia humana ha dictado, con el fin de reducir a una sola contribución las de Millones, Alcavalas, Cientos, Servicio ordinario y sus agregados, contribuyendo cada vasallo a proporción de lo que tiene, con equidad y justicia [...]: he resuelto, que los intendentes, que separadamente nombrare, pongan en práctica la Instrucción que se insertará a continuación de este Decreto”."
        ],
        solucion: "Real Decreto de Fernando VI de 10 de octubre de 1749, para establecer la Única Contribución. Origen del Catastro de Ensenada."
      }
    ]
  },
  {
    id: "ga-2025-b-arte",
    examen: "ga-2025-b",
    parte: "Opción B",
    disciplina: "Historia del Arte",
    titulo: "Una figura velada",
    apartados: [
      "Identificación.",
      "Encuadre en su contexto histórico, cultural y artístico.",
      "Análisis y comentario estilístico."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ga-2025-b-arte-1.jpg",
        ancho: 1350,
        alto: 1399,
        alt: "Busto femenino de mármol cubierto por un velo muy fino que se pega al cuerpo",
        solucion: "Antonio Corradini, _La Pudicia_ (o _La Modestia_), 1752. Capilla Sansevero, Nápoles.",
        credito: "Imagen tomada del examen.",
        enlaces: [["Museo Cappella Sansevero", "https://www.museosansevero.it/en/the-chapel-and-the-veiled-christ/the-statues/modesty"]]
      }
    ]
  },
  {
    id: "ga-2024-a-geografia",
    examen: "ga-2024-a",
    parte: "Opción A",
    disciplina: "Geografía",
    titulo: "Flujos hacia el golfo Pérsico",
    apartados: [
      "Análisis y comentario del siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2024-a-geografia-1.jpg",
        ancho: 1400,
        alto: 699,
        alt: "Mapa de flechas y círculos proporcionales que convergen en el golfo Pérsico",
        solucion: "Inmigración en los países del golfo Pérsico: mano de obra sobre todo del sur de Asia.",
        credito: "Imagen tomada del examen. Cartografía de J. Piqueras (Universitat de València, 2012), con datos del Banco Mundial de 2011."
      }
    ]
  },
  {
    id: "ga-2024-a-historia",
    examen: "ga-2024-a",
    parte: "Opción A",
    disciplina: "Historia",
    titulo: "Un juramento ante el altar",
    apartados: [
      "Análisis y comentario del siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Relato de las preguntas y promesas de una coronación.",
        lectura: [
          "Después, el de Colonia (...) habló al César de esta manera: “¿Queréis profesar la Santa Fe enseñada a los católicos vivos y guardarla con obras justas?” A lo que respondió el César: “Quiero”. “¿Queréis ser un fiel tutor y defensor de la Santa Iglesia y de sus ministros?” Respondió: “Quiero”. “¿Queréis regir y gobernar el reino, que Dios os ha concedido, según la justicia de vuestros predecesores y defenderle eficazmente?” Respondió: “Quiero”. (...) “¿Queréis prestar reverentemente la debida sumisión y fidelidad a nuestro Santísimo Padre y Señor en Cristo el Romano Pontífice y la Santa Iglesia Romana?” Responde: “Quiero”. (...). Dicho esto, el Maguntino y el de Tréveris llevan al César al altar mayor, en el cual promete con juramento cumplir caballerosamente todo cuanto había dicho."
        ],
        solucion: "Coronación de Carlos V como rey de romanos en Aquisgrán, 23 de octubre de 1520."
      }
    ]
  },
  {
    id: "ga-2024-a-arte",
    examen: "ga-2024-a",
    parte: "Opción A",
    disciplina: "Historia del Arte",
    titulo: "Dos figuras en un bloque",
    apartados: [
      "Identificación.",
      "Encuadre en su contexto histórico, cultural y artístico.",
      "Análisis y comentario estilístico."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ga-2024-a-arte-1.jpg",
        ancho: 1400,
        alto: 1351,
        alt: "Bloque de piedra con dos figuras abrazadas, frente contra frente",
        solucion: "Constantin Brancusi, _El beso_, 1907-1908. Existen varias versiones.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ga-2024-b-geografia",
    examen: "ga-2024-b",
    parte: "Opción B",
    disciplina: "Geografía",
    titulo: "Un mapa de riesgo y un paisaje",
    apartados: [
      "Análisis y comentario del siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2024-b-geografia-1.jpg",
        ancho: 1400,
        alto: 972,
        alt: "Mapa de España por zonas, de amarillo a rojo, con el riesgo mayor en el sureste y Canarias",
        solucion: "Riesgo de desertificación en España.",
        credito: "Imagen tomada del examen. Instituto Geográfico Nacional."
      },
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/ga-2024-b-geografia-2.jpg",
        ancho: 1400,
        alto: 716,
        alt: "Ladera casi sin vegetación cortada por zanjas profundas",
        solucion: "Cárcavas: erosión hídrica del suelo.",
        credito: "Imagen tomada del examen. Instituto de Agricultura Sostenible (IAS-CSIC)."
      }
    ]
  },
  {
    id: "ga-2024-b-historia",
    examen: "ga-2024-b",
    parte: "Opción B",
    disciplina: "Historia",
    titulo: "Libertades concedidas por carta",
    apartados: [
      "Análisis y comentario del siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Fragmento de una carta real inglesa.",
        lectura: [
          "“…/…hemos, en primer lugar, asentido ante Dios, y por esta nuestra presente carta, confirmada por nosotros y nuestros herederos para siempre. I. Que la Iglesia de Inglaterra será libre, y gozará inviolablemente de todos sus derechos y libertades. Y haremos que unos y otros sean por tanto observados; en consecuencia la libertad de elecciones, que se ha creído muy necesaria para la Iglesia de Inglaterra, y por nuestra libre voluntad y agrado la hemos concedido y confirmado por nuestra carta, y obtenido la confirmación de ella por el papa Inocencio III, antes de la discordia entre Nos y nuestros barones; la cual carta observaremos y haremos que sea observada plenamente por nuestros herederos para siempre”."
        ],
        solucion: "Carta Magna de Juan sin Tierra, 1215."
      }
    ]
  },
  {
    id: "ga-2024-b-arte",
    examen: "ga-2024-b",
    parte: "Opción B",
    disciplina: "Historia del Arte",
    titulo: "Un edificio de bóvedas y azulejos",
    apartados: [
      "Identificación.",
      "Encuadre en su contexto histórico, cultural y artístico.",
      "Análisis y comentario estilístico."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ga-2024-b-arte-1.jpg",
        ancho: 924,
        alto: 645,
        alt: "Iglesia de bóvedas parabólicas con un mural de azulejos azules",
        solucion: "Oscar Niemeyer, iglesia de San Francisco de Asís, Pampulha (Belo Horizonte), 1943. Murales de Cândido Portinari.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ga-2022-a-geografia",
    examen: "ga-2022-a",
    parte: "Opción A",
    disciplina: "Geografía",
    titulo: "La riqueza de las regiones europeas",
    apartados: [
      "Clasificación, análisis y comentario del siguiente mapa."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2022-a-geografia-1.jpg",
        ancho: 1400,
        alto: 941,
        alt: "Mapa de Europa por regiones según el PIB por habitante, con dos ejes señalados",
        solucion: "PIB por habitante en las regiones europeas, con la dorsal europea o «banana azul».",
        credito: "Imagen tomada del examen. Cartografía de Abel Gil Lobo (2019), con datos de Eurostat de 2016."
      }
    ]
  },
  {
    id: "ga-2022-a-historia",
    examen: "ga-2022-a",
    parte: "Opción A",
    disciplina: "Historia",
    titulo: "Una llamada en nombre de una ciudad",
    apartados: [
      "Análisis y comentario del siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Fragmento de un discurso que pide ayuda para una ciudad cautiva.",
        lectura: [
          "“Esta ciudad real, por lo tanto, situada en el centro del mundo, está ahora cautiva de sus enemigos y está sometida a aquellos que no conocen a Dios, al culto de los paganos. Ella busca, por lo tanto, y desea ser liberada, y no deja de implorar que vengas en su ayuda. De ti, especialmente, ella pide ayuda, porque, como ya hemos dicho, Dios te ha conferido sobre todas las naciones una gran gloria en armas. En consecuencia, emprende este camino para la remisión de tus pecados, con la seguridad de la gloria imperecedera del reino de los cielos”."
        ],
        solucion: "Discurso de Urbano II en el concilio de Clermont (1095), en la versión de Roberto el Monje. Llamada a la primera cruzada."
      }
    ]
  },
  {
    id: "ga-2022-a-arte",
    examen: "ga-2022-a",
    parte: "Opción A",
    disciplina: "Historia del Arte",
    titulo: "Un retrato con cartel",
    apartados: [
      "Identificación.",
      "Encuadre en su contexto histórico, cultural y artístico.",
      "Análisis y comentario estilístico."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ga-2022-a-arte-1.jpg",
        ancho: 1138,
        alto: 1400,
        alt: "Mujer sentada de rostro amarillo con un cartel en francés sobre el pecho",
        solucion: "Luis Seoane, _Emigrante_, 1967. Museo de Belas Artes da Coruña.",
        credito: "Imagen tomada del examen.",
        enlaces: [["Museo de Belas Artes da Coruña", "https://museobelasartescoruna.xunta.gal/es/coleccion/obras/emigrante"], ["La historia detrás del cuadro (Xesús Fraga)", "https://xesusfraga.substack.com/p/virtudes-y-manuela-y-dolores"]]
      }
    ]
  },
  {
    id: "ga-2022-b-historia",
    examen: "ga-2022-b",
    parte: "Opción B",
    disciplina: "Historia",
    titulo: "Un reino que pide representación",
    apartados: [
      "Análisis y comentario del siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Fragmento de las actas de una Junta del Reino.",
        lectura: [
          "“Para efecto de conferir, resolver y votar en razón de los negocios propuestos (...), havindo primero oydo missa de Spiritu Santus (...) y considerando que la pretensión que el Reino tiene de que su Magestad le haga merced de mandarle restituir el voto que solía thener en Cortes, ha corrido desde su principio el señor Don Pedro Fernández de Castro, conde de Lemos y de Andrade (...). Para facilitar el buen subcesso desta pretensión se ofreciesse servir a su Magestad con cien mil ducados (...) representando las conveniencias que había para que el Reino viniesse en ello, que son las conthenidas en un memorial que (...) se mandó poner con los autos desta Junta (..).",
          "Es cosa muy de sentir que un Reino tan grande y de tanta nobleza y de tanta ymportancia por ser frontera de todas las probincias del norte y que ha tantos años que tubo reis de por sí, que se sacan del tan gruesas rentas reales, no tenga en Cortes procurador propio que vuelva por sus causas y proponga sus conveniencias (...) y los cobradores y ejecutores que bienen de Zamora por lo procedido de las sissas hacen las bejaciones y costas que el Reino save y al cabo todo biene a salir de la sangre de los pobres”."
        ],
        solucion: "Junta del Reino de Galicia, 1621: petición de recuperar el voto en Cortes, que hasta entonces ejercía Zamora, a cambio de 100 000 ducados. La oferta se trató en la junta de A Coruña del 1 de octubre de 1621. Felipe IV la aceptó en 1622, y la concesión suele fecharse en 1623."
      }
    ]
  },
  {
    id: "ga-2022-b-geografia",
    examen: "ga-2022-b",
    parte: "Opción B",
    disciplina: "Geografía",
    titulo: "Dos laderas de una montaña",
    apartados: [
      "Clasificación, análisis y comentario del siguiente gráfico."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/ga-2022-b-geografia-1.jpg",
        ancho: 1400,
        alto: 627,
        alt: "Perfil de una montaña con vegetación distinta en la ladera sur y la norte",
        solucion: "Cliserie de una montaña con pinsapar en la umbría: pisos de vegetación de las sierras béticas occidentales.",
        credito: "Imagen tomada del examen. IGN (2019), España en mapas."
      }
    ]
  },
  {
    id: "ga-2022-b-arte",
    examen: "ga-2022-b",
    parte: "Opción B",
    disciplina: "Historia del Arte",
    titulo: "Una figura envuelta en su cabello",
    apartados: [
      "Identificación.",
      "Encuadre en su contexto histórico, cultural y artístico.",
      "Análisis y comentario estilístico."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ga-2022-b-arte-1.jpg",
        ancho: 1029,
        alto: 1400,
        alt: "Figura de yeso muy envejecida, enredada en una larga cabellera",
        solucion: "Camille Claudel, _Cloto_, 1893. Yeso. Museo Rodin, París.",
        credito: "Imagen tomada del examen.",
        enlaces: [["Museo Rodin", "https://www.musee-rodin.fr/en/musee/collections/oeuvres/clotho"]]
      }
    ]
  },
  {
    id: "ga-2021-a-geografia",
    examen: "ga-2021",
    parte: "Opción A",
    disciplina: "Geografía",
    titulo: "Dos mapas de Brasil",
    apartados: [
      "Análisis y comentario del siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2021-a-geografia-1.jpg",
        ancho: 1134,
        alto: 1128,
        alt: "Mapa de Brasil por estados según las toneladas de soja",
        pie: "Producción de soja en Brasil por estado, 2017.",
        credito: "Imagen tomada del examen. Agrofy News."
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2021-a-geografia-2.jpg",
        ancho: 1338,
        alto: 1130,
        alt: "Mapa físico de Brasil",
        pie: "Brasil, mapa físico.",
        credito: "Imagen tomada del examen. El Orden Mundial."
      }
    ]
  },
  {
    id: "ga-2021-a-historia",
    examen: "ga-2021",
    parte: "Opción A",
    disciplina: "Historia",
    titulo: "Un mineral gallego en la guerra mundial",
    apartados: [
      "La situación geopolítica de España y las relaciones internacionales durante la II Guerra Mundial.",
      "La importancia del wolframio gallego durante la II Guerra Mundial: la guerra del wolframio."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Es a partir de finales de 1942 cuando se comienza a percibir desde los servicios secretos americanos el cambio de postura de Franco respecto a Gran Bretaña: la balanza comenzaba a desequilibrarse a favor de los aliados. Los rumores sobre la invasión alemana se desvanecían. Pero iba ganando terreno la misma idea pero desde el otro bando: una invasión aliada de la península para asegurar su posición en el Mediterráneo y Atlántico. Y el lugar elegido: la costa norte española, en especial la gallega. La intensificación de la campaña no se hace esperar. Desde principios de 1943 la guerrilla hostiga enclaves estratégicos de la economía gallega, como las minas de wolframio de Casaio (Ourense), en un espacio cercano a sus emplazamientos operativos. También se incrementa el número de sabotajes en la vía férrea para interrumpir el comercio «oficial» del wolframio con Alemania. Pero el empuje definitivo lo realiza sin duda la presión estadounidense: el 23 de marzo de 1943 los servicios secretos de EE. UU. plantean un «Plan militar especial de guerra psicológica en España». La pasividad de Franco en estos meses lleva a que en la reunión entre Churchill y Roosevelt de Quebec —mediados de agosto de 1943— se acuerde presionar a Franco para que cambie su política de privilegio hacia Alemania. Horas después Hoare solicita una entrevista de urgencia con el general Franco en su residencia veraniega de Meirás… la entrevista se produjo. Hoare conminaba a Franco, tras denuncia directa de participar contra los intereses y ciudadanos británicos en España, a cambiar su política de apoyo al Eje o dejar el poder."
        ],
        original: [
          "É a partir de finais de 1942 cando se comeza a percibir desde os servizos secretos americanos o cambio de postura de Franco respecto a Gran Bretaña: a balanza comezaba a desequilibrarse a favor dos aliados. Os rumores sobre a invasión alemá esvanecíanse. Pero ía gañando terreo a mesma idea pero desde o outro bando: unha invasión aliada da península para asegurar a súa posición no Mediterráneo e Atlántico. E o lugar elixido: a costa norte española, en especial a galega. A intensificación da campaña non se fai esperar. Desde principios de 1943 a guerrilla hostiga enclaves estratéxicos da economía galega, como as minas de wolframio de Casaio (Ourense), nun espazo próximo aos seus emprazamentos operativos. Tamén se incrementa o número de sabotaxes na vía férrea para interromper o comercio «oficial» do wolframio con Alemaña. Pero o empuxe definitivo realízao sen dúbida a presión estadounidense: o 23 de marzo de 1943 os servizos secretos de EEUU expoñen un «Plan militar especial de guerra psicolóxica en España». A pasividade de Franco nestes meses leva a que na reunión entre Churchill e Roosevelt de Quebec —mediados de agosto de 1943— acórdese presionar a Franco para que cambie a súa política de privilexio cara a Alemaña. Horas despois Hoare solicita unha entrevista de urxencia co xeneral Franco na súa residencia estival de Meirás… a entrevista produciuse. Hoare cominaba a Franco, tras denuncia directa de participar contra os intereses e cidadáns británicos en España, a cambiar a súa política de apoio ao Eixo ou deixar o poder."
        ],
        idioma: "gallego",
        solucion: "Emilio Grandío Seoane, _No solo Wolframio. Galicia, campo de juego de las redes de inteligencia durante la Segunda Guerra Mundial_. El examen daba el texto en gallego y en castellano."
      }
    ]
  },
  {
    id: "ga-2021-a-arte",
    examen: "ga-2021",
    parte: "Opción A",
    disciplina: "Historia del Arte",
    titulo: "Tres esculturas para comparar",
    apartados: [
      "Identificación y clasificación de las obras propuestas.",
      "Análisis.",
      "Comentario comparado de los siguientes aspectos: finalidad; inspiración y legado; valor y evolución del espacio."
    ],
    documentos: [
      {
        nombre: "Obra A",
        tipo: "Escultura",
        imagen: "assets/practicas/ga-2021-a-arte-1.jpg",
        ancho: 670,
        alto: 1125,
        alt: "Figura de bronce con huecos, un brazo en alto y un bastón",
        solucion: "Pablo Gargallo, _El profeta_, 1933.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Obra B",
        tipo: "Escultura",
        imagen: "assets/practicas/ga-2021-a-arte-2.jpg",
        ancho: 619,
        alto: 1115,
        alt: "Hombre barbado con un ternero sobre los hombros",
        solucion: "Moscóforo, hacia 570-560 a. C. Museo de la Acrópolis, Atenas.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Obra C",
        tipo: "Escultura",
        imagen: "assets/practicas/ga-2021-a-arte-3.jpg",
        ancho: 680,
        alto: 1136,
        alt: "Hombre que levanta a una mujer que se resiste",
        solucion: "Gian Lorenzo Bernini, _El rapto de Proserpina_, 1621-1622. Galería Borghese, Roma.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ga-2021-b-geografia",
    examen: "ga-2021",
    parte: "Opción B",
    disciplina: "Geografía",
    titulo: "Un mapa temático de España",
    apartados: [
      "Análisis y comentario del siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2021-b-geografia-1.jpg",
        ancho: 1400,
        alto: 993,
        alt: "Mapa de España con los tipos de suelo en colores y la leyenda en gallego",
        solucion: "Los suelos de España.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ga-2021-b-historia",
    examen: "ga-2021",
    parte: "Opción B",
    disciplina: "Historia",
    titulo: "Un gobierno de los padres en América",
    apartados: [
      "Clasifique el texto e identifique el contexto histórico sugerido.",
      "Analice los antecedentes y las implicaciones económicas, sociales y geopolíticas que se desenvuelven en el mismo."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Diálogo entre Cándido y Cacambo sobre el Paraguay.",
        lectura: [
          "“Con que tú ya estuviste en el Paraguay? le dijo Cándido. Replicó Cacambo: sí estuve. Fui pinche en el colegio de la Asunción, y conozco el gobierno de los padres lo mismo que las calles de Cádiz. Es un portento lo de tal gobierno. Ya tiene más de trescientas leguas de diámetro, se divide en treinta provincias. Los padres son dueños de todo, y los pueblos no tienen nada: es la obra maestra de la razón y la justicia. Yo por mí no veo más divina cosa que los padres, que aquí están haciendo la guerra a los reyes de España y Portugal, y confesándolos en Europa; aquí matan a los españoles, y en Madrid les abren de par en par el cielo”."
        ],
        solucion: "Voltaire, _Cándido_, 1759. Sátira de las reducciones jesuíticas del Paraguay, tras la guerra guaranítica."
      }
    ]
  },
  {
    id: "ga-2021-b-arte",
    examen: "ga-2021",
    parte: "Opción B",
    disciplina: "Historia del Arte",
    titulo: "Tres plantas para comparar",
    apartados: [
      "Identificación y clasificación de las obras propuestas.",
      "Análisis.",
      "Comentario comparado de los siguientes aspectos: finalidad; valor del espacio interno/externo; principales aportaciones/peculiaridades de las obras propuestas."
    ],
    documentos: [
      {
        nombre: "Obra A",
        tipo: "Plano",
        imagen: "assets/practicas/ga-2021-b-arte-1.jpg",
        ancho: 614,
        alto: 1147,
        alt: "Planta de un templo períptero con rampa de acceso",
        solucion: "Templo de Zeus en Olimpia, siglo V a. C.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Obra B",
        tipo: "Plano",
        imagen: "assets/practicas/ga-2021-b-arte-2.jpg",
        ancho: 521,
        alto: 1049,
        alt: "Planta de una iglesia de una nave con capillas y cúpula",
        solucion: "Iglesia del Gesù, Roma. Vignola y Della Porta, desde 1568.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Obra C",
        tipo: "Plano",
        imagen: "assets/practicas/ga-2021-b-arte-3.jpg",
        ancho: 568,
        alto: 732,
        alt: "Planta de contornos curvos con un muro de huecos irregulares",
        solucion: "Le Corbusier, capilla de Notre-Dame-du-Haut, Ronchamp, 1950-1955.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "mc-2025-historia",
    examen: "mc-2025",
    parte: "Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "De las barricadas a la república",
    apartados: [
      "Analice y comente el siguiente documento histórico (4 puntos)."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Fragmento sobre las jornadas de febrero.",
        lectura: [
          "“Todos los elementos que habían preparado o determinado la revolución, la oposición antidinástica, la burguesía republicana, la pequeña burguesía democrático-republicana, el proletariado social-democrático, encontraron provisionalmente su puesto en el gobierno de febrero.",
          "No podía ser de otro modo. Las jornadas de febrero proponíanse primitivamente como objetivo una reforma electoral, que había de ensanchar el círculo de los privilegiados políticos dentro de la misma clase poseedora y derribar la dominación exclusiva de la aristocracia financiera. Pero cuando estalló el conflicto real, y el pueblo subió a las barricadas, la Guardia Nacional se mantuvo en una actitud pasiva, el ejército no opuso resistencia seria y la monarquía huyó, la República pareció la evidencia por sí misma. Cada partido la interpretó a su manera. Arrancada por el proletariado con las armas en la mano, éste le imprimió su sello, y la proclamó república social. Con esto se indicaba el contenido general de la moderna revolución (…). De otra parte, las pretensiones de todos los demás elementos que habían cooperado con la revolución de febrero fueron reconocidos en la parte leonina que obtuvieron en el gobierno. Mientras el proletariado de París se deleitaba aún en la visión de la gran perspectiva que se había abierto ante él, las viejas fuerzas de la sociedad se habían agrupado y encontrado un apoyo inesperado en los campesinos y los pequeños burgueses, que se precipitaron todos de golpe a la escena política, después de caer las barreras de la monarquía de julio…”."
        ],
        solucion: "Karl Marx, _El 18 Brumario de Luis Bonaparte_, 1852. Trata la revolución de febrero de 1848 en Francia."
      }
    ]
  },
  {
    id: "mc-2025-geografia",
    examen: "mc-2025",
    parte: "Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Un fenómeno en un mapa y un gráfico",
    apartados: [
      "Identifique, analice y comente el fenómeno representado en los dos documentos, explicando las causas y las consecuencias del mismo, las áreas más afectadas con especial incidencia en la Región de Murcia, así como las medidas y políticas de prevención (3 puntos)."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/mc-2025-geografia-1.jpg",
        ancho: 1178,
        alto: 736,
        alt: "Mapa de España con manchas rojas concentradas en el sureste",
        solucion: "Desertificación.",
        credito: "Imagen tomada del examen. Ministerio para la Transición Ecológica y el Reto Demográfico."
      },
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/mc-2025-geografia-2.jpg",
        ancho: 1400,
        alto: 659,
        alt: "Barras por comunidades autónomas, de Murcia, la más alta, al País Vasco",
        credito: "Imagen tomada del examen. MAPA."
      }
    ]
  },
  {
    id: "mc-2025-arte",
    examen: "mc-2025",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Una escena bíblica en perspectiva",
    apartados: [
      "Analice y comente la siguiente representación artística (3 puntos)."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/mc-2025-arte-1.jpg",
        ancho: 1400,
        alto: 535,
        alt: "Gran sala con una mesa, figuras dispersas, un perro y arquitecturas al fondo",
        solucion: "Tintoretto, _El lavatorio_, 1548-1549. Museo del Prado, Madrid.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "nc-2025-geografia",
    examen: "nc-2025",
    parte: "Práctico 1",
    disciplina: "Geografía",
    titulo: "Un globo con flechas y letras",
    apartados: [
      "Realice un comentario de la siguiente imagen, identificándola."
    ],
    documentos: [
      {
        tipo: "Esquema",
        imagen: "assets/practicas/nc-2025-geografia-1.jpg",
        ancho: 1400,
        alto: 712,
        alt: "Globo terráqueo con bandas de anticiclones y borrascas y flechas de viento",
        solucion: "Circulación general de la atmósfera: células, cinturones de presión y vientos.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "nc-2025-historia",
    examen: "nc-2025",
    parte: "Práctico 2",
    disciplina: "Historia",
    titulo: "Un mapa de la represión",
    apartados: [
      "Realice un comentario del siguiente documento histórico, identificándolo."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/nc-2025-historia-1.jpg",
        ancho: 1400,
        alto: 1146,
        alt: "Mapa municipal en cuatro tonos de gris, más oscuro en el sur",
        pie: "Índice de fusilados por cada 1.000 personas.",
        solucion: "La represión franquista en Navarra desde 1936, por municipios. La publicación de la que procede el mapa está por confirmar.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "nc-2025-arte",
    examen: "nc-2025",
    parte: "Práctico 3",
    disciplina: "Historia del Arte",
    titulo: "Una escultura y su réplica",
    apartados: [
      "Realice un comentario comparado de las siguientes obras, identificándolas."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/nc-2025-arte-1.jpg",
        ancho: 827,
        alto: 1400,
        alt: "Figura femenina de mármol sin brazos, con el torso desnudo",
        solucion: "Venus de Milo, siglo II a. C. Museo del Louvre, París.",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Escultura",
        imagen: "assets/practicas/nc-2025-arte-2.jpg",
        ancho: 700,
        alto: 1400,
        alt: "La misma figura con cajones abiertos en el cuerpo",
        solucion: "Salvador Dalí, _Venus de Milo con cajones_, 1936.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "nc-2021-a-arte",
    examen: "nc-2021-a",
    parte: "19 de junio",
    disciplina: "Historia del Arte",
    titulo: "Un conjunto en vista aérea y en planta",
    apartados: [
      "A. Contextualización: coordenadas histórico-artísticas e identificación.",
      "B. Análisis formal: tipología, materiales, sistema constructivo, organización espacial a través de la planta y el alzado, lenguaje formal, función, influencias…",
      "C. Conclusiones y trascendencia."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/nc-2021-a-arte-1.jpg",
        ancho: 1400,
        alto: 1048,
        alt: "Vista aérea de dos iglesias de piedra adosadas, con una cúpula y un cimborrio",
        solucion: "Catedrales Nueva y Vieja de Salamanca.",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Plano",
        imagen: "assets/practicas/nc-2021-a-arte-2.jpg",
        ancho: 1400,
        alto: 1275,
        alt: "Planta de dos iglesias unidas, una mucho mayor que la otra, y un claustro",
        solucion: "Planta del conjunto: la Vieja, románica (siglos XII-XIII); la Nueva, gótica tardía con partes renacentistas y barrocas (1513-1733).",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "nc-2021-a-historia",
    examen: "nc-2021-a",
    parte: "19 de junio",
    disciplina: "Historia",
    titulo: "Una ley para Navarra",
    apartados: [
      "A. Naturaleza y clasificación del documento.",
      "B. Situar y explicar la fuente en su contexto histórico.",
      "C. Conclusiones y trascendencia."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Artículos de una ley de 1841.",
        lectura: [
          "“Artículo 5 Los Ayuntamientos se elegirán y organizarán por las reglas generales que rigen o se adopten en lo sucesivo para toda la Nación.",
          "Artículo 6 Las atribuciones de los Ayuntamientos, relativas a la administración económica interior de los fondos, derechos y propiedades de los pueblos, se ejercerán bajo la dependencia de la Diputación provincial, con arreglo a su legislación especial.",
          "Artículo 8 Habrá una Diputación provincial, que se compondrá de siete individuos nombrados por las cinco merindades, esto es, uno por cada una de las tres de menor población, y dos por las de Pamplona y Estella, que la tienen mayor, pudiendo hacerse en esto la variación consiguiente si se alterasen los partidos judiciales de la provincia.",
          "Artículo 10 La Diputación provincial, en cuanto a la administración de productos de los Propios, rentas, efectos vecinales, arbitrios y propiedades de los pueblos y de la provincia, tendrá las mismas facultades que ejercían el Consejo de Navarra y la Diputación del Reino, y además las que, siendo compatibles con éstas, tengan o tuvieren las otras Diputaciones provinciales de la Monarquía.",
          "Artículo 14 No se hará novedad alguna en el goce y disfrute de montes y pastos de Andía, Urbasa, Bardenas ni otros comunes, con arreglo a lo establecido en las leyes de Navarra y privilegios de los pueblos.",
          "Artículo 15 Siendo obligación de todos los españoles defender la Patria con las armas en la mano cuando fueren llamados por la Ley, Navarra, como todas las provincias del Reino, está obligada, en los casos de quintas o reemplazos ordinarios o extraordinarios del Ejército, a presentar el cupo de hombres que le corresponda, quedando al arbitrio de su Diputación los medios de llenar este servicio.",
          "Artículo 16 Permanecerán las aduanas en la frontera de los Pirineos, sujetándose a los aranceles generales que rijan en las demás aduanas de la Monarquía, bajo las condiciones siguientes:(...).",
          "Artículo 25 Navarra pagará, además de los impuestos antes expresados, por única contribución directa, la cantidad de 1.800.000 reales anuales. Se abonarán a su Diputación provincial 300.000 reales de los expresados 1.800.000 por gastos de recaudación y quiebra que quedan a su cargo.",
          "Por tanto, mandamos a todos los Tribunales, Justicias, Jefes, Gobernadores y demás autoridades, así civiles como militares y eclesiásticas, de cualquier clase y dignidad, que guarden y hagan guardar, cumplir y ejecutar la presente ley en todas sus partes. Tendréislo entendido para su cumplimiento y dispondréis se imprima, publique y circule.- El Duque de la Victoria, Regente del Reino.- Madrid, 16 de Agosto de 1841”."
        ],
        solucion: "Ley de Modificación de Fueros de Navarra, o Ley Paccionada, 16 de agosto de 1841, durante la regencia de Espartero."
      }
    ]
  },
  {
    id: "nc-2021-a-geografia",
    examen: "nc-2021-a",
    parte: "19 de junio",
    disciplina: "Geografía",
    titulo: "Un clima por identificar",
    apartados: [
      "A. Tipo de gráfica y descripción de la misma.",
      "B. Análisis y evolución de los elementos climáticos a lo largo del año.",
      "C. Explica los factores que influyen en dicho clima.",
      "D. Clasificación y localización de lo representado en la gráfica.",
      "E. Relación con la red hidrográfica, la vegetación y actividad agraria según su localización."
    ],
    documentos: [
      {
        tipo: "Climograma",
        imagen: "assets/practicas/nc-2021-a-geografia-1.svg",
        ancho: 760,
        alto: 774,
        alt: "Climograma y tabla: máximo de lluvia en junio y mínimo térmico en julio",
        solucion: "Clima mediterráneo del hemisferio sur: el mes más frío es julio (9 °C) y el verano, seco, cae en enero. Suma 517 mm al año, con 15,7 °C de media y 13,2 °C de amplitud. El examen no indica la localidad.",
        credito: "Redibujado por OPÓgina con los datos del examen."
      }
    ]
  },
  {
    id: "nc-2021-b-arte",
    examen: "nc-2021-b",
    parte: "11 de julio",
    disciplina: "Historia del Arte",
    titulo: "Un mismo episodio en dos épocas",
    apartados: [
      "A. Contextualización: coordenadas histórico-artísticas e identificación.",
      "B. Análisis formal de cada obra: tipología, técnica y peculiaridades temáticas; tratamiento de las formas, recursos técnicos, composición, función, significado, influencias…",
      "C. Comparar el tratamiento estilístico y temático de ambas obras."
    ],
    documentos: [
      {
        nombre: "Obra 1",
        tipo: "Pintura",
        imagen: "assets/practicas/nc-2021-b-arte-1.jpg",
        ancho: 1400,
        alto: 1028,
        alt: "Un hombre mete el dedo en la herida del costado de otro ante dos testigos",
        solucion: "Caravaggio, _La incredulidad de santo Tomás_, hacia 1601-1602. Palacio de Sanssouci, Potsdam.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Obra 2",
        tipo: "Escultura",
        imagen: "assets/practicas/nc-2021-b-arte-2.jpg",
        ancho: 927,
        alto: 1400,
        alt: "Relieve de piedra con figuras alineadas en tres filas bajo un arco",
        solucion: "_La duda de santo Tomás_, claustro del monasterio de Santo Domingo de Silos (Burgos), hacia 1100. Románico.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "nc-2021-b-historia",
    examen: "nc-2021-b",
    parte: "11 de julio",
    disciplina: "Historia",
    titulo: "La despedida de un presidente",
    apartados: [
      "A. Naturaleza e identificación de la fuente.",
      "B. Vinculación de la fuente con el contexto histórico.",
      "C. Trascendencia y conclusiones."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Fragmento de un discurso de dimisión.",
        lectura: [
          "“He llegado al convencimiento de que hoy, y, en las actuales circunstancias, mi marcha es más beneficiosa para España que mi permanencia en la Presidencia (...)",
          "No me voy por cansancio. No me voy porque haya sufrido un revés superior a mi capacidad de encaje. No me voy por temor al futuro. Me voy porque ya las palabras parecen no ser suficientes y es preciso demostrar con hechos lo que somos y lo que queremos.",
          "Nada más lejos de la realidad que la imagen que se ha querido dar de mí con la de una persona aferrada al cargo. Todo político ha de tener vocación de poder, voluntad de continuidad y de permanencia en el marco de unos principios(...)",
          "He sufrido un importante desgaste durante mis casi cinco años de presidente. Ninguna otra persona, a lo largo de los últimos 150 años, ha permanecido tanto tiempo gobernando democráticamente en España.",
          "Mi desgaste personal ha permitido articular un sistema de libertades, un nuevo modelo de convivencia social y un nuevo modelo de Estado. Creo, por tanto, que ha merecido la pena. Pero, como frecuentemente ocurre en la historia, la continuidad de una obra exige un cambio de personas y yo no quiero que el sistema democrático de convivencia sea, una vez más, un paréntesis en la historia de España...",
          "Trato de que mi decisión sea un acto de estricta lealtad. De lealtad hacia España, cuya vida libre ha de ser el fundamento irrenunciable para superar una historia repleta de traumas y de frustraciones; de lealtad hacia la idea de un centro político que se estructure en forma de partido interclasista, reformista y progresista, y que tiene comprometido su esfuerzo en una tarea de erradicación de tantas injusticias como todavía perviven en nuestro país; de lealtad a la Corona, a cuya causa he dedicado todos mis esfuerzos, por entender que sólo en torno a ella es posible la reconciliación de los españoles y una patria de todos, y de lealtad, si me lo permiten, hacia mi propia obra(…)”."
        ],
        solucion: "Discurso de dimisión de Adolfo Suárez, 29 de enero de 1981."
      }
    ]
  },
  {
    id: "nc-2021-b-geografia",
    examen: "nc-2021-b",
    parte: "11 de julio",
    disciplina: "Geografía",
    titulo: "Una ciudad desde el aire",
    apartados: [
      "A. Identificación.",
      "B. Descripción, análisis y explicación: morfología, estructura y planificación urbanística.",
      "C. Conclusiones: valoración sobre la calidad de vida; problemas urbanos; previsiones justificadas sobre el posible crecimiento y evolución de la ciudad."
    ],
    documentos: [
      {
        tipo: "Imagen de satélite",
        imagen: "assets/practicas/nc-2021-b-geografia-1.jpg",
        ancho: 1400,
        alto: 885,
        alt: "Trama urbana en cuadrícula junto al mar, cortada por una gran diagonal",
        solucion: "Barcelona: el Ensanche de Ildefonso Cerdà (1859), junto al casco antiguo y el litoral.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "vc-2025-acceso-historia",
    examen: "vc-2025-acceso",
    parte: "Acceso a otro cuerpo",
    disciplina: "Historia",
    titulo: "La ciudad que cambió de leyes",
    apartados: [
      "Analice y comente el siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Fragmento sobre el cambio de gobierno de Valencia.",
        lectura: [
          "«Y no menos entretanto las cosas que se referían a la paz y a la administración de la ciudad se divulgaban ante la tempestad de la ira del Rey que se cernía. Porque se había cambiado por real decreto como venganza a la débil fidelidad la forma de gobierno no solo de la ciudad entera sino también de toda la provincia. Se abolió el derecho municipal y comenzó a llamarse de los castellanos: y todas las cosas se administraban de modo semejante a las costumbres de ese pueblo ya por valencianos y también por castellanos. También por mandato real se nombraron los Jurats, cosa que antes se hacía por sorteo, para administrar la ciudad (...) suprimidos unos meses después, se instituyeron no sólo en la propia ciudad sino también en el resto de la provincia Regidores con un Corregidor (esta clase de magistrados ordinaria para gobernar las ciudades en Castilla); y por último oprimida la antigua libertad de los valencianos y alejados de su ancestral privilegio, quienes antes regían sus propios derechos semejantes a un pueblo libre fueron obligados a soportar la suerte común de toda España siendo inútiles sus quejas. (...)",
          "Entonces por primera vez los valencianos se dieron cuenta del inevitable daño de la libertad perdida y de que se había precipitado en la lamentabilísima esclavitud miserable. De ahí que entre las quejas se escuchó más de una vez el secreto de la esclavitud, que (...) no hubo la oposición a las sublevaciones de la provincia de modo que, al cambiar la fidelidad a causa de la ambición de unos pocos y la estupidez de los campesinos, los valencianos con toda razón como unos rebeldes fueron obligados a soportar la esclavitud total: precipitándose contra el pueblo la desgracia y el odio de los otros. A estas desgracias se añadía que se había ordenado que los jefes de tropas que estaban de guardia en la ciudad (pues la opinión del pueblo era diferente de la de los soldados) fuesen hospedados y alimentados gratuita y abundantemente en las casas de los ciudadanos que eran contradictorios al Rey; y lo que de todo soportaban muy mal: que se investigase sobre aquellas personas que habían favorecido con más energía la rebelión y habían soportado de mala manera la rendición (...) Por estos motivos los delegados reales eran difamados por doquier por las habladurías del vulgo (...) Indudablemente estas cosas no parecían ni nuevas ni admirables a los previsores porque no ignoraban que en sediciones de este tipo ésta era la forma habitual de venganza, cuando se han castigado con las armas de la guerra las sediciones de los pueblos»"
        ],
        solucion: "Abolición de los fueros de Valencia tras la batalla de Almansa (Decreto de Nueva Planta de 1707). El examen no cita la obra; por el tono y el contenido puede ser _De bello rustico valentino_, de José Manuel Miñana: por confirmar."
      }
    ]
  },
  {
    id: "vc-2025-acceso-geografia",
    examen: "vc-2025-acceso",
    parte: "Acceso a otro cuerpo",
    disciplina: "Geografía",
    titulo: "Dos índices que se separan",
    apartados: [
      "Analice y comente el siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/vc-2025-acceso-geografia-1.jpg",
        ancho: 1400,
        alto: 1004,
        alt: "Dos líneas de 2000 a 2022: la de envejecimiento sube y la de juventud baja",
        pie: "Evolución de los índices de juventud y envejecimiento, 2000-2022.",
        credito: "Imagen tomada del examen. Atlas Nacional de España (IGN), CC BY 4.0."
      }
    ]
  },
  {
    id: "vc-2025-acceso-arte",
    examen: "vc-2025-acceso",
    parte: "Acceso a otro cuerpo",
    disciplina: "Historia del Arte",
    titulo: "Una santa con un crucifijo",
    apartados: [
      "Analice y comente la siguiente representación artística."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/vc-2025-acceso-arte-1.jpg",
        ancho: 552,
        alto: 1400,
        alt: "Figura de madera policromada de cabello largo, vestida de estera, que mira un crucifijo",
        solucion: "Pedro de Mena, _Magdalena penitente_, 1664. Museo Nacional de Escultura, Valladolid (depósito del Museo del Prado).",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cn-2025-1",
    examen: "cn-2025",
    parte: "Supuesto 1 de 6",
    disciplina: "Geografía",
    titulo: "El volcán de La Palma",
    apartados: [
      "A partir de la siguiente imagen, realice un comentario sobre las teorías que existen del origen del archipiélago canario, haciendo referencia a las consecuencias que puede generar. Debe describirse el proceso, tipologías asociadas a los flujos de lava que se identifican, tipo de volcanismo vinculado, etc.",
      "Intervención didáctica. Partiendo del ejercicio anterior, diseñe la siguiente intervención didáctica, razonada, fundamentada e inclusiva: Usted imparte clase en un grupo de 1º ESO, en un centro educativo en un entorno eminentemente rural, dentro de una isla no capitalina. El nivel socioeconómico de las familias es bajo. La clase está compuesta por veinticuatro discentes de los cuales, uno/a tiene diagnosticado TGC, uno/a presenta DEA y tiene adaptación curricular en la materia y dos alumnos son migrantes subsaharianos. El centro participa en PROMECO y además es un centro PROA+, donde se ejecuta entre otras actividades la palanca A211 donde el objetivo principal es “implementar programas de participación y de apertura del centro a la comunidad y al entorno, que permitan al alumnado la adquisición de habilidades sociales y emocionales necesarias para su formación”."
    ],
    documentos: [
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/cn-2025-1-1.jpg",
        ancho: 1062,
        alto: 678,
        alt: "Cono volcánico en erupción con una columna de ceniza sobre un pueblo",
        pie: "Volcán Tajogaite.",
        credito: "Imagen tomada del examen. Gobierno de Canarias, Shutterstock."
      }
    ]
  },
  {
    id: "cn-2025-2",
    examen: "cn-2025",
    parte: "Supuesto 2 de 6",
    disciplina: "Historia",
    titulo: "El pleito insular",
    apartados: [
      "A partir de la siguiente imagen y el texto propuesto, realice un comentario histórico conjunto.",
      "Intervención didáctica. Partiendo del ejercicio anterior, diseñe la siguiente intervención didáctica, razonada, fundamentada e inclusiva: Usted imparte clase en un grupo de 2º de Bachillerato, en un centro situado en una isla capitalina en un entorno urbano. El nivel socioeconómico de las familias de su grupo es muy heterogéneo. En su clase hay veinticinco discentes, en el grupo se ha activado el protocolo de violencia de género, no hay repetidores, pero sí un/a alumno TDAH, uno/a con discapacidad motórica y uno/a con disfemia. Además, parte del periodo lectivo se desarrollará en modalidad telemática debido a la activación del protocolo por altas temperaturas. Usted es la persona coordinadora de Patrimonio Natural, Social y Cultural canario."
    ],
    documentos: [
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/cn-2025-2-1.jpg",
        ancho: 792,
        alto: 575,
        alt: "Multitud ante un edificio público con una gran pancarta",
        pie: "Ayuntamiento de Las Palmas de Gran Canaria.",
        credito: "Imagen tomada del examen. FEDAC / Cabildo de Gran Canaria."
      },
      {
        tipo: "Texto",
        lectura: [
          "La lucha por la capitalidad, primero, y por la división, después, cuentan con más de un siglo de antigüedad en el archipiélago canario. Y gozan siempre, por desdicha, de actualidad, tan pronto se apunta, siquiera, el tema de la unidad regional, después de más de cuarenta años de la división, en dos, de la provincia de Canarias.",
          "Con la renovación del pleito insular, el tema de la capitalidad resurge. Orillado con la división de 1927, sustituido mucho antes por el divisionismo, con la pensada creación de regiones cobra el problema de la capitalidad del archipiélago nuevos bríos.",
          "Como es sabido, la organización de las islas Canarias, antes y después de la conquista, a fines del siglo XV, fue por islas. No hubo nunca una capitalidad provincial o regional que extendiera su jurisdicción a todo el territorio. Había, sí, en la isla de Gran Canaria una Audiencia y un Obispado; como en la de Tenerife una Comandancia o Capitanía General, desde finales del siglo XVII: concretamente, instalada en Santa Cruz desde 1723, por el marqués de Vallehermoso. Pero no existió una capital administrativa, política ni económica, hasta bien entrado el siglo XIX (…). Al nacer la provincia de Canarias con la Constitución de 1812, surgió, casi de inmediato, el pleito sobre la capitalidad."
        ],
        solucion: "Marcos Guimerá Peraza, _El pleito insular_, 1989, en Manuel Lobo Cabrera, _Textos para la historia de Canarias_, Ediciones del Cabildo Insular de Gran Canaria, p. 417."
      }
    ]
  },
  {
    id: "cn-2025-3",
    examen: "cn-2025",
    parte: "Supuesto 3 de 6",
    disciplina: "Historia del Arte",
    titulo: "Un artista de Lanzarote",
    apartados: [
      "Identifique la siguiente imagen, así como a su autor. Señale las características principales de la obra arquitectónica, escultórica y pictórica del artista.",
      "Intervención didáctica. Partiendo del ejercicio anterior, diseñe la siguiente intervención didáctica, razonada, fundamentada e inclusiva: Usted imparte clase en un grupo de 3º ESO, en un centro educativo en un entorno turístico, dentro de una isla no capitalina. El nivel socioeconómico de las familias es medio. La clase está compuesta por veintitrés discentes de los cuales, uno/a es repetidor/a, uno/a tiene diagnóstico TEA, uno/a presenta discapacidad visual y en el grupo se ha activado el protocolo trans. El Centro cuenta con los cinco ejes de la Red InnovAS Canarias. Además, la propuesta debe plantearse desde la interdisciplinariedad y contribuir al desarrollo de los ODS."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/cn-2025-3-1.jpg",
        ancho: 496,
        alto: 765,
        alt: "Móvil de esferas y semiesferas de colores sobre un pedestal oscuro",
        solucion: "César Manrique, uno de sus _Juguetes del viento_. Fundación César Manrique, Lanzarote.",
        credito: "Imagen tomada del examen.",
        enlaces: [["Imagen citada en el examen (Wikimedia Commons)", "https://commons.wikimedia.org/wiki/File:ES-lanza-fcm-11.jpg"]]
      }
    ]
  },
  {
    id: "cn-2025-4",
    examen: "cn-2025",
    parte: "Supuesto 4 de 6",
    disciplina: "Historia del Arte",
    titulo: "La torre del asedio",
    apartados: [
      "Identifique la siguiente imagen, y desarrolle un comentario de la obra de la imagen atendiendo a sus características formales y del texto que la acompaña.",
      "Intervención didáctica. Partiendo del ejercicio anterior, diseñe la siguiente intervención didáctica, razonada, fundamentada e inclusiva: Usted imparte clase en un grupo de 2º ESO, en un centro educativo en un entorno rural, dentro de una isla no capitalina. El nivel socioeconómico de las familias es medio. La clase está compuesta por veinticinco discentes de los cuales, tres son repetidores, uno/a es absentista, uno/a requiere adaptación curricular y dos tienen diagnóstico TDAH. Usted es el tutor/a del grupo."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/cn-2025-4-1.jpg",
        ancho: 506,
        alto: 471,
        alt: "Torre prismática encalada con esquinas de piedra roja",
        pie: "Torre del Conde.",
        solucion: "Torre del Conde, San Sebastián de La Gomera, mediados del siglo XV.",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Texto",
        texto: "Relato de un asedio en La Gomera.",
        lectura: [
          "“Procurando los cercadores entrar la torre, los de dentro se defendían con ánimo, tirando piedras y con ballestas que tenían dentro. Hautacuperche, matador de Hernán Peraza, era tan ligero que las saetas que le tiraban recogía con la mano y se desviaba, y era el que más prisa daba a entrar en la torre. Viendo Alonso Docampo que no lo podían matar armó una ballesta de garrucha, e hizo que Antonio de la Peña se subiese en el terrado de la torre con otra ballesta, y le amagasen cuando acometiesen para descuidarlo, y él por bajo por una saetera le tiró y le dio por el costado con un pasador, y cayó muerto. Los gomeros como vieron muerto su caudillo se fueron todos a lugares fuertes. (…)”."
        ],
        solucion: "Juan de Abreu Galindo, _Historia de la conquista de las siete islas de Gran Canaria_. Rebelión de los gomeros, 1488."
      }
    ]
  },
  {
    id: "cn-2025-5",
    examen: "cn-2025",
    parte: "Supuesto 5 de 6",
    disciplina: "Historia",
    titulo: "Puertos francos y comercio",
    apartados: [
      "Identifique la imagen y el texto propuesto y, a partir de ellos, realice un comentario histórico conjunto.",
      "Intervención didáctica. Partiendo del ejercicio anterior, diseñe la siguiente intervención didáctica, razonada, fundamentada e inclusiva: Usted imparte clase en un grupo de 4º ESO, en un centro situado en una isla capitalina. El nivel socioeconómico de las familias de su grupo es heterogéneo. En su clase hay veintiún discentes, de los cuales, tres son inmigrantes subsaharianos, uno/a tiene diagnóstico ALCAIN, uno/a presenta discapacidad auditiva y uno/a es INTARSE. El Centro cuenta con una radio escolar y participa en el programa de radios escolares."
    ],
    documentos: [
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/cn-2025-5-1.jpg",
        ancho: 849,
        alto: 528,
        alt: "Barcas cargadas junto al costado de un barco en un puerto",
        pie: "Cambulloneros en el Puerto de Las Palmas.",
        credito: "Imagen tomada del examen. FEDAC / Cabildo de Gran Canaria."
      },
      {
        tipo: "Texto",
        lectura: [
          "Hasta 1816, el valor de las exportaciones de las islas Canarias fue muy superior al habido en los últimos años. En el periodo de referencia, el vino de Tenerife se vendía a precios que fluctuaban entre las 22 y las 37 libras esterlinas la pipa; la barrilla, de 28 a 30 libras la tonelada…, la orchilla de 16 a 20 libras el quintal. Los precios de dichos artículos han ido descendiendo y ya no se exportan en cantidades importantes. La cantidad de estos artículos habría representado un desastre de grandes proporciones para la prosperidad comercial de las islas Canarias de no haber sido por la introducción del cultivo de la cochinilla hace algunos años, cuya producción ha ido aumentando progresivamente el éxito hasta la fecha. Es de prever que de la situación actual, con una explotación relativamente pequeña de la tierra dedicada a la producción de este cultivo, se pase a otra, a fechas no muy lejanas, en la que la cochinilla asumirá cada vez más importancia y producirá un aumento paralelo en la importación de artículos británicos y del extranjero.",
          "El sistema de puertos francos, existente en las islas Canarias desde octubre de 1852, ha demostrado ser beneficioso en general, tanto respecto al gran alivio que ha supuesto para los comerciantes, al verse liberado de las restricciones y retrasos irritantes de la Oficina de Aduanas y el desembolso de las elevadas sumas por el inmediato pago de impuestos, como por el incremento de la demanda y consumo de artículos extranjeros en las islas."
        ],
        solucion: "Informe consular británico, en Francisco Quintana Navarro, _Informes consulares británicos sobre Canarias (1856-1914)_, 1992; recogido por Manuel Lobo Cabrera, _Textos para la historia de Canarias_, Ediciones del Cabildo Insular de Gran Canaria, p. 400."
      }
    ]
  },
  {
    id: "cn-2025-6",
    examen: "cn-2025",
    parte: "Supuesto 6 de 6",
    disciplina: "Geografía",
    titulo: "Agua y turismo en Tenerife",
    apartados: [
      "A partir de las siguientes imágenes, realice un comentario donde aparezcan la relación entre ellas y las variables que se tienen en cuenta. Debe analizar las causas, agentes que intervienen y externalidades que se producen de estos procesos relacionados con el consumo de agua y otros que indirectamente intervienen (afección al turismo), planteando posibles alternativas.",
      "Intervención didáctica. Partiendo del ejercicio anterior, diseñe la siguiente intervención didáctica, razonada, fundamentada e inclusiva: Usted imparte clase en un grupo de 3º ESO, en un centro educativo de una isla capitalina, dentro de un entorno turístico. El nivel socioeconómico de las familias es muy heterogéneo. La clase está compuesta por veinticuatro discentes de los cuales, cinco están fuertemente desmotivados frente a los estudios, uno/a es repetidor y tres proceden de países miembros de la Unión Europea. Durante el desarrollo de las sesiones debe realizar una actividad complementaria."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cn-2025-6-1.jpg",
        ancho: 1178,
        alto: 732,
        alt: "Mapa de Tenerife con desaladoras, depuradoras y comarcas de saneamiento",
        credito: "Imagen tomada del examen. Ruiz de la Rosa y otros (2019), Agua y turismo en Tenerife."
      },
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/cn-2025-6-2.jpg",
        ancho: 1185,
        alto: 460,
        alt: "Dos nubes de puntos: consumo de agua frente a estrellas y a ocupación",
        credito: "Imagen tomada del examen. Ruiz de la Rosa y otros (2019), Agua y turismo en Tenerife."
      }
    ]
  },
  {
    id: "cn-2021-1",
    examen: "cn-2021",
    parte: "Supuesto 1 de 3",
    disciplina: "Historia",
    titulo: "Los antiguos habitantes de una isla",
    apartados: [
      "Identifique la imagen y el texto propuesto y, a partir de ellos, realice un comentario histórico conjunto.",
      "Intervención didáctica. Integre tanto las imágenes como el texto aportado en el ejercicio 1 en su intervención partiendo del siguiente contexto educativo: usted imparte clase en un grupo de 2º ESO en un centro situado en el sur de las islas Canarias en un entorno rural, pero en el que, con el desarrollo turístico, el sector agrario se ha ido abandonando con el paso de los años. El nivel socioeconómico de las familias de su grupo es bajo. En su clase hay veintidós discentes, diez alumnos y doce alumnas; en el grupo hay cuatro discentes repetidores, tres discentes NEAE (1 INTARSE, 1 PADIC, 1 DEA). El centro participa en todos los ejes PIDAS de la Red Canaria de Centros Educativos para la Innovación."
    ],
    documentos: [
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/cn-2021-1-1.jpg",
        ancho: 1133,
        alto: 729,
        alt: "Roca con incisiones de siluetas alargadas",
        solucion: "Grabados podomorfos aborígenes. Por el texto que los acompaña, probablemente los de Tindaya (Fuerteventura): por confirmar.",
        credito: "Imagen tomada del examen."
      },
      {
        tipo: "Texto",
        texto: "Crónica sobre dos mujeres de la isla.",
        lectura: [
          "Había en esta isla dos mujeres que hablaban con el demonio, la una se decía Tibiabin, y la otra Tamonante. Y quiere decir eran madre e hija, y la una servía de apaciguar las disensiones y cuestiones que sucedían entre los reyes y capitanes, a la cual tenían mucho respeto, y la otra, era por quien se regían en sus ceremonias. Estas les decían muchas cosas que les sucedían."
        ],
        solucion: "Juan de Abreu Galindo, sobre Fuerteventura (el examen cita la edición de 1977, pp. 59-60)."
      }
    ]
  },
  {
    id: "cn-2021-2",
    examen: "cn-2021",
    parte: "Supuesto 2 de 3",
    disciplina: "Historia del Arte",
    titulo: "Una catedral por dentro y por fuera",
    apartados: [
      "Identifique las imágenes y el texto propuesto y, a partir de ellos, realice un análisis iconográfico e iconológico integrando el texto.",
      "Intervención didáctica. Integre tanto las imágenes como el texto aportado en el ejercicio 1 en su intervención partiendo del siguiente contexto educativo: usted imparte clase en un grupo de 3º ESO en un centro situado en el sur de las islas Canarias en un entorno turístico. El nivel socioeconómico de las familias de su grupo es muy variado. En su clase hay veinticinco discentes: diez alumnos y quince alumnas; en ese grupo se ha activado el protocolo de acompañamiento trans. Hay en el grupo dos discentes repetidores y tres discentes NEAE (1 INTARSE, 1 PADIC, 1 DEA). El centro participa en todos los ejes PIDAS de la Red Canaria de Centros Educativos para la Innovación y Calidad del Aprendizaje Sostenible."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/cn-2021-2-1.jpg",
        ancho: 935,
        alto: 701,
        alt: "Interior de tres naves con pilares esbeltos que se abren en nervaduras",
        solucion: "Catedral de Santa Ana, Las Palmas de Gran Canaria. Interior gótico, iniciado hacia 1500.",
        credito: "Imagen tomada del examen. CC BY-SA 3.0, Wikimedia Commons."
      },
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/cn-2021-2-2.jpg",
        ancho: 1154,
        alto: 702,
        alt: "Fachada de piedra oscura con dos torres y un arco entre ellas",
        solucion: "Fachada neoclásica de la misma catedral, de finales del siglo XVIII y el XIX.",
        credito: "Imagen tomada del examen. Alejandroclemente, CC BY-SA 3.0, Wikimedia Commons."
      },
      {
        tipo: "Texto",
        lectura: [
          "Al conquistarse las islas, los naturales no aportaron técnicas constructivas, por lo que la arquitectura canaria de los siglos XV y XVI fue obra de pioneros (maestros canteros, alarifes, etc.) venidos de otras zonas (de la península ibérica y hasta Italia). Esta arquitectura (primero gótica) se encuentra con el fuerte freno de una tierra sin tradición constructiva y con escasez de medios, por lo que no es de extrañar que algunas de nuestras primeras construcciones fuesen prácticamente chozas (…). Con el Renacimiento, las técnicas constructivas están más generalizadas, será el estilo de edificios de gran importancia civil, como cabildos o casas de personajes de la vida política."
        ],
        solucion: "Juan S. López García, «Arte del Renacimiento», en _Historia del Arte en Canarias_, 1982, p. 80."
      }
    ]
  },
  {
    id: "cn-2021-3",
    examen: "cn-2021",
    parte: "Supuesto 3 de 3",
    disciplina: "Geografía",
    titulo: "Vegetación e incendios en Tenerife",
    apartados: [
      "A partir de la imagen y el texto propuesto realice un comentario geográfico conjunto.",
      "Intervención didáctica. Integre tanto las imágenes como el texto aportado en el ejercicio 1 en su intervención partiendo del siguiente contexto educativo: usted imparte clase en un grupo de 1º ESO en un centro situado en el ámbito capitalino. El centro se encuentra en el área periférica de la ciudad. El nivel socioeconómico de las familias de su grupo es bajo. En su clase hay veintiún discentes: diez alumnos y once alumnas; en el grupo no hay discentes repetidores, tres discentes NEAE (1 INTARSE, 2 TDH). El centro participa en todos los ejes PIDAS de la Red Canaria de Centros Educativos para la Innovación."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cn-2021-3-1.jpg",
        ancho: 1161,
        alto: 616,
        alt: "Mapa y perfil de Tenerife con franjas de vegetación según la altitud",
        solucion: "Pisos de vegetación de Tenerife.",
        credito: "Imagen tomada del examen. Gobierno de Canarias."
      },
      {
        tipo: "Texto",
        lectura: [
          "La cuantía de la superficie quemada en Canarias está estrechamente unida a la génesis de un número reducido de grandes incendios forestales, cuya progresión está facilitada por unas condiciones atmosféricas que combinan un elevado riesgo de incendio a corto plazo (tiempo del sur) y una situación de estrés hídrico en la vegetación, ligado a la sequía, y unas condiciones topográficas que dificultan su extinción. Claramente, esta combinación de condiciones atmosféricas favorece la predicción de estos eventos, tanto a escala estacional como semanal, lo que puede redundar en una mejora de las medidas de prevención. No obstante, los dos mayores incendios ocurridos en las islas (2007) no siguieron plenamente ese patrón climático habitual. Cabe preguntarse si la ausencia de estrés hídrico podría haber favorecido la inflamabilidad del pinar mediante una mayor producción de combustible fino.",
          "La evolución climática reciente en las islas Canarias (Cropper, 2013; Cropper et al., 2014) invita a pensar en una intensificación del riesgo de incendios a largo plazo, pero es necesario conocer mejor la naturaleza de eventos como los del año 2007, cuya singularidad hace difícil anticipar si se repetirán en un futuro próximo con la misma intensidad."
        ],
        solucion: "Domingo F. Rasilla Álvarez, Virginia Carracedo Martín y Álvaro Cuero, «Tiempo, clima y grandes incendios forestales en las islas Canarias», en _Actas del XI Congreso de la Asociación Española de Climatología_, 2018, pp. 849-859. Es el final del artículo.",
        enlaces: [["Leer el artículo completo en la Asociación Española de Climatología", "http://aeclim.org/wp-content/uploads/2019/07/849-RASILLA.pdf"]]
      }
    ]
  },
  {
    id: "as-2025-historia",
    examen: "as-2025",
    parte: "Ejercicio 1 de 4",
    disciplina: "Historia",
    titulo: "Un elogio de los muertos y de la ciudad",
    apartados: [
      "Realice el comentario del siguiente texto histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Discurso en honor de los caídos que elogia el gobierno de la ciudad.",
        lectura: [
          "“(…) Disfrutamos de un régimen político que no imita las leyes de los vecinos; más que imitadores de otros, en efecto, nosotros mismos servimos de modelo para algunos. En cuanto al nombre, puesto que la administración se ejerce en favor de la mayoría, y no de unos pocos, a este régimen se lo ha llamado democracia; respecto a las leyes, todos gozan de iguales derechos en la defensa de sus intereses particulares; en lo relativo a los honores, cualquiera que se distinga en algún aspecto puede acceder a los cargos públicos, pues se lo elige más por sus méritos que por su categoría social; y tampoco al que es pobre, por su parte, su oscura posición le impide prestar sus servicios a la patria, si es que tiene la posibilidad de hacerlo (…)",
          "Pues tenemos una Constitución que no envidia las leyes de los vecinos, sino que más bien es ella modelo para algunas ciudades que imitadora de los otros. Y su nombre, por atribuirse no a unos pocos, sino a los más, es Democracia. A todo el mundo asiste, de acuerdo con nuestras leyes, la igualdad de derechos en las disensiones particulares, mientras que según la reputación que cada cual tiene en algo, no es estimado para las cosas en común más por turno que por su valía, ni a su vez tampoco a causa de su pobreza, al menos si tiene algo bueno que hacer en beneficio de la ciudad, se ve impedido por la oscuridad de su reputación. Gobernamos liberalmente lo relativo a la comunidad (…) Y al tratar los asuntos privados sin molestarnos, tampoco transgredimos los asuntos públicos, más que nada por miedo, y por obediencia a los que en cada ocasión desempeñan cargos públicos y a las leyes, y de entre ellas sobre todo a las que están dadas en pro de los injustamente tratados, y a cuantas por ser leyes no escritas comportan una vergüenza reconocida. (…)",
          "Y en lo que concierne a la virtud nos distinguimos de la mayoría; pues nos procuramos a los amigos, no recibiendo favores sino haciéndolos (…) Y somos los únicos que sin angustiamos procuramos a alguien beneficios no tanto por el cálculo del momento oportuno como por la confianza en nuestra libertad. (…)",
          "Porque de los hombres ilustres tumba es la tierra toda, y no sólo la señala una inscripción sepulcral en su ciudad, sino que incluso en los países extraños pervive el recuerdo que, aun no escrito, está grabado en el alma de cada uno más que en algo material. Imitadlos ahora a ellos, y considerando que su libertad es su felicidad y su valor su libertad, no os angustiéis en exceso sobre los peligros de la guerra.",
          "He pronunciado también yo en este discurso, según la costumbre, cuanto era conveniente, y los ahora enterrados han recibido ya de hecho en parte sus honras; a su vez la ciudad va a criar a expensas públicas a sus hijos hasta la juventud, ofreciendo una útil corona a éstos y a los supervivientes de estos combates. Pues es entre quienes disponen de premios mayores a la virtud donde se dan ciudadanos más nobles.",
          "Y ahora, después de haber concluido los lamentos fúnebres, cada cual en honor de los suyos, marchaos.”"
        ],
        solucion: "Discurso fúnebre de Pericles por los caídos en el primer año de la guerra del Peloponeso (431-430 a. C.), según Tucídides, _Historia de la guerra del Peloponeso_, II, 37-46."
      }
    ]
  },
  {
    id: "as-2025-espacios",
    examen: "as-2025",
    parte: "Ejercicio 2 de 4",
    disciplina: "Geografía",
    titulo: "Colores sin leyenda y un lago de montaña",
    apartados: [
      "Identifique y comente los distintos tipos de espacios naturales protegidos, y relacione uno de ellos con la imagen posterior."
    ],
    documentos: [
      {
        nombre: "Mapa",
        tipo: "Mapa",
        imagen: "assets/practicas/as-2025-espacios-1.jpg",
        ancho: 1300,
        alto: 894,
        alt: "Mapa de España con manchas de ocho colores y la leyenda «Espacios naturales protegidos» sin rotular",
        solucion: "Espacios naturales protegidos de España por categorías. En rojo se reconocen los parques nacionales (Picos de Europa, Doñana, Sierra Nevada…). Las demás categorías hay que deducirlas: el examen dejó la leyenda en blanco.",
        credito: "Fuente indicada en el examen: MITECO."
      },
      {
        nombre: "Fotografía",
        tipo: "Fotografía",
        imagen: "assets/practicas/as-2025-espacios-2.jpg",
        ancho: 1225,
        alto: 688,
        alt: "Lago entre montañas con una cabaña de techo vegetal en primer término",
        solucion: "Lago del Valle, en el Parque Natural de Somiedo (Asturias), reserva de la biosfera, con una cabaña de teito. Identificación de OPÓgina.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "as-2025-arte",
    examen: "as-2025",
    parte: "Ejercicio 3 de 4",
    disciplina: "Historia del Arte",
    titulo: "Dos rincones de un jardín italiano",
    apartados: [
      "Realice el comentario artístico de las siguientes obras."
    ],
    documentos: [
      {
        nombre: "Obra 1",
        tipo: "Pintura",
        imagen: "assets/practicas/as-2025-arte-1.jpg",
        ancho: 874,
        alto: 1005,
        alt: "Fachada de un jardín con arco tapiado por tablones, balaustrada y cipreses",
        solucion: "Diego Velázquez, _Vista del jardín de la Villa Medici en Roma_ (_La tarde_). Museo del Prado, Madrid.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Obra 2",
        tipo: "Pintura",
        imagen: "assets/practicas/as-2025-arte-2.jpg",
        ancho: 893,
        alto: 1000,
        alt: "Arquería abierta de un jardín con una estatua tendida y dos hombres",
        solucion: "Diego Velázquez, _Vista del jardín de la Villa Medici de Roma con la estatua de Ariadna_ (_El mediodía_). Museo del Prado, Madrid.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "as-2025-plano",
    examen: "as-2025",
    parte: "Ejercicio 4 de 4",
    disciplina: "Geografía",
    titulo: "Chalés en un cabo del Cantábrico",
    apartados: [
      "Comente el siguiente plano urbano y la fotografía aérea."
    ],
    documentos: [
      {
        nombre: "Plano",
        tipo: "Plano",
        imagen: "assets/practicas/as-2025-plano-1.jpg",
        ancho: 1530,
        alto: 1094,
        alt: "Plano de un conjunto de chalés sobre un cabo, con leyenda de usos y tipos de casa",
        solucion: "Ciudad Residencial de Perlora (Carreño, Asturias), conjunto vacacional para trabajadores promovido por la Obra Sindical Educación y Descanso desde los años cincuenta. Plano del estado inicial y de los usos.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Fotografía aérea",
        tipo: "Fotografía",
        imagen: "assets/practicas/as-2025-plano-2.jpg",
        ancho: 1300,
        alto: 859,
        alt: "Vista aérea de casas dispersas en un cabo rocoso, con prados y una cantera al fondo",
        solucion: "Perlora desde el mar: rasa costera, chalés dispersos, aldeas, prados y una cantera al fondo.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "as-2021-historia",
    examen: "as-2021",
    parte: "Prueba A · Ejercicio 1 de 4",
    disciplina: "Historia",
    titulo: "Tres pecados de los campesinos",
    apartados: [
      "El examen no añade instrucciones: «Comentario»."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Texto que justifica la muerte de unos campesinos rebeldes.",
        lectura: [
          "Estos campesinos se hacen culpables de tres abominables pecados contra Dios y los hombres, pecados por los cuales tienen más que merecida la muerte en cuerpo y alma. Lo primero, es que juraron a su gobierno sumisión y obediencia, en fidelidad y respeto, como lo manda Dios al decir: \"Dad a César lo que es de César” (…)",
          "Lo segundo, es que instigan a la rebelión, y despiadadamente asaltan y saquean conventos y castillos que no son de ellos, lo que ya de por sí es suficiente para que merezcan doblemente la muerte en cuerpo y alma, como manifiestos salteadores y asesinos; consta además que un hombre convicto del delito de rebelión ya queda, de hecho, fuera de la ley, tanto de Dios como del emperador, de modo que el primero que pueda hace bien en matarlo. Pues frente a uno que promueve una rebelión pública, cualquier hombre es al mismo tiempo juez y verdugo. Es como cuando se declara un incendio: el primero que pueda extinguirlo, es el mejor (…)",
          "Lo tercero, es que encubren tal pecado atroz y abominable con el evangelio, se llaman hermanos cristianos, se hacen jurar fidelidad y lealtad, y obligan a la gente a participar con ellos en estas abominaciones. Con esto se convierten en los más grandes blasfemadores contra Dios y profanadores de su santo nombre, y honran y sirven así al diablo cobijándose con el evangelio, por lo cual tienen merecida por lo menos décupla muerte en cuerpo y alma (…)",
          "De nada les vale tampoco a los campesinos alegar que, conforme a Génesis 1 y 2, todas las cosas fueron creadas para el uso libre y común, y que todos fuimos bautizados con el mismo bautismo (…) El bautismo, en efecto, hace libre no el cuerpo y los bienes, sino el alma. El evangelio por su parte tampoco establece comunidad de bienes, excepto entre aquellos que quieran practicarla libre y espontáneamente, como lo hicieron los apóstoles (…)"
        ],
        solucion: "Martín Lutero, _Contra las hordas ladronas y asesinas de los campesinos_, mayo de 1525."
      }
    ]
  },
  {
    id: "as-2021-arquitectura",
    examen: "as-2021",
    parte: "Prueba A · Ejercicio 2 de 4",
    disciplina: "Historia del Arte",
    titulo: "Un gran bloque de ladrillo rojo",
    apartados: [
      "El examen no añade instrucciones: «Comentario»."
    ],
    documentos: [
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/as-2021-finca-1.jpg",
        ancho: 1300,
        alto: 769,
        alt: "Edificio de viviendas de ladrillo rojo con miradores triangulares y torreones",
        solucion: "Enrique Viedma Vidal, Finca Roja, Valencia, 1929-1933. Vivienda obrera con influencia del expresionismo de la Escuela de Ámsterdam.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "as-2021-time",
    examen: "as-2021",
    parte: "Prueba A · Ejercicio 3 de 4",
    disciplina: "Historia",
    titulo: "Un rostro en la portada de Time",
    apartados: [
      "El examen no añade instrucciones: «Comentario»."
    ],
    documentos: [
      {
        tipo: "Portada de revista",
        imagen: "assets/practicas/as-2021-time-1.jpg",
        ancho: 705,
        alto: 849,
        alt: "Portada antigua de la revista Time con la cabeza de un hombre con gorro y bigote",
        solucion: "Mohamed ben Abd el-Krim el Jatabi, dirigente de la República del Rif, en la portada de _Time_ del 17 de agosto de 1925.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "as-2021-sepulcro",
    examen: "as-2021",
    parte: "Prueba A · Ejercicio 4 de 4",
    disciplina: "Historia del Arte",
    titulo: "Un arco triunfal para rezar",
    apartados: [
      "El examen no añade instrucciones: «Comentario»."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/as-2021-sepulcro-1.jpg",
        ancho: 837,
        alto: 1300,
        alt: "Monumento funerario de alabastro con un clérigo arrodillado y figuras en nichos",
        solucion: "Pompeo Leoni, sepulcro de Fernando de Valdés Salas, arzobispo de Sevilla e inquisidor general. Contratado en 1576. Colegiata de Santa María la Mayor, Salas (Asturias).",
        credito: "Imagen tomada del examen, donde aparece girada."
      }
    ]
  },
  {
    id: "mc-2023-geografia",
    examen: "mc-2023",
    parte: "Ejercicio 1 de 3",
    disciplina: "Geografía",
    titulo: "Tres ríos y tres regímenes",
    apartados: [
      "Realice un análisis y comentario de cada uno de los gráficos que se adjuntan. Considere la identificación del régimen fluvial, los factores que intervienen, la vertiente correspondiente y las conclusiones oportunas."
    ],
    documentos: [
      {
        nombre: "Gráfico 1",
        tipo: "Gráfico",
        imagen: "assets/practicas/mc-2023-rios-1.svg",
        ancho: 760,
        alto: 540,
        alt: "Coeficientes de caudal del río Luchena en Valdeinfierno, con un pico en septiembre",
        solucion: "Luchena en Valdeinfierno (cuenca del Segura): régimen pluvial mediterráneo, vertiente mediterránea.",
        credito: "Redibujado por OPÓgina con los datos del examen. Fuente indicada en el examen: M.ª C. Muñoz-Delgado, Geografía 2.º Bachillerato, Anaya, 2023."
      },
      {
        nombre: "Gráfico 2",
        tipo: "Gráfico",
        imagen: "assets/practicas/mc-2023-rios-2.svg",
        ancho: 760,
        alto: 540,
        alt: "Coeficientes de caudal del río Narcea en Corias, altos en invierno y bajos en verano",
        solucion: "Narcea en Corias (Asturias): régimen pluvial oceánico, vertiente cantábrica.",
        credito: "Redibujado por OPÓgina con los datos del examen. Fuente indicada en el examen: M.ª C. Muñoz-Delgado, Geografía 2.º Bachillerato, Anaya, 2023."
      },
      {
        nombre: "Gráfico 3",
        tipo: "Gráfico",
        imagen: "assets/practicas/mc-2023-rios-3.svg",
        ancho: 760,
        alto: 540,
        alt: "Coeficientes de caudal del río Tormes en Puente Congosto, casi nulos en agosto",
        solucion: "Tormes en Puente Congosto (cuenca del Duero): régimen pluvial con algo de influencia nival y estiaje muy marcado, vertiente atlántica.",
        credito: "Redibujado por OPÓgina con los datos del examen. Fuente indicada en el examen: M.ª C. Muñoz-Delgado, Geografía 2.º Bachillerato, Anaya, 2023."
      }
    ]
  },
  {
    id: "mc-2023-historia",
    examen: "mc-2023",
    parte: "Ejercicio 2 de 3",
    disciplina: "Historia",
    titulo: "De Cádiz a Alcolea",
    apartados: [
      "Análisis y comentario del siguiente mapa histórico, en relación al contexto espacio-temporal que representa y a las consecuencias de dicho acontecimiento en el devenir histórico posterior."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/mc-2023-mapa-1.jpg",
        ancho: 1051,
        alto: 812,
        alt: "Mapa de España con flechas rojas de los sublevados y azules de los gubernamentales",
        solucion: "Revolución de septiembre de 1868, «la Gloriosa»: del pronunciamiento de Cádiz a la batalla del puente de Alcolea.",
        credito: "Fuente indicada en el examen: J. Maroto, Historia de España 2.º Bachillerato, Almadraba, 2009."
      }
    ]
  },
  {
    id: "mc-2023-arte",
    examen: "mc-2023",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "El paisaje también se rompe",
    apartados: [
      "Análisis y comentario de la siguiente obra de arte."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/mc-2023-arte-1.jpg",
        ancho: 513,
        alto: 738,
        alt: "Ventana rota cuyos cristales caídos conservan pintado el paisaje",
        solucion: "René Magritte, _La llave de los campos_, 1936. Museo Nacional Thyssen-Bornemisza, Madrid.",
        credito: "© René Magritte, sus herederos. Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cb-2026-a-historia",
    examen: "cb-2026",
    parte: "Opción A · Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Lanchas, humo y una playa",
    apartados: [
      "A partir de la observación y análisis de la imagen propuesta, responda a las siguientes cuestiones:",
      "1. Identifique y clasifique la imagen como fuente histórica, señalando el acontecimiento representado, su cronología aproximada, los principales actores históricos implicados, así como la naturaleza, autoría o procedencia y finalidad general de la obra. (1 punto)",
      "2. Analice el contenido de la imagen. Explique e interprete las principales ideas y mensajes que transmite, el significado de las acciones y elementos representados y aquellos aspectos que permitan comprender su contenido explícito e implícito. (2 puntos)",
      "3. Contextualice históricamente la imagen. Relacione el episodio representado con los procesos políticos, militares, sociales e internacionales más relevantes de su época, explicando sus antecedentes, desarrollo, significado histórico y consecuencias. (4 puntos)",
      "4. Valore la imagen como fuente histórica. Analice su utilidad para el conocimiento del periodo, su alcance, posibles limitaciones o sesgos y su función en la construcción de interpretaciones, relatos o representaciones del pasado. (2 puntos)",
      "5. Se valorará la corrección, claridad expositiva, organización de la respuesta y el empleo adecuado de la terminología histórica. (1 punto)"
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cb-2026-a-historia-1.jpg",
        ancho: 1300,
        alto: 778,
        alt: "Desembarco de tropas en una costa con barcos, humo y soldados",
        solucion: "José Moreno Carbonero, _El desembarco de Alhucemas_, 1929. Representa la operación hispano-francesa del 8 de septiembre de 1925.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cb-2026-a-geografia",
    examen: "cb-2026",
    parte: "Opción A · Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Los pisos de una montaña",
    apartados: [
      "A partir de la observación y análisis del documento geográfico propuesto, responda a las siguientes cuestiones:",
      "1. Identifique y clasifique el documento, indicando su tipología, las principales variables representadas, el ámbito espacial al que hace referencia y aquellos elementos básicos de interpretación que resulten relevantes para su comprensión. (1,5 puntos)",
      "2. Analice la información proporcionada por el documento. Explique e interprete los principales elementos, distribuciones, contrastes, conceptos y fenómenos geográficos representados. (2,5 puntos)",
      "3. Explique las causas que determinan la distribución y variación espacial de los fenómenos observados, relacionándolos con otros factores geográficos relevantes. (3 puntos)",
      "4. Relacione el fenómeno geográfico representado con otros espacios o paisajes geográficos en los que puedan observarse procesos similares o contrastados, explicando sus principales características y distribución. (2 puntos)",
      "5. Se valorará la corrección, claridad expositiva, organización de la respuesta y el empleo adecuado de la terminología geográfica. (1 punto)"
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/cb-2026-a-geografia-1.jpg",
        ancho: 719,
        alto: 646,
        alt: "Esquema triangular de una montaña dividida en pisos de vegetación, con vertiente norte y sur",
        solucion: "Cliserie de la cordillera Cantábrica: pisos basal, montano, subalpino y alpino, con contraste entre la vertiente norte y la sur.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cb-2026-a-arte",
    examen: "cb-2026",
    parte: "Opción A · Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Dos mesas sobre fondo oscuro",
    apartados: [
      "A partir de la observación y análisis de las obras propuestas, responda a las siguientes cuestiones:",
      "1. Identifique y clasifique cada una de ellas, indicando su tipología, cronología aproximada, autoría cuando resulte posible, estilo artístico, técnica y temática. (1 punto)",
      "2. Seguidamente, analice las obras desde el punto de vista formal y técnico, describiendo e interpretando sus principales elementos compositivos, espaciales, lumínicos, cromáticos, materiales y expresivos, así como los elementos representados y su función dentro de la composición, relacionándolos con el lenguaje artístico al que pertenecen. (2,5 puntos)",
      "3. Finalmente, contextualice las obras y autores en su marco histórico, artístico y cultural, en relacionón con el periodo y el movimiento artístico al que pertenecen. Valore de forma razonada su significado, función, simbolismo, aportación al desarrollo del lenguaje artístico, interés patrimonial y relevancia para el conocimiento de la sociedad y la época en la que fueron realizadas. Compare, cuando proceda, las semejanzas y diferencias más significativas entre ambas obras. (5,5 puntos)",
      "4. Se valorará asimismo la corrección, claridad expositiva, organización de la respuesta y el empleo adecuado de la terminología artística e histórico-artística. (1 punto)"
    ],
    documentos: [
      {
        nombre: "Obra 1",
        tipo: "Pintura",
        imagen: "assets/practicas/cb-2026-a-arte-1.jpg",
        ancho: 1300,
        alto: 714,
        alt: "Cuatro recipientes alineados sobre una repisa y fondo negro",
        solucion: "Francisco de Zurbarán, _Bodegón con cacharros_, hacia 1650. Museo del Prado, Madrid.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Obra 2",
        tipo: "Pintura",
        imagen: "assets/practicas/cb-2026-a-arte-2.jpg",
        ancho: 1300,
        alto: 926,
        alt: "Mesa con jarrón de flores, copa dorada, frutos secos, rosquillas y jarra de metal",
        solucion: "Clara Peeters, _Bodegón con flores, copa de plata dorada, almendras, frutos secos, dulces, panecillos, vino y jarra de peltre_, 1611. Museo del Prado, Madrid.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cb-2026-b-historia",
    examen: "cb-2026",
    parte: "Opción B · Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Dos diputadas y un voto",
    apartados: [
      "A partir de los documentos propuestos, responda a las siguientes cuestiones:",
      "1. Identifique y clasifique ambos documentos, indicando su naturaleza, cronología aproximada, autoría o procedencia cuando resulte posible, destinatario, finalidad y temática general. (1 punto)",
      "2. Analice y compare el contenido de los textos. Explique las ideas principales y secundarias defendidas en cada documento, los argumentos empleados, los conceptos más relevantes y las semejanzas y diferencias existentes entre ambas posiciones. (2 puntos)",
      "3. Contextualice históricamente los documentos y relacione su contenido con los procesos, acontecimientos, transformaciones, actores históricos y debates más relevantes de la época a la que pertenecen. Explique de forma razonada sus antecedentes, desarrollo y consecuencias. (4 puntos)",
      "4. Valore el alcance, significado e interés histórico de los documentos. Analice su utilidad como fuente histórica, su intencionalidad, relevancia, posibles limitaciones o sesgos y su contribución al conocimiento del proceso histórico al que hacen referencia. (2 puntos)",
      "5. Se valorará la corrección, claridad expositiva, organización de la respuesta y el empleo adecuado de la terminología histórica. (1 punto)"
    ],
    documentos: [
      {
        nombre: "Documento 1",
        tipo: "Texto",
        texto: "Discurso que pide aplazar el voto femenino.",
        lectura: [
          "Señores diputados, pido en este momento a la Cámara atención respetuosa para el problema que aquí se debate, porque estimo que no es problema que debamos pasar a la ligera; se discute en este momento el voto femenino y es significativo que una mujer como yo se levante en la tarde de hoy a decir a la Cámara sencillamente que creo que el voto femenino debe aplazarse. Que creo que no es el momento de otorgarle el voto a la mujer española. Lo dice una mujer que, en el momento crítico de decirlo, renuncia a un ideal...",
          "...Por creer que con ello sirvo a la República... es por lo que me levanto esta tarde para pedir a la Cámara que despierte la conciencia republicana, que avive la fe liberal y democrática y que aplace el voto de la mujer. Lo pido porque no es que con ello merme en lo más mínimo la capacidad de la mujer; no, señores diputados, no es cuestión de capacidad, es cuestión de oportunidad para la República...",
          "... Si las mujeres españolas fuesen todas obreras, si las mujeres españolas hubiesen atravesado ya un período universitario y estuvieran liberadas en su conciencia, yo me levantaría hoy frente a toda la Cámara para pedir el voto femenino.",
          "Pero en estas horas yo me levanto para decir lo contrario y decirlo con toda la valentía de mi espíritu, afrontando el juicio que de mí puedan formar las mujeres que no tengan este fervor y estos sentimientos republicanos que creo tener. Es por esto por lo que claramente me levanto a decir a la Cámara: o la condicionalidad del voto o su aplazamiento...",
          "Hoy, señores diputados, es peligroso conceder el voto a la mujer..."
        ],
        solucion: "Victoria Kent, Cortes Constituyentes, 1 de octubre de 1931."
      },
      {
        nombre: "Documento 2",
        tipo: "Texto",
        texto: "Discurso que defiende conceder el voto sin esperar.",
        lectura: [
          "Señores diputados, lejos yo de censurar ni atacar las manifestaciones de mi colega, señorita Kent; comprendo, por el contrario, la tortura de su espíritu al haberse visto hoy en el trance de negar la capacidad inicial de la mujer...",
          "...Al hablar de las mujeres obreras y universitarias ¿se va a ignorar a todas las que no pertenecen a una clase ni a otra? ¿No sufren éstas como las otras las consecuencias de la legislación? ¿No recae sobre ellas toda la consecuencia de la legislación que se elabora aquí para los dos sexos, pero solamente dirigida y matizada por uno? ¿Cómo puede decirse que la mujer no ha luchado y que necesita una época, largos años de República, para demostrar su capacidad?...",
          "...Yo, señores diputados, me siento ciudadana antes que mujer y considero que sería un error político dejar a la mujer al margen de ese derecho, a la mujer que espera y confía en vosotros.... No cometáis, señores diputados, ese error político de gravísimas consecuencias...",
          "... La mujer española espera hoy de la República la redención... No cometáis un error histórico que no tendréis nunca bastante tiempo para llorar al dejar al margen de la República a la mujer... que está anhelante, aplicándose a sí misma la frase de Humboldt, de que la única manera de madurarse en el ejercicio de la libertad y de hacerla accesible a todos es caminar dentro de ella."
        ],
        solucion: "Clara Campoamor, Cortes Constituyentes, 1 de octubre de 1931."
      }
    ]
  },
  {
    id: "cb-2026-b-geografia",
    examen: "cb-2026",
    parte: "Opción B · Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Bolos, prados y estratos",
    apartados: [
      "A partir de la observación y análisis de las imágenes propuestas, responda a las siguientes cuestiones:",
      "1. Identifique y clasifique los procesos representados en las imágenes, indicando el tipo de meteorización observado en cada caso y los elementos que permiten reconocerlo. (1,5 puntos)",
      "2. Analice la información proporcionada por las imágenes. Explique e interprete los principales elementos, transformaciones, procesos y fenómenos geográficos representados. (2,5 puntos)",
      "3. Explique los mecanismos de actuación y los factores que favorecen el desarrollo de los procesos observados, relacionándolos con las condiciones climáticas, litológicas, biológicas y ambientales que intervienen en su formación. (3 puntos)",
      "4. Relacione los procesos representados con formas de relieve, paisajes o espacios geográficos en los que puedan observarse ejemplos significativos, explicando sus características, distribución e interés geográfico. (2 puntos)",
      "5. Se valorará la corrección, claridad expositiva, organización de la respuesta y el empleo adecuado de la terminología geográfica. (1 punto)"
    ],
    documentos: [
      {
        nombre: "Imagen 1",
        tipo: "Fotografía",
        imagen: "assets/practicas/cb-2026-b-geografia-1.jpg",
        ancho: 1029,
        alto: 655,
        alt: "Grandes rocas redondeadas y amontonadas junto a una lámina de agua",
        solucion: "Berrocal granítico con bolos. Parece Los Barruecos (Malpartida de Cáceres). Identificación de OPÓgina.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen 2",
        tipo: "Fotografía",
        imagen: "assets/practicas/cb-2026-b-geografia-2.jpg",
        ancho: 1286,
        alto: 854,
        alt: "Valle de laderas verdes con prados cercados y cabañas dispersas",
        solucion: "Valle de los Montes de Pas (Cantabria): laderas con suelo profundo, prados cercados y cabañas pasiegas.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen 3",
        tipo: "Fotografía",
        imagen: "assets/practicas/cb-2026-b-geografia-3.jpg",
        ancho: 1200,
        alto: 797,
        alt: "Monte rematado por un escarpe de roca clara y ladera con fragmentos sueltos",
        solucion: "Estratos calizos inclinados con escarpe y derrubios al pie, en los Montes de la Peña, según la identificación de Rafael Montes.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cb-2026-b-arte",
    examen: "cb-2026",
    parte: "Opción B · Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Una iglesia con torre redonda",
    apartados: [
      "A partir de la observación y análisis de la imagen propuesta, responda a las siguientes cuestiones:",
      "1. Identifique y clasifique la obra representada, indicando su tipología, cronología aproximada, localización, estilo artístico y función. (1 punto)",
      "2. Seguidamente, analice la obra desde el punto de vista formal y técnico, describiendo e interpretando sus principales elementos constructivos, compositivos, espaciales y decorativos, así como su relación con el lenguaje artístico al que pertenece. (2,5 puntos)",
      "3. Finalmente, contextualice la obra en su marco histórico, artístico y cultural, valorando de forma razonada su significado, función, evolución histórica, relevancia patrimonial e interés como fuente para el conocimiento de la sociedad y la época en la que fue realizada. (5,5 puntos)",
      "4. Se valorará asimismo la corrección, claridad expositiva, organización de la respuesta y el empleo adecuado de la terminología artística e histórico-artística. (1 punto)"
    ],
    documentos: [
      {
        nombre: "Imagen 1",
        tipo: "Fotografía",
        imagen: "assets/practicas/cb-2026-b-arte-1.jpg",
        ancho: 786,
        alto: 1045,
        alt: "Ábside semicircular con arquillos y torre cilíndrica",
        solucion: "Colegiata de San Martín de Elines (Valderredible, Cantabria), románico, comienzos del siglo XII: ábside y torre.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen 2",
        tipo: "Fotografía",
        imagen: "assets/practicas/cb-2026-b-arte-2.jpg",
        ancho: 1300,
        alto: 1019,
        alt: "Vista lateral de una iglesia de piedra con torre cilíndrica",
        solucion: "La misma colegiata, vista desde un costado.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cb-2021-a-historia",
    examen: "cb-2021",
    parte: "Opción A · Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Una nueva Audiencia para el Principado",
    apartados: [
      "Comente el siguiente texto.",
      "a) Una vez leído, proceda a clasificarlo según criterios como su naturaleza, circunstancias espacio-temporales que lo rodearon, referencias del autor o autores, destinatarios… (Hasta 1 punto)",
      "b) Proceda al análisis del documento definiendo los términos relevantes, aclarando y precisando las alusiones históricas, datos o hechos relevantes, y resumiendo o explicando brevemente las partes del mismo. (Hasta 2 puntos)",
      "c) Aborde un comentario donde ofrezca una visión general del proceso y circunstancias en el que al texto se inscribe (antecedentes y consecuencias), y, si es así, desarrolle sus implicaciones en épocas o acontecimientos posteriores. (Hasta 4 puntos)",
      "d) Concluya finalmente con una crítica del texto que ponga de manifiesto su importancia histórica, entre otros aspectos que considere. Aporte referencias historiográficas o bibliográficas. (Hasta 1 punto)",
      "Cuide la expresión y la ortografía en la redacción del documento. Evite las digresiones o disertaciones, divagando o desviándose del asunto central. Evite igualmente las paráfrasis, el desorden… (Hasta 1 punto)",
      "Estructure el documento, argumentando y empleando un lenguaje científico y técnico preciso, y evite la emisión de opiniones o juicios personales. (Hasta 1 punto)"
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Disposición real que reorganiza el gobierno de Cataluña.",
        lectura: [
          "“Por decreto del 9 de octubre próximo fui servido decir que habiendo con la asistencia divina y justicia de mi causa pacificado enteramente mis armas el Principado de Cataluña tocaba a mi soberanía establecer gobierno a él y dar providencias para que sus moradores vivan con paz, quietud y abundancia; por cuyo bien, habiendo precedido madura deliberación y consulta de ministros de mi mayor confianza he resuelto que en el referido Principado se forme una Audiencia, en la cual presida el Capitán General o Comandante General de mis armas de manera que los despachos, después de empezar con mi dictado, prosigan en su nombre: el cual Capitán General o Comandante ha de tener voto solamente en las cosas del gobierno y esto hallándose presente en la Audiencia; debiendo en motivaciones de oficios y cosas graves el Regente avisarle un día antes de lo que ha de tratar.",
          "[...] 2.: La Audiencia se ha de juntar en las Casas que antes estaban destinadas para la Diputación y se ha de componer de un Regente y diez ministros para lo civil y cinco para lo criminal, dos Fiscales y un Alguacil Mayor.",
          "[...] 4.: Las causas en la Real Audiencia se sustanciarán en lengua castellana y para que por la mayor satisfacción de las partes los incidentes de las causas se traten con la mayor deliberación mando que todas las peticiones, presentación de instrumentos y lo demás que se ofreciere se haga en las salas; para la corriente y público se tengan audiencia pública lunes, miércoles y viernes de cada semana en una de ellas por turno de mesas.",
          "[...] 31.: En la ciudad de Barcelona ha de haber 24 Regidores y en las demás ocho cuya nominación me reservo y en los demás lugares se nombrarán por la Audiencia en el momento que pareciere y se me dará cuenta; y los que nombrare la Audiencia servirán un año.",
          "[...] 37.: Todos los demás oficios que había antes en el Principado, temporales, perpetuos y todos los comunes no expresados en este mi Real Decreto quedan suprimidos y extintos; y lo que a ellos estaba encomendado, si fuese pertinente a Justicia o Gobierno correrá en adelante a cargo de la Audiencia, y si fuese perteneciente a Rentas y Hacienda ha de quedar a cargo del Intendente o de la persona o personas que yo disputare para esto.",
          "[...] 39.: Por los inconvenientes que se ha experimentado en los somatenes y juntas de gente armada mando que no haya tales somatenes ni otras juntas de gente armada so pena de ser tratados como sediciosos los que concurrieren o intervinieren.",
          "[...] 40.: Han de cesar las prohibiciones de extranjería porque mi Real Intención es que en mis reinos las dignidades y honores se confieran recíprocamente a mis vasallos por el mérito y no por el nacimiento en una u otra provincia de ellos. (...)”"
        ],
        solucion: "Decreto de Nueva Planta de la Real Audiencia del Principado de Cataluña, Felipe V, 16 de enero de 1716. El examen lo cita por la Novísima Recopilación, libro V, título IX, ley I."
      }
    ]
  },
  {
    id: "cb-2021-a-geografia",
    examen: "cb-2021",
    parte: "Opción A · Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Un mapa de rocas sin rotular",
    apartados: [
      "Comente el mapa de las unidades morfoestructurales de España.",
      "a) Observado el documento, proceda a clasificarlo según criterios como su tipología, características… (Hasta 1 punto)",
      "b) Analice la figura y la información que contiene definiendo aquellos conceptos que considere relevantes, identifique las áreas y su distribución… (Hasta 2 puntos)",
      "c) Coméntelo describiendo el origen y evolución que expliquen la distribución y variación del fenómeno geográfico y relaciónelo con otros procesos y elementos que expliquen la configuración del paisaje actual peninsular e insular. (Hasta 4 puntos)",
      "d) Concluya su comentario valorando, entre otros aspectos, su interés e importancia. Aporte referencias bibliográficas o de otro tipo. (Hasta 1 punto)",
      "Cuide la expresión y la ortografía en la redacción del documento. Evite las digresiones o disertaciones, divagando o desviándose del asunto central. Evite igualmente las paráfrasis, el desorden… (Hasta 1 punto)",
      "Estructure el documento, argumentando y empleando un lenguaje científico y técnico preciso, y evite la emisión de opiniones o juicios personales. (Hasta 1 punto)"
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cb-2021-a-geografia-1.jpg",
        ancho: 800,
        alto: 555,
        alt: "Mapa de la península, Baleares y Canarias con ocho colores y la leyenda sin rotular",
        solucion: "Unidades morfoestructurales de España. En verde claro, el zócalo del Macizo Ibérico; en amarillo, cuencas terciarias; en naranja y verde oscuro, cordilleras alpinas; en morado, terrenos volcánicos. La correspondencia es de OPÓgina: el examen dejó la leyenda en blanco.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cb-2021-a-arte",
    examen: "cb-2021",
    parte: "Opción A · Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Una pintora mira al espectador",
    apartados: [
      "Comente la siguiente imagen.",
      "a) Proceda a su clasificación e identificación. (Hasta 1 punto)",
      "b) Analice la obra desde el punto de vista formal. (Hasta 2 puntos)",
      "c) Analice la obra desde el punto de vista no formal. (Hasta 2 puntos)",
      "d) Reconstruya el contexto histórico en el que se sitúa la obra objeto de análisis. (Hasta 1,5 puntos)",
      "e) Realice un comentario de la obra: sus influencias o relaciones con otras obras, la trayectoria e importancia o trascendencia artística del autor y del movimiento artístico. Concluya aportando referencias historiográficas o bibliográficas. (Hasta 1,5 puntos)",
      "Cuide la expresión y la ortografía en la redacción del documento. Evite las digresiones o disertaciones, divagando o desviándose del asunto central. Evite igualmente las paráfrasis, el desorden… (Hasta 1 punto)",
      "Estructure el documento, argumentando y empleando un lenguaje científico y técnico preciso, y evite la emisión de opiniones o juicios personales. (Hasta 1 punto)"
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cb-2021-a-arte-1.jpg",
        ancho: 1021,
        alto: 1187,
        alt: "Mujer joven vestida de oscuro que pinta en un caballete una Virgen con el Niño",
        solucion: "Sofonisba Anguissola, _Autorretrato ante el caballete_, hacia 1556. Museo-castillo de Łańcut (Polonia).",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cb-2021-b-historia",
    examen: "cb-2021",
    parte: "Opción B · Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "El problema político de una frase célebre",
    apartados: [
      "Comente el siguiente texto.",
      "a) Una vez leído, proceda a clasificarlo según criterios como su naturaleza, circunstancias espacio-temporales que lo rodearon, referencias del autor o autores, destinatarios… (Hasta 1 punto)",
      "b) Proceda al análisis del documento definiendo los términos relevantes, aclarando y precisando las alusiones históricas, datos o hechos relevantes, y resumiendo o explicando brevemente las partes del mismo. (Hasta 2 puntos)",
      "c) Aborde un comentario donde ofrezca una visión general del proceso y circunstancias en el que al texto se inscribe (antecedentes y consecuencias), y, si es así, desarrolle sus implicaciones en épocas o acontecimientos posteriores. (Hasta 4 puntos)",
      "d) Concluya finalmente con una crítica del texto que ponga de manifiesto su importancia histórica, entre otros aspectos que considere. Aporte referencias historiográficas o bibliográficas. (Hasta 1 punto)",
      "Cuide la expresión y la ortografía en la redacción del documento. Evite las digresiones o disertaciones, divagando o desviándose del asunto central. Evite igualmente las paráfrasis, el desorden… (Hasta 1 punto)",
      "Estructure el documento, argumentando y empleando un lenguaje científico y técnico preciso, y evite la emisión de opiniones o juicios personales. (Hasta 1 punto)"
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Discurso parlamentario sobre los problemas del nuevo Estado.",
        lectura: [
          "La revolución política, es decir, la expulsión de la dinastía y la restauración de las libertades públicas, ha resuelto un problema específico de importancia capital, ¡quién lo duda!, pero no ha hecho más que plantear y enunciar aquellos otros problemas que han de transformar el Estado y la sociedad españoles hasta la raíz.",
          "Estos problemas, a mi corto entender, son principalmente tres: el problema de las autonomías locales, el problema social en su forma más urgente y aguda, que es la reforma de lo propiedad, y este que llaman problema religioso, y que es en rigor lo implantación del laicismo del Estado con todas sus inevitables y rigurosas consecuencias.",
          "Ninguno de estos problemas los ha inventado la República (...). Cada una de estas cuestiones, señores diputados, tiene una premisa inexcusable, imborrable en la conciencia pública, y al venir aquí, al tomar hechura y contextura parlamentaria es cuando surge el problema político. Yo no me refiero a las dos primeras, me refiero a eso que llaman problema religioso. La premisa de este problema, hoy político, la formulo yo de esta manera: España ha dejado de ser católica; el problema político consiguiente es organizar el Estado en forma tal que quede adecuado a esta fase nueva e histórica el pueblo español.",
          "Yo no puedo admitir, señores diputados, que a esto se le llame problema religioso. El auténtico problema religioso no puede exceder de los límites de la conciencia personal, porque es en la conciencia personal donde se formula y se responde a la pregunta sobre el misterio de nuestro destino (...)."
        ],
        solucion: "Manuel Azaña, discurso ante las Cortes Constituyentes, 13 de octubre de 1931. El propio examen lo indica."
      }
    ]
  },
  {
    id: "cb-2021-b-geografia",
    examen: "cb-2021",
    parte: "Opción B · Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Dos ciudades, dos veranos",
    apartados: [
      "Comente los climogramas de dos ciudades españolas.",
      "a) Observado el documento, proceda a clasificarlo según criterios como su tipología, características… (Hasta 1 punto)",
      "b) Analice las figuras y tablas, y la información que contienen definiendo aquellos conceptos que considere relevantes, identifique a qué áreas corresponden… (Hasta 2 puntos)",
      "c) Coméntelo comparando ambas situaciones y describiendo las causas que expliquen la distribución y variación del fenómeno geográfico y su justificación, y relaciónelo con otras características de la geografía física peninsular e insular. (Hasta 4 puntos)",
      "d) Concluya su comentario identificando los tipos de clima y sus características y distribución. Aporte referencias bibliográficas o de otro tipo. (Hasta 1 punto)",
      "Cuide la expresión y la ortografía en la redacción del documento. Evite las digresiones o disertaciones, divagando o desviándose del asunto central. Evite igualmente las paráfrasis, el desorden… (Hasta 1 punto)",
      "Estructure el documento, argumentando y empleando un lenguaje científico y técnico preciso, y evite la emisión de opiniones o juicios personales. (Hasta 1 punto)"
    ],
    documentos: [
      {
        nombre: "Ciudad 1",
        tipo: "Climograma",
        imagen: "assets/practicas/cb-2021-b-geografia-1.svg",
        ancho: 760,
        alto: 518,
        alt: "Climograma con cuatro meses de verano casi sin lluvia, 490 mm al año",
        solucion: "Clima mediterráneo de verano seco y caluroso, con influencia atlántica. Los datos (19 m, 18,1 °C, 490 mm) corresponden, probablemente, a Huelva. Identificación de OPÓgina.",
        credito: "Redibujado por OPÓgina con los datos del examen."
      },
      {
        nombre: "Ciudad 2",
        tipo: "Climograma",
        imagen: "assets/practicas/cb-2021-b-geografia-2.svg",
        ancho: 760,
        alto: 518,
        alt: "Climograma con lluvias repartidas y mínimo en julio, 737 mm al año",
        solucion: "Clima mediterráneo húmedo, con máximos en primavera y otoño. Los datos (76 m, 14,3 °C, 737 mm) corresponden, probablemente, a Girona. Identificación de OPÓgina.",
        credito: "Redibujado por OPÓgina con los datos del examen."
      },
      {
        nombre: "Tablas",
        tipo: "Datos",
        texto: "Temperatura en °C y precipitación en mm, de enero a diciembre. Ciudad 1: 11,4/73; 12,7/43; 14,6/36; 16/46; 18,8/30; 22,2/9; 25,4/3; 25,5/4; 23,5/21; 19,4/56; 15,3/74; 12,6/95. Ciudad 2: 6,9/65; 8/44; 10/53; 11,8/67; 15,8/80; 19,6/66; 22,9/30; 22,9/48; 19,8/68; 15,3/83; 10,4/70; 7,8/63."
      }
    ]
  },
  {
    id: "cb-2021-b-arte",
    examen: "cb-2021",
    parte: "Opción B · Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Planta y corte de una iglesia de herradura",
    apartados: [
      "Comente la siguiente imagen.",
      "a) Proceda a su clasificación e identificación. (Hasta 1 punto)",
      "b) Describa la imagen. (Hasta 4 puntos)",
      "c) Reconstruya el contexto histórico en el que se sitúa la obra objeto de análisis. (Hasta 1,5 puntos)",
      "d) Realice un comentario de la obra: sus influencias o relaciones con otras obras, la trayectoria e importancia o trascendencia artística del autor y/o del movimiento artístico. Concluya aportando referencias historiográficas o bibliográficas. (Hasta 1,5 puntos)",
      "Cuide la expresión y la ortografía en la redacción del documento. Evite las digresiones o disertaciones, divagando o desviándose del asunto central. Evite igualmente las paráfrasis, el desorden… (Hasta 1 punto)",
      "Estructure el documento, argumentando y empleando un lenguaje científico y técnico preciso, y evite la emisión de opiniones o juicios personales. (Hasta 1 punto)"
    ],
    documentos: [
      {
        tipo: "Plano",
        imagen: "assets/practicas/cb-2021-b-arte-1.jpg",
        ancho: 300,
        alto: 370,
        alt: "Sección y planta de una iglesia de tres naves con ábsides de herradura y pórtico lateral",
        solucion: "San Miguel de Escalada (León), consagrada en 913. Arquitectura mozárabe o de repoblación.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ar-2025-a1",
    examen: "ar-2025",
    parte: "Grupo A · Ejercicio 1",
    disciplina: "Historia",
    titulo: "Romped esas masas de alumnos",
    apartados: [
      "El enunciado no se lee entero en las fotografías del examen."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Discurso que pide cambiar las aulas y el papel del maestro.",
        lectura: [
          "Una autoridad insigne lo ha dicho: «Si veis en la escuela niños quietos, callados, que ni ríen ni alborotan, es que están muertos: enterradlos».",
          "Pues ese principio severo, ese axioma de vitalidad que hace del trabajo el medio ambiente y natural del hombre, y lo corona de alegría, no lo ha traído al mundo la pedagogía moderna en balde, ni sólo para la escuela primaria, donde, por desgracia, apenas aún existe; penetrad bien su íntimo sentido y extendedlo entonces sin pueril recelo a todos los grados de la educación y la enseñanza.",
          "Transformad esas antiguas aulas; suprimid el estrado y la cátedra del maestro, barrera de hielo que lo aísla y hace imposible toda intimidad con el discípulo; suprimid el banco, la grada, el anfiteatro, símbolos perdurables de la uniformidad y del tedio.",
          "Romped esas enormes masas de alumnos, por necesidad constreñidas a oír pasivamente una lección, o a alternar en un interrogatorio de memoria, cuando no a presenciar desde distancias increíbles ejercicios y manipulaciones de que apenas logran darse cuenta.",
          "Sustituid en torno del profesor todos esos elementos clásicos por un círculo poco numeroso de escolares activos, que piensan, que hablan, que discuten, que se mueven, que están vivos, en suma, y cuya fantasía se ennoblece con la idea de una colaboración en la obra del maestro.",
          "Vedlos, excitados por su propia espontánea iniciativa, por la conciencia de sí mismos, porque sienten ya que son algo, en el mundo, y que no es pecado tener individualidad y ser hombres.",
          "Hacedles medir, pesar, descomponer, crear y disipar la materia en el laboratorio; discutir como en Grecia los problemas fundamentales del ser y destino de las cosas; sondear el dolor en la clínica, la nebulosa en el espacio, la producción en el suelo de la tierra, la belleza y la historia en el Museo; que descifren el jeroglífico, que reduzcan a sus tipos los organismos naturales, que interpreten los textos, que inventen, que descubran, que adivinen nuevas formas doquiera…",
          "Y entonces, la cátedra es un taller, y el maestro, un guía en el trabajo; los discípulos, una familia; el vínculo exterior se convierte en ético e interno; la pequeña sociedad y la grande respiran un mismo ambiente; la vida circula por todas partes, y la enseñanza gana en fecundidad, en solidez, en atractivo, lo que pierde en pompa y en gallardas libreas."
        ],
        solucion: "Francisco Giner de los Ríos, discurso inaugural del curso 1880-1881 de la Institución Libre de Enseñanza."
      }
    ]
  },
  {
    id: "ar-2025-a2",
    examen: "ar-2025",
    parte: "Grupo A · Ejercicio 2",
    disciplina: "Historia",
    titulo: "Soldados sin nada que perder",
    apartados: [
      "El enunciado no se lee entero en las fotografías del examen."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Relato de un reclutamiento contrario a la costumbre.",
        lectura: [
          "“Él, entretanto, procedió al reclutamiento de los soldados, no conforme a la antigua práctica, siguiendo el orden de las clases, sino inscribiendo indistintamente a cuantos se presentaban, en su mayoría, proletarios. Procedió así, según unos, en vista de que las primeras clases no le suministraban el número suficiente, y según otros, por afán de popularidad, pues debía su crédito y elevación a aquella gente, y porque para un hombre que aspira al poder los más pobres son los más a propósito, pues no poseyendo bienes nada tienen tampoco que defender y repuntan [sic] por honesto lo que sea, con tal de que haya ganancia de por medio.”"
        ],
        solucion: "Salustio, _La guerra de Jugurta_, 86: el reclutamiento de Cayo Mario, 107 a. C."
      }
    ]
  },
  {
    id: "ar-2025-b1",
    examen: "ar-2025",
    parte: "Grupo B · Ejercicio 1",
    disciplina: "Geografía",
    titulo: "Teruel, forma a forma",
    apartados: [
      "Realizar el comentario geomorfológico, atendiendo a las grandes unidades de relieve de la provincia de Teruel."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ar-2025-b1-1.jpg",
        ancho: 962,
        alto: 628,
        alt: "Mapa geomorfológico de la provincia de Teruel con leyenda de doce elementos",
        solucion: "Mapa geomorfológico de la provincia de Teruel: relieves del Sistema Ibérico, fosas, glacis, terrazas y zonas kársticas.",
        credito: "Imagen tomada de una fotografía del examen."
      }
    ]
  },
  {
    id: "ar-2025-b2",
    examen: "ar-2025",
    parte: "Grupo B · Ejercicio 2",
    disciplina: "Geografía",
    titulo: "Paredes rojas y campos hundidos",
    apartados: [
      "El enunciado no se lee entero en las fotografías del examen. Las rúbricas piden localizar el paisaje y analizar el relieve, los demás elementos naturales y la acción humana."
    ],
    documentos: [
      {
        nombre: "Imagen 1",
        tipo: "Fotografía",
        imagen: "assets/practicas/ar-2025-b2-1.jpg",
        ancho: 924,
        alto: 470,
        alt: "Paredes rocosas rojizas sobre un monte cubierto de pinar",
        solucion: "Rocas del Masmut, Peñarroya de Tastavins (Teruel).",
        credito: "Imagen tomada de una fotografía del examen."
      },
      {
        nombre: "Imagen 2",
        tipo: "Fotografía",
        imagen: "assets/practicas/ar-2025-b2-2.jpg",
        ancho: 823,
        alto: 621,
        alt: "Vista aérea de hondonadas circulares entre campos de cultivo",
        solucion: "Dolinas de Pozondón, sierra de Albarracín (Teruel).",
        credito: "Imagen tomada de una fotografía del examen."
      }
    ]
  },
  {
    id: "ar-2025-c1",
    examen: "ar-2025",
    parte: "Grupo C · Ejercicio 1",
    disciplina: "Historia del Arte",
    titulo: "Una montaña hecha de pinceladas",
    apartados: [
      "El enunciado no se lee entero en las fotografías del examen."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ar-2025-c1-1.jpg",
        ancho: 1200,
        alto: 930,
        alt: "Montaña azul sobre un valle de manchas verdes y ocres",
        solucion: "Paul Cézanne, _La montaña Sainte-Victoire_, una de las últimas versiones, hacia 1902-1906.",
        credito: "Imagen tomada de una fotografía del examen."
      }
    ]
  },
  {
    id: "ar-2025-c2",
    examen: "ar-2025",
    parte: "Grupo C · Ejercicio 2",
    disciplina: "Historia del Arte",
    titulo: "Una planta con un círculo y una punta",
    apartados: [
      "El enunciado no se lee entero en las fotografías del examen."
    ],
    documentos: [
      {
        tipo: "Plano",
        imagen: "assets/practicas/ar-2025-c2-1.jpg",
        ancho: 598,
        alto: 476,
        alt: "Planta de un edificio con núcleo circular y un vértice en punta",
        solucion: "Santiago Calatrava, planta del Turning Torso, Malmö (Suecia), 2005.",
        credito: "Imagen tomada de una fotografía del examen."
      }
    ]
  },
  {
    id: "cm-2025-historia",
    examen: "cm-2025",
    parte: "Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Modelo para otros",
    apartados: [
      "Analice y comente el siguiente documento histórico."
    ],
    documentos: [
      {
        nombre: "Fragmento equivalente, no el del examen",
        tipo: "Texto",
        texto: "Elogio del gobierno de una ciudad.",
        lectura: [
          "«Tenemos un régimen político que no imita las leyes de los vecinos: más que seguir a otros, somos nosotros un modelo para algunos. Su nombre es democracia, porque no se gobierna para unos pocos, sino para la mayoría. En los pleitos privados, la ley da a todos los mismos derechos; en la estima pública, cada cual es preferido por aquello en que destaca, y no por turno, sino por mérito. Y a nadie, por ser pobre, si puede hacer algún bien a la ciudad, se lo impide la oscuridad de su condición.»"
        ],
        solucion: "Discurso fúnebre de Pericles, según Tucídides, _Historia de la guerra del Peloponeso_, II, 37. Traducción de OPÓgina."
      }
    ]
  },
  {
    id: "cm-2025-geografia",
    examen: "cm-2025",
    parte: "Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Lo que costaba vivir en cada calle",
    apartados: [
      "Analice y comente el siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cm-2025-geografia-1.jpg",
        ancho: 738,
        alto: 829,
        alt: "Mapa de alquileres de Madrid en 1905, con tres esquemas de estructura urbana",
        solucion: "Mapa de alquileres de Madrid (1905) con los modelos sectorial, de núcleos múltiples y concéntrico.",
        credito: "Imagen tomada de una fotografía del examen."
      }
    ]
  },
  {
    id: "cm-2025-arte",
    examen: "cm-2025",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "El pulso y la taza",
    apartados: [
      "Analice y comente la siguiente representación artística."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cm-2025-arte-1.jpg",
        ancho: 800,
        alto: 623,
        alt: "Un médico toma el pulso a una enferma mientras una monja con un niño le ofrece una bebida",
        solucion: "Pablo Picasso, _Ciencia y caridad_, 1897. Museu Picasso, Barcelona.",
        credito: "© Sucesión Pablo Picasso."
      }
    ]
  },
  {
    id: "ce-2021-a-historia",
    examen: "ce-2021",
    parte: "Ejercicio 1, texto A",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "Todos los pueblos tienen derecho",
    apartados: [
      "Ejercicio 1. Elija uno de los dos textos y realice su comentario histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«La Asamblea General,",
          "Teniendo presente que los pueblos del mundo han proclamado en la Carta de las Naciones Unidas que están resueltos a reafirmar la fe en los derechos fundamentales del hombre, en la dignidad y el valor de la persona humana, en la igualdad de derechos de hombres y mujeres y de las naciones grandes y pequeñas, y a promover el progreso social y a elevar el nivel de vida dentro de un concepto más amplio de la libertad.",
          "Consciente de la necesidad de crear condiciones de estabilidad y bienestar y relaciones pacíficas y amistosas basadas en el respeto de los principios de la igualdad de derechos y de la libre determinación de todos los pueblos, y de asegurar el respeto universal de los derechos humanos y las libertades fundamentales para todos sin hacer distinción por motivos de raza, sexo, idioma o religión, y la efectividad de tales derechos y libertades.",
          "Reconociendo el apasionado deseo de libertad que abrigan todos los pueblos dependientes y el papel decisivo de dichos pueblos en el logro de su independencia.",
          "Consciente de los crecientes conflictos que origina el hecho de negar la libertad a esos pueblos o de impedirla, lo cual constituye una grave amenaza a la paz mundial.",
          "Considerando el importante papel que corresponde a las Naciones Unidas como medio de favorecer el movimiento en pro de la independencia en los territorios en fideicomiso y en los territorios no autónomos.",
          "Reconociendo que los pueblos del mundo desean ardientemente el fin del colonialismo en todas sus manifestaciones.",
          "Convencida de que la continuación del colonialismo impide el desarrollo de la cooperación económica internacional, entorpece el desarrollo social, cultural y económico de los pueblos dependientes y milita en contra del ideal de paz universal de las Naciones Unidas.",
          "Afirmando que los pueblos pueden, para sus propios fines, disponer libremente de sus riquezas y recursos naturales sin perjuicio de las obligaciones resultantes de la cooperación económica internacional, basada en el principio del provecho mutuo, y del derecho internacional.",
          "Creyendo que el proceso de liberación es irresistible e irreversible y que, a fin de evitar crisis graves, es preciso poner fin al colonialismo y a todas las prácticas de segregación y discriminación que lo acompañan, Celebrando que en los últimos años muchos territorios dependientes hayan alcanzado la libertad y la independencia, y reconociendo las tendencias cada vez más poderosas hacia la libertad que se manifiestan en los territorios que no han obtenido aún la independencia.",
          "Convencida de que todos los pueblos tienen un derecho inalienable a la libertad absoluta, al ejercicio de su soberanía y a la integridad de su territorio nacional.",
          "Proclama solemnemente la necesidad de poner fin rápida e incondicionalmente al colonialismo en todas sus formas y manifestaciones.",
          "Y a dicho efecto Declara que:",
          "1. La sujeción de pueblos a una subyugación, dominación y explotación extranjeras constituye una denegación de los derechos humanos fundamentales, es contraria a la Carta de las Naciones Unidas y compromete la causa de la paz y de la cooperación mundiales.",
          "2. Todos los pueblos tienen el derecho de libre determinación; en virtud de este derecho, determinan libremente su condición política y persiguen libremente su desarrollo económico, social y cultural.",
          "3. La falta de reparación en el orden político, económico, social o educativo no deberá servir nunca de pretexto para retrasar la independencia.",
          "4. A fin de que los pueblos dependientes puedan ejercer pacífica y libremente su derecho a la independencia completa, deberá cesar toda acción armada o toda medida represiva de cualquier índole dirigida contra ellos, y deberá respetarse la integridad de su territorio nacional.",
          "5. En los territorios en fideicomiso y no autónomos y en todos los demás territorios que no han logrado aún su independencia deberán tomarse inmediatamente medidas para traspasar todos los poderes a los pueblos de esos territorios, sin condiciones ni reservas, en conformidad con su voluntad y sus deseos libremente expresados, y sin distinción de raza, credo ni color, para permitirles gozar de una libertad y una independencia absolutas.",
          "6. Todo intento encaminado a quebrantar total o parcialmente la unidad nacional y la integridad territorial de un país es incompatible con los propósitos y principios de la Carta de las Naciones Unidas.",
          "7. Todos los Estados deberán observar fiel y estrictamente las disposiciones de la Carta de las Naciones Unidas, de la Declaración Universal de Derechos Humanos y de la presente Declaración sobre la base de la igualdad, de la no intervención en los asuntos internos de los demás Estados y del respeto de los derechos soberanos de todos los pueblos y de su integridad territorial.»"
        ],
        solucion: "Resolución 1514 (XV) de la Asamblea General de la ONU, 14 de diciembre de 1960: Declaración sobre la concesión de la independencia a los países y pueblos coloniales."
      }
    ]
  },
  {
    id: "ce-2021-b-historia",
    examen: "ce-2021",
    parte: "Ejercicio 1, texto B",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "La cabeza y los miembros",
    apartados: [
      "Ejercicio 1. Elija uno de los dos textos y realice su comentario histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Vicarios de Dios son los reyes de cada uno en su reino, puestos sobre las gentes para mantenerlas en justicia y en verdad en cuanto a lo temporal, bien así como el emperador en su imperio. Y esto se muestra cumplidamente de dos maneras: la primera de ella es espiritual según lo mostraron los profetas y los santos, a quienes dio nuestro Señor gracia de saber las cosas ciertamente y de hacerlas entender; la otra es según naturaleza, así como mostraron los hombres sabios que fueron como conocedores de las cosas naturalmente. Y naturalmente dijeron los sabios que el rey es cabeza del reino, pues así como de la cabeza nacen los sentidos por los que se mandan todos los miembros del cuerpo, bien así por el mandamiento que nace del rey, y que es señor y cabeza de todos los del reino, se deben mandar y guiar y haber un acuerdo con él para obedecerle, y amparar y guardar y enderezar el reino de donde él es alma y cabeza, y ellos los miembros.»"
        ],
        solucion: "Alfonso X, _Las siete partidas_, partida II, título I, ley V, segunda mitad del siglo XIII."
      }
    ]
  },
  {
    id: "ce-2021-a-geografia",
    examen: "ce-2021",
    parte: "Ejercicio 2, opción A",
    esOpcion: true,
    disciplina: "Geografía",
    titulo: "Una pila de losas de piedra",
    apartados: [
      "Ejercicio 2. Elija una de las dos opciones y realice el comentario geográfico que se proponga."
    ],
    documentos: [
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/ce-2021-a-geografia-1.jpg",
        ancho: 1091,
        alto: 612,
        alt: "Torres de roca gris en capas horizontales, con matorral al pie",
        solucion: "Torcal de Antequera (Málaga): modelado kárstico.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ce-2021-b-geografia",
    examen: "ce-2021",
    parte: "Ejercicio 2, opción B",
    esOpcion: true,
    disciplina: "Geografía",
    titulo: "Una pirámide con dos ensanches",
    apartados: [
      "Ejercicio 2. Elija una de las dos opciones y realice el comentario geográfico que se proponga."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/ce-2021-b-geografia-1.jpg",
        ancho: 1100,
        alto: 819,
        alt: "Pirámide de población con entrantes entre los 15 y los 34 años y ensanches en niños y en adultos",
        solucion: "Pirámide de población de Ceuta: 84 202 habitantes, 42 542 hombres y 41 660 mujeres.",
        credito: "Gráfico rehecho por OPÓgina con los valores leídos en la copia de un preparador, redondeados. Fuente original: INE."
      }
    ]
  },
  {
    id: "ce-2021-arte",
    examen: "ce-2021",
    parte: "Ejercicio 3",
    cuenta: "6 obras: se elige una de arquitectura, una de escultura y una de pintura",
    disciplina: "Historia del Arte",
    titulo: "Seis obras, tres artes",
    apartados: [
      "Ejercicio 3. Elija una de las dos obras artísticas de arquitectura, escultura y pintura; después, realice el comentario artístico de cada una de ellas."
    ],
    documentos: [
      {
        nombre: "Arquitectura 1",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ce-2021-arte-1.jpg",
        ancho: 1091,
        alto: 700,
        alt: "Pórtico de arcos entrecruzados muy decorados",
        solucion: "Palacio de la Aljafería, Zaragoza, siglo XI.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        nombre: "Arquitectura 2",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ce-2021-arte-2.jpg",
        ancho: 1092,
        alto: 817,
        alt: "Fachada urbana cubierta de azulejos con motivos florales",
        solucion: "Otto Wagner, Majolikahaus, Viena, 1898.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        nombre: "Escultura 1",
        tipo: "Escultura",
        imagen: "assets/practicas/ce-2021-arte-3.jpg",
        ancho: 726,
        alto: 1092,
        alt: "Figura masculina desnuda, recostada y dormida, de mármol",
        solucion: "_Fauno Barberini_, hacia 220 a. C. Gliptoteca de Múnich.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        nombre: "Escultura 2",
        tipo: "Escultura",
        imagen: "assets/practicas/ce-2021-arte-4.jpg",
        ancho: 954,
        alto: 1100,
        alt: "Figura abstracta de hierro, vertical, hecha con láminas y varillas soldadas",
        solucion: "Julio González, _Mujer ante el espejo_, hacia 1936-1937. IVAM, Valencia.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        nombre: "Pintura 1",
        tipo: "Pintura",
        imagen: "assets/practicas/ce-2021-arte-5.jpg",
        ancho: 1028,
        alto: 1250,
        alt: "Virgen de pie con manto muy bordado y fondo dorado",
        solucion: "Jaume Huguet, _Anunciación_, retablo de Vallmoll, 1445-1450.",
        credito: "Foto con licencia CC BY-SA 3.0, Wikimedia Commons."
      },
      {
        nombre: "Pintura 2",
        tipo: "Pintura",
        imagen: "assets/practicas/ce-2021-arte-6.jpg",
        ancho: 1057,
        alto: 1250,
        alt: "Mujer sentada de noche ante un espejo y una calavera, con una sola vela",
        solucion: "Georges de La Tour, _La Magdalena penitente_, hacia 1635-1640. National Gallery of Art, Washington.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "ml-2021-a-historia",
    examen: "ml-2021",
    parte: "Ejercicio 1, documento A",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "Hacerse rey de España",
    apartados: [
      "Ejercicio 1. Elija uno de los dos documentos y realice su comentario histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«… Tenga V. M. por el negocio más importante de su Monarquía, el hacerse Rey de España; quiero decir, Señor, que no se contente V. M. con ser Rey de Portugal, de Aragón, de Valencia, Conde de Barcelona sino que trabaje y piense con consejo mudado y secreto, por reducir estos reinos de que se compone España, al estilo y leyes de Castilla sin ninguna diferencia, que si V. M. lo alcanza será el Príncipe más poderoso del mundo. (…)",
          "… Conociendo que la división presente de leyes y fueros enflaquece su poder y le estorba conseguir fin tan justo y glorioso, y tan al servicio de nuestro Señor (extender la religión cristiana), y conociendo que los fueros y prerrogativas particulares que no tocan en el punto de la justicia (que ésa en todas partes es una y se ha de guardar) reciben alteración por la diversidad de los tiempos y por mayores conveniencias se alteran cada día y los mismos naturales lo pueden hacer en sus cortes, (…) se procure el remedio por los caminos que se pueda, honestando los pretextos por excusar el escándalo, aunque en negocio tan grande se pudiera atropellar por este inconveniente, asegurando el principal (…).",
          "Tres son, Señor, los caminos que a V. M. le pueden ofrecer la ocasión (…) El primero, Señor, y el más dificultoso de conseguir (pero el mejor pudiendo ser) sería que V. M. favoreciese los de aquel reino, introduciéndolos en Castilla, casándolos en ella, y los de acá, allá y con beneficios y blandura, los viniese a facilitar de tal modo, que viéndose casi naturalizados acá con esta mezcla, por la admisión a los oficios y dignidades de Castilla, se olvidasen los corazones de manera de aquellos privilegios que, por entrar a gozar de los de este reino igualmente, se pudiese disponer con negociación esta unión tan conveniente y necesaria.",
          "El segundo sería, si hallándose V. M. con alguna gruesa armada y gente desocupada, introdujese el tratar de estas materias por vía de negociación, dándose la mano aquel poder con la inteligencia y procurando que, obrando mucho la fuerza, se desconozca lo más que se pudiere, disponiendo como sucedido acaso, lo que tocare a las armas y al poder.",
          "El tercer camino, aunque no con medio tan justificado, pero el más eficaz, sería hallándose V. M. con esta fuerza que dije, ir en persona como a visitar aquel reino donde se hubiere de hacer el efecto, y hacer que se ocasione algún tumulto popular grande y con este pretexto meter la gente, y en ocasión de sosiego general y prevención de adelante, como por nueva conquista asentar y disponer las leyes en conformidad con las de Castilla y de esta misma manera irla ejecutando con los otros reinos. (…)»"
        ],
        solucion: "Conde-duque de Olivares, _Gran memorial_ a Felipe IV, 25 de diciembre de 1624."
      }
    ]
  },
  {
    id: "ml-2021-b-historia",
    examen: "ml-2021",
    parte: "Ejercicio 1, documento B",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "África, país por país",
    apartados: [
      "Ejercicio 1. Elija uno de los dos documentos y realice su comentario histórico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ml-2021-b-historia-1.jpg",
        ancho: 948,
        alto: 1077,
        alt: "Mapa de África con los países coloreados según el periodo de su independencia y la fecha de cada uno",
        solucion: "La descolonización de África.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ml-2021-a-geografia",
    examen: "ml-2021",
    parte: "Ejercicio 2, opción A",
    esOpcion: true,
    disciplina: "Geografía",
    titulo: "Ciudades grandes y regiones que crecen",
    apartados: [
      "Ejercicio 2. Elija una de las dos opciones y realice el comentario geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ml-2021-a-geografia-1.jpg",
        ancho: 783,
        alto: 1052,
        alt: "Mapa de Europa con el crecimiento económico por regiones y las ciudades por categorías",
        solucion: "Jerarquía urbana y crecimiento económico en la Unión Europea, 2006.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ml-2021-b-geografia",
    examen: "ml-2021",
    parte: "Ejercicio 2, opción B",
    esOpcion: true,
    disciplina: "Geografía",
    titulo: "Un continente de casi todos los climas",
    apartados: [
      "Ejercicio 2. Elija una de las dos opciones y realice el comentario geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ml-2021-b-geografia-1.jpg",
        ancho: 1100,
        alto: 737,
        alt: "Mapa de América del Sur con las zonas climáticas rotuladas",
        solucion: "Climas de América del Sur.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ml-2021-a-arte",
    examen: "ml-2021",
    parte: "Ejercicio 3, opción A",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Dos diosas que salen del agua",
    apartados: [
      "Ejercicio 3. Elija una de las parejas de obras artísticas y realice el comentario comparativo de una pareja."
    ],
    documentos: [
      {
        nombre: "Obra 1",
        tipo: "Relieve",
        imagen: "assets/practicas/ml-2021-a-arte-1.jpg",
        ancho: 1089,
        alto: 692,
        alt: "Relieve de mármol: dos figuras ayudan a otra que emerge entre paños mojados",
        solucion: "_Trono Ludovisi_, hacia 460 a. C. Museo Nacional Romano.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        nombre: "Obra 2",
        tipo: "Pintura",
        imagen: "assets/practicas/ml-2021-a-arte-2.jpg",
        ancho: 1100,
        alto: 691,
        alt: "Mujer desnuda de pie sobre una concha, entre vientos y una figura con un manto",
        solucion: "Sandro Botticelli, _El nacimiento de Venus_, hacia 1485. Galería de los Uffizi, Florencia.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "ml-2021-b-arte",
    examen: "ml-2021",
    parte: "Ejercicio 3, opción B",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Dos iglesias que no se parecen",
    apartados: [
      "Ejercicio 3. Elija una de las parejas de obras artísticas y realice el comentario comparativo de una pareja."
    ],
    documentos: [
      {
        nombre: "Obra 1",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ml-2021-b-arte-1.jpg",
        ancho: 1090,
        alto: 802,
        alt: "Edificio con forma de templo clásico rodeado de columnas corintias",
        solucion: "Pierre-Alexandre Vignon y Jean-Jacques-Marie Huvé, iglesia de la Madeleine, París, 1806-1842.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        nombre: "Obra 2",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ml-2021-b-arte-2.jpg",
        ancho: 1088,
        alto: 678,
        alt: "Capilla blanca de muros curvos con una gran cubierta oscura de hormigón",
        solucion: "Le Corbusier, capilla de Notre-Dame-du-Haut, Ronchamp, 1950-1955.",
        credito: "© Fondation Le Corbusier, VEGAP. Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ga-2019-a-historia",
    examen: "ga-2019",
    parte: "Opción A, ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Un pacto escrito en bronce",
    apartados: [
      "Comente el siguiente documento histórico."
    ],
    documentos: [
      {
        nombre: "La pieza",
        tipo: "Inscripción",
        imagen: "assets/practicas/ga-2019-a-historia-1.jpg",
        ancho: 716,
        alto: 967,
        alt: "Placa rectangular de bronce con marco moldurado, un remate circular arriba y un texto grabado en capitales latinas",
        solucion: "Tabla de Castromao. Museo Arqueolóxico Provincial de Ourense.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        nombre: "La transcripción",
        tipo: "Inscripción",
        lectura: [
          "G(neo) IVLIO · SERVIO · AVGVRINO · G(neo) TREBIO · SERGIANO · CO(n)S(ulibus) · COELERNI · EX HISPANIA · CITERIORE · CONVENTVS · BRACARI · CVM · G(neo) · ANTONIO · AQVILO · NOVAVGVSTANO · PRAEF(ecto) · COH(ortis) · I · CELTIBERORVM · LIBERIS · POSTERISQVE · EIVS · HOSPITIVM · FECERVNT",
          "G(neus) · ANTONIVS · AQVILVS · CVM · COELERNIS · LIBERIS · POSTERISQVE · EORVM · HOSPITIVM · FECIT · LEGATVS · EGIT · P(ublius) · CAMPANIVS · GEMINVS"
        ],
        solucion: "Pacto de hospitalidad de los coelernos con Gneo Antonio Aquilo, prefecto de la cohorte I de celtíberos. Tabla de bronce de Castromao (Celanova, Ourense), año 132."
      }
    ]
  },
  {
    id: "ga-2019-a-geografia",
    examen: "ga-2019",
    parte: "Opción A, ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Un país fuera de su continente",
    apartados: [
      "Realice el comentario del siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2019-a-geografia-1.jpg",
        ancho: 1600,
        alto: 2013,
        alt: "Mapa temático de África con cuántos chinos viven en cada país y símbolos de sus actividades",
        solucion: "La presencia china en África.",
        credito: "Mapa del examen redibujado por OPÓgina, con las mismas clases y símbolos. Contornos: Natural Earth."
      }
    ]
  },
  {
    id: "ga-2019-a-arte",
    examen: "ga-2019",
    parte: "Opción A, ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Ocho voces y un libro",
    apartados: [
      "Realice el comentario artístico de la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ga-2019-a-arte-1b.jpg",
        ancho: 862,
        alto: 2000,
        alt: "Tabla rematada en arco: grupo de jóvenes con diademas y capas ricas que cantan ante un atril tallado",
        solucion: "Jan van Eyck, _Ángeles cantores_, políptico de Gante, 1432. Catedral de San Bavón, Gante.",
        credito: "La tabla completa. Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "ga-2019-b-historia",
    examen: "ga-2019",
    parte: "Opción B, ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Treinta años en un mapa",
    apartados: [
      "Mapa de Europa. Comentario de la situación geopolítica, social, religiosa y financiera del momento e identificar los principales hechos bélicos del periodo 1618-1648."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2019-b-historia-1b.jpg",
        ancho: 725,
        alto: 556,
        alt: "Mapa político de Europa en el siglo XVII, con los territorios de España, los anexionados por Francia y el límite del Sacro Imperio",
        solucion: "La guerra de los Treinta Años.",
        credito: "Mapa tomado del examen, de editorial sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ga-2019-b-geografia",
    examen: "ga-2019",
    parte: "Opción B, ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Un río encajado",
    apartados: [
      "Realice el comentario de los siguientes documentos geográficos."
    ],
    documentos: [
      {
        nombre: "Documento 1",
        tipo: "Fotografía",
        imagen: "assets/practicas/ga-2019-b-geografia-1b.jpg",
        ancho: 1400,
        alto: 786,
        alt: "Río ancho y tranquilo que gira al pie de una gran pared rocosa, entre laderas muy altas",
        solucion: "Cañón del Sil, en la Ribeira Sacra (Ourense y Lugo).",
        credito: "Fotografía tomada del examen, de autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        nombre: "Documento 2",
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2019-b-geografia-2b.jpg",
        ancho: 1335,
        alto: 850,
        alt: "Mapa topográfico con las curvas muy juntas a los dos lados de un río que hace un recodo cerrado",
        solucion: "Relieve del cañón del Sil: fondo a unos 200 metros y mesetas por encima de los 800.",
        credito: "El mapa que cayó: Mapa Topográfico Nacional 1:50 000, hoja 188, 2007. © Instituto Geográfico Nacional, CC BY 4.0.",
        enlaces: [["Verlo en Iberpix, el visor del IGN: buscar «cañón do Sil»", "https://www.ign.es/iberpix/visor/"]]
      }
    ]
  },
  {
    id: "ga-2019-b-arte",
    examen: "ga-2019",
    parte: "Opción B, ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Una torre de cilindros",
    apartados: [
      "Realice el comentario artístico de la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ga-2019-b-arte-1b.jpg",
        ancho: 1000,
        alto: 1381,
        alt: "Torre de hormigón formada por cilindros, con terrazas curvas y remates circulares en lo alto",
        solucion: "Francisco Javier Sáenz de Oiza, Torres Blancas, Madrid, 1964-1969.",
        credito: "La misma fotografía que cayó: Luis García (Zaqarbal), CC BY-SA 3.0, Wikimedia Commons."
      }
    ]
  },
  {
    id: "vc-2019-geografia",
    examen: "vc-2019",
    parte: "Ejercicio 1 de 3",
    disciplina: "Geografía",
    titulo: "Quién invierte en saber",
    apartados: [
      "Interprete y haga un comentario del mapa geográfico, de la gráfica o de la estadística, manejando las diferentes variables espaciales y/o temporales."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/vc-2019-geografia-1.jpg",
        ancho: 1100,
        alto: 978,
        alt: "Líneas con el gasto en investigación de varios países entre 1997 y 2015 y, debajo, barras con la distancia de España",
        solucion: "Gasto en I+D sobre el PIB en países de la OCDE, 1997-2015.",
        credito: "Gráfico rehecho por OPÓgina con los valores leídos en la copia, redondeados. Se omiten algunos países. Fuente original: OCDE, 2017.",
        enlaces: [["Ver el gráfico completo en la copia del preparador, página 3", "https://rafaelmontes.net/?descargar_pdf=2406"]]
      }
    ]
  },
  {
    id: "vc-2019-historia",
    examen: "vc-2019",
    parte: "Ejercicio 2 de 3",
    disciplina: "Historia",
    titulo: "Aprender para no depender",
    apartados: [
      "Haga una interpretación y comentario de texto histórico o historiográfico. Interesa su situación en el entorno de una época y una sociedad determinadas."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«La instrucción pública es un deber de la sociedad para con los ciudadanos.",
          "En vano se habría declarado que todos los hombres tienen los mismos derechos; en vano las leyes habrían respetado ese primer principio de la justicia eterna, si la desigualdad de las facultades morales impidiera a la mayoría gozar de esos derechos en toda su extensión.",
          "El estado social disminuye necesariamente la desigualdad natural, porque hace que las fuerzas comunes contribuyan al bienestar de los individuos. Pero ese bienestar depende más, al mismo tiempo, de las relaciones de cada hombre con sus semejantes; y los efectos de la desigualdad crecerían en la misma proporción si no se volviera más débil y casi nula, en lo que toca a la felicidad y al ejercicio de los derechos comunes, la que nace de la diferencia de los espíritus.",
          "Esta obligación consiste en no dejar que subsista ninguna desigualdad que lleve a la dependencia.",
          "Es imposible que una instrucción, incluso igual, no aumente la superioridad de aquellos a quienes la naturaleza ha favorecido con una organización más feliz.",
          "Pero para mantener la igualdad de derechos basta con que esa superioridad no traiga una dependencia real, y con que cada uno esté bastante instruido para ejercer por sí mismo, sin someterse a ciegas a la razón ajena, los derechos cuyo disfrute le garantiza la ley. Entonces la superioridad de algunos hombres, lejos de ser un mal para quienes no han recibido las mismas ventajas, contribuirá al bien de todos, y los talentos, como las luces, llegarán a ser el patrimonio común de la sociedad»."
        ],
        solucion: "Condorcet, _Cinco memorias sobre la instrucción pública_, 1791-1792.",
        credito: "El mismo pasaje que cayó, en traducción propia del francés."
      }
    ]
  },
  {
    id: "vc-2019-arte",
    examen: "vc-2019",
    parte: "Ejercicio 3 de 3",
    cuenta: "3 imágenes: se comenta una y se identifican las tres",
    disciplina: "Historia del Arte",
    titulo: "Tres obras valencianas",
    apartados: [
      "Analice y comente una de las tres imágenes. Las tres han de identificarse."
    ],
    documentos: [
      {
        nombre: "Imagen 1",
        tipo: "Arquitectura",
        imagen: "assets/practicas/vc-2019-arte-1.jpg",
        ancho: 1091,
        alto: 702,
        alt: "Interior de una iglesia de una sola nave con bóveda de crucería y rosetón",
        solucion: "Iglesia arciprestal de Sant Mateu (Castelló), siglos XIV-XV: gótico.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        nombre: "Imagen 2",
        tipo: "Escultura",
        imagen: "assets/practicas/vc-2019-arte-2.jpg",
        ancho: 720,
        alto: 470,
        alt: "Grupo de madera policromada en un retablo dorado: la Virgen, el Niño y san José, con dos santos a los lados",
        solucion: "Francisco Salzillo, _Sagrada Familia_, hacia 1765. Iglesia de Santiago, Orihuela.",
        credito: "Fotografía: Vicente Moreno, en Alcantarilla Digital. Se incluye como cita, con fines docentes.",
        enlaces: [["Ver la fotografía en su página", "https://alcantarilladigital.com/2026/12/26/reflexion-dominical-la-sagrada-familia-y-la-familia-cristiana-2/"]]
      },
      {
        nombre: "Imagen 3",
        tipo: "Pintura",
        imagen: "assets/practicas/vc-2019-arte-3.jpg",
        ancho: 899,
        alto: 1250,
        alt: "La Virgen con el cuerpo de Cristo en el regazo, al pie de la cruz, con otras figuras y paisaje",
        solucion: "Maestro de Artés, _Piedad al pie de la Cruz_. Museo de Bellas Artes de València.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "ga-2018-a-historia",
    examen: "ga-2018",
    parte: "Opción A, ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Con las armas en la mano",
    apartados: [
      "Comente el siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Españoles: obligados por la necesidad, viendo que la verdad no puede llegar a oídos del Rey, sitiado a toda costa por sus consejeros, a menos que ésta se le presente de una manera a propósito para hacerla respetar, hemos tomado la resolución terrible, pero indispensable, de reclamar con las armas en la mano lo que se ha negado a nuestras solicitudes.",
          "Nuestro objeto es el de España entera: una monarquía sometida a leyes justas y sabias, y constituida de una manera que sea una garantía, lo mismo de las prerrogativas del trono que de los derechos de la nación. Pedimos la convocación de Cortes nombradas por el pueblo, y que estas tengan la capacidad de hacer en la Constitución proclamada por las Cortes extraordinarias, los cambios que exige nuestra situación, que aconseja la experiencia, que nos indiquen las leyes constitucionales de las otras monarquías»."
        ],
        solucion: "Juan Díaz Porlier, manifiesto del pronunciamiento de A Coruña, 1815."
      }
    ]
  },
  {
    id: "ga-2018-a-geografia",
    examen: "ga-2018",
    parte: "Opción A, ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Dónde sobra y dónde falta agua",
    apartados: [
      "Realice el comentario del siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2018-a-geografia-1.jpg",
        ancho: 1100,
        alto: 779,
        alt: "Mapa de España con círculos de distinto tamaño, blancos en el norte y el centro y rojos en el este y el sureste",
        solucion: "Excedentes y déficits de agua por cuencas.",
        credito: "Mapa redibujado por OPÓgina con los datos del examen; base de Natural Earth, dominio público."
      }
    ]
  },
  {
    id: "ga-2018-a-arte",
    examen: "ga-2018",
    parte: "Opción A, ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Tres escenas sobre una puerta",
    apartados: [
      "Realice el comentario artístico de la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ga-2018-a-arte-1.jpg",
        ancho: 1091,
        alto: 818,
        alt: "Tímpano semicircular de piedra con tres escenas talladas",
        solucion: "Puerta del Perdón, San Isidoro de León, siglo XII: Descendimiento, las Marías ante el sepulcro y Ascensión.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ga-2018-b-historia",
    examen: "ga-2018",
    parte: "Opción B, ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Un partido que no se jugó",
    apartados: [
      "Comente el siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Yugoslavia. Dentro de un año y un mes estallará la guerra. Tres mil Delije (ultras del Estrella Roja, equipo de fútbol serbio con más aficionados) esperan el tren que les llevará a Zagreb apelotonados en el andén de la Central de Belgrado. Sus voces, graves, rudas, hacen rugir la estación: «¡Zagreb es Serbia! ¡Zagreb es Serbia!». La policía yugoslava, ese día, extraordinaria en número, les vigila; los agentes son también, en su mayoría, serbios.",
          "Es el 13 de mayo de 1990. Siete días antes han tenido lugar las primeras elecciones regionales de Yugoslavia desde su reunificación bajo el régimen comunista en 1945. En Croacia, todavía república yugoslava y lugar al que se dirigen los ultras, el pueblo no ha titubeado: gana con claridad la Unión Democrática Croata, presidida por el nacionalista Franjo Tudjman. El nacionalismo emancipador se impone al comunismo unificador. «¡Mataremos a Tudjman!», atruena la estación de Belgrado.",
          "El tren parte a primera hora de la mañana y depositará a los tres mil Delije (héroes) en el estadio de Maksimir donde por la tarde se disputa el partido de fútbol de máxima rivalidad Dinamo de Zagreb-Estrella Roja y donde les esperan los Bad Blue Boys, ultras nacionalistas croatas. Atrás queda el andén en silencio, una calma aliviadora tras la tensión, mientras la capital croata aguarda el encontronazo. Ese día tendrá lugar un violento enfrentamiento considerado por muchos el inicio de la guerra de Yugoslavia. El choque que hará desmoronarse un país."
        ],
        solucion: "Nacho Carretero, «Yugoslavia, de la grada a la trinchera», _Jot Down_, 2012. El final de Yugoslavia.",
        enlaces: [["Leer el artículo en Jot Down", "https://www.jotdown.es/2012/07/yugoslavia-de-la-grada-a-la-trinchera/"]]
      }
    ]
  },
  {
    id: "ga-2018-b-geografia",
    examen: "ga-2018",
    parte: "Opción B, ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "De Alaska a Florida en línea recta",
    apartados: [
      "Comente las unidades de relieve que atraviesa la línea marcada en el siguiente mapa mudo de Norteamérica."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2018-b-geografia-1.jpg",
        ancho: 741,
        alto: 1093,
        alt: "Mapa físico mudo de Norteamérica con una línea negra que lo cruza del noroeste al sureste",
        solucion: "Norteamérica, de Alaska a Florida.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ga-2018-b-arte",
    examen: "ga-2018",
    parte: "Opción B, ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Una fachada sin iglesia detrás",
    apartados: [
      "Realice el comentario artístico de la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ga-2018-b-arte-1.jpg",
        ancho: 737,
        alto: 982,
        alt: "Fachada barroca de granito con volúmenes geométricos y una hornacina con una santa",
        solucion: "Simón Rodríguez, fachada del convento de Santa Clara, Santiago de Compostela, siglo XVIII. Barroco compostelano.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ex-2018-1a-arte",
    examen: "ex-2018",
    parte: "Parte 1.A.1, opción A",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Un pasillo de piedra hacia una cámara",
    apartados: [
      "Parte 1.A.1. Consta de cuatro opciones; el aspirante elige una.",
      "Opción A: comente estas imágenes referidas al mismo monumento."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ex-2018-1a-arte-1.jpg",
        ancho: 953,
        alto: 534,
        alt: "Planta de un sepulcro con corredor y cámara circular, junto a una fotografía de la cámara",
        solucion: "Dolmen del Toriñuelo, Jerez de los Caballeros (Badajoz), III milenio a. C.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ex-2018-1b-geografia",
    examen: "ex-2018",
    parte: "Parte 1.A.1, opción B",
    esOpcion: true,
    disciplina: "Geografía",
    titulo: "Un mapa de vías rápidas",
    apartados: [
      "Parte 1.A.1. Consta de cuatro opciones; el aspirante elige una.",
      "Opción B: comente el siguiente mapa temático."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ex-2018-1b-geografia-1.jpg",
        ancho: 2046,
        alto: 1520,
        pie: "Situación hacia 2016-2017, no la actual",
        alt: "Mapa de España con líneas ferroviarias que salen sobre todo de Madrid",
        solucion: "Servicios ferroviarios de alta velocidad y larga distancia en España, hacia 2016-2017. Ya está abierto el tramo de Zamora (diciembre de 2015) y aún no llega el AVE a Castellón (enero de 2018).",
        credito: "Gráfico de Marcos Ripalda; fuente: Junta de Extremadura. Imagen del examen, según la copia del preparador. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ex-2018-1c-arte",
    examen: "ex-2018",
    parte: "Parte 1.A.1, opción C",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Una madre con el hijo muerto en brazos",
    apartados: [
      "Parte 1.A.1. Consta de cuatro opciones; el aspirante elige una.",
      "Opción C: comente la siguiente obra de arte."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ex-2018-1c-arte-1.jpg",
        ancho: 775,
        alto: 1090,
        alt: "Una mujer con manto verde sostiene sobre su regazo el cuerpo de un hombre muerto; detrás, ruinas y pequeñas figuras",
        solucion: "Luis de Morales, _La Piedad_, hacia 1553-1554. Catedral de Badajoz.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ex-2018-1d-historia",
    examen: "ex-2018",
    parte: "Parte 1.A.1, opción D",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "Creados iguales, y creadas",
    apartados: [
      "Parte 1.A.1. Consta de cuatro opciones; el aspirante elige una.",
      "Opción D: comente el siguiente texto histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Cuando, en el desarrollo de la historia, un sector de la humanidad se ve obligado a asumir una posición diferente de la que hasta entonces ha ocupado, pero justificada por las leyes de la naturaleza y del entorno que Dios le ha entregado, el respeto merecido por las opiniones humanas exige que se declaren las causas que impulsan hacia tal empresa.",
          "Mantenemos que estas verdades son evidentes: que todos los hombres y mujeres son creados iguales; que están dotados por el Creador de ciertos derechos inalienables, entre los que figuran la vida, la libertad y el empeño de la felicidad; que para asegurar estos derechos son establecidos los gobiernos, cuyos justos poderes derivan del consentimiento de los gobernados. Siempre que una forma de gobierno atente contra esos fines, el derecho de los que sufren por ello consiste en negarle su lealtad y reclamar la formación de uno nuevo, cuyas bases se asienten en los principios mencionados y cuyos poderes se organicen de la manera que les parezca más adecuada para su seguridad y felicidad.",
          "La prudencia impondrá, ciertamente, que los gobiernos largamente establecidos no debieran ser sustituidos por motivos intrascendentes y pasajeros, y consecuentemente, la experiencia ha mostrado que el ser humano está más dispuesto a sufrir, cuando los males son soportables, que a corregirlos mediante la abolición de los sistemas de gobierno a los que está acostumbrado. No obstante, cuando una larga cadena de abusos y usurpaciones, que invariablemente persiguen el mismo objetivo, muestra la intención de someter a la humanidad a un despotismo absoluto, el deber de ésta consiste en derribar semejante gobierno y prepararse a defender su seguridad futura. Tal ha sido la paciente tolerancia de las mujeres respecto a este gobierno y tal es ahora la necesidad que las empuja a exigir la igualdad a que tienen derecho.",
          "La historia de la humanidad es la historia de las repetidas vejaciones y usurpaciones perpetradas por el hombre contra la mujer, con el objetivo directo de establecer una tiranía absoluta sobre ella. Para demostrarlo vamos a presentarle estos hechos al ingenuo mundo»."
        ],
        solucion: "Declaración de Seneca Falls, 1848."
      }
    ]
  },
  {
    id: "ex-2018-2a-historia",
    examen: "ex-2018",
    parte: "Parte 1.A.2, ejercicio A",
    disciplina: "Historia",
    titulo: "Una guerra sin frente claro",
    apartados: [
      "Parte 1.A.2. Realice los tres ejercicios.",
      "A. Comente el siguiente mapa histórico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ex-2018-2a-historia-1.jpg",
        ancho: 667,
        alto: 1093,
        alt: "Mapa de Indochina con Vietnam dividido, bases militares, ataques aéreos y territorios ocupados",
        solucion: "Guerra de Vietnam.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ex-2018-2b-arte",
    examen: "ex-2018",
    parte: "Parte 1.A.2, ejercicio B",
    disciplina: "Historia del Arte",
    titulo: "Un cuerpo con agujeros",
    apartados: [
      "Parte 1.A.2. Realice los tres ejercicios.",
      "B. Comente esta obra de arte."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ex-2018-2b-arte-1.jpg",
        ancho: 1000,
        alto: 725,
        alt: "Figura reclinada de piedra, de formas redondeadas y con huecos",
        solucion: "Henry Moore, _Figura reclinada_, 1938. Tate, Londres.",
        credito: "© The Henry Moore Foundation, VEGAP. Fotografía: Tate. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ex-2018-2c-geografia",
    examen: "ex-2018",
    parte: "Parte 1.A.2, ejercicio C",
    disciplina: "Geografía",
    titulo: "Mucha agua, salvo en agosto",
    apartados: [
      "Parte 1.A.2. Realice los tres ejercicios.",
      "C. Comente los siguientes gráficos y datos referidos al mismo clima."
    ],
    documentos: [
      {
        nombre: "Climograma",
        tipo: "Climograma",
        imagen: "assets/practicas/ex-2018-2c-geografia-1.jpg",
        ancho: 1100,
        alto: 644,
        alt: "Climograma con lluvias muy abundantes en invierno y casi nulas en julio y agosto",
        solucion: "Clima de montaña, de influencia oceánica, con verano seco.",
        credito: "Rehecho por OPÓgina con los datos del examen."
      },
      {
        nombre: "Tabla",
        tipo: "Datos",
        texto: "Temperatura en °C y precipitación en mm, de enero a diciembre: 2,7/225,5; 4/217,3; 6,3/164,4; 8,5/157,3; 11,8/131,4; 17,1/62,4; 20,8/16,1; 20,4/7; 16,7/74,8; 11,1/182,2; 6,1/233,5; 3,3/217,9. Temperatura media anual: 10,7 °C. Precipitaciones anuales: 1689 mm. Precipitaciones entre octubre y marzo: 1241 mm, el 73,4 %."
      }
    ]
  },
  {
    id: "mc-2018-geografia",
    examen: "mc-2018",
    parte: "Ejercicio 1 de 3",
    disciplina: "Geografía",
    titulo: "Dos mapas sin leyenda",
    apartados: [
      "1.º Comente comparativamente los siguientes documentos geográficos. Mapas 1 y 2."
    ],
    documentos: [
      {
        nombre: "Mapa 1",
        tipo: "Mapa",
        imagen: "assets/practicas/mc-2018-geografia-1.jpg",
        ancho: 1600,
        alto: 1330,
        alt: "Mapa de España sin leyenda, con círculos, bandas, flechas, puntos, rombos y triángulos",
        solucion: "Espacios industriales de España.",
        credito: "Mapa del examen redibujado por OPÓgina. También venía sin leyenda."
      }, {
        nombre: "Mapa 2",
        tipo: "Mapa",
        imagen: "assets/practicas/mc-2018-geografia-2.jpg",
        ancho: 1600,
        alto: 1330,
        alt: "Mapa de España sin leyenda, con dos grises y dos rayados",
        solucion: "Paisajes agrarios de España: oceánico, de montaña, mediterráneo de interior y mediterráneo litoral.",
        credito: "Mapa del examen redibujado por OPÓgina, con límites simplificados. También venía sin leyenda."
      }
    ]
  },
  {
    id: "mc-2018-historia",
    examen: "mc-2018",
    parte: "Ejercicio 2 de 3",
    disciplina: "Historia",
    titulo: "Un territorio, cinco mapas",
    apartados: [
      "2.º Comente el siguiente documento histórico."
    ],
    documentos: [
      {
        nombre: "Serie de mapas",
        tipo: "Mapa",
        imagen: "assets/practicas/mc-2018-historia-1.svg",
        ancho: 1760,
        alto: 1144,
        alt: "Cinco mapas del mismo territorio, de 1947 a 2011, con flechas y rótulos",
        solucion: "El conflicto entre israelíes y palestinos, de 1947 a 2011. El rótulo «entidad zionista» es propio de quienes no reconocen al Estado de Israel: conviene señalarlo al valorar la fuente.",
        credito: "Redibujado en vector por OPÓgina a partir de la imagen del examen, con sus mismos rótulos. Los límites son aproximados."
      }
    ]
  },
  {
    id: "mc-2018-arte",
    examen: "mc-2018",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Un templo pequeño y una calle mojada",
    apartados: [
      "3.º Comente en su contexto histórico y cronológico estas obras de arte. Indique autor, título y la etapa artística a la que pertenece. Establezca las influencias."
    ],
    documentos: [
      {
        nombre: "Obra 1",
        tipo: "Plano",
        imagen: "assets/practicas/mc-2018-arte-1.jpg",
        ancho: 812,
        alto: 810,
        alt: "Axonometría, sección longitudinal, planta y sección transversal de una iglesia de tres naves",
        solucion: "San Salvador de Valdediós (Asturias), consagrada en 893: arte asturiano.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        nombre: "Obra 2",
        tipo: "Pintura",
        imagen: "assets/practicas/mc-2018-arte-2.jpg",
        ancho: 1100,
        alto: 834,
        alt: "Calle ancha y mojada con adoquines, edificios iguales y personas con paraguas",
        solucion: "Gustave Caillebotte, _Calle de París, tiempo lluvioso_, 1877. Art Institute of Chicago.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "as-2018-1-historia",
    examen: "as-2018",
    parte: "Ejercicio 1 de 4",
    disciplina: "Historia",
    titulo: "Iguales de verdad",
    apartados: [
      "Realice un comentario del texto que a continuación se expone."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "El manifiesto de los iguales. ¡Pueblo de Francia! Durante quince siglos has vivido esclavo y, por lo tanto, desgraciado. Desde hace unos años apenas respiras, a la espera de la independencia, de la felicidad y de la igualdad.",
          "¡La igualdad! ¡Primer deseo de la naturaleza, primera necesidad del hombre y principal nudo de toda asociación legítima! ¡Pueblo de Francia! No has tenido más suerte que las demás naciones que vegetan en este globo infortunado. Siempre y en todas partes, la pobre especie humana, entregada a antropófagos más o menos hábiles, ha servido de juguete a todas las ambiciones y de pasto a todas las tiranías. Siempre y en todas partes se ha adormecido a los hombres con bellas palabras; nunca, en ninguna parte, han obtenido la cosa junto con la palabra. Desde tiempo inmemorial se nos repite con hipocresía: “Los hombres son iguales”; y desde tiempo inmemorial la más envilecedora y monstruosa desigualdad pesa con insolencia sobre el género humano.",
          "Desde que hay sociedades civiles, la igualdad, el más hermoso atributo del hombre, se reconoce sin discusión, pero no ha podido realizarse ni una sola vez: no ha sido más que una bella y estéril ficción de la ley. Hoy, cuando se reclama con voz más fuerte, nos responden: “¡Callad, miserables! La igualdad de hecho es solo una quimera; conformaos con la igualdad condicional: todos sois iguales ante la ley. Canalla, ¿qué más quieres?”. Legisladores, gobernantes, ricos propietarios, escuchad ahora vosotros.",
          "Somos todos iguales, ¿no es así? Nadie discute ese principio, porque, a menos que esté loco, nadie diría en serio que es de noche cuando es de día. Pues bien: pretendemos vivir y morir iguales, como hemos nacido. Queremos la igualdad real o la muerte; eso es lo que necesitamos. Y la tendremos, esa igualdad real, a cualquier precio. ¡Ay de quienes encontremos entre ella y nosotros! ¡Ay de quien se resista a un deseo expresado con tanta firmeza!"
        ],
        solucion: "_Manifiesto de los Iguales_, 1796, redactado por Sylvain Maréchal para la conspiración de Babeuf. El mismo pasaje que cayó, en traducción propia del francés.",
        enlaces: [["Ver la copia del preparador, página 2", "https://rafaelmontes.net/?descargar_pdf=14018"]]
      }
    ]
  },
  {
    id: "as-2018-2-geografia",
    examen: "as-2018",
    parte: "Ejercicio 2 de 4",
    disciplina: "Geografía",
    titulo: "Casas iguales, iglesia al fondo",
    apartados: [
      "Analice y comente el siguiente ejercicio de Geografía."
    ],
    documentos: [
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/as-2018-2-geografia-1.jpg",
        ancho: 914,
        alto: 610,
        alt: "Viviendas blancas con tejados rojos, todas parecidas, y una iglesia de piedra en un valle verde",
        solucion: "Poblado minero de Bustiello, Mieres (Asturias), construido por la Sociedad Hullera Española entre finales del siglo XIX y comienzos del XX.",
        credito: "Imagen tomada del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "as-2018-4-arte",
    examen: "as-2018",
    parte: "Ejercicio 4 de 4",
    disciplina: "Historia del Arte",
    titulo: "Un emperador sin adornos",
    apartados: [
      "Comente la imagen artística."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/as-2018-4-arte-1.jpg",
        ancho: 697,
        alto: 883,
        alt: "Busto de un hombre mayor, calvo y con arrugas, vestido con un manto de pliegues",
        solucion: "Retrato del emperador Vespasiano, 69-79. Época flavia.",
        credito: "Imagen tomada del examen, según la copia del preparador. Obra en dominio público; fotografía de autoría sin indicar."
      }
    ]
  },
  {
    id: "ib-2018-m-a-historia",
    examen: "ib-2018",
    parte: "Mallorca, opción A. Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Una isla repartida en un libro",
    apartados: [
      "Realice un comentario del texto que a continuación se expone."
    ],
    documentos: [
      {
        nombre: "El texto de la copia; puede no ser el exacto",
        tipo: "Texto",
        lectura: [
          "Las hipótesis fueron bien planteadas, y abrieron caminos innovadores. El único problema era encontrar las fuentes de estudio (…) se hizo indispensable estudiar fuentes documentales «indirectas», como toda la documentación catalana más o menos cercana a la conquista. En primer lugar, las diferentes versiones del Llibre del Repartiment de Mallorca se revelaron como una fuente espléndida para el análisis socioeconómico de Mallorca. En segundo lugar, los registros del siglo XIII contenidos en el Archivo del Reino de Mallorca, sirvieron inicialmente de un buen complemento a las deficiencias y omisiones del Llibre del Repartiment de Mallorca."
        ],
        solucion: "Ricard Soto Company, _Còdex català del Llibre del repartiment de Mallorca_, 1984. Se incluye como cita, con fines docentes. El preparador avisa de que puede no ser el texto exacto.",
        enlaces: [["Leer el fragmento en la copia, página 2", "https://rafaelmontes.net/?descargar_pdf=14029"]]
      }
    ]
  },
  {
    id: "ib-2018-m-a-geografia",
    examen: "ib-2018",
    parte: "Mallorca, opción A. Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Flechas que cruzan el mundo",
    apartados: [
      "Analice y comente el siguiente ejercicio de Geografía."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ib-2018-m-a-geografia-1.jpg",
        ancho: 1391,
        alto: 742,
        alt: "Mapamundi con países receptores en rojo, zonas de salida en verde y flechas de los flujos",
        solucion: "Principales flujos migratorios a fines del siglo XX y principios del XXI.",
        credito: "Imagen de la copia del preparador, que avisa de que no es la exacta del examen; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ib-2018-m-a-arte",
    examen: "ib-2018",
    parte: "Mallorca, opción A. Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Un clavo que hace trampa",
    apartados: [
      "Análisis de la siguiente imagen."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2018-m-a-arte-1.jpg",
        ancho: 472,
        alto: 774,
        alt: "Cuadro de tonos ocres y grises con un violín y una jarra rotos en planos",
        solucion: "Georges Braque, _Violín y jarra_, 1910. Óleo sobre lienzo. Kunstmuseum, Basilea.",
        credito: "© Georges Braque, VEGAP. Imagen tomada del examen. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ib-2018-m-b-historia",
    examen: "ib-2018",
    parte: "Mallorca, opción B. Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Una guerra que no arregló nada",
    apartados: [
      "Realice un comentario del texto que a continuación se expone."
    ],
    documentos: [
      {
        nombre: "El texto de la copia; puede no ser el exacto",
        tipo: "Texto",
        lectura: [
          "La Primera Guerra Mundial fue en sí misma un traumático campo de exterminio para todos los que participaron en ella (la mitad de la población masculina de Serbia entre 18 y 55 años murió en el campo de batalla) pero no resolvió nada. Alemania (contrariamente a lo que entonces se creía mayoritariamente) no fue aplastada por la guerra ni por los acuerdos posteriores a ella: en tal caso, su ascenso hacia el dominio total de Europa alcanzado sólo veinte años más tarde hubiera resultado difícil de explicar. De hecho, debido a que Alemania no pagó sus deudas contraídas en la Primera Guerra Mundial, el coste que tuvo la victoria para los aliados superó el coste de la derrota para Alemania, que, de este modo, emergió relativamente más fuerte que en 1913. El «problema alemán» surgido en Europa con el auge de Prusia una generación antes seguía sin resolverse.",
          "Los pequeños países que emergieron del derrumbamiento de los viejos imperios territoriales en 1918 eran pobres, inestables, inseguros y estaban resentidos hacia sus vecinos. Entre ambas guerras, Europa estaba llena de Estados «revisionistas»: Rusia, Alemania, Austria, Hungría y Bulgaria, todos ellos habían sido derrotados en la Gran Guerra y esperaban a que llegara la ocasión para encontrar un resarcimiento territorial. Después de 1918 la estabilidad internacional no llegó a restaurarse, ni se recuperó el equilibrio entre las potencias: no fue más que un interludio debido al agotamiento. La violencia de la guerra no amainó, sino que se metamorfoseó en conflictos domésticos como polémicas nacionalistas, prejuicios raciales, enfrentamientos de clase y guerras civiles. En los años veinte, y especialmente en los treinta, Europa entró en una zona nebulosa a medio camino entre la vida posterior a una guerra y la amenazadora perspectiva de otra."
        ],
        solucion: "Tony Judt, _Postguerra. Una historia de Europa desde 1945_, 2005. Se incluye como cita, con fines docentes. El preparador avisa de que puede no ser el texto exacto.",
        enlaces: [["Leer el fragmento en la copia, página 5", "https://rafaelmontes.net/?descargar_pdf=14029"]]
      }
    ]
  },
  {
    id: "ib-2018-m-b-geografia",
    examen: "ib-2018",
    parte: "Mallorca, opción B. Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Una isla sin ríos",
    apartados: [
      "Analice y comente el siguiente ejercicio de Geografía."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ib-2018-m-b-geografia-1.jpg",
        ancho: 1400,
        alto: 1131,
        alt: "Mapa de Mallorca con cauces cortos en azul y manchas de agua junto a la costa norte",
        solucion: "Red hidrográfica de Mallorca: torrentes y humedales. La mancha mayor es s’Albufera.",
        credito: "Redibujado por OPÓgina a partir de la copia. Según el preparador, el mapa del examen era parecido."
      }
    ]
  },
  {
    id: "ib-2018-m-b-arte",
    examen: "ib-2018",
    parte: "Mallorca, opción B. Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "El segundo antes del golpe",
    apartados: [
      "Análisis de la siguiente imagen."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ib-2018-m-b-arte-1.jpg",
        ancho: 791,
        alto: 1250,
        alt: "Joven de mármol que gira el cuerpo y tensa una honda",
        solucion: "Gian Lorenzo Bernini, _David_, 1623-1624. Mármol. Galería Borghese, Roma.",
        credito: "La misma fotografía del examen, con más calidad; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes.",
        enlaces: [["Dónde se publicó", "https://www.vogue.com/article/hamish-bowles-bernini-borghese-rome"]]
      }
    ]
  },
  {
    id: "ib-2018-e-a-historia",
    examen: "ib-2018",
    parte: "Ibiza, opción A. Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Una carta a los obreros de todos los países",
    apartados: [
      "Realice un comentario del texto que a continuación se expone."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "¡Camaradas, proletarios y trabajadores de todos los países!",
          "Nosotros, obreros y soldados rusos, unidos en el Soviet de Diputados Obreros y Soldados de Petrogrado, les enviamos nuestros más sinceros saludos al anunciar un gran evento. Nuestra democracia rusa ha terminado con el centenario despotismo zarista. Ahora nos unimos a vuestra familia como un miembro con plenos derechos y como una fuerza formidable en la lucha por nuestra emancipación mutua. La nuestra es una gran victoria de la libertad y la democracia mundiales. El «policía de Europa» y el principal baluarte de la reacción mundial ya no existe. Está enterrado y nunca más se levantará. ¡Larga vida a la libertad! ¡Viva la solidaridad internacional del proletariado y su lucha por la victoria final!",
          "Nuestra causa aún no ha triunfado completamente. Los vestigios del viejo orden todavía no se han dispersado. Los enemigos de la Revolución Rusa están reuniendo sus fuerzas contra ella. Sin embargo, nuestras conquistas son enormes. Los pueblos de Rusia expresarán su voluntad en la Asamblea Constituyente, que se reunirá muy pronto basándose en el sufragio universal, igual, directo y secreto. Ya podemos predecir con confianza que en Rusia triunfará una república democrática.",
          "El pueblo ruso posee plena libertad política. Ahora se puede hablar con autoridad sobre la política interior y exterior del país. Apelando a todos los pueblos que han sido arruinados y destruidos en esta terrible guerra, declaramos que ha llegado el momento de luchar decididamente contra la agresión de los gobiernos de todos los países. Ha llegado el momento de que todos los pueblos resuelvan la cuestión de la guerra y la paz.",
          "Consciente de su fuerza revolucionaria, la democracia rusa declara que se opondrá por todos los medios a la política agresiva de las clases dominantes. Llama a los pueblos de Europa a que se manifiesten y actúen conjunta y decididamente para fomentar la paz.",
          "Apelamos a nuestros hermanos, a los proletarios de la coalición austro-alemana, y sobre todo al proletariado alemán. Desde el principio de la guerra estábamos convencidos de que ustedes creían que, al tomar las armas contra la autocracia rusa, defendían la cultura europea del despotismo asiático. Muchos de ustedes creyeron que esto justificaba su apoyo a la guerra. Ahora bien, esta justificación ya no existe. La Rusia democrática no puede amenazar la libertad y la civilización.",
          "Defendemos firmemente nuestra propia libertad contra toda clase de ataques reaccionarios, ya sean internos o externos. La Revolución Rusa no emprenderá la retirada ante las bayonetas de los conquistadores y no será aplastada por la fuerza militar extranjera. Los llamamos a que se liberen del yugo de su régimen semi-autocrático al igual que el pueblo ruso se sacó de encima el despotismo zarista. Deben negarse a servir como arma de invasión y violencia en manos de reyes, terratenientes y banqueros. Juntos, unidos por la amistad, pondremos fin a la terrible matanza, que deshonra a la humanidad y proyecta una sombra sobre los grandes días del nacimiento de la libertad rusa.",
          "¡Trabajadores de todos los países! Por sobre las montañas de cadáveres de nuestros hermanos, cruzando ríos de sangre inocente y de lágrimas, a través de ruinas humeantes de pueblos y aldeas y de tesoros culturales perdidos, les extendemos una mano fraterna y los convocamos a una unidad internacional renovada y fortalecida. Esto asegurará nuestras victorias futuras y la plena emancipación de la humanidad. ¡Proletarios de todos los países, uníos!"
        ],
        solucion: "Manifiesto del Sóviet de Petrogrado a los pueblos del mundo, 14 de marzo de 1917 (27 en el calendario actual). Texto de la copia, palabra por palabra.",
        enlaces: [["Ver la copia del preparador, página 8", "https://rafaelmontes.net/?descargar_pdf=14029"]]
      }
    ]
  },
  {
    id: "ib-2018-e-a-geografia",
    examen: "ib-2018",
    parte: "Ibiza, opción A. Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "La misma bahía, medio siglo después",
    apartados: [
      "Analice y comente el siguiente ejercicio de Geografía."
    ],
    documentos: [
      {
        nombre: "Fotografía aérea de 1956",
        tipo: "Fotografía aérea",
        imagen: "assets/practicas/ib-2018-e-a-geografia-1.jpg",
        ancho: 1400,
        alto: 787,
        alt: "Vista aérea en blanco y negro de una ciudad pequeña junto a una bahía, rodeada de huertas",
        solucion: "Ciudad de Ibiza en 1956-1957: núcleo amurallado, huertas de regadío y secano.",
        credito: "Vuelo americano de 1956-1957. © Instituto Geográfico Nacional, CC BY 4.0. La misma imagen del examen, con más calidad."
      },
      {
        nombre: "Fotografía aérea actual",
        tipo: "Fotografía aérea",
        imagen: "assets/practicas/ib-2018-e-a-geografia-2.jpg",
        ancho: 1400,
        alto: 787,
        alt: "La misma bahía en color, con ensanche, carreteras de ronda y puertos deportivos",
        solucion: "Ciudad de Ibiza en 2008: ensanche, puertos deportivos, dique de es Botafoc y polígonos.",
        credito: "PNOA 2008. © Instituto Geográfico Nacional, CC BY 4.0. La misma imagen del examen, con más calidad."
      },
      {
        nombre: "Gráfico de población",
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2018-e-a-geografia-3.jpg",
        ancho: 1400,
        alto: 1018,
        alt: "Dos líneas ascendentes de población, una por isla, entre 2002 y 2017",
        solucion: "Población residente en Ibiza y Formentera, 2002-2017. Fuente: INE.",
        credito: "Rehecho por OPÓgina con los datos de la copia. Según el preparador, el del examen era parecido."
      }
    ]
  },
  {
    id: "ib-2018-e-a-arte",
    examen: "ib-2018",
    parte: "Ibiza, opción A. Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "De trono a madre",
    apartados: [
      "Análisis comparativo de las siguientes imágenes."
    ],
    documentos: [
      {
        nombre: "Imagen 1",
        tipo: "Escultura",
        imagen: "assets/practicas/ib-2018-e-a-arte-1.jpg",
        ancho: 542,
        alto: 725,
        alt: "Talla de madera pintada de una Virgen sentada, rígida, con el Niño de frente sobre las rodillas",
        solucion: "_Virgen de Ger_, segunda mitad del siglo XII. Talla en madera policromada. MNAC, Barcelona.",
        credito: "Imagen tomada del examen, según la copia del preparador. Obra en dominio público; fotografía de autoría sin indicar."
      },
      {
        nombre: "Imagen 2",
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2018-e-a-arte-2.jpg",
        ancho: 490,
        alto: 725,
        alt: "Virgen vestida de azul que amamanta al Niño dentro de una hornacina gótica",
        solucion: "Rogier van der Weyden, _La Virgen con el Niño entronizada_, hacia 1433. Óleo sobre tabla. Museo Thyssen-Bornemisza, Madrid.",
        credito: "Dominio público. Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2018-e-b-historia",
    examen: "ib-2018",
    parte: "Ibiza, opción B. Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Profetas con armas y sin ellas",
    apartados: [
      "Realice un comentario del texto que a continuación se expone."
    ],
    documentos: [
      {
        nombre: "El texto de la copia; puede no ser el exacto",
        tipo: "Texto",
        lectura: [
          "Digo, pues, que en los principados completamente nuevos tropieza el príncipe con más o menos dificultades para conservar su poder, según el mérito mayor o menor del conquistador; y como el llegar de particular a príncipe supone ya virtud o fortuna, parece natural que una u otra de estas condiciones anulen muchas dificultades. Sin embargo, los que han contado menos con la fortuna conservaron más tiempo su poder. Aumenta la facilidad de conseguirlo que el príncipe esté obligado, por no tener otros Estados, a habitar en el recién adquirido (…).",
          "Los que por tales caminos llegan a ser príncipes, conquistan el principado con dificultad, pero con facilidad lo conservan. Lo primero nace en parte de los cambios y nuevas leyes que se ven precisados a establecer para fundar y afianzar su dominación. Debe tenerse en cuenta que no hay cosa más difícil de realizar, ni de más dudoso éxito, ni de mayor peligro para manejarla, que el introducir un nuevo orden político, porque el legislador tiene por enemigos a cuantos vivían bien con el régimen anterior, y sólo encuentra tímidos defensores entre los favorecidos con el nuevo, timidez producida en parte por miedo a los adversarios, a quienes son útiles las antiguas leyes, y en parte por la natural incredulidad de los hombres, que no se convencen de que una cosa nueva es buena hasta que no se lo demuestra una firme experiencia. De aquí procede que los adversarios de las innovaciones forman partido para combatirlas en ocasión propicia, y los que las defienden lo hacen flojamente; de suerte que unos y otros ponen en peligro el nuevo régimen.",
          "Preciso es, para tratar la cuestión a fondo, examinar si los innovadores lo son por propia iniciativa o tienen quien les apoye; es decir, si para ejecutar su empresa necesitan apelar a la persuasión o pueden emplear la fuerza, porque en el primer caso fracasarán siempre sin conseguir cosa alguna; pero si son independientes y pueden apelar a la fuerza, rara vez peligrarán. De esto nace que todos los profetas armados hayan triunfado, y fracasado todos los inermes.",
          "Además de las razones expuestas, el carácter de los pueblos es tan voluble, que fácilmente se les persuade de una cosa; pero difícilmente persisten en ella, conviniendo organizar el régimen de modo que, cuando no la crean, se les pueda hacer creer por fuerza (…)."
        ],
        solucion: "Nicolás Maquiavelo, _El príncipe_, 1513, capítulo VI. Texto de la copia, palabra por palabra.",
        enlaces: [["Ver la copia del preparador, página 12", "https://rafaelmontes.net/?descargar_pdf=14029"]]
      }
    ]
  },
  {
    id: "ib-2018-e-b-geografia",
    examen: "ib-2018",
    parte: "Ibiza, opción B. Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "¿Cuántos turistas son demasiados?",
    apartados: [
      "Analice y comente el siguiente ejercicio de Geografía."
    ],
    documentos: [
      {
        nombre: "El texto de la copia; el del examen era parecido",
        tipo: "Texto",
        lectura: [
          "La masificación turística aparece como uno de los principales problemas medioambientales de Baleares, al menos así lo percibe el 52,5% de los encuestados que considera excesiva la cantidad de turistas que llegan a las Islas en verano. Un porcentaje que se dispara hasta el 64,40% en Ibiza, lugar con la cifra más alta de descontento. Este es uno de los resultados obtenidos en el Ecobarómetro 2016, un estudio de opinión pública sobre distintos aspectos ambientales de las Islas Baleares, desarrollado por el Instituto Balear de Estudios Sociales (IBES), en colaboración con las empresas TIRME e HIDROBAL y la Obra Social «La Caixa», que busca convertir la opinión de la sociedad en decisiones que ayuden al progreso social y económico, bajo la perspectiva de la sostenibilidad ambiental.",
          "«Por primera vez se ha planteado el estudio desde el punto de vista confirmatorio, es decir, dábamos por hecho que existían unos problemas emergentes que ya conocíamos de oleadas anteriores y hemos querido anticiparnos», explicó Gonzalo Adán, director del IBES y máximo responsable del Ecobarómetro. «Este informe no es una descripción de lo que se piensa, sino una especie de prospectiva de los riesgos que puede tener el medio ambiente, y pretende adelantarse. Propusimos como hipótesis que la masificación turística, los problemas energéticos, de agua (derroche, baja calidad y contaminación de las aguas marítimas), pérdida de biodiversidad, incendios forestales y de reciclaje, serían probablemente los que estuvieran encima de la mesa como temas de interés después del verano y el estudio lo ha confirmado».",
          "El Ecobarómetro es un estudio de opinión pública pionero en España que analiza las diversas dimensiones de la conciencia ambiental mediante una encuesta anual dirigida a la población balear mayor de 18 años. Se lleva a cabo a través de un amplio sistema de indicadores que miden los puntos fuertes, los puntos débiles, las actitudes, conocimientos, opiniones, valores y comportamientos sobre el medio ambiente, así como su relación con la calidad de vida."
        ],
        solucion: "Artículo de Elena Soto sobre el Ecobarómetro 2016, _El Mundo_, edición de Baleares, 2016. Se incluye como cita, con fines docentes.",
        enlaces: [["Leer el artículo en la copia, página 13", "https://rafaelmontes.net/?descargar_pdf=14029"]]
      }
    ]
  },
  {
    id: "ib-2018-e-b-arte",
    examen: "ib-2018",
    parte: "Ibiza, opción B. Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Una casa horizontal y un museo en espiral",
    apartados: [
      "Análisis comparativo de las siguientes imágenes."
    ],
    documentos: [
      {
        nombre: "Imagen 1",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ib-2018-e-b-arte-1.jpg",
        ancho: 242,
        alto: 368,
        alt: "Casa de terrazas de hormigón sobre una cascada, entre árboles",
        solucion: "Frank Lloyd Wright, casa de la Cascada, 1935-1939. Mill Run, Pensilvania.",
        credito: "© Frank Lloyd Wright Foundation, VEGAP. Imagen tomada del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        nombre: "Imagen 2; puede no ser la exacta",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ib-2018-e-b-arte-2.jpg",
        ancho: 242,
        alto: 159,
        alt: "Edificio blanco con forma de espiral que se ensancha hacia arriba, en una esquina de la ciudad",
        solucion: "Frank Lloyd Wright, Museo Guggenheim, 1943-1959. Nueva York. La copia no asegura que fuera este edificio.",
        credito: "© Frank Lloyd Wright Foundation, VEGAP. Imagen tomada del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ar-2018-a1-historia",
    examen: "ar-2018",
    parte: "Apartado a, texto 1",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "Un partido sin caudillo",
    apartados: [
      "a) Análisis y comentario de uno de los siguientes documentos históricos."
    ],
    documentos: [
      {
        tipo: "Prensa",
        lectura: [
          "LA ORGANIZACIÓN DE LAS DERECHAS. EL PARTIDO SOCIAL POPULAR.",
          "— ¿Un partido sin jefe?",
          "— El partido social popular se distingue de los demás partidos, primeramente, en que no tiene caudillo. Cada uno de los que forman el Directorio han ido a él con su responsabilidad personal. Dentro de ese organismo superior nadie dispone ni quiere disponer del voto de otro y todos vienen obligados a seguir únicamente los dictados de su conciencia. El señor Ossorio se expresó sobre este punto con tanto desinterés como claridad en la sesión de clausura: «erigir a alguien en jefe hubiera sido la mayor de las torpezas. Porque así no ha sido estoy yo aquí… Nos hemos reunido en este partido hombres que procedemos de diversos campos, reuniéndonos alrededor de un ideario…»",
          "— ¿El alcance de la unión?",
          "— Nosotros, al hacer la convocatoria, no podíamos determinar, porque no teníamos autoridad para ello, quiénes habían de estar dentro y quiénes habían de quedar fuera. Llamamos a todos los que estuvieran conformes con las líneas generales del programa que había de ser base de las deliberaciones de la Asamblea.",
          "— ¿Qué quiénes han venido? Muchos más de los que podíamos esperar. Ver en el Directorio de un partido, trabajando cordialmente, a don Manuel Simó, que es a nuestro juicio la primera figura del jaimismo; a don Ricardo Oreja, el diputado tradicionalista (mellista) por Tolosa y a don Ángel Ossorio, de una alta significación en el maurismo, es una cosa insólita, jamás vista en España. A esto hay que añadir otra novedad: la presencia en el Directorio de un cultísimo obrero católico, el Presidente de la Confederación de Levante, señor Barrachina…",
          "— ¿Cambio de posición?",
          "— Todo esto cambia completamente la posición de la política española en lo que se refiere a las derechas. Hasta ahora ha sido fácil oponerse a los intereses de unión, tratando de claudicantes o de interesados a los que la predicábamos…",
          "— Era consolador oír voces de tan varios campos (sin que faltara el regionalismo catalán) unidos en perfecto acuerdo de pensamiento, admitiendo enmiendas, procurando llegar a los mayores aciertos de expresión. La fórmula relativa al regionalismo —y este es un detalle significativo— ha sido elaborada por los señores Moneva y Pradera.",
          "— ¿Unión de sectores políticos?",
          "— Pero no solo ha sido un triunfo de la Asamblea desde el punto de vista de la unión de sectores políticos hasta ahora lamentablemente separados. Tiene además la virtualidad de incorporar a una actuación política regeneradora a los hombres de acción social como Severino Aznar, como León Corral, Juan Francisco Correa, Luis Jordana, católicos independientes como Álvarez Ude, prestigios tan altos como el ilustre ingeniero don Carlos Mendoza, don Indalecio Abril, sin olvidar a los jóvenes que desde dentro de la Asociación Nacional de Propagandistas trabajan con tanto fervor bajo las inspiraciones del director de «El Debate» y uno de los cuales, el señor Fuentes Pila, forma parte también del Directorio.",
          "— Bien se comprende, pues, que esta es la más fuerte y amplia concentración de las derechas de ideas que hasta ahora ha podido formarse en España.",
          "EL NOTICIERO"
        ],
        solucion: "_El Noticiero_ (Zaragoza), sobre la fundación del Partido Social Popular, 1922."
      }
    ]
  },
  {
    id: "ar-2018-a2-historia",
    examen: "ar-2018",
    parte: "Apartado a, texto 2",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "El vientre y los miembros",
    apartados: [
      "a) Análisis y comentario de uno de los siguientes documentos históricos."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Había en la ciudad un miedo enorme, y el temor mutuo lo tenía todo en suspenso. La plebe que los suyos habían dejado atrás temía la violencia de los senadores; los senadores temían a la plebe que seguía en la ciudad, y no sabían si preferían que se quedara o que se fuera. ¿Cuánto tiempo iba a estar tranquila la multitud que se había retirado? ¿Qué pasaría si entretanto estallaba una guerra exterior? No veían más esperanza que la concordia de los ciudadanos: había que devolvérsela a la ciudad a cualquier precio.",
          "Se decidió, pues, enviar a la plebe como portavoz a Menenio Agripa, hombre elocuente y querido por ella, porque de ella procedía. Admitido en el campamento, se dice que, con aquel estilo antiguo y tosco, no hizo más que contar esto: en el tiempo en que en el hombre no estaba todo de acuerdo como ahora, sino que cada miembro tenía su propia opinión y su propio lenguaje, las demás partes se indignaron de que con su cuidado, su trabajo y su servicio se procurase todo al vientre, mientras el vientre, tranquilo en medio, no hacía sino gozar de los placeres que le daban. Conspiraron, entonces, para que las manos no llevasen el alimento a la boca, ni la boca aceptase lo que se le daba, ni los dientes masticasen lo que recibían. Con esta ira, mientras querían domar al vientre por hambre, los propios miembros y el cuerpo entero llegaron a una extrema consunción. Entonces quedó claro que tampoco el servicio del vientre era ocioso, y que alimentaba tanto como era alimentado, al devolver a todas las partes del cuerpo esta sangre de la que vivimos y tomamos fuerza, repartida por igual en las venas una vez digerida la comida. Al comparar con ello hasta qué punto la discordia interna del cuerpo se parecía a la ira de la plebe contra los senadores, doblegó los ánimos de aquellos hombres.",
          "Se empezó después a tratar de la concordia, y se convino en que la plebe tuviera sus propios magistrados, inviolables, con derecho a prestar auxilio frente a los cónsules, y que a ningún patricio le fuese lícito ocupar esa magistratura»."
        ],
        solucion: "Tito Livio, _Ab urbe condita_, II, 32-33: la secesión de la plebe, el apólogo de Menenio Agripa y los tribunos de la plebe, 494 a. C.",
        credito: "El mismo pasaje que cayó, en traducción propia."
      }
    ]
  },
  {
    id: "ar-2018-b1-geografia",
    examen: "ar-2018",
    parte: "Apartado b, documento 1",
    esOpcion: true,
    disciplina: "Geografía",
    titulo: "Cuatro ciudades en una",
    apartados: [
      "b) Análisis, comentario y resolución de uno de los siguientes documentos y problemas geográficos."
    ],
    documentos: [
      {
        tipo: "Esquema",
        imagen: "assets/practicas/ar-2018-b1-geografia-1.jpg",
        ancho: 1076,
        alto: 1100,
        alt: "Cuatro esquemas de ciudad en blanco y negro, cada uno más grande y fragmentado, con su leyenda",
        solucion: "Modelo de evolución de la ciudad latinoamericana.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ar-2018-b2-geografia",
    examen: "ar-2018",
    parte: "Apartado b, documento 2",
    esOpcion: true,
    disciplina: "Geografía",
    titulo: "Un río que cambia de sitio",
    apartados: [
      "b) Análisis, comentario y resolución de uno de los siguientes documentos y problemas geográficos."
    ],
    documentos: [
      {
        nombre: "Croquis",
        tipo: "Esquema",
        imagen: "assets/practicas/ar-2018-b2-geografia-1.jpg",
        ancho: 896,
        alto: 913,
        alt: "Croquis de un río con dos curvas muy cerradas, cauces abandonados, gravas, vegetación y un escarpe",
        solucion: "Meandros del Ebro en el galacho de Juslibol, Zaragoza.",
        credito: "Croquis redibujado por OPÓgina con las mismas formas y la misma leyenda, sin escala."
      }
    ]
  },
  {
    id: "ar-2018-c1-arte",
    examen: "ar-2018",
    parte: "Apartado c, repertorio 1",
    disciplina: "Historia del Arte",
    titulo: "Una torre y un pintor obsesionado",
    apartados: [
      "c) Análisis y comentario de una imagen y un texto relacionados con la Historia del Arte. La imagen vale siete puntos y el texto, tres."
    ],
    documentos: [
      {
        nombre: "Imagen",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ar-2018-c1-arte-1.jpg",
        ancho: 1041,
        alto: 1007,
        alt: "Sección, alzado y planta de una torre de remate redondeado",
        solucion: "Jean Nouvel y b720, torre Agbar (hoy Glòries), Barcelona, 2005.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        nombre: "Texto",
        tipo: "Texto",
        lectura: [
          "«Paolo Uccello habría sido, desde Giotto hasta hoy, el ingenio más gracioso y original del arte de la pintura si se hubiera esforzado tanto en las figuras y en los animales como se esforzó y perdió el tiempo en las cosas de la perspectiva. Aunque sean ingeniosas y bellas, quien las sigue sin medida derrocha un tiempo tras otro, fatiga su naturaleza, llena de dificultades el ingenio y muchas veces, de fértil y fácil, lo vuelve estéril y difícil»."
        ],
        solucion: "Giorgio Vasari, _Las vidas_, vida de Paolo Uccello.",
        credito: "El mismo pasaje, en traducción propia."
      }
    ]
  },
  {
    id: "ar-2018-c2-arte",
    examen: "ar-2018",
    parte: "Apartado c, repertorio 2",
    disciplina: "Historia del Arte",
    titulo: "Una carta vista desde la puerta",
    apartados: [
      "c) Análisis y comentario de una imagen y un texto relacionados con la Historia del Arte. La imagen vale siete puntos y el texto, tres."
    ],
    documentos: [
      {
        nombre: "Imagen",
        tipo: "Pintura",
        imagen: "assets/practicas/ar-2018-c2-arte-1.jpg",
        ancho: 1083,
        alto: 1250,
        alt: "Interior visto a través de una puerta: una dama con laúd recibe una carta de su criada",
        solucion: "Johannes Vermeer, _La carta de amor_, hacia 1669-1670. Rijksmuseum, Ámsterdam.",
        credito: "Dominio público, Wikimedia Commons."
      },
      {
        nombre: "Texto",
        tipo: "Texto",
        lectura: [
          "El hombre moderno ya no utiliza vestimentas históricas, sino modernas ropas, y necesita también un hogar, adecuado para él y su tiempo y equipado con todos los aparatos actuales de uso cotidiano.",
          "Un objeto es definido por su naturaleza. Con el fin de diseñarlo para funcionar correctamente —sea un recipiente, una silla o una casa— debemos, ante todo, estudiar su naturaleza; porque debe servir a su fin perfectamente, es decir, debe cumplir útilmente su función, ser duradero, económico y «bello»."
        ],
        solucion: "Walter Gropius, «Principios de la producción de la Bauhaus», 1926.",
        enlaces: [["Ver la copia del preparador, página 9", "https://rafaelmontes.net/?descargar_pdf=2963"]]
      }
    ]
  },
  {
    id: "an-2018-1a-historia",
    examen: "an-2018",
    parte: "Ejercicio práctico, 1A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Navidad del año 800",
    apartados: [
      "Analice y comente el siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Y como entonces faltaba ya entre los griegos el nombre de emperador, y tenían el imperio en manos de una mujer, pareció al propio papa León, a todos los santos padres reunidos en aquel concilio y al resto del pueblo cristiano que debían llamar emperador a Carlos, rey de los francos. Él tenía la misma Roma, donde siempre habían acostumbrado a residir los césares, y las demás sedes que poseía en Italia, en la Galia y en Germania.",
          "Puesto que Dios omnipotente había puesto todas esas sedes bajo su poder, les parecía justo que, con la ayuda de Dios y a petición de todo el pueblo cristiano, llevara también ese nombre. El rey Carlos no quiso negarse a su petición. Sometido a Dios con toda humildad, y a ruego de los sacerdotes y de todo el pueblo cristiano, el mismo día de la Natividad de nuestro Señor Jesucristo recibió el nombre de emperador, con la consagración del señor papa León»."
        ],
        solucion: "_Annales Laureshamenses_, coronación imperial de Carlomagno, Navidad de 800.",
        credito: "Traducción propia del latín."
      }
    ]
  },
  {
    id: "an-2018-1b-historia",
    examen: "an-2018",
    parte: "Ejercicio práctico, 1B. Se elige A o B",
    disciplina: "Historia",
    titulo: "Francia, fuera de todas las líneas",
    apartados: [
      "Analice y comente el siguiente documento histórico."
    ],
    documentos: [
      {
        nombre: "Mapa histórico",
        tipo: "Gráfico",
        imagen: "assets/practicas/an-2018-1b-historia-1.jpg",
        ancho: 1092,
        alto: 540,
        alt: "Mapa de Europa con Berlín, Viena, Moscú y Roma unidas por líneas; París queda fuera",
        solucion: "Los sistemas de alianzas de Bismarck, 1873-1890.",
        credito: "© Apuntes de Historia Universal. Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "an-2018-2a-geografia",
    examen: "an-2018",
    parte: "Ejercicio práctico, 2A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Tres Españas superpuestas",
    apartados: [
      "Analice y comente el siguiente documento geográfico."
    ],
    documentos: [
      {
        nombre: "Pirámide de población superpuesta",
        tipo: "Gráfico",
        imagen: "assets/practicas/an-2018-2a-geografia-1.jpg",
        ancho: 1100,
        alto: 782,
        alt: "Tres pirámides de población superpuestas, de 2016, 2031 y 2066; el tramo más ancho sube con los años",
        solucion: "Pirámides de España de 2016, 2031 y 2066, según las proyecciones del INE.",
        credito: "Gráfico rehecho por OPÓgina con los valores leídos en la copia, redondeados."
      }
    ]
  },
  {
    id: "an-2018-2b-geografia",
    examen: "an-2018",
    parte: "Ejercicio práctico, 2B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "196 milímetros en todo un año",
    apartados: [
      "Analice y comente el siguiente documento geográfico."
    ],
    documentos: [
      {
        nombre: "Climograma",
        tipo: "Gráfico",
        imagen: "assets/practicas/an-2018-2b-geografia-1.svg",
        ancho: 760,
        alto: 774,
        alt: "Climograma con lluvias muy escasas y veranos calurosos, y tabla con los datos de cada mes",
        solucion: "Climograma de Almería. Clima mediterráneo seco o semiárido.",
        credito: "Gráfico rehecho por OPÓgina con los datos del examen."
      }
    ]
  },
  {
    id: "an-2018-3a-arte",
    examen: "an-2018",
    parte: "Ejercicio práctico, 3A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Diez figuras en una caja dorada",
    apartados: [
      "Analice y comente la siguiente representación artística."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/an-2018-3a-arte-1.jpg",
        ancho: 1100,
        alto: 853,
        alt: "Varias figuras bajan de la cruz el cuerpo de Cristo mientras una mujer vestida de azul se desmaya",
        solucion: "Rogier van der Weyden, _El Descendimiento_, antes de 1443. Museo del Prado, Madrid.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "an-2018-3b-arte",
    examen: "an-2018",
    parte: "Ejercicio práctico, 3B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Manos grandes, mirada al frente",
    apartados: [
      "Analice y comente la siguiente representación artística."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/an-2018-3b-arte-1.jpg",
        ancho: 800,
        alto: 649,
        alt: "Dos mujeres y un hombre sentados de frente, con las manos muy grandes y contornos marcados",
        solucion: "Rafael Zabaleta (1907-1960), _Familia de campesinos_.",
        credito: "© Herederos de Rafael Zabaleta. Obra con derechos de autor: se incluye como cita, a baja resolución y con fin docente."
      }
    ]
  },
  {
    id: "cb-2018-a1-historia",
    examen: "cb-2018",
    parte: "Opción A, ejercicio 1 de 4",
    disciplina: "Historia",
    titulo: "Que no salga el dinero de España",
    apartados: [
      "Señale las ideas principales del texto.",
      "Identifique al autor y justifique la relevancia de su obra.",
      "Comentario: contexto histórico, con sus aspectos económicos y políticos; perspectiva teórica desde la que se analiza el fenómeno y contraste con otras teorías contemporáneas."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Valladolid, 1 de marzo de 1558",
          "«En el nombre de la Santísima Trinidad (…) la orden que da (…) para que no salgan los dineros de estos Reinos de España, antes vengan de otros a ellos, y para que bajen las cosas de los excesivos precios en que al presente están (…)",
          "Lo primero que se deroguen las leyes del Reino por las cuales están los oficiales manuales aniquilados y despreciados y se promulguen y hagan otras a favor de ellos, dándoles honra y trabajo (…)",
          "Lo primero se ha de considerar que la principal fuente del dinero del mundo es España, así por lo que en ella nace como por lo que viene de Indias. Y si se conservase en estos Reinos no podría ser menos sino que el poderosísimo Rey y señor nuestro allanase y sujetase con ello la mayor parte del universo que es de infieles, e hiciese que los otros Príncipes cristianos, no teniendo con qué le hacer la guerra, tuviesen por bien de hacer una paz perpetua con su Majestad, lo que redundaría en gran ensalzamiento de nuestra santa fe católica (…)»."
        ],
        solucion: "Luis Ortiz, _Memorial_ a Felipe II, 1558."
      }
    ]
  },
  {
    id: "cb-2018-a2-geografia",
    examen: "cb-2018",
    parte: "Opción A, ejercicio 2 de 4",
    disciplina: "Geografía",
    titulo: "Cuarenta años de dinero para el campo",
    apartados: [
      "Identifique este documento y explique su contenido.",
      "Exponga los aspectos básicos de la política europea a que hace referencia, con sus objetivos y principios rectores.",
      "Diferencie los conceptos de «agrario» y «rural» y relaciónelos con el documento.",
      "Indique cómo ha influido en el sector primario español la incorporación de nuestro país a la Comunidad Europea.",
      "A partir del mapa de tipos de regiones, señale cinco de los países más beneficiados, justifique su elección e indique su año de incorporación."
    ],
    documentos: [
      {
        nombre: "Barras apiladas",
        tipo: "Gráfico",
        imagen: "assets/practicas/cb-2018-a2-geografia-1.jpg",
        ancho: 1100,
        alto: 656,
        alt: "Barras apiladas por años, de 1980 a 2020, en las que cambian los colores dominantes",
        solucion: "Gasto de la Política Agrícola Común, 1980-2020.",
        credito: "Gráfico rehecho por OPÓgina con los valores leídos en la copia, redondeados. El mapa de Eurostat del examen se enlaza.",
        enlaces: [["Ver el mapa del examen, página 5", "https://rafaelmontes.net/?descargar_pdf=2998"]]
      }
    ]
  },
  {
    id: "cb-2018-a3a-arte",
    examen: "cb-2018",
    parte: "Opción A, ejercicio 3, documento A, de 4",
    disciplina: "Historia del Arte",
    titulo: "Una casa que flota sobre un prado",
    apartados: [
      "Identificación y cronología.",
      "Análisis de la obra.",
      "Relación con otros artistas y estilos."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/cb-2018-a3a-arte-1.jpg",
        ancho: 1091,
        alto: 721,
        alt: "Casa de una planta con paredes de vidrio, elevada sobre pilares blancos de acero en un prado",
        solucion: "Ludwig Mies van der Rohe, casa Farnsworth, Plano (Illinois), 1945-1951.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "cb-2018-a3b-arte",
    examen: "cb-2018",
    parte: "Opción A, ejercicio 3, documento B, de 4",
    disciplina: "Historia del Arte",
    titulo: "Un hombre reducido a su paso",
    apartados: [
      "Identificación y cronología.",
      "Análisis de la obra.",
      "Relación con otros artistas y estilos."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/cb-2018-a3b-arte-1.jpg",
        ancho: 631,
        alto: 1000,
        alt: "Figura humana muy alargada y delgada, de superficie rugosa, en actitud de caminar",
        solucion: "Alberto Giacometti, _Hombre que camina I_, 1960.",
        credito: "© Alberto Giacometti Estate / VEGAP. Obra con derechos de autor: se incluye como cita, a baja resolución y con fin docente."
      }
    ]
  },
  {
    id: "cb-2018-b1-historia",
    examen: "cb-2018",
    parte: "Opción B, ejercicio 1 de 4",
    disciplina: "Historia",
    titulo: "El día en que tembló Lisboa",
    apartados: [
      "¿Cuál es el tema del texto? ¿Quién es su autor? Hable todo lo que pueda de él a partir del documento.",
      "¿Qué son las «relaciones» de las que se habla en la primera línea? ¿Qué otros géneros protoperiodísticos existían? Valórelos como fuente histórica.",
      "¿Qué rasgos de la sociedad lisboeta se pueden deducir a partir del texto?",
      "¿Cómo influyó este acontecimiento en el desarrollo del pensamiento ilustrado europeo?",
      "¿A qué lugares afectó el fenómeno? ¿Qué explicaría que se citen tantos lugares y tan distantes?",
      "¿Qué importante manifiesto para la historia contemporánea de España se publicó en una de las ciudades portuguesas que se citan? ¿Quién fue su autor, qué decía y a qué dio lugar?",
      "¿De qué fuentes disponemos para conocer la población europea del siglo XVIII? Clasifíquelas y defínalas."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Según las relaciones impresas en Cádiz, Puerto de Santa María, en los Diarios extranjero, económico y en las Gacetas de París y Holanda, el día 1 de noviembre de 1755, entre nueve y diez de la mañana, estando el cielo claro y sereno y la atmósfera más caliente de lo que correspondía a la estación, empezó el terremoto en Lisboa con tanta violencia que en siete minutos derribó o abatió la mayor parte de los majestuosos edificios que eran el ornamento de aquella capital. Por ser día de Todos los Santos, la mayor parte de sus vecinos estaban en las iglesias, que padecieron más que los otros edificios, quedando con esta ocasión sepultadas muchísimas personas de ambos sexos. Además de la pérdida de tantas vidas, causada por la ruina de las casas, la de los bienes fue inmensa, porque, fuese por casualidad u obra de algún malvado, a eso de las doce del día apareció toda la ciudad en llamas, cuya violencia duró cuatro días. Las aguas del Tajo que bañan la ciudad se retiraron de la playa con ímpetu, y como en la parte más angosta tiene allí su madre una legua de ancho, al volver las aguas se echaron con tal violencia en la parte baja de la ciudad que lo anegaron y destruyeron todo hasta donde llegaron. Hasta las diez de la noche se sintieron sacudidas en la tierra, bien que menos violentas, habiéndose retirado ya todas las personas al campo, donde muchas viven todavía.",
          "En el mismo día y a la misma hora muchas villas y ciudades de Portugal padecieron mucho de este terremoto, y principalmente las de la provincia de Extremadura y del Algarbe. Santarén y muchos pueblos hasta Abrantes padecieron muchísimo, pero Setúbal más que todos, porque además del terremoto salieron de su terreno chorros de agua de extraordinaria corpulencia, tan horrendos y con tanta furia que le inundó a la altura de muchas varas. Al mismo tiempo el mar se retiró rapidísimamente de la playa, adonde habían ido a buscar amparo los vecinos atribulados con tan extraño suceso; volvió después el mar con portentosa violencia y anegó y cegó aquel riquísimo puerto con los habitantes que se habían refugiado a la playa, no habiendo edificio alguno, ni público ni privado, que resistiese a tan extraordinario ímpetu […].",
          "En las playas de Irlanda se vieron aquel mismo día muy agitadas las aguas del mar y algunos pueblos de aquella isla sintieron violentas sacudidas de tierra.",
          "En Cádiz, Puerto de Santa María, Sanlúcar, Jerez, Puerto Real, Algeciras, Ayamonte, Sevilla, Córdoba, hasta Granada y Alicante se sintió el mismo terremoto el mismo día y hora. En Sevilla hizo bastante estrago en los edificios más considerables y mató algunas personas; en muchos lugares de aquella costa quedaron sepultados muchos vivientes debajo de las olas del mar agitado con violencia […].",
          "Pero lo que es digno de reparo y causa de admiración es que se sintiesen patentemente en Suecia y Pomerania los efectos de este terremoto […]. En Pomerania las lagunas de Netzo, Mukgast, Reddelin, Libesé, distantes doce leguas de Berlín, salieron de madre con espantoso ruido entre once y doce de la mañana inundando los campos de alrededor, restituyéndose al cabo de seis horas con flujos y reflujos a sus antiguos límites»"
        ],
        solucion: "Antonio Nunes Ribeiro Sanches, sobre el terremoto de Lisboa del 1 de noviembre de 1755. Original de 1756; edición de Madrid, 1781."
      }
    ]
  },
  {
    id: "cb-2018-b2-geografia",
    examen: "cb-2018",
    parte: "Opción B, ejercicio 2 de 4",
    disciplina: "Geografía",
    titulo: "Crestas alineadas y valles paralelos",
    apartados: [
      "¿Qué tipo de relieve aparece en la imagen? ¿De dónde toma su nombre? ¿Cuáles son sus características?",
      "Explique, con dibujos, su proceso de formación.",
      "Indique en qué unidades de la península ibérica lo encontramos y qué litología predomina.",
      "¿Cuáles son los estilos tectónicos del relieve? Defínalos e indique cuál corresponde al de la imagen.",
      "¿Cuáles son los procesos predominantes en cada una de las eras que han dado lugar al relieve actual?",
      "¿Cómo influye el relieve en el clima y la vegetación de Cantabria?"
    ],
    documentos: [
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/cb-2018-b2-geografia-1.jpg",
        ancho: 1093,
        alto: 479,
        alt: "Panorámica de sierras alargadas y paralelas, con rocas en primer término y cielo nublado",
        solucion: "Relieve apalachense.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "cb-2018-b3-arte",
    examen: "cb-2018",
    parte: "Opción B, ejercicio 3, documento A, de 4",
    disciplina: "Historia del Arte",
    titulo: "Una niña aburrida en un sillón azul",
    apartados: [
      "Título, artista y cronología aproximada.",
      "Breve análisis formal: tema, técnica, línea y color, composición, volumen, perspectiva, luz y sentimiento o expresión.",
      "Estilo al que pertenece, con tres características.",
      "Influencia o relación artística con otros pintores contemporáneos."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cb-2018-b3-arte-1.jpg",
        ancho: 1100,
        alto: 736,
        alt: "Niña recostada con desgana en un sillón azul estampado, junto a un perro pequeño dormido en otro sillón",
        solucion: "Mary Cassatt, _Niña en un sillón azul_, 1878. National Gallery of Art, Washington.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "ce-2018-1a-historia",
    examen: "ce-2018",
    parte: "Ejercicio 1, texto A, de 3",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "La libertad sin garbanzos",
    apartados: [
      "Elija uno de los dos textos y realice su comentario histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«El pueblo gime en la misma servidumbre que antes, la libertad no ha penetrado en su hogar, su mísera suerte no ha cambiado en lo más mínimo, como no sea para empeorar, (…) el régimen liberal ha hecho bancarrota. ¿Y sabéis por qué? Porque esa libertad no se cuidaron más que de escribirla en la «Gaceta», creyendo que a eso se reducía todo; porque no se cuidaron de afianzarla dándole cuerpo y raíz en el cerebro y en el estómago; en el cerebro, mejorando y universalizando la instrucción, en el estómago, promoviendo una transformación honda de la agricultura, que la haga producir doble que al presente y disminuya el precio de las subsistencias, y, mediante la difusión de la propiedad territorial, elevando a los braceros a la condición de terratenientes.",
          "Se contentaron con la sombra, olvidando la verdadera sustancia de la libertad y su verdadera garantía, que se hallan en la escuela y en la despensa; y el fracaso era inevitable. No vieron que la libertad sin garbanzos no es libertad. No vieron que por encima de todas las Constituciones y de todos los derechos individuales y de todas las urnas electorales, el que tiene la llave del estómago tiene la llave de la conciencia, y, por tanto, que el que tiene el estómago dependiente de ajenas despensas no puede ir a donde quiere, no puede hacer lo que quiere, no puede pensar como quiere; no puede el día de las elecciones votar a quien quiere; no reflexionaron que el que no sabe es como el que no ve, y que el que no ve tiene que ir conducido por un lazarillo a donde el lazarillo quiere llevarle, que raras veces es a donde el ciego le conviene, que casi siempre es donde le conviene al lazarillo (…). Esto lo vieron claramente los hombres de Estado de 1873, preocupándose tanto como de la reforma política, de la reforma social cuando todavía podía ser razón de que fructificase pacífica y evolutivamente, sin los grandes trastornos y conmoción que ahora nos amenazan y que empiezan a alarmar a todos los partidos (…)»"
        ],
        solucion: "Joaquín Costa, _La cuestión social y la tierra_, 1902."
      }
    ]
  },
  {
    id: "ce-2018-1b-historia",
    examen: "ce-2018",
    parte: "Ejercicio 1, texto B, de 3",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "Muchos reinos para un solo rey",
    apartados: [
      "Elija uno de los dos textos y realice su comentario histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«… Tenga V. M. por el negocio más importante de su Monarquía, el hacerse Rey de España; quiero decir, Señor, que no se contente V. M. con ser Rey de Portugal, de Aragón, de Valencia, Conde de Barcelona sino que trabaje y piense con consejo mudado y secreto, por reducir estos reinos de que se compone España, al estilo y leyes de Castilla sin ninguna diferencia, que si V. M. lo alcanza será el Príncipe más poderoso del mundo. (…)",
          "… Conociendo que la división presente de leyes y fueros enflaquece su poder y le estorba conseguir fin tan justo y glorioso, y tan al servicio de nuestro Señor (extender la religión cristiana), y conociendo que los fueros y prerrogativas particulares que no tocan en el punto de la justicia (que ésa en todas partes es una y se ha de guardar) reciben alteración por la diversidad de los tiempos y por mayores conveniencias se alteran cada día y los mismos naturales lo pueden hacer en sus cortes, (…) se procure el remedio por los caminos que se pueda, honestando los pretextos por excusar el escándalo, aunque en negocio tan grande se pudiera atropellar por este inconveniente, asegurando el principal (…).",
          "Tres son, Señor, los caminos que a V. M. le pueden ofrecer la ocasión (…) El primero, Señor, y el más dificultoso de conseguir (pero el mejor pudiendo ser) sería que V. M. favoreciese los de aquel reino, introduciéndolos en Castilla, casándolos en ella, y los de acá, allá y con beneficios y blandura, los viniese a facilitar de tal modo, que viéndose casi naturalizados acá con esta mezcla, por la admisión a los oficios y dignidades de Castilla, se olvidasen los corazones de manera de aquellos privilegios que, por entrar a gozar de los de este reino igualmente, se pudiese disponer con negociación esta unión tan conveniente y necesaria.",
          "El segundo sería, si hallándose V. M. con alguna gruesa armada y gente desocupada, introdujese el tratar de estas materias por vía de negociación, dándose la mano aquel poder con la inteligencia y procurando que, obrando mucho la fuerza, se desconozca lo más que se pudiere, disponiendo como sucedido acaso, lo que tocare a las armas y al poder.",
          "El tercer camino, aunque no con medio tan justificado, pero el más eficaz, sería hallándose V. M. con esta fuerza que dije, ir en persona como a visitar aquel reino donde se hubiere de hacer el efecto, y hacer que se ocasione algún tumulto popular grande y con este pretexto meter la gente, y en ocasión de sosiego general y prevención de adelante, como por nueva conquista asentar y disponer las leyes en conformidad con las de Castilla y de esta misma manera irla ejecutando con los otros reinos. (…)",
          "El mayor negocio de esta monarquía, a mi ver, es el que he representado a V. M. y en qué debe V. M. estar con suma atención, sin dar a entender el fin, procurando encaminar el suceso por los medios apuntados.»"
        ],
        solucion: "Conde-duque de Olivares, Gran memorial a Felipe IV, 1624."
      }
    ]
  },
  {
    id: "ce-2018-2a-geografia",
    examen: "ce-2018",
    parte: "Ejercicio 2, opción A, de 3",
    disciplina: "Geografía",
    titulo: "África, sin un solo nombre",
    apartados: [
      "Localice en el siguiente mapa mudo de África los principales ríos y el relieve más representativo (incluidos cabos, golfos, etc.) del continente africano.",
      "También se ha de comentar la diversidad climática y la biodiversidad existente."
    ],
    documentos: [
      {
        nombre: "Mapa mudo",
        tipo: "Mapa",
        imagen: "assets/practicas/ce-2018-2a-geografia-1.jpg",
        ancho: 773,
        alto: 1091,
        alt: "Mapa de África con los colores del relieve y los ríos, sin rótulos",
        solucion: "África física.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ce-2018-2b-geografia",
    examen: "ce-2018",
    parte: "Ejercicio 2, opción B, de 3",
    disciplina: "Geografía",
    titulo: "Un río con dos crecidas",
    apartados: [
      "Comente el siguiente hidrograma."
    ],
    documentos: [
      {
        nombre: "Hidrograma",
        tipo: "Gráfico",
        imagen: "assets/practicas/ce-2018-2b-geografia-1.jpg",
        ancho: 1100,
        alto: 633,
        alt: "Gráfico de línea con los coeficientes mensuales de caudal del río Mijares en Villarreal",
        solucion: "Río Mijares en Villarreal (Castellón). Régimen pluvial mediterráneo.",
        credito: "Gráfico rehecho por OPÓgina con los datos del examen."
      }
    ]
  },
  {
    id: "ce-2018-3a-arte",
    examen: "ce-2018",
    parte: "Ejercicio 3, arquitectura, primera obra, de 3",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Muros entre dos mares",
    apartados: [
      "Elija una de las dos obras de cada arte y realice su comentario artístico."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ce-2018-3a-arte-1.jpg",
        ancho: 874,
        alto: 654,
        alt: "Baluarte de piedra de muros en talud sobre el agua, con una bandera en lo alto",
        solucion: "Murallas Reales de Ceuta, baluarte de la Bandera, siglo XVI.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ce-2018-3b-arte",
    examen: "ce-2018",
    parte: "Ejercicio 3, arquitectura, segunda obra, de 3",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Una fachada con tres órdenes",
    apartados: [
      "Elija una de las dos obras de cada arte y realice su comentario artístico."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ce-2018-3b-arte-1.jpg",
        ancho: 877,
        alto: 724,
        alt: "Fachada de tres pisos con sillares marcados, pilastras y ventanas de doble arco",
        solucion: "Leon Battista Alberti, palacio Rucellai, Florencia, hacia 1446-1451.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ce-2018-3c-arte",
    examen: "ce-2018",
    parte: "Ejercicio 3, escultura, primera obra, de 3",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Una familia en procesión",
    apartados: [
      "Elija una de las dos obras de cada arte y realice su comentario artístico."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ce-2018-3c-arte-1.jpg",
        ancho: 1089,
        alto: 726,
        alt: "Relieve de mármol con hombres, mujeres y un niño que caminan en fila, cubiertos con mantos",
        solucion: "Ara Pacis, Roma, 13-9 a. C.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ce-2018-3d-arte",
    examen: "ce-2018",
    parte: "Ejercicio 3, escultura, segunda obra, de 3",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Mármol que respira",
    apartados: [
      "Elija una de las dos obras de cada arte y realice su comentario artístico."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ce-2018-3d-arte-1.jpg",
        ancho: 1090,
        alto: 791,
        alt: "Figura femenina de mármol blanco tendida sobre un lecho, con la mano en el pecho",
        solucion: "Gian Lorenzo Bernini, _La beata Ludovica Albertoni_, 1671-1674. San Francesco a Ripa, Roma.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ce-2018-3e-arte",
    examen: "ce-2018",
    parte: "Ejercicio 3, pintura, primera obra, de 3",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "El poeta y sus herederos",
    apartados: [
      "Elija una de las dos obras de cada arte y realice su comentario artístico."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ce-2018-3e-arte-1.jpg",
        ancho: 1100,
        alto: 819,
        alt: "Un anciano sentado en un trono ante un templo recibe una corona, rodeado de decenas de personajes",
        solucion: "Jean-Auguste-Dominique Ingres, _La apoteosis de Homero_, 1827. Museo del Louvre, París.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "ml-2018-1a-historia",
    examen: "ml-2018",
    parte: "Ejercicio 1, documento A, de 3",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "Un cordón contra las ideas",
    apartados: [
      "Elija uno de los dos documentos y realice su comentario histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«El incendio de Francia va creciendo, y puede propagarse como la peste, hallando dispuesta la materia en los pueblos de la frontera. El Obispo de Urgel me escribe con temores grandes de los muchos franceses que reintroducen por aquella parte sembrando máximas de libertad que agradan a todos los hombres. De Bilbao y parte de Navarra tengo iguales noticias. La necesidad de formar un cordón contra esta peste estrecha más y más cada día, y es preciso arrimar puntos de la Raya todas las tropas disponibles. Si no hubiese bastante infantería se podrá hacer pasar la Caballería y Dragones; y en caso de necesidad se deberá echar mano de los Granaderos y Cazadores de Milicias.»"
        ],
        solucion: "Conde de Floridablanca, sobre el «cordón sanitario» frente a la Revolución francesa, 1791."
      }
    ]
  },
  {
    id: "ml-2018-1b-historia",
    examen: "ml-2018",
    parte: "Ejercicio 1, documento B, de 3",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "Un continente partido con regla",
    apartados: [
      "Elija uno de los dos documentos y realice su comentario histórico."
    ],
    documentos: [
      {
        nombre: "Mapa histórico",
        tipo: "Mapa",
        imagen: "assets/practicas/ml-2018-1b-historia-1.jpg",
        ancho: 808,
        alto: 659,
        alt: "Mapa de África dividido en colores según la potencia que dominaba cada territorio, sin leyenda",
        solucion: "El reparto de África tras la Conferencia de Berlín (1884-1885).",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ml-2018-2a-geografia",
    examen: "ml-2018",
    parte: "Ejercicio 2, opción A, de 3",
    esOpcion: true,
    disciplina: "Geografía",
    titulo: "Cuatro torres al final del paseo",
    apartados: [
      "Elija una de las dos opciones y realice el comentario geográfico."
    ],
    documentos: [
      {
        nombre: "Paisaje urbano",
        tipo: "Paisaje",
        imagen: "assets/practicas/ml-2018-2a-geografia-1.jpg",
        ancho: 1090,
        alto: 545,
        alt: "Cuatro rascacielos muy altos que sobresalen por encima de una ciudad",
        solucion: "Cuatro Torres Business Area, Madrid.",
        credito: "Imagen de la copia del preparador, que no asegura que sea la misma del examen; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ml-2018-2b-geografia",
    examen: "ml-2018",
    parte: "Ejercicio 2, opción B, de 3",
    esOpcion: true,
    disciplina: "Geografía",
    titulo: "Dos mil años en unas barras",
    apartados: [
      "Elija una de las dos opciones y realice el comentario geográfico."
    ],
    documentos: [
      {
        nombre: "Diagrama de barras",
        tipo: "Gráfico",
        imagen: "assets/practicas/ml-2018-2b-geografia-1.jpg",
        ancho: 1100,
        alto: 528,
        alt: "Diagrama de barras de la población española, casi plano durante siglos y muy creciente desde 1857",
        solucion: "Población de España, del siglo I a 2018.",
        credito: "Gráfico equivalente, hecho por OPÓgina con los datos de la copia. El del examen era también un diagrama de barras."
      }
    ]
  },
  {
    id: "ml-2018-3a-arte",
    examen: "ml-2018",
    parte: "Ejercicio 3, opción A, de 3",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Una madre mira y piensa",
    apartados: [
      "Elija una de las dos obras artísticas y realice su comentario."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ml-2018-3a-arte-1.jpg",
        ancho: 971,
        alto: 1250,
        alt: "Una mujer apoya la cabeza en la mano y mira a un bebé dormido tras un velo blanco",
        solucion: "Berthe Morisot, _La cuna_, 1872. Museo de Orsay, París.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "ml-2018-3b-arte",
    examen: "ml-2018",
    parte: "Ejercicio 3, opción B, de 3",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Dos guerreros salidos del mar",
    apartados: [
      "Elija una de las dos obras artísticas y realice su comentario."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ml-2018-3b-arte-1.jpg",
        ancho: 866,
        alto: 673,
        alt: "Dos estatuas de bronce de hombres desnudos y barbados, de pie, con una pierna adelantada",
        solucion: "Bronces de Riace, hacia 460-430 a. C. Museo Archeologico Nazionale, Regio de Calabria.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ct-2018-1a-historia",
    examen: "ct-2018",
    parte: "Opción 1, parte A, cuestión 1",
    disciplina: "Historia",
    titulo: "Mundos gobernados por mujeres",
    apartados: [
      "Haga un comentario del fragmento. Analice la elaboración de utopías y distopías de mujeres y su influencia real sobre la vida de las mujeres, desde la Edad Media hasta la actualidad.",
      "Comente cómo la historia de las mujeres, la teoría de los géneros o el pensamiento feminista las han convertido en sujetos históricos. Puede añadir los hitos del movimiento feminista."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Desde el siglo XV, las mujeres han protagonizado utopías y distopías, en este último caso muy marcadas por una maternidad que suele convertirse en trágico instrumento de sumisión.",
          "En nuestra infancia crecemos rodeadas de cuentos y narraciones, y en general nos gusta que nos cuenten historias. Muchas nos criamos anhelando ser Cenicientas o Blancanieves, sin darnos cuenta de que, en realidad, nos estaban contando el cuento de la criada. La distopía feminista homónima de Margaret Atwood es un texto de ciencia ficción, y lo interesante de este género no realista es que puede resultar subversivo porque propone sociedades alternativas a la nuestra, mostrando que otro mundo es posible o reflejando la verdadera naturaleza del nuestro. Cuando por la noche nos contaban historias, siempre había una amenaza que nos hacía reprimir nuestros instintos y asumir los códigos de conducta normativos. Nos decían que vendría el lobo, o el hombre del saco, y pasábamos las noches aterradas pensando que podrían aparecer en cualquier momento. _El cuento de la criada_ es una fábula distópica que retrata la opresión de la mujer en la sociedad patriarcal a partir de la fabulación de una dictadura en la que se han suprimido los derechos de las mujeres. Una historia en la que se puede asustar a las niñas diciéndoles: «Pórtate bien o vendrá la tía Lydia», «Pórtate bien o te haremos llegar a Gilead», ya que el lobo y el hombre del saco se han quedado anticuados ante la violencia y la crueldad del sistema socioeconómico que plantea Atwood.",
          "Cuando pensamos en la utopía nos viene a la cabeza la idea de un mundo mejor. Durante el Renacimiento, los avances técnicos en navegación permitieron descubrir un nuevo mundo, y América despertó la imaginación de quienes vieron la oportunidad de crear mundos posibles en los que empezar de cero. _Utopía_ (1516), de Tomás Moro, instaura un género —el utópico ensayístico y literario— a través del cual los pensadores proyectan sociedades deseables donde se ponen en práctica sistemas alternativos de gobierno, y en las que habitualmente aparece el desarrollo científico como uno de los pilares de los proyectos de renovación social. Otras utopías clásicas serían _La ciudad del Sol_ (1623), de Tommaso Campanella, o _La Nueva Atlántida_ (1672), de Francis Bacon. Siempre nos han contado los mismos cuentos utópicos, con narradores similares y con un imaginario sociopolítico parecido. Pero ¿no ha habido otros relatos? La respuesta es sí: los cuentos de las utópicas. Sin ir más lejos, la científica británica Margaret Cavendish publicaba su utopía, _The Description of a New World, Called The Blazing-World_ (1666), en la misma época que Campanella y Francis Bacon, protagonizada por una mujer que llegaba a un lugar más allá del polo norte donde distintos seres de naturaleza maravillosa vivían en una armoniosa civilización poblada por animales antropomórficos que se mostraban críticos ante el androcentrismo y el antropocentrismo.",
          "Pero la primera historia a la que tendríamos que remontarnos surgió de la pluma de una intelectual que vivió a caballo entre los siglos XIV y XV: Christine de Pizan. Rodeada de libros y ganándose la vida como escritora, mantenía a su familia y pensaba en un mundo en el que no hubiera tenido que ser testigo de la «_querelle des femmes_» (debate académico en defensa de las capacidades intelectuales de las mujeres). Desde su habitación decidió reclamar un país propio, y escribió _La ciudad de las damas_ (1405), donde imaginó un mundo gobernado y habitado por mujeres que reclamaban su derecho a la igualdad, estableciendo una genealogía de mujeres ilustres y pensadoras que pudieran servir de modelo para las generaciones futuras.",
          "Los espacios simbólicos y políticos exclusivamente femeninos se conocen como ginotopías, y con _La ciudad de las damas_ se inauguraba una tradición literaria que cobraría una gran relevancia durante el sufragismo de la primera ola de feminismos en el siglo XIX. Un ejemplo de esta corriente es la novela _Mizora: a prophecy_ (1880), de Mary E. Bradley Lane, en la que, tras la desaparición de los hombres, la reproducción de la especie por partenogénesis (creación de embriones a partir de la división de las células sexuales femeninas sin necesidad de los gametos masculinos) permite a las mujeres perpetuarse en una sociedad tecnológicamente muy avanzada. (…)",
          "_El cuento de la criada_ de Atwood es una distopía feminista publicada en el contexto de la segunda ola de feminismos. Tras la consolidación (en algunos países) del sufragio femenino, las nuevas luchas se centraron en cuestiones relacionadas con los derechos laborales, la sexualidad y la reproducción. Las narrativas utópicas y distópicas comparten una misma visión crítica del mundo contemporáneo, pero la diferencia entre las dos modalidades radica en que los textos distópicos no dejan lugar para la esperanza, la fe en la ciencia, la tecnología, el progreso o la sociedad: nos muestran mundos no deseables.",
          "El británico John Stuart Mill fue el primero que utilizó públicamente la palabra «distopía», el 12 de marzo de 1868, en la Cámara de los Comunes, aunque como género literario se popularizó bastantes años más tarde. Las dos guerras mundiales, el nazismo y el comunismo estalinista propiciaron la aparición de las distopías clásicas _Nosotros_ (1921), de Yevgueni Zamiatin; _Un mundo feliz_ (1932), de Aldous Huxley; _1984_ (1949), de George Orwell, y _Fahrenheit 451_ (1953), de Ray Bradbury. (…) Cuando los momentos históricos actuales parecen distopías, la ciencia ficción se convierte en literatura realista, y las noticias de actualidad parecen propias de la ficción especulativa. La mayoría de los relatos utópicos escritos por mujeres muestran sociedades avanzadas tecnológicamente y preocupadas por el medio ambiente, se vive en paz y existen modelos alternativos de familia. Las niñas a las que contamos el cuento de las utópicas crecerán en un mundo muy distinto de Gilead: de eso podemos estar seguras (en todos los sentidos del término)."
        ],
        original: [
          "Des del segle XV, les dones han protagonitzat utopies i distopies, en aquest darrer cas molt marcades per una maternitat que acostuma a convertir-se en tràgic instrument de submissió.",
          "En la nostra infància creixem envoltades de rondalles i narracions, i en general ens agrada que ens expliquin contes. Moltes ens vam criar anhelant ser Ventafocs o Blancaneus, sense adonar-nos que, en realitat, ens estaven explicant el conte de la serventa. L’homònima distopia feminista de Margaret Atwood és un text de ciència-ficció, i el que és interessant d’aquest gènere no realista és que pot resultar subversiu perquè proposa societats alternatives a la nostra, tot mostrant que un altre món és possible o reflectint la veritable naturalesa del nostre. Quan a la nit ens explicaven històries, sempre hi havia una amenaça que ens feia reprimir els nostres instints i assumir els codis de conducta normatius. Ens deien que vindria el llop, o l’home del sac, i passàvem les nits aterrides pensant que podrien aparèixer en qualsevol moment. El conte de la serventa és una faula distòpica que retrata l’opressió de la dona en la societat patriarcal a partir de la fabulació d’una dictadura en la qual s’han suprimit els drets de les dones. Una història en la qual es pot espantar les nenes tot dient-los: «Porta’t bé o vindrà la tia Lydia», «Porta’t bé o et farem arribar a Gilead», ja que el llop i l’home del sac han quedat desfasats davant de la violència i la crueltat del sistema socioeconòmic que planteja Atwood.",
          "Quan pensem en la utopia ens ve al cap la idea d’un món millor. Durant el Renaixement els avenços tècnics en navegació van permetre descobrir un nou món, i Amèrica va despertar la imaginació d’aquells que van veure l’oportunitat de crear mons possibles en els quals començar de zero. Utopia (1516), de Thomas More, instaura un gènere —l’utòpic assagístic i literari—, a través del qual els pensadors projecten societats desitjables on es posen en pràctica sistemes alternatius de govern, i en els quals habitualment apareix el desenvolupament científic com un dels pilars dels projectes de renovació social. Altres utopies clàssiques serien La ciutat del Sol (1623), de Tommaso Campanella, o La Nova Atlàntida (1672), de Francis Bacon. Sempre ens han explicat els mateixos contes utòpics, amb narradors similars i amb un imaginari sociopolític semblant. Però, no hi ha hagut altres relats? La resposta és sí: els contes de les utòpiques. Sense anar més lluny, la científica britànica Margaret Cavendish publicava la seva utopia, The Description of a New World, Called The Blazing-World (1666), en la mateixa època que ho feien Campanella i Francis Bacon, protagonitzada per una dona que arribava a un lloc més enllà del pol Nord on diferents éssers de naturalesa meravellosa habitaven en una harmoniosa civilització poblada per animals antropomòrfics que es mostraven crítics davant l’androcentrisme i l’antropocentrisme.",
          "Però la primera història a la qual ens hauríem de remuntar va sorgir de la ploma d’una intel·lectual que va viure a cavall entre els segles XIV i XV: Christine de Pisan. Envoltada de llibres i guanyant-se la vida com a escriptora, mantenia la seva família i pensava en un món en el qual no hagués hagut de ser testimoni de la «querelle des femmes» (debat acadèmic en defensa de les capacitats intel·lectuals de les dones). Des de la seva habitació va decidir reclamar un país propi, i va escriure La ciutat de les dames (1405), on va imaginar un món governat i habitat per dones que reclamaven el seu dret a la igualtat, tot establint una genealogia de dones il·lustres i pensadores que poguessin servir de model per a les futures generacions.",
          "Els espais simbòlics i polítics exclusivament femenins es coneixen com ginotopies, i amb La ciutat de les dames s’inaugurava una tradició literària que agafaria una gran rellevància durant el sufragisme de la primera onada de feminismes al segle XIX. Un exemple d’aquest corrent és la novel·la Mizora: a prophecy (1880), de Mary E. Bradley Lane, en la qual, després de la desaparició dels homes, la reproducció de l’espècie per partenogènesi (creació d’embrions a partir de la divisió de les cèl·lules sexuals femenines sense necessitat dels gàmetes masculins) permet a les dones perpetuar-se en una societat tecnològicament molt avançada. (…)",
          "El conte de la serventa d’Atwood és una distopia feminista publicada en el context de la segona onada de feminismes. Després de la consolidació (en alguns països) del sufragi femení, les noves lluites es van centrar en qüestions relacionades amb els drets laborals, la sexualitat i la reproducció. Les narratives utòpiques i distòpiques comparteixen una mateixa visió crítica del món contemporani, però la diferència entre les dues modalitats rau en el fet que els textos distòpics no deixen lloc per a l’esperança, la fe en la ciència, la tecnologia, el progrés o la societat: ens mostren mons no desitjables.",
          "El britànic John Stuart Mill va ser el primer que va utilitzar públicament la paraula distopia, el 12 de març de 1868, a la Cambra dels Comuns, encara que com a gènere literari es va popularitzar diversos anys més tard. Les dues guerres mundials, el nazisme i el comunisme estalinista van propiciar l’aparició de les distopies clàssiques Nosaltres (1921) de Ievgueni Zamiatin, Un món feliç (1932) d’Aldous Huxley, 1984 (1949) de George Orwell, i Fahrenheit 451 (1953) de Ray Bradbury. (…) Quan els moments històrics actuals semblen distopies, la ciència-ficció es converteix en literatura realista, i les notícies d’actualitat semblen pròpies de la ficció especulativa. La majoria dels relats utòpics escrits per dones mostren societats avançades tecnològicament i preocupades pel medi ambient, es viu en pau i existeixen models alternatius de família. Les nenes a les quals els expliquem el conte de les utòpiques creixeran en un món molt diferent de Gilead: d’això en podem estar segures (en tots els sentits del terme)."
        ],
        solucion: "Teresa López-Pellisa, «Dones, entre l’ideal i l’indesitjable», _El País_, edición de Cataluña, 14 de marzo de 2018. En el examen iba en catalán; traducción de OPÓgina.",
        enlaces: [["Ver la copia del preparador, páginas 3 y 4", "https://rafaelmontes.net/?descargar_pdf=2877"]]
      }
    ]
  },
  {
    id: "ct-2018-1b-arte",
    examen: "ct-2018",
    parte: "Opción 1, parte A, cuestión 2",
    disciplina: "Historia del Arte",
    titulo: "Una ciudad levantada con libros",
    apartados: [
      "Haga un comentario iconográfico e iconológico de la miniatura de «Le Livre de la Cité des Dames»."
    ],
    documentos: [
      {
        nombre: "Miniatura",
        tipo: "Pintura",
        imagen: "assets/practicas/ct-2018-1b-arte-1.jpg",
        ancho: 1100,
        alto: 723,
        alt: "A la izquierda, tres damas coronadas hablan con una mujer ante un escritorio; a la derecha, dos mujeres levantan un muro",
        solucion: "Christine de Pizan, _La ciudad de las damas_, 1405: Cristina recibe a la Razón, la Rectitud y la Justicia, y levanta con ellas la ciudad.",
        credito: "La misma escena, de otro manuscrito de la obra: Maestro de la Cité des Dames, dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "ct-2018-2a-geografia",
    examen: "ct-2018",
    parte: "Opción 2, parte A, cuestión 1",
    disciplina: "Geografía",
    titulo: "Una guerra que empieza por el acero",
    apartados: [
      "Haga un comentario del fragmento del artículo y de la infografía. Analice la situación del comercio mundial, Bretton Woods, la creación de la OMC en 1995, la globalización y sus consecuencias, el impacto de China y la India, los principales bloques geoeconómicos y problemas como la pobreza, la sostenibilidad y el papel de conferencias como la de Doha."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Donald Trump ambiciona acelerar la demolición del equilibrio de los intercambios internacionales pese a los riesgos para la economía global.",
          "Donald Trump quiere ganar. A lo largo de toda su carrera, como empresario primero, como famoso después y como político en la última etapa de su vida, el presidente de Estados Unidos ha mantenido una constante obsesión por la victoria. «Vamos a ganar tanto que os vais a cansar de ganar», dijo durante su campaña electoral. Tras más de un año de mandato, y con las elecciones legislativas de noviembre a la vista (donde se renuevan la Cámara de Representantes y un tercio del Senado), Trump necesita victorias que hagan olvidar las turbulencias pasadas y los escándalos presentes, y ha decidido buscarlas en el comercio internacional, destrozando en el proceso tres cuartos de siglo de políticas multilaterales. «Las guerras comerciales son algo bueno, y se pueden ganar», publicó en un tuit el pasado día 2. Y aunque los riesgos a la larga sean altísimos, los incentivos a corto plazo son atractivos. No es un buen augurio que las figuras más reacias a una guerra comercial dentro de la Casa Blanca hayan dimitido o hayan sido defenestradas del Gabinete. Pero con Trump al mando, nunca se pueden saber del todo los motivos de sus acciones.",
          "El jueves 8, con base en una ley de 1962 que permite tasar las importaciones si suponen «un riesgo para la seguridad nacional», Trump firmaba un aumento de los aranceles al acero y al aluminio de un 25 % y un 10 %, respectivamente. Solo unos días más tarde, Trump recurría a otra ley de hace décadas (esta, de 1950, en plena paranoia anticomunista) para vetar la compra del fabricante de semiconductores y equipos de comunicación Qualcomm por la singapurense Broadcom, una operación de casi 100.000 millones de euros que pretende crear una de las mayores tecnológicas del mundo. En enero, ya había anunciado la implantación de aranceles para las placas solares y las lavadoras, un gesto orientado directamente hacia China.",
          "Aunque desde la época de Franklin D. Roosevelt los demócratas siempre han sido más proteccionistas que los republicanos, los anteriores Gobiernos conservadores no les han hecho ascos a los aranceles. Ronald Reagan forzó a 18 países (entre ellos España) a firmar «acuerdos voluntarios de contención» en las exportaciones de acero a EE. UU. Quince años más tarde, George W. Bush gravó durante 21 meses al acero importado de la Unión Europea y Japón con hasta un 30 %. Pero para Laura Baughman, presidenta de The Trade Partnership, esta vez la situación es distinta. «Ni Bush ni Reagan eran librecambistas, ni mucho menos», considera. «Pero este presidente está mucho menos convencido de que el comercio internacional funciona para los estadounidenses. Quiere hacer las cosas a su manera y de forma más brusca». «Desde la II Guerra Mundial Estados Unidos ha apostado por una política multilateral», señala Xavier Mena, de ESADE. «Pero Trump es unilateral; si eso, bilateral».",
          "Trump tampoco va a contracorriente del resto del planeta. «A raíz de la crisis financiera, la economía mundial ha experimentado una ola de proteccionismo, especialmente en el caso del acero», apunta Christopher Dembik, macroeconomista jefe de Saxo Bank. «Si miramos solo el año 2017, se han implementado más de 400 nuevas medidas proteccionistas en el mundo». «Trump ha matado a la Organización Mundial del Comercio (OMC), pero no se ha muerto sola», apuntó en su blog Robert Alden, del Consejo de Relaciones Exteriores (CFR, en sus siglas en inglés). «Llevaba mucho tiempo agonizando. China, en particular, nunca aceptó sus normas».",
          "Este frenazo en el libre cambio ya venía incluso antes de la crisis, con el fracaso en 2006 de la ronda de Doha, la primera gran negociación de libre comercio bajo el paraguas de la OMC. La Gran Recesión solo ha servido para que, en muchos países desarrollados, el justificado escepticismo sobre el libre comercio se haya tornado en abierta hostilidad. Hasta el propio director general de la organización, el brasileño Roberto Azevedo, tuvo que salir a defender la utilidad de la OMC tras la última cumbre fallida, el pasado diciembre en Buenos Aires: «El sistema no es perfecto, pero es el mejor que tenemos», recordó. «Todos lo lamentaremos si un día lo perdemos».",
          "La elección del acero como coartada de una guerra comercial tiene sentido, porque el valor del producto es mucho más simbólico que económico. «¡Si no tienes acero, no tienes un país!», gritaba Trump en mayúsculas desde su cuenta de Twitter al anunciar las primeras medidas arancelarias. La Comunidad Europea del Carbón y del Acero fue el germen de lo que hoy es la Unión Europea. Mientras, en Estados Unidos, la decadencia de las tradicionales regiones industriales del centro y este del país se simboliza con la expresión _rust belt_, el cinturón del óxido. «El acero y el aluminio son insignificantes respecto al conjunto de la economía global», señalaba Ahmed a _The Guardian_. «Sin embargo, siguen siendo una munición muy útil desde el punto de vista de una retórica sobrecargada».",
          "La reacción de los otros dos leviatanes del comercio global a la ofensiva de Trump fue opuesta en la retórica pero similar en la práctica. «Nosotros también podemos ser estúpidos y hacer estupideces», señaló el presidente de la Comisión Europea, Jean-Claude Juncker, en una cena de gala en Hamburgo tras las primeras noticias de la medida. «Tendríamos que imponer aranceles a las motos Harley-Davidson, a los vaqueros, al bourbon». «Las experiencias y lecciones del pasado nos demuestran que las guerras comerciales nunca han sido una solución correcta», declaró el ministro chino de Exteriores, Wang Yi, en una rueda de prensa el mismo día 8. «Si se da el caso, China se verá obligada a tomar acciones justas y necesarias».",
          "Mientras, los países más pequeños se defienden como pueden. Los socios de EE. UU. en el TLCAN, Canadá y México (ambos entre los mayores exportadores de acero), han obtenido de Trump garantías de que sus productos estarán, por ahora, exentos del arancel. Australia ya ha anunciado un acuerdo con Estados Unidos para obtener el mismo tratamiento. Brasil, por su parte, ha avisado de que acudirá a la OMC."
        ],
        solucion: "Thiago Ferrer Morini, «Tambores de acero para una guerra comercial», _El País_, Negocios, 17 de marzo de 2018. La infografía del examen, sobre la producción mundial de acero y el peso de China, está en la copia. El ministro chino era Wang Yi, no «Wang Li».",
        enlaces: [["Ver la copia del preparador, páginas 8 a 10", "https://rafaelmontes.net/?descargar_pdf=2877"]]
      }
    ]
  },
  {
    id: "ct-2018-2b-arte",
    examen: "ct-2018",
    parte: "Opción 2, parte A, cuestión 2",
    disciplina: "Historia del Arte",
    titulo: "Un cuadro sin centro",
    apartados: [
      "Haga un comentario iconográfico e iconológico de la obra «No. 5, 1948», de Jackson Pollock."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ct-2018-2b-arte-1.jpg",
        ancho: 1000,
        alto: 588,
        alt: "Superficie cubierta por completo de hilos y manchas de pintura marrón, gris, blanca y amarilla",
        solucion: "Jackson Pollock, _No. 5, 1948_. Colección particular.",
        credito: "© Pollock-Krasner Foundation / VEGAP. Obra con derechos de autor: se incluye como cita, a baja resolución y con fin docente."
      }
    ]
  },
  {
    id: "ga-2017-a1-historia",
    examen: "ga-2017",
    parte: "Ejercicio práctico, a.1",
    disciplina: "Historia",
    titulo: "Cuatro mil mujeres contra una máquina",
    apartados: [
      "Análisis y comentario del siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«O luns 7 do actual houbo un pronunciamento de mulleres na fábrica da Palloza desta cidade (A Coruña).",
          "Parece que no canto dos cigarros que antes se facían nesta fábrica, están agora ensaiando a construción doutros de diferente feitura e (…) crearon un taller de pitos cunha máquina para picar o tabaco. Como ambas operacións son novas, non se prestan nin acomodan a elas as cigarreiras, porque non saben facelos, tardando tanto en elaboralos que a penas sacan a terceira parte do xornal que adoitaban (…). Alporizáronse aquelas catro mil mulleres, arremetendo contra os xefes e empregados do establecemento, destruíndo todo o tabaco (…), racharon e fixeron anacos as máquinas novas (…), tirándoas ao mar, o mesmo que os mobles, papeis, libros de caixa e efectos que atoparon nas habitacións do director»."
        ],
        solucion: "Motín de las cigarreras de A Coruña, 7 de diciembre de 1857. _El País. Diario de Pontevedra_, 13 de diciembre de 1857."
      }
    ]
  },
  {
    id: "ga-2017-a2-historia",
    examen: "ga-2017",
    parte: "Apartado a, texto 2",
    disciplina: "Historia",
    titulo: "Un día para pensarlo",
    apartados: [
      "Análisis y comentario de los siguientes documentos históricos."
    ],
    documentos: [
      {
        nombre: "17 de abril de 1521",
        tipo: "Texto",
        lectura: [
          "Era un hombre recio, tanto en su físico como en su actitud, con la tonsura recién arreglada, alto y fuerte, que bizqueaba ligeramente y con unos rasgos faciales que, por su movilidad, «sugerían desparpajo», según el anónimo informador español. El cardenal Aleandro, por supuesto, anotó posteriormente que, al verlo entrar, el joven emperador les dijo a los miembros de su consejo privado reunidos a su alrededor: «Ese hombre nunca hará de mí un herético».",
          "El moderador de la entrevista era el obispo de Tréveris, Johannes von Eck, un hombre de gran estatura. Primero en latín y luego en alemán, instó a Lutero a responder a las dos preguntas que se habían preparado para él. ¿Eran suyos los libros que llevaban su nombre? Y, en tal caso, ¿estaba dispuesto a retractarse de lo que estaba escrito en ellos? Tras leerse en voz alta los títulos de los libros que se le atribuían, el emperador volvió a hacer un comentario despectivo, expresando sus dudas acerca de que «ese hombre pudiera haber escrito todos esos libros».",
          "En cuanto a la primera pregunta, Lutero respondió con arrogancia, diciendo que sí, él era el autor de todos esos libros, y que aún echaba en falta otros más que él también había escrito. Por lo que respecta a la segunda pregunta, Lutero solicitó tiempo para reflexionar. Sin embargo, la ansiedad empezaba a hacer mella en él, al encontrarse enfrente del hombre por cuyas manos pasaban los destinos de dos continentes, lo que le hizo perder el control de sus rasgos faciales, que ora expresaban angustia, ora reflejaban su satisfacción por el desafío que estaba planteando.",
          "A regañadientes, puesto que Lutero ya sabía por qué había sido convocado, y por intercesión del emperador, se le concedió un día para reflexionar, recordándosele, siempre por boca de Von Eck, la responsabilidad que tenía hacia Alemania e incluso el mundo entero, dado lo extendida que estaba ya su herética doctrina."
        ],
        solucion: "Primera comparecencia de Martín Lutero ante Carlos V en la Dieta de Worms, 17 de abril de 1521, contada por un historiador actual. La copia no da el autor. Ojo: Johannes von Eck no era el obispo, sino un oficial del arzobispo de Tréveris, y no hay que confundirlo con el teólogo Johannes Eck.",
        enlaces: [["Ver la copia del preparador, página 3", "https://rafaelmontes.net/?descargar_pdf=2973"]],
        credito: "El preparador avisa de que no es el texto exacto que cayó, sino uno similar."
      },
      {
        nombre: "18 de abril de 1521",
        tipo: "Texto",
        lectura: [
          "«Si no me convencen con testimonios de las Escrituras o con una razón evidente (pues no creo ni al papa ni a los concilios por sí solos, ya que consta que han errado a menudo y se han contradicho), quedo vencido por las Escrituras que he aducido y mi conciencia está cautiva de la palabra de Dios. No puedo ni quiero retractarme de nada, porque obrar contra la conciencia no es seguro ni honrado»."
        ],
        solucion: "Respuesta de Lutero en la Dieta de Worms, 18 de abril de 1521.",
        credito: "Documento añadido por OPÓgina para completar el comentario; no consta que cayera. Traducción propia del latín."
      },
      {
        nombre: "19 de abril de 1521",
        tipo: "Texto",
        lectura: [
          "«Sabéis que desciendo de los emperadores cristianísimos de la noble nación alemana, de los Reyes Católicos de España, de los archiduques de Austria y de los duques de Borgoña, que fueron todos hasta la muerte hijos fieles de la Iglesia romana (…). Estoy decidido a mantener lo que ellos y yo mismo hemos mantenido hasta ahora, porque es seguro que un solo fraile yerra cuando su opinión va contra la de toda la cristiandad desde hace más de mil años.",
          "Por eso he resuelto emplear en ello mis reinos y señoríos, mis amigos, mi cuerpo y mi sangre, mi vida y mi alma (…). Oída la respuesta obstinada que dio ayer, os declaro que lamento haber tardado tanto en proceder contra él y su falsa doctrina. No quiero oírlo más; que vuelva con el salvoconducto que se le dio, sin predicar ni enseñar su mala doctrina al pueblo, y procederé contra él como contra un hereje notorio»."
        ],
        solucion: "Declaración de Carlos V ante los príncipes alemanes, 19 de abril de 1521.",
        credito: "Documento añadido por OPÓgina para completar el comentario; no consta que cayera. Versión propia, abreviada; se conserva en francés y circuló pronto en alemán.",
        enlaces: [
          [
            "Leer los dos discursos completos, en alemán",
            "https://germanhistorydocs.org/de/von-den-reformationen-bis-zum-dreissigjaehrigen-krieg-1500-1648/luther-und-kaiser-karl-v-auf-dem-reichstag-zu-worms-1521"
          ]
        ]
      }
    ]
  },
  {
    id: "ga-2017-b1-geografia",
    examen: "ga-2017",
    parte: "Ejercicio práctico, b.1",
    disciplina: "Geografía",
    titulo: "Cuando España volvió a hacer las maletas",
    apartados: [
      "Análisis y comentario de la gráfica."
    ],
    documentos: [
      {
        nombre: "Barras agrupadas",
        tipo: "Gráfico",
        imagen: "assets/practicas/ga-2017-b1-geografia-1.jpg",
        ancho: 1100,
        alto: 682,
        alt: "Barras de inmigración, emigración y saldo migratorio por años, con saldos negativos entre 2010 y 2015",
        solucion: "Flujo migratorio de España, 2008-2016.",
        credito: "Gráfico rehecho por OPÓgina con los valores leídos en la copia, redondeados (INE)."
      }
    ]
  },
  {
    id: "ga-2017-b2-geografia",
    examen: "ga-2017",
    parte: "Ejercicio práctico, b.2",
    disciplina: "Geografía",
    titulo: "El mapa de los bosques que habría",
    apartados: [
      "Análisis y comentario de la imagen."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2017-b2-geografia-1.jpg",
        ancho: 1500,
        alto: 657,
        alt: "Mapa de España con manchas de color según la vegetación potencial, Canarias incluida",
        solucion: "Vegetación potencial de España.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ga-2017-c1-arte",
    examen: "ga-2017",
    parte: "Ejercicio práctico, c, primera lámina",
    disciplina: "Historia del Arte",
    titulo: "Una batalla en un palmo de bronce",
    apartados: [
      "Comente la siguiente lámina de arte."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ga-2017-c1-arte-1.jpg",
        ancho: 982,
        alto: 669,
        alt: "Relieve dorado con una multitud de guerreros, un gigante caído en primer término y una ciudad al fondo",
        solucion: "Lorenzo Ghiberti, _David y Goliat_, puerta del Paraíso, Baptisterio de Florencia, 1425-1452.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ga-2017-c2-arte",
    examen: "ga-2017",
    parte: "Ejercicio práctico, c, segunda lámina",
    disciplina: "Historia del Arte",
    titulo: "Tres colores enchufados",
    apartados: [
      "Comente la siguiente lámina de arte."
    ],
    documentos: [
      {
        nombre: "Instalación",
        tipo: "Escultura",
        imagen: "assets/practicas/ga-2017-c2-arte-1.jpg",
        ancho: 322,
        alto: 500,
        alt: "Tubos fluorescentes en un rincón que tiñen las paredes de azul, blanco y rojo",
        solucion: "Dan Flavin, obra sin título dedicada al segundo centenario de la Revolución francesa, 1989.",
        credito: "© Dan Flavin / VEGAP. Obra con derechos de autor: se incluye como cita, a baja resolución y con fin docente."
      }
    ]
  },
  {
    id: "ga-2016-a1-historia",
    examen: "ga-2016",
    parte: "Ejercicio práctico, a.1",
    disciplina: "Historia",
    titulo: "El rey contesta y no promete",
    apartados: [
      "Análisis y comentario del siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«1. Primeiramente, a los primeros capítulos que hablaban de obedecer y cumplir lo que debéis y estáis obligados a nuestro real servicio y a vuestra fidelidad en no consentir ni permitir que en ese reino haya alborotos ni escándalos (…) todo ello me ha parecido a mí muy bien y hecho como de vosotros de vuestra grande y antigua fidelidad. Yo siempre lo confié y así os ruego y encargo mucho como yo de vosotros lo espero. (…)",
          "2. Cuanto a lo que suplicáis que ese reino tenga voz y voto en las Cortes y que no haya de estar por lo que fuere otorgado por la ciudad de Zamora (…), como ahora no se han de hacer Cortes y mi ida a esos reinos será breve, yo os ruego que en esto por ahora no sufráis para que en esto no se haga mudanza, que yendo yo allá, veré y proveeré lo que toca al bien de ese reino como es razón y él lo merece. (…)",
          "4. A lo que suplicáis que la especiería que se trajese de aquí en adelante de las islas descubiertas se descargue en la ciudad de La Coruña, y que allí haya Casa de Contratación como la hay en Sevilla de la Contratación de las Indias, hasta ahora no he determinado lo que será más conveniente hacerse en esto por ser nueva (…).",
          "9. Cuanto a lo que suplicáis que hay mucha falta de armas en ese reino, mando que se lleven de Flandes cuatro o cinco mil coseletes y picas para repartirlos en ese reino. (…)",
          "10. A lo que suplicáis de la licencia para traer pan a ese reino, porque habría necesidad de ello, (…) por la presente os mando enviar una cédula mía para que puedan traer de Andalucía a ese reino dos mil “cahízes” de pan»."
        ],
        solucion: "Carlos I, respuesta a las peticiones de la Asamblea de Melide, 1521."
      }
    ]
  },
  {
    id: "ga-2016-a2-historia",
    examen: "ga-2016",
    parte: "Ejercicio práctico, a.2",
    disciplina: "Historia",
    titulo: "Trece días alrededor de una isla",
    apartados: [
      "Análisis y comentario del siguiente mapa."
    ],
    documentos: [
      {
        nombre: "Mapa histórico",
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2016-a2-historia-1.jpg",
        ancho: 1090,
        alto: 867,
        alt: "Mapa de Cuba y Florida con bases, misiles, barcos y un arco de bloqueo naval",
        solucion: "La crisis de los misiles de Cuba, octubre de 1962.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ga-2016-b1-geografia",
    examen: "ga-2016",
    parte: "Ejercicio práctico, b.1",
    disciplina: "Geografía",
    titulo: "De un millón a casi cien",
    apartados: [
      "Análisis y comentario de la gráfica."
    ],
    documentos: [
      {
        nombre: "Gráfico de líneas",
        tipo: "Gráfico",
        imagen: "assets/practicas/ga-2016-b1-geografia-1.jpg",
        ancho: 1100,
        alto: 792,
        alt: "Dos líneas ascendentes, de visitantes y de ingresos por turismo, de 1955 a 2012",
        solucion: "Turismo en España, 1955-2012.",
        credito: "Gráfico rehecho por OPÓgina con los datos del examen. Fuente: INE."
      }
    ]
  },
  {
    id: "ga-2016-b2-geografia",
    examen: "ga-2016",
    parte: "Ejercicio práctico, b.2",
    disciplina: "Geografía",
    titulo: "Un zócalo roto en bloques",
    apartados: [
      "Análisis y comentario de la imagen, identificando las principales formas de relieve."
    ],
    documentos: [
      {
        nombre: "Corte topográfico y geológico",
        tipo: "Gráfico",
        imagen: "assets/practicas/ga-2016-b2-geografia-1.jpg",
        ancho: 1100,
        alto: 460,
        alt: "Perfil del relieve gallego de noroeste a sureste, con bloques levantados y hundidos separados por fallas",
        solucion: "Corte del macizo galaico, de noroeste a sureste.",
        credito: "Corte redibujado por OPÓgina a partir de la copia, con los mismos rótulos."
      }
    ]
  },
  {
    id: "ga-2016-c-arte",
    examen: "ga-2016",
    parte: "Ejercicio práctico, c",
    disciplina: "Historia del Arte",
    titulo: "Dos fachadas separadas por 450 años",
    apartados: [
      "Compare, identifique y comente estas dos láminas de arte."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ga-2016-c-arte-1.jpg",
        ancho: 1090,
        alto: 776,
        alt: "Fachada de iglesia de mármol blanco y verde, con frontón y grandes volutas a los lados",
        solucion: "Leon Battista Alberti, fachada de Santa Maria Novella, Florencia, terminada en 1470.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ga-2016-c-arte-2.jpg",
        ancho: 1069,
        alto: 743,
        alt: "Casa blanca de volúmenes cúbicos, con grandes ventanales y cubierta plana, entre árboles",
        solucion: "Walter Gropius, casa del director de la Bauhaus, Dessau, 1925-1926.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "an-2016-1a-historia",
    examen: "an-2016",
    parte: "Primer ejercicio, 1A. Se elige A o B",
    disciplina: "Historia",
    titulo: "«El Gobierno es beligerante»",
    apartados: [
      "Analice y comente el siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«La República se hará respetar, y si no se hace respetar se hará temer… el enemigo persiste, el enemigo sigue con sus ataques, con sus violencias, incomodando, molestando, agriando la República. La táctica de la simple defensa no basta. Es más eficaz para aquellos que representan el impulso que vosotros representáis, hombres del Frente Popular, la táctica del ataque a fondo. Digo que se ha terminado de tener contemplaciones con los enemigos abiertos ni siquiera con los enemigos enmascarados de la República (¡Muy bien!); yo os digo que allí donde el enemigo se presente, si es enemigo declarado y a faz descubierta, iremos a aplastarle y en aquellos sitios en donde el enemigo está como embozado, metido en los últimos rincones del organismo propio de la República, torpedeando constantemente su labor, haciendo que ésta fracase, poniendo bastones en la rueda del carro triunfal de la República, ¡ah!, iremos también a aplastarle, a desenmascararle y a ponerle en su sitio. […]",
          "Me refiero al problema del fascismo, que todos sabemos lo que propone. En cuanto a esto, el Gobierno no admite ni siquiera duda de cuál es su posición. Yo decía, Sres. Diputados, hace unas semanas, ocupando el puesto de Ministro de Gobernación, que no estaba en aquel cargo dispuesto a tolerar una guerra civil en España. Lo reitero ahora; pero digo que cuando se trata de fascismo, cuando se trata de implantar en España un sistema que va contra la República democrática y contra todas aquellas conquistas que hemos realizado en compañía del proletariado, ¡ah!, yo no sé permanecer al margen de esas luchas y os manifiesto, señores del Frente Popular, que contra el fascismo el Gobierno es beligerante. (¡Muy bien!)»"
        ],
        solucion: "Santiago Casares Quiroga, declaración ministerial ante las Cortes, 19 de mayo de 1936."
      }
    ]
  },
  {
    id: "an-2016-1b-historia",
    examen: "an-2016",
    parte: "Primer ejercicio, 1B. Se elige A o B",
    disciplina: "Historia",
    titulo: "Un imperio cortado en porciones",
    apartados: [
      "Analice y comente el siguiente documento histórico."
    ],
    documentos: [
      {
        nombre: "Mapa histórico",
        tipo: "Mapa",
        imagen: "assets/practicas/an-2016-1b-historia-1.jpg",
        ancho: 836,
        alto: 548,
        alt: "Mapa del Imperio romano dividido en cuatro zonas de color y en diócesis",
        solucion: "El Imperio romano tras la reforma administrativa de Diocleciano (284-305).",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "an-2016-2a-geografia",
    examen: "an-2016",
    parte: "Segundo ejercicio, 2A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Rojo en los trópicos, rosa en el interior",
    apartados: [
      "Analice y comente el siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/an-2016-2a-geografia-1.jpg",
        ancho: 1019,
        alto: 486,
        alt: "Mapa del mundo con los desiertos cálidos en rojo y los fríos en rosa",
        solucion: "Climas desérticos cálido (BWh) y frío (BWk) de la clasificación de Köppen.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "an-2016-2b-geografia",
    examen: "an-2016",
    parte: "Segundo ejercicio, 2B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Pocas fincas y mucha tierra",
    apartados: [
      "Analice y comente el siguiente documento geográfico."
    ],
    documentos: [
      {
        nombre: "Barras agrupadas",
        tipo: "Gráfico",
        imagen: "assets/practicas/an-2016-2b-geografia-1.jpg",
        ancho: 1100,
        alto: 1027,
        alt: "Dos gráficos de barras por tamaño de las explotaciones: superficie ocupada y número",
        solucion: "Tamaño y número de las explotaciones agrarias en España, 1962-2013.",
        credito: "Gráfico rehecho por OPÓgina con los datos del examen. Fuente: INE."
      }
    ]
  },
  {
    id: "an-2016-3a-arte",
    examen: "an-2016",
    parte: "Tercer ejercicio, 3A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Un panteón que mira a la plaza",
    apartados: [
      "Analice y comente la siguiente representación artística."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/an-2016-3a-arte-1.jpg",
        ancho: 709,
        alto: 873,
        alt: "Fachada renacentista de piedra con portada en arco de triunfo y dos torres cilíndricas a los lados",
        solucion: "Andrés de Vandelvira, Sacra Capilla del Salvador, Úbeda (Jaén), consagrada en 1559.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "an-2016-3b-arte",
    examen: "an-2016",
    parte: "Tercer ejercicio, 3B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Un entierro bajo un telón de oro",
    apartados: [
      "Analice y comente la siguiente representación artística."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/an-2016-3b-arte-1.jpg",
        ancho: 648,
        alto: 877,
        alt: "Grupo de figuras policromadas que depositan el cuerpo de Cristo en un sepulcro, con un paisaje al fondo",
        solucion: "Pedro Roldán, _Entierro de Cristo_, retablo mayor del Hospital de la Caridad, Sevilla, 1670-1673.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "as-2016-1-historia",
    examen: "as-2016",
    parte: "Ejercicio 1 de 4",
    disciplina: "Historia",
    titulo: "Una promesa con letra pequeña",
    apartados: [
      "Realice un comentario del texto que a continuación se expone."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«24 de octubre de 1915.",
          "He recibido con mucho placer su carta del 29 de _shawwal_ de 1333, y sus muestras de amistad y sinceridad me han dado la mayor satisfacción. Lamento que mi última carta le diera la impresión de que yo miraba con frialdad y vacilación la cuestión de los límites y las fronteras. No era así, pero me pareció que no había llegado aún el momento de tratarla de manera concluyente.",
          "Sin embargo, por su última carta he comprendido que considera esta cuestión de importancia vital y urgente. Por eso no he perdido tiempo en informar de su contenido al Gobierno de Gran Bretaña, y con gran placer le comunico en su nombre la siguiente declaración, que estoy seguro de que recibirá con satisfacción.",
          "Los dos distritos de Mersina y Alejandreta y las partes de Siria situadas al oeste de los distritos de Damasco, Homs, Hama y Alepo no puede decirse que sean puramente árabes, y deben quedar excluidos de los límites pedidos. Con esta modificación, y sin perjuicio de nuestros tratados vigentes con jefes árabes, aceptamos esos límites.",
          "En cuanto a las regiones comprendidas en esas fronteras en las que Gran Bretaña es libre de actuar sin detrimento de los intereses de su aliada, Francia, estoy autorizado, en nombre del Gobierno de Gran Bretaña, a dar las siguientes garantías y a responder así a su carta:",
          "Con sujeción a las modificaciones anteriores, Gran Bretaña está dispuesta a reconocer y apoyar la independencia de los árabes en todas las regiones comprendidas en los límites pedidos por el jerife de La Meca.",
          "Gran Bretaña garantizará los Santos Lugares contra toda agresión exterior y reconocerá su inviolabilidad.",
          "Cuando la situación lo permita, Gran Bretaña dará su consejo a los árabes y los ayudará a establecer las formas de gobierno que parezcan más adecuadas en esos distintos territorios.",
          "Por otra parte, se entiende que los árabes han decidido buscar únicamente el consejo y la guía de Gran Bretaña, y que serán británicos los consejeros y funcionarios europeos que hagan falta para formar una administración sólida.",
          "Respecto a los _vilayatos_ de Bagdad y Basora, los árabes reconocerán que la posición y los intereses establecidos de Gran Bretaña exigen disposiciones administrativas especiales, para proteger esos territorios de la agresión extranjera, promover el bienestar de la población local y salvaguardar nuestros intereses económicos mutuos.",
          "Estoy convencido de que esta declaración le asegurará, sin sombra de duda, la simpatía de Gran Bretaña hacia las aspiraciones de sus amigos los árabes, y de que dará lugar a una alianza firme y duradera, cuyos resultados inmediatos serán la expulsión de los turcos de los países árabes y la liberación de los pueblos árabes del yugo turco, que tantos años ha pesado sobre ellos.",
          "En esta carta me he limitado a las cuestiones más vitales e importantes. Si en sus cartas hay otros asuntos que he omitido, podremos tratarlos en una fecha conveniente, más adelante.",
          "He sabido con gran alivio y satisfacción que la Santa Alfombra y las ofrendas que la acompañan han llegado bien y que, gracias a la claridad de sus instrucciones y a la excelencia de sus preparativos, se desembarcaron sin tropiezos, a pesar de los peligros y dificultades de esta triste guerra. ¡Que Dios traiga pronto una paz duradera y la libertad a todos los pueblos!",
          "Le envío esta carta por mano de su noble y fiel mensajero, el jeque Muhammad ibn Arif ibn Uraifan, que le informará de otros asuntos de interés, pero de menor importancia, que no he mencionado en ella».",
          "Sir Henry McMahon"
        ],
        solucion: "Carta de Henry McMahon a Husayn, jerife de La Meca, 24 de octubre de 1915.",
        credito: "La carta completa que cayó, en traducción propia del inglés."
      }
    ]
  },
  {
    id: "as-2016-2-geografia",
    examen: "as-2016",
    parte: "Ejercicio 2 de 4",
    disciplina: "Geografía",
    titulo: "¿Quién se bebe el agua?",
    apartados: [
      "Analice y comente el siguiente ejercicio de geografía."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/as-2016-2-geografia-1.svg",
        ancho: 1829,
        alto: 1261,
        alt: "Mapa de España por cuencas en cuatro tonos de amarillo, con círculos divididos por usos del agua",
        solucion: "Demanda total de agua en España por cuencas y usos, 2001. Es un mapa de coropletas con círculos proporcionales.",
        credito: "Redibujado en vector por OPÓgina a partir del original: Atlas Nacional de España, Instituto Geográfico Nacional, CC BY 4.0. Los sectores están medidos sobre la imagen."
      }
    ]
  },
  {
    id: "as-2016-3-arte",
    examen: "as-2016",
    parte: "Ejercicio 3 de 4",
    disciplina: "Historia del Arte",
    titulo: "El primer pecado, junto a un arco",
    apartados: [
      "Comente la imagen artística."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/as-2016-3-arte-1.jpg",
        ancho: 1079,
        alto: 469,
        alt: "Pintura mural en un arco: a la izquierda, una figura con nimbo toca a un hombre desnudo; a la derecha, un hombre y una mujer junto a un árbol con una serpiente",
        solucion: "Pinturas de la ermita de la Vera Cruz de Maderuelo (Segovia), siglo XII: creación de Adán y pecado original. Museo del Prado, Madrid.",
        credito: "Fotografía tomada de Facebook, sin autoría indicada. Se incluye como cita, con fines docentes."
      }
    ]
  },
  {
    id: "as-2016-4-historia",
    examen: "as-2016",
    parte: "Ejercicio 4 de 4",
    disciplina: "Historia",
    titulo: "Un gobierno sentado en un salón",
    apartados: [
      "Comente la fotografía."
    ],
    documentos: [
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/as-2016-4-historia-1.jpg",
        ancho: 680,
        alto: 451,
        alt: "Fotografía en blanco y negro de diez hombres en un salón con azulejos, casi todos sentados en semicírculo",
        solucion: "Consejo Soberano de Asturias y León, 1937.",
        credito: "Fotografía difundida por Adrián Barbón en Facebook, sin autoría indicada. Se incluye como cita, con fines docentes."
      }
    ]
  },
  {
    id: "ce-2016-3a-arte",
    examen: "ce-2016",
    parte: "Ejercicio 3 de 3, primera obra",
    disciplina: "Historia del Arte",
    titulo: "Una cara hecha de flores",
    apartados: [
      "Comente las siguientes obras de arte."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ce-2016-3a-arte-1.jpg",
        ancho: 937,
        alto: 1250,
        alt: "Perfil de un busto humano formado por completo con flores y hojas",
        solucion: "Giuseppe Arcimboldo, _La primavera_, 1573. Museo del Louvre, París.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "ce-2016-3b-arte",
    examen: "ce-2016",
    parte: "Ejercicio 3 de 3, segunda obra",
    disciplina: "Historia del Arte",
    titulo: "La puerta escondida dentro de la muralla",
    apartados: [
      "Comente las siguientes obras de arte."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ce-2016-3b-arte-1.jpg",
        ancho: 960,
        alto: 540,
        alt: "Arco de herradura de piedra, con restos de pintura roja, y un vano iluminado al fondo",
        solucion: "Puerta califal de Ceuta, siglo X.",
        credito: "Fotografía: Ceuta al Día. Se incluye como cita, con fines docentes.",
        enlaces: [["Ver la fotografía en su página", "https://www.ceutaldia.com/ocio/cultura/turismo-celebra-dia-ceuta-plazas-barco-turistico-visitas-patrimonio-gratis/20170813145559165131.html"]]
      }
    ]
  },
  {
    id: "ce-2016-3c-arte",
    examen: "ce-2016",
    parte: "Ejercicio 3 de 3, tercera obra",
    disciplina: "Historia del Arte",
    titulo: "Un reptil guarda la escalera",
    apartados: [
      "Comente las siguientes obras de arte."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ce-2016-3c-arte-1.jpg",
        ancho: 1089,
        alto: 813,
        alt: "Escultura de un reptil cubierto de trozos de cerámica de colores, junto a una escalera de piedra",
        solucion: "Antoni Gaudí, dragón de la escalinata del parque Güell, Barcelona, 1900-1914.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ml-2016-1-historia",
    examen: "ml-2016",
    parte: "Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "El telegrama que empezó una guerra",
    apartados: [
      "Realice un comentario del texto que a continuación se expone."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Al canciller federal, conde Bismarck.",
          "Su Majestad el Rey me escribe:",
          "«M. Benedetti me interceptó en el paseo a fin de exigirme, insistiendo en forma inoportuna, que yo le autorizara a telegrafiar de inmediato a París, que me comprometería, de ahora en adelante, a abstenerme de dar mi aprobación para que se renueve la candidatura de los Hohenzollern. Rehusé hacer esto, la última vez con cierta severidad, informándole que no sería posible ni correcto asumir tales obligaciones (para siempre jamás). Naturalmente, le informé que no había recibido ninguna noticia aún y, ya que él había sido informado antes que yo por la vía de París y Madrid, él podía fácilmente entender por qué mi gobierno estaba otra vez fuera de la discusión.",
          "Desde entonces, Su Majestad ha recibido noticias del príncipe (padre del candidato Hohenzollern al trono español). Su Majestad ya había informado al conde Benedetti que estaba esperando este mensaje; mas, en vista de la exigencia arriba mencionada y en consonancia con el consejo del conde Eulenburg y mío, decidió no recibir de nuevo al enviado francés, sino informarle a través de un ayudante, que Su Majestad había recibido, ahora, confirmación de las noticias que Benedetti ya había recibido de París y que él no tenía nada más que decir al embajador.",
          "Su Majestad deja a juicio de Su Excelencia comunicar o no, de manera inmediata, a nuestros embajadores y a la prensa, la nueva exigencia de Benedetti y el rechazo de la misma»."
        ],
        solucion: "Telegrama de Ems, 13 de julio de 1870."
      }
    ]
  },
  {
    id: "ml-2016-2-geografia",
    examen: "ml-2016",
    parte: "Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Cinco letras para todo el planeta",
    apartados: [
      "Analice el siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ml-2016-2-geografia-1.jpg",
        ancho: 1092,
        alto: 571,
        alt: "Mapa del mundo coloreado según las zonas climáticas, con una leyenda de letras",
        solucion: "Climas del mundo según la clasificación de Köppen.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ml-2016-3-arte",
    examen: "ml-2016",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Una fábrica con aire de templo",
    apartados: [
      "Comente la imagen de arte."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ml-2016-3-arte-1.jpg",
        ancho: 1100,
        alto: 808,
        alt: "Gran nave industrial con frontón poligonal, ventanal enorme y pilares de acero a la vista en el lateral",
        solucion: "Peter Behrens, fábrica de turbinas de la AEG, Berlín, 1909.",
        credito: "Doris Antony, CC BY-SA 3.0, Wikimedia Commons."
      }
    ]
  },
  {
    id: "cb-2016-a-historia",
    examen: "cb-2016",
    parte: "Bloque A, ejercicio 1",
    disciplina: "Historia",
    titulo: "Los que no querían elegir bando",
    apartados: [
      "A partir del análisis del texto, establezca: ¿cuáles fueron los objetivos de la Conferencia de Bandung?; identifique a los líderes de la iniciativa; ¿cuáles fueron las posiciones de los países participantes y su continuidad en conferencias posteriores?",
      "A partir de sus conocimientos: explique la expresión «Tercer Mundo»; caracterice los rasgos comunes de esos países; señale cuándo y por qué pierde vigencia el término."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«La Conferencia Afroasiática ha examinado la situación de Asia y África y ha discutido los medios mediante los cuales los pueblos de los referidos continentes pueden realizar la más completa colaboración económica, cultural y política.",
          "La Conferencia Afroasiática ha reconocido la urgencia de promover el desarrollo económico en los continentes asiático y africano. Se ha manifestado un deseo general de favorecer la cooperación económica entre los países participantes sobre la base del recíproco interés y del respeto por la soberanía nacional. […] La Conferencia Afroasiática ha discutido los problemas de los pueblos dependientes y del colonialismo y los males derivados del sometimiento de los pueblos a la sujeción del extranjero, a su dominio y a su explotación. La Conferencia está de acuerdo en declarar que el colonialismo en todas sus manifestaciones es un mal al que debe ponerse rápidamente fin…",
          "[…] Todos los países deben cooperar particularmente por medio de las Naciones Unidas para lograr la reducción de los armamentos y la eliminación de las armas nucleares bajo control internacional eficaz. Es de esta manera como la paz internacional puede ser asegurada y la energía nuclear utilizada exclusivamente con fines pacíficos…",
          "Todas las naciones deben tener el derecho de escoger sus propios sistemas político y económico y su propio medio de vida, de conformidad con los principios y los fines de las Naciones Unidas…",
          "La Conferencia Afroasiática ha prestado seria atención al problema de la paz y la cooperación mundial. Libre de sospechas y de miedos y animados por la fe y la buena voluntad de una hacia otra, las naciones deberían de practicar la tolerancia y vivir juntos en paz de buenos vecinos…»"
        ],
        solucion: "Conferencia de Bandung, comunicado final, 24 de abril de 1955."
      }
    ]
  },
  {
    id: "cb-2016-b-geografia",
    examen: "cb-2016",
    parte: "Bloque B, ejercicio 2",
    disciplina: "Geografía",
    titulo: "El verano que no llegó",
    apartados: [
      "¿Qué son los libros de tazmías?",
      "¿A qué se denomina «el año sin verano»? ¿Qué dos causas directas influyeron en él?",
      "Adecuación de los cultivos mencionados con el clima de las regiones que se indican y en la economía de Cantabria (máximo 150 palabras)."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "(…) Ha sido preciso acudir a otras fuentes documentales indirectas cuando se ha intentado comprobar si el año sin verano tuvo alguna incidencia en España. Se ha iniciado la comprobación en tierras de Cantabria, empleando datos fenológicos y registros de carácter económico que no suelen utilizarse en estudios climatológicos del pasado (…)",
          "Es importante tener en cuenta que la región cántabra fue tierra de vino, hasta que la mejora de las comunicaciones terrestres permitió la entrada de otros caldos de mejor paladar, que llegaban de Castilla y La Rioja, compitiendo con el chacolí autóctono en calidad y precio. En las zonas de Noja, Isla, Meruelo, Argoños, Santoña, Limpias y Castro hacían chacolí para su consumo y lo mandaban en cantidad considerable a Santander. También se exportaba a México y a Cuba, donde los nostálgicos emigrantes de la tierruca pagaban el chacolí cántabro al precio de los mejores vinos de Burdeos. Las actas del Cabildo de Santander de 6 de noviembre de 1816 dejaron constancia del acuerdo municipal de suprimir el aforo de chacolí porque «se había perdido la cosecha». En varias actas sucesivas de aquel año se da noticia de la escasísima recolección de maíz y otros productos agrícolas.",
          "De las distintas fuentes indirectas utilizadas, se han preferido las de carácter fenológico y económico, consiguiendo información valiosa en los libros de tazmías. Hecho un estudio comparativo entre las tazmías de los años 1815, 1816 y 1817 en cuarenta localidades cántabras, se puede asegurar, sin ninguna duda, que Cantabria el año 1816 no disfrutó de su habitual verano confortable. Mucho frío, poco sol y excesivas lluvias contribuyeron a reducir las cosechas a cotas de miseria y retrasar su recolección hasta noviembre, ya bien entrado el otoño (…)"
        ],
        solucion: "Carmen Gonzalo de Andrés, _Revista del Aficionado a la Meteorología_, 5, noviembre de 2002. 1816: erupción del Tambora (1815) y mínimo de actividad solar. El enunciado decía «el año sin invierno», por error: es el año sin verano.",
        enlaces: [["Ver la copia del examen, página 10", "https://www.elfaradio.com/wp-content/uploads/2017/12/Examen-oposiciones-geograf%C3%ADa-e-historia-Cantabria-2016.pdf"]]
      }
    ]
  },
  {
    id: "cb-2016-c1-arte",
    examen: "cb-2016",
    parte: "Bloque C, ejercicio 3, documento A",
    disciplina: "Historia del Arte",
    titulo: "Una mujer, una vela y una pulga",
    apartados: [
      "Título, autor y cronología aproximada.",
      "Breve análisis formal: tema, técnica, línea y color, composición, volumen, perspectiva, luz y sentimiento o expresión.",
      "Contexto histórico, estilo y relevancia actual (en un máximo de 150 palabras)."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cb-2016-c1-arte-1.jpg",
        ancho: 947,
        alto: 1250,
        alt: "Mujer sentada a la luz de una vela, con la camisa abierta, que aprieta algo entre los dedos",
        solucion: "Georges de La Tour, _La mujer de la pulga_, hacia 1638. Musée Lorrain, Nancy.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "cb-2016-c2-arte",
    examen: "cb-2016",
    parte: "Bloque C, ejercicio 3, documento B",
    disciplina: "Historia del Arte",
    titulo: "Un héroe que no parece un héroe",
    apartados: [
      "Título, autor y cronología aproximada.",
      "Análisis formal: tipo, tema, material, técnica, localización, composición, movimiento y fidelidad al objeto representado.",
      "Contexto histórico, estilo y relevancia actual (en un máximo de 150 palabras)."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/cb-2016-c2-arte-1b.jpg",
        ancho: 808,
        alto: 295,
        alt: "Detalle de un grupo de figuras de bronce: cuatro hombres de medio cuerpo; uno se inclina y levanta la mano",
        solucion: "Auguste Rodin, _Los burgueses de Calais_, 1884-1895.",
        credito: "La misma fotografía y el mismo recorte que cayeron. Luna04, «Calais statue bourgeois.jpg», CC BY-SA 3.0, Wikimedia Commons, recortada."
      }
    ]
  },
  {
    id: "cb-2016-d-historia",
    examen: "cb-2016",
    parte: "Bloque D",
    disciplina: "Historia",
    titulo: "Un santo anuncia una derrota",
    apartados: [
      "¿Qué acontecimiento histórico se anuncia en el texto?",
      "Indique la naturaleza del documento en función del género literario.",
      "Establezca el nombre del monarca que falta en la línea de puntos.",
      "Date el acontecimiento."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Aquel mismo año, en los días de Cuaresma, se le reveló también la destrucción de Cantabria. Por eso envió un mensajero y mandó que el senado estuviera reunido para el día de Pascua. Acudieron en la fecha fijada. Él contó lo que había visto y les echó en cara sus crímenes: muertes, robos, incestos, violencias y los demás vicios, y los llamó a hacer penitencia por todo ello.",
          "Todos lo escuchaban con respeto, porque lo veneraban como a uno de los discípulos de nuestro Señor Jesucristo. Pero uno, llamado Abundancio, dijo que desvariaba por la vejez. Él le anunció que lo comprobaría en su propia persona, y así lo demostró después lo ocurrido, pues murió por la espada vengadora de …………… A los demás, como no se apartaban de sus malas obras y la ira de Dios pesaba sobre ellos, los atacó también con perjurio y engaño, y se cebó en su sangre»."
        ],
        solucion: "Braulio de Zaragoza, _Vita S. Emiliani_, 33. Conquista de Cantabria por Leovigildo, 574.",
        credito: "El mismo pasaje que cayó, en traducción propia del latín.",
        enlaces: [["Leer el fragmento en la copia, página 16", "https://www.elfaradio.com/wp-content/uploads/2017/12/Examen-oposiciones-geograf%C3%ADa-e-historia-Cantabria-2016.pdf"]]
      }
    ]
  },
  {
    id: "cb-2016-e-historia",
    examen: "cb-2016",
    parte: "Bloque E",
    disciplina: "Historia",
    titulo: "Diez fechas sin red",
    apartados: [
      "Asigne la cronología (año) correspondiente a los acontecimientos históricos."
    ],
    documentos: [
      {
        nombre: "Lista de acontecimientos",
        tipo: "Texto",
        texto: "Batalla de Sedán. Paz de Augsburgo. Fin de la guerra del Peloponeso. Tratado de Verdún. Conferencia de Bandung. Creación de la Mesta. Publicación de «El espíritu de las leyes», de Montesquieu. Llegada de los romanos a la península ibérica. La URSS declara la guerra a Japón en la Segunda Guerra Mundial. Motín de Esquilache.",
        solucion: "Sedán, 1870. Augsburgo, 1555. Peloponeso, 404 a. C. Verdún, 843. Bandung, 1955. Mesta, 1273. _El espíritu de las leyes_, 1748. Romanos, 218 a. C. URSS contra Japón, 1945. Esquilache, 1766."
      }
    ]
  },
  {
    id: "cb-2016-f-geografia",
    examen: "cb-2016",
    parte: "Bloque F",
    disciplina: "Geografía",
    titulo: "¿Cuándo le conviene viajar a Alicia?",
    apartados: [
      "Señale el tipo de clima según la clasificación de Köppen.",
      "Señale a cuál de las siguientes ciudades puede pertenecer el climograma: Tokio, Hong Kong, Nueva Delhi, Melbourne, Terranova, Fiyi, Manila, Orlando, Lima, Singapur, Buenos Aires, Las Vegas, Florencia, Sídney.",
      "Alicia es una profesora que suele irse de vacaciones en julio y en diciembre, y le gusta hacer senderismo. Según el climograma, ¿en qué mes le recomendaría viajar? Justifique su respuesta."
    ],
    documentos: [
      {
        nombre: "Climograma",
        tipo: "Gráfico",
        imagen: "assets/practicas/cb-2016-f-geografia-1.svg",
        ancho: 760,
        alto: 518,
        alt: "Climograma con lluvia abundante todos los meses y veranos calurosos",
        solucion: "Clima subtropical húmedo (Cfa).",
        credito: "Gráfico rehecho por OPÓgina con los datos del examen."
      }
    ]
  },
  {
    id: "cb-2016-g-arte",
    examen: "cb-2016",
    parte: "Bloque G · Metodología",
    disciplina: "Historia del Arte",
    titulo: "Un arquitecto que enseña preguntando",
    apartados: [
      "¿Con qué nombre se conoce al tipo de método básico para trabajar el conocimiento que está utilizando Le Corbusier en el texto?",
      "¿En qué se basa el método anterior?",
      "¿Qué requiere por parte del profesor el método anterior? Cite, en la explicación, algunos métodos de enseñanza-aprendizaje de las Ciencias Sociales que tienen como marco teórico de referencia el método anterior."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Me esforzaría en inculcar en mis alumnos el sentido agudo del control, del libre albedrío, del «¿cómo?» y del «¿por qué?». Al joven estudiante le pregunto: «¿Cómo haces una puerta? ¿De qué tamaño? ¿Dónde la haces? ¿Cómo es una ventana? Pero, a propósito, ¿para qué sirve una ventana? ¿Sabes en realidad por qué se hacen ventanas? Si lo sabes, dímelo. Si lo sabes, explícame por qué se hacen ventanas curvadas, cuadradas, rectangulares… Quiero razones para esto».",
          "Y añadiría: «Atiende bien, ¿tenemos necesidad de ventanas hoy? ¿En qué lugar de la habitación abrirías una puerta? ¿Por qué allí es mejor que en otro lugar? ¡Ah! ¿Parece que tienes varias soluciones, y cada una de ellas da una sensación arquitectónica diferente? ¡Ah!, ¿te das cuenta, pues, de que estas varias soluciones son el fundamento mismo de la arquitectura?»."
        ],
        solucion: "Le Corbusier, «Si tuviese que enseñar arquitectura», en _Précisions_, 1930. El examen lo cita por Pilar Benejam, _¿Qué educación queremos?_, Barcelona, Octaedro, 2015.",
        credito: "© Fondation Le Corbusier. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "cn-2016-1-geografia",
    examen: "cn-2016",
    parte: "Supuesto 1 de 3. Se elige uno",
    disciplina: "Geografía",
    titulo: "Las islas, de la costa a la cumbre",
    apartados: [
      "Para ello, el/la docente diseñará un aprendizaje basado en proyectos que incluya tareas que vinculen entre sí todos los elementos que integran el medio natural canario, muestren los principales paisajes naturales de las islas y contribuyan a la valoración del patrimonio natural y el medio ambiente.",
      "La labor, que se desarrollará en seis sesiones de aula, relaciona varios criterios de evaluación e incide en un dominio de las técnicas de trabajo geográfico, con la finalidad de que los alumnos/as logren una visión integrada del medio natural canario, su diversidad y el dominio básico de estas técnicas.",
      "El desarrollo propuesto, además, debe tener su aplicación en una salida de campo que abarque espacios naturales protegidos ubicados en las zonas de medianías y cumbre, en la cual se materialicen y evalúen los contenidos trabajados previamente en el aula."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Un/a docente se plantea la necesidad de fomentar estrategias conducentes a relacionar contenidos diversos con objeto de que el alumnado mejore en la adquisición del logro competencial. El grupo de referencia se sitúa en un centro de las medianías o del interior insular, con un nivel cultural medio y económico medio-bajo, con familias con poca participación en la dinámica del centro. Consta de 24 alumnos y alumnas que presentan unos ritmos de aprendizaje diferentes y debe atender a un discente diagnosticado de TDAH."
        ],
        solucion: "Supuesto didáctico: paisajes naturales de Canarias."
      }
    ]
  },
  {
    id: "cn-2016-2-geografia",
    examen: "cn-2016",
    parte: "Supuesto 2 de 3. Se elige uno",
    disciplina: "Geografía",
    titulo: "Una mañana en el casco antiguo",
    apartados: [
      "Basado en este contexto, diseñe, planifique y desarrolle una actividad complementaria interdisciplinar enmarcada en el proyecto final de una de las unidades didácticas que se están desarrollando durante el segundo trimestre. Se trata de una visita al casco histórico de una población localizada en un núcleo con relevancia cultural y artística, en el que se desarrollan todos los elementos que caracterizan un espacio urbano y sus fases de desarrollo.",
      "La actividad debe partir de los contenidos de la unidad, que deben ser mencionados en forma de organizador previo o sintetizados, y estos se deben concretar en la actividad.",
      "Asimismo, el proyecto final de la unidad didáctica debe ser explicado, así como su potencialidad para la construcción de aprendizajes significativos en el desarrollo de unidades posteriores."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Nuestro centro es un IES localizado en la zona de medianías del sur de la isla. Es de línea uno, con alumnos procedentes de familias de nivel económico y cultural medio. El centro está implicado en el Proyecto CLIL (en el cual está integrado el Departamento de Geografía e Historia) y RedECOS.",
          "Se imparte docencia en un grupo de 3.º de ESO con una ratio de 28 alumnos/as: 16 chicos y 12 chicas, un alumno TDAH, 5 repetidores, 6 de distintas nacionalidades, todos con diferentes niveles de aprendizaje y niveles competenciales heterogéneos."
        ],
        solucion: "Supuesto didáctico: visita a un casco histórico. CLIL: aprendizaje integrado de contenidos y lenguas extranjeras."
      }
    ]
  },
  {
    id: "cn-2016-3-historia",
    examen: "cn-2016",
    parte: "Supuesto 3 de 3. Se elige uno",
    disciplina: "Historia",
    titulo: "Los que llegaron y los que ya estaban",
    apartados: [
      "Ha de programar, partiendo del criterio correspondiente y teniendo en cuenta los estándares de aprendizaje, seis sesiones sobre la colonización de Canarias, que contendrán la nueva organización política de las islas (atendiendo a los distintos modelos), los nuevos pobladores, la situación de la población aborigen y la nueva sociedad resultante.",
      "Deberá realizar una propuesta didáctica que incluya todos los aspectos, entre ellos la atención a la diversidad, la interdisciplinariedad y la transversalidad.",
      "Se plantearán diversos productos, entre los que ha de estar una salida a un entorno donde existan vestigios de este periodo histórico (etnográficos, sociales, urbanísticos, arqueológicos, documentales o artísticos)."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Ha sido destinado a un centro de Secundaria enclavado en un municipio turístico de las islas. Es un instituto con un Proyecto Educativo donde sus objetivos prioritarios son el éxito escolar y el abandono escolar temprano. Se le ha asignado un grupo de 3.º de ESO, que no incluye la medida de atención a la diversidad de PMAR. Hay un total de 29 alumnos/as, de los que nueve son de seis nacionalidades distintas; cuatro de ellos tienen dificultades idiomáticas que les obligan a asistir a clases de apoyo idiomático (que no coinciden con su horario)."
        ],
        solucion: "Supuesto didáctico: la colonización de Canarias, siglo XV. PMAR: programa de mejora del aprendizaje y del rendimiento."
      }
    ]
  },
  {
    id: "md-2016-1-historia",
    examen: "md-2016",
    parte: "Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Un rey de madera pierde la corona",
    apartados: [
      "Comente el siguiente documento de carácter histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Los grandes del reino que en Ávila estaban con el príncipe don Alfonso determinaron deponer al rey don Enrique de la corona y el cetro real, y para lo poner en obra eran diversas opiniones, porque algunos decían que debía ser llamado e se debía hacer proceso contra él, otros decían que debía ser acusado ante el Santo Padre de herejía e de otros graves crímenes e delitos que se podrían ligeramente contra él probar […]",
          "Ninguna cosa les parecía ser más conveniente, ni que más sabiamente se pudiese hacer que la privación del tirano, al cual fallecía vigor del corazón e prudencia e esfuerzo e todas las otras habilidades que a buen príncipe convienen. Ninguna otra cosa le quedaba, salvo nombre de rey, el cual quitado él era todo perdido, lo cual no era cosa nueva en los reinos de Castilla e de León, los nobles e pueblo de ellos elegir rey e deponello […] Para lo cual, en un llano que está cerca del muro de la ciudad de Ávila se hizo un gran cadahalso […] e allí se puso una silla real con todo el aparato acostumbrado de poner a los reyes, y en la silla una estatua, a la forma del rey don Enrique, con corona en la cabeza e cetro real en la mano, y en su presencia se leyeron muchas querellas que ante él fueron dadas de muy grandes excesos, crímenes e delitos […] e allí se leyeron todos los agravios por él hechos en el reino, e las causas de su deposición, aunque con gran pesar y mucho contra su voluntad. Las cuales cosas así leídas, el arzobispo de Toledo, don Alonso Carrillo, subió en el cadahalso y quitóle la corona de la cabeza, como primado de Castilla, y el Marqués de Villena, don Juan Pacheco, le quitó el cetro real de la mano […] y el conde de Plasencia, don Álvaro de Estúñiga, le quitó la espada, como Justicia Mayor de Castilla, y el Maestre de Alcántara, don Gome Solís […] y el conde de Benavente, don Rodrigo Pimentel, y el Conde de Paredes, don Rodrigo Manrique, le quitaron todos los otros ornamentos reales y con los pies le derribaron del cadahalso en tierra y dijeron: “¡A tierra, puto!”. Y a todo esto gemían y lloraban la gente que lo veían. E luego, incontinente el príncipe don Alfonso, subió en el mismo lugar, donde por todos los grandes que ende estaban le fue besada la mano por rey y señor natural de estos reinos.»"
        ],
        solucion: "Diego de Valera, _Memorial de diversas hazañas_, capítulo XXVIII. La Farsa de Ávila, 5 de junio de 1465: deposición simbólica de Enrique IV."
      }
    ]
  },
  {
    id: "md-2016-2-geografia",
    examen: "md-2016",
    parte: "Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Una bolsa de aire frío sobre la península",
    apartados: [
      "Analice, identifique e interprete el mapa del tiempo (de altura y de superficie), aplicando las características de la circulación general atmosférica. Realice la previsión meteorológica en la península, Baleares y Canarias."
    ],
    documentos: [
      {
        nombre: "Mapa de altura (500 hPa)",
        tipo: "Mapa",
        imagen: "assets/practicas/md-2016-2-geografia-1.jpg",
        ancho: 600,
        alto: 364,
        alt: "Mapa de líneas de altura sobre el Atlántico y Europa, con un mínimo junto al golfo de Vizcaya",
        solucion: "Situación de aire frío en altura. En el examen había una gota fría o DANA sobre la península.",
        credito: "Mapa similar, no el del examen: © Instituto Nacional de Meteorología, hoy AEMET."
      },
      {
        nombre: "Mapa de superficie",
        tipo: "Mapa",
        imagen: "assets/practicas/md-2016-2-geografia-2.jpg",
        ancho: 700,
        alto: 411,
        alt: "Mapa de isobaras con un anticiclón en las Azores y una borrasca al este de la península",
        solucion: "Anticiclón de las Azores y borrasca en el Mediterráneo occidental.",
        credito: "Mapa similar, de otro día y no el del examen: © AEMET."
      }
    ]
  },
  {
    id: "md-2016-3-arte",
    examen: "md-2016",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Bajar una escalera en veinte cuerpos",
    apartados: [
      "Comente el siguiente documento de carácter artístico."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/md-2016-3-arte-1.jpg",
        ancho: 606,
        alto: 1000,
        alt: "Figura mecánica repetida en tonos ocres que parece descender en diagonal",
        solucion: "Marcel Duchamp, _Desnudo bajando una escalera (n.º 2)_, 1912. Philadelphia Museum of Art.",
        credito: "© Association Marcel Duchamp / VEGAP. Obra con derechos de autor: se incluye como cita, a baja resolución y con fin docente."
      }
    ]
  },
  {
    id: "vc-2016-1-geografia",
    examen: "vc-2016",
    parte: "Ejercicio 1 de 3",
    disciplina: "Geografía",
    titulo: "Un lago separado del mar por una franja de arena",
    apartados: [
      "Interpretación y comentario de un mapa geográfico, de una gráfica o una estadística que suponga el manejo de diversas variables espaciales o temporales."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/vc-2016-1-geografia-1.jpg",
        ancho: 1092,
        alto: 1077,
        alt: "Mapa topográfico de la costa al sur de Valencia, con un espacio protegido en verde y una laguna en azul",
        solucion: "Parque Natural de l’Albufera, Valencia.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "vc-2016-2-historia",
    examen: "vc-2016",
    parte: "Ejercicio 2 de 3",
    disciplina: "Historia",
    titulo: "Una ley contra las caricaturas",
    apartados: [
      "Interpretación y comentario de un texto histórico o historiográfico. No interesa el reconocimiento, sino su situación en el entorno de una época y una sociedad determinadas."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Don Alfonso XIII, por la gracia de Dios y la Constitución Rey de España; a todos los que la presente vieren y entendieren, sabed: que las Cortes han decretado y Nos sancionado lo siguiente:",
          "Artículo 1.º El español que tomara las armas contra la Patria bajo banderas enemigas o bajo las de quienes pugnaran por la independencia de una parte del territorio español, será castigado con la pena de cadena temporal en su grado máximo a muerte.",
          "Art. 2.º Los que de palabra, por escrito, por medio de la imprenta, grabado, estampas, alegorías, caricaturas, signos, gritos o alusiones, ultrajaren a la Nación, a su bandera, himno nacional u otro emblema de su representación, serán castigados con la pena de prisión correccional. En la misma pena incurrirán los que cometan iguales delitos contra las regiones, provincias, ciudades y pueblos de España y sus banderas o escudos.",
          "Art. 3.º Los que de palabra o por escrito, por medio de la imprenta, grabado u otro medio mecánico de publicación, en estampas, alegorías, caricaturas, emblemas o alusiones, injurien u ofendan clara o encubiertamente al Ejército o a la Armada o a instituciones, armas, clases o cuerpos determinados del mismo, serán castigados con la pena de prisión correccional. Y con la de arresto mayor en sus grados medio y máximo a prisión correccional en su grado mínimo, los que de palabra, por escrito, por la imprenta, el grabado u otro medio de publicación instigaren directamente a la insubordinación en institutos armados o a apartarse del cumplimiento de sus deberes militares a personas que sirvan o estén llamadas a servir en las fuerzas nacionales de tierra o de mar.",
          "Art. 4.º La apología de los delitos comprendidos en esta ley, y la de los delincuentes, se castigarán con la pena de arresto mayor.",
          "Art. 5.º Los tribunales ordinarios de derecho conocerán de las causas que se instruyan por cualquiera de los delitos a que se refieren los artículos 1.º, 2.º y 4.º de esta ley, siempre que los encausados no pertenezcan al ejército de mar o de tierra y no incurrieren por el acto ejecutado en delito militar. De las causas a que se refiere el art. 3.º conocerán los tribunales del fuero de Guerra y Marina»."
        ],
        solucion: "Ley de Jurisdicciones, 23 de marzo de 1906."
      }
    ]
  },
  {
    id: "vc-2016-3a-arte",
    examen: "vc-2016",
    parte: "Ejercicio 3 de 3, primera imagen",
    disciplina: "Historia del Arte",
    titulo: "Un patio que llegó de Génova en barco",
    apartados: [
      "Análisis y comentario de una diapositiva o imagen en color de entre tres que deben identificarse, una de cada ámbito: arquitectura, escultura y pintura."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/vc-2016-3a-arte-1.jpg",
        ancho: 810,
        alto: 1091,
        alt: "Patio de paredes azules con columnas, arcos y ventanas de tres huecos, visto a través de un arco",
        solucion: "Patio del palacio del Embajador Vich, 1525-1527. Museo de Bellas Artes de Valencia.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "vc-2016-3b-arte",
    examen: "vc-2016",
    parte: "Ejercicio 3 de 3, segunda imagen",
    disciplina: "Historia del Arte",
    titulo: "Una escalera que cuenta una historia",
    apartados: [
      "Análisis y comentario de una diapositiva o imagen en color de entre tres que deben identificarse, una de cada ámbito: arquitectura, escultura y pintura."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/vc-2016-3b-arte-1.jpg",
        ancho: 1250,
        alto: 833,
        alt: "Escalera que sube alrededor de un pilar gótico, con el antepecho cubierto de relieves policromados",
        solucion: "Escalera del coro de Santa María la Mayor, Morella (Castellón), siglo XV.",
        credito: "Fotografía: © Abariltur, en Flickr. Se incluye como cita, con fines docentes.",
        enlaces: [["Ver la fotografía en Flickr", "https://www.flickr.com/photos/abariltur/15831407187"]]
      }
    ]
  },
  {
    id: "vc-2016-3c-arte",
    examen: "vc-2016",
    parte: "Ejercicio 3 de 3, tercera imagen",
    disciplina: "Historia del Arte",
    titulo: "El santo se desmaya después de ganar",
    apartados: [
      "Análisis y comentario de una diapositiva o imagen en color de entre tres que deben identificarse, una de cada ámbito: arquitectura, escultura y pintura."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/vc-2016-3c-arte-1.jpg",
        ancho: 1045,
        alto: 1250,
        alt: "Un joven fraile desfallecido es sostenido por un ángel mientras otro le lleva una cinta blanca; al fondo, una mujer se aleja",
        solucion: "Diego Velázquez, _La tentación de santo Tomás de Aquino_, 1632. Museo Diocesano, Orihuela.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "pv-2016-1-historia",
    examen: "pv-2016",
    parte: "Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Un plan de 1624 y un decreto de 1707",
    apartados: [
      "Comentario conjunto de dos textos."
    ],
    documentos: [
      {
        nombre: "Texto 1",
        tipo: "Texto",
        lectura: [
          "«… Tenga V. M. por el negocio más importante de su Monarquía, el hacerse Rey de España; quiero decir, Señor, que no se contente V. M. con ser Rey de Portugal, de Aragón, de Valencia, Conde de Barcelona sino que trabaje y piense con consejo mudado y secreto, por reducir estos reinos de que se compone España, al estilo y leyes de Castilla sin ninguna diferencia, que si V. M. lo alcanza será el Príncipe más poderoso del mundo. (…)",
          "… Conociendo que la división presente de leyes y fueros enflaquece su poder y le estorba conseguir fin tan justo y glorioso, y tan al servicio de nuestro Señor (extender la religión cristiana), y conociendo que los fueros y prerrogativas particulares que no tocan en el punto de la justicia (que ésa en todas partes es una y se ha de guardar) reciben alteración por la diversidad de los tiempos y por mayores conveniencias se alteran cada día y los mismos naturales lo pueden hacer en sus cortes, (…) se procure el remedio por los caminos que se pueda, honestando los pretextos por excusar el escándalo, aunque en negocio tan grande se pudiera atropellar por este inconveniente, asegurando el principal (…).",
          "Tres son, Señor, los caminos que a V. M. le pueden ofrecer la ocasión (…) El primero, Señor, y el más dificultoso de conseguir (pero el mejor pudiendo ser) sería que V. M. favoreciese los de aquel reino, introduciéndolos en Castilla, casándolos en ella, y los de acá, allá y con beneficios y blandura, los viniese a facilitar de tal modo, que viéndose casi naturalizados acá con esta mezcla, por la admisión a los oficios y dignidades de Castilla, se olvidasen los corazones de manera de aquellos privilegios que, por entrar a gozar de los de este reino igualmente, se pudiese disponer con negociación esta unión tan conveniente y necesaria.",
          "El segundo sería, si hallándose V. M. con alguna gruesa armada y gente desocupada, introdujese el tratar de estas materias por vía de negociación, dándose la mano aquel poder con la inteligencia y procurando que, obrando mucho la fuerza, se desconozca lo más que se pudiere, disponiendo como sucedido acaso, lo que tocare a las armas y al poder.",
          "El tercer camino, aunque no con medio tan justificado, pero el más eficaz, sería hallándose V. M. con esta fuerza que dije, ir en persona como a visitar aquel reino donde se hubiere de hacer el efecto, y hacer que se ocasione algún tumulto popular grande y con este pretexto meter la gente, y en ocasión de sosiego general y prevención de adelante, como por nueva conquista asentar y disponer las leyes en conformidad con las de Castilla y de esta misma manera irla ejecutando con los otros reinos. (…)",
          "El mayor negocio de esta monarquía, a mi ver, es el que he representado a V. M. y en qué debe V. M. estar con suma atención, sin dar a entender el fin, procurando encaminar el suceso por los medios apuntados.»"
        ],
        solucion: "Conde-duque de Olivares, Gran memorial a Felipe IV, 1624."
      },
      {
        nombre: "Texto 2",
        tipo: "Texto",
        lectura: [
          "«Considerando haber perdido los reinos de Aragón y Valencia y todos sus habitantes por la rebelión que cometieron, faltando enteramente así al juramento de fidelidad que me hicieron como a su legítimo Rey y Señor, todos los fueros, privilegios, exenciones y libertades que gozaban y que con tan liberal mano se les habían concedido, así por mí como por los señores reyes mis predecesores, en esta monarquía se añade ahora la del derecho de conquista (…) y considerando también que uno de los principales tributos de la soberanía es la imposición y derogación de las leyes (…) He juzgado por conveniente, así por esto como por mi deseo de reducir todos mis reinos a la uniformidad de unas mismas leyes, usos, costumbres y tribunales, gobernándose igualmente por las leyes de Castilla, tan loables y plausibles en todo el universo, abolir y derogar enteramente (…) todos los referidos fueros y privilegios, prácticas y costumbres hasta aquí observadas en los referidos reinos de Aragón y Valencia, siendo mi voluntad que éstos se reduzcan a las leyes de Castilla (…)",
          "Buen Retiro, a 29 de junio de 1707»"
        ],
        solucion: "Decreto de Nueva Planta de Aragón y Valencia, 29 de junio de 1707."
      }
    ]
  },
  {
    id: "pv-2016-2-geografia",
    examen: "pv-2016",
    parte: "Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Una montaña en cuatro colores",
    apartados: [
      "Realice y comente la siguiente cliserie de la cornisa cantábrica."
    ],
    documentos: [
      {
        nombre: "Cliserie",
        tipo: "Gráfico",
        imagen: "assets/practicas/pv-2016-2-geografia-1.jpg",
        ancho: 1100,
        alto: 782,
        alt: "Triángulo dividido en cuatro franjas de color por altitud, sin rótulos",
        solucion: "Pisos de vegetación de la cornisa cantábrica.",
        credito: "Dibujo rehecho por OPÓgina: en el examen también tenía los rótulos en blanco."
      }
    ]
  },
  {
    id: "pv-2016-3-arte",
    examen: "pv-2016",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Un rey, una reina y un órgano",
    apartados: [
      "Comentario de la siguiente obra artística."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/pv-2016-3-arte-1.jpg",
        ancho: 1100,
        alto: 559,
        alt: "Cuatro tablas: Dios sostiene a Cristo muerto, un clérigo arrodillado ante un órgano, y un rey y una reina con sus santos",
        solucion: "Hugo van der Goes, _Retablo de la Trinidad_, hacia 1478-1482. En depósito en la National Gallery of Scotland, Edimburgo.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "cl-2015-1-historia",
    examen: "cl-2015",
    parte: "Ejercicio 1 de 6",
    disciplina: "Historia",
    titulo: "El mismo rincón de Europa, tres veces",
    apartados: [
      "Comentario comparativo de estos tres mapas."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2015-1-historia-1.jpg",
        ancho: 1627,
        alto: 1340,
        alt: "Mapa de los Balcanes y Anatolia con el Imperio otomano en naranja y los cambios de 1878",
        solucion: "Los Balcanes y el Imperio otomano tras el Congreso de Berlín, 1878-1908.",
        credito: "Mapa rehecho por OPÓgina: fronteras calcadas de la copia del preparador y costas de Natural Earth. El preparador no asegura que sea el mismo del examen."
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2015-1-historia-2.jpg",
        ancho: 1300,
        alto: 1139,
        alt: "Mapa mudo de un país balcánico dividido en territorios numerados del 1 al 6, con 5a y 5b",
        solucion: "República Federal Socialista de Yugoslavia, 1945-1991: 1, Bosnia y Herzegovina; 2, Croacia; 3, Macedonia; 4, Montenegro; 5, Serbia, con 5a, Kosovo, y 5b, Voivodina; 6, Eslovenia.",
        credito: "Mapa rehecho por OPÓgina con datos de Natural Earth y la misma numeración de la copia del preparador, que no asegura que sea el mismo del examen."
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2015-1-historia-3.jpg",
        ancho: 1300,
        alto: 1408,
        alt: "Mapa de Serbia y Montenegro con las principales ciudades",
        solucion: "Serbia y Montenegro, 2003-2006.",
        credito: "Mapa rehecho por OPÓgina con datos de Natural Earth a partir del de la copia del preparador, que estaba en inglés. No asegura que sea el mismo del examen."
      }
    ]
  },
  {
    id: "cl-2015-2-historia",
    examen: "cl-2015",
    parte: "Ejercicio 2 de 6",
    disciplina: "Historia",
    titulo: "Un pacto grabado en bronce",
    apartados: [
      "Comentario de texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Siendo cónsules Cayo César, hijo de Augusto, y Lucio Emilio Paulo, la ciudad de los lougeios, del pueblo de los ástures y del convento de Ara Augusta, hizo un pacto de hospitalidad con Cayo Asinio Galo, con sus hijos y sus descendientes. Lo eligieron a él, a sus hijos y a sus descendientes como patrono para sí, para sus hijos y para sus descendientes, y él los recibió bajo su protección y en su clientela y la de los suyos. Actuaron como legados Silvano, hijo de Clouto, y Nopio, hijo de Andamo»."
        ],
        solucion: "Tabla de hospitalidad de O Caurel (Lugo), año 1 d. C.",
        credito: "Traducción propia del latín."
      }
    ]
  },
  {
    id: "cl-2015-3-geografia",
    examen: "cl-2015",
    parte: "Ejercicio 3 de 6",
    disciplina: "Geografía",
    titulo: "Cuatro paisajes con árboles",
    apartados: [
      "Comentario comparativo de los factores físicos y humanos que condicionan los siguientes paisajes geográficos."
    ],
    documentos: [
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/cl-2015-3-geografia-1.jpg",
        ancho: 750,
        alto: 563,
        alt: "Pinar aclarado con un pino grande en primer término",
        solucion: "Pinar en Aldeamayor de San Martín (Valladolid), en la Tierra de Pinares.",
        credito: "La misma foto de la copia del preparador, que no asegura que sea la del examen. Blog «Valladolid, rutas y paisajes», 2009. Se incluye como cita, con fines docentes."
      },
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/cl-2015-3-geografia-2.jpg",
        ancho: 460,
        alto: 343,
        alt: "Limonero cargado de frutos en un huerto",
        solucion: "Limonar, cultivo mediterráneo de regadío.",
        credito: "Imagen de la copia del preparador, que no asegura que sea la misma del examen; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/cl-2015-3-geografia-3.jpg",
        ancho: 800,
        alto: 533,
        alt: "Laderas de montaña cubiertas de bosque caducifolio, con nieve en la cumbre",
        solucion: "Cordillera Cantábrica: laderas de montaña con bosque caducifolio.",
        credito: "La misma foto de la copia del preparador, que no asegura que sea la del examen. Antonio Gallego, «El rincón del trotamundos», 2014. Se incluye como cita, con fines docentes."
      },
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/cl-2015-3-geografia-4.jpg",
        ancho: 1400,
        alto: 934,
        alt: "Pradera llana con encinas separadas",
        solucion: "Dehesa de encinas, en la ruta de Monleras a Puertas (Salamanca).",
        credito: "La misma foto de la copia del preparador, que no asegura que sea la del examen. Publicada en Wikiloc. Se incluye como cita, con fines docentes."
      }
    ]
  },
  {
    id: "cl-2015-4-geografia",
    examen: "cl-2015",
    parte: "Ejercicio 4 de 6",
    disciplina: "Geografía",
    titulo: "Tres mapas del mismo desequilibrio",
    apartados: [
      "Comentario comparativo de los siguientes mapas."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2015-4-geografia-1.jpg",
        ancho: 932,
        alto: 370,
        alt: "Mapa del mundo con las emisiones de dióxido de carbono por países",
        solucion: "Emisiones de CO₂ por países.",
        credito: "Imagen de la copia del preparador, que no asegura que sea la misma del examen; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2015-4-geografia-2.jpg",
        ancho: 900,
        alto: 427,
        alt: "Imagen nocturna del mundo con las luces de las ciudades",
        solucion: "Contaminación lumínica en el mundo.",
        credito: "Imagen de la copia del preparador, que no asegura que sea la misma del examen; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cl-2015-4-geografia-3.jpg",
        ancho: 872,
        alto: 397,
        alt: "Mapa del mundo por índice de desarrollo humano",
        solucion: "Índice de desarrollo humano.",
        credito: "Imagen de la copia del preparador, que no asegura que sea la misma del examen; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "cl-2015-5-arte",
    examen: "cl-2015",
    parte: "Ejercicio 5 de 6",
    disciplina: "Historia del Arte",
    titulo: "Una familia a la luz de una vela y una villa sin fachada principal",
    apartados: [
      "Comentario de las siguientes imágenes artísticas."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cl-2015-5-arte-1.jpg",
        ancho: 1100,
        alto: 822,
        alt: "Grupo de catorce personas alrededor de una mesa con una vela, y un pintor sentado a la izquierda",
        solucion: "Francisco de Goya, _La familia del infante don Luis_, 1784. Fundación Magnani-Rocca, Traversetolo (Parma).",
        credito: "Dominio público, Wikimedia Commons."
      },
      {
        nombre: "Planta y alzado",
        tipo: "Arquitectura",
        imagen: "assets/practicas/cl-2015-5-arte-2.jpg",
        ancho: 1100,
        alto: 1156,
        alt: "Planta y alzado de una villa cuadrada con cuatro pórticos y una sala circular",
        solucion: "Andrea Palladio, Villa Rotonda, Vicenza, hacia 1566-1570.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "cl-2015-6-arte",
    examen: "cl-2015",
    parte: "Ejercicio 6 de 6",
    disciplina: "Historia del Arte",
    titulo: "Cuatro maneras de parecer invencible",
    apartados: [
      "Relacione iconológicamente las siguientes imágenes artísticas."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/cl-2015-6-arte-1.jpg",
        ancho: 833,
        alto: 1250,
        alt: "Cuatro hombres de pórfido abrazados de dos en dos, con la mano en la espada",
        solucion: "_Los tetrarcas_, hacia 300. San Marcos, Venecia.",
        credito: "Nino Barbieri, CC BY 2.5, Wikimedia Commons."
      },
      {
        tipo: "Escultura",
        imagen: "assets/practicas/cl-2015-6-arte-2.jpg",
        ancho: 436,
        alto: 785,
        alt: "Pequeña estatua de un rey coronado a caballo",
        solucion: "Estatuilla ecuestre de Carlomagno, siglo IX. Museo del Louvre, París.",
        credito: "Imagen de la copia del preparador, que no asegura que sea la misma del examen; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        tipo: "Escultura",
        imagen: "assets/practicas/cl-2015-6-arte-3.jpg",
        ancho: 425,
        alto: 644,
        alt: "Hombre con armadura de pie sobre una figura encadenada",
        solucion: "Leone y Pompeo Leoni, _Carlos V y el Furor_, 1551-1555. Museo del Prado, Madrid.",
        credito: "Imagen de la copia del preparador, que no asegura que sea la misma del examen; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        tipo: "Escultura",
        imagen: "assets/practicas/cl-2015-6-arte-4.jpg",
        ancho: 475,
        alto: 631,
        alt: "Estatua colosal de un hombre desnudo con una pequeña victoria en la mano",
        solucion: "Antonio Canova, _Napoleón como Marte pacificador_, 1802-1806. Apsley House, Londres.",
        credito: "Imagen de la copia del preparador, que no asegura que sea la misma del examen; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "vc-2015-1-geografia",
    examen: "vc-2015",
    parte: "Ejercicio 1 de 3",
    disciplina: "Geografía",
    titulo: "Un territorio volcado en la costa",
    apartados: [
      "Interpretación y comentario de un mapa geográfico, de una gráfica o una estadística que suponga el manejo de diversas variables espaciales o temporales."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/vc-2015-1-geografia-1.jpg",
        ancho: 1600,
        alto: 2085,
        alt: "Mapa de la Comunitat Valenciana con ciudades en rojo, verde y azul",
        solucion: "El sistema de ciudades de la Comunitat Valenciana.",
        credito: "Mapa del examen redibujado por OPÓgina. El original no llevaba nombres; la posición de los núcleos menores es aproximada."
      }
    ]
  },
  {
    id: "vc-2015-2-historia",
    examen: "vc-2015",
    parte: "Ejercicio 2 de 3",
    disciplina: "Historia",
    titulo: "«Si Austria no existiera, habría que crearla»",
    apartados: [
      "Interpretación y comentario de un texto histórico o historiográfico. No interesa el reconocimiento, sino su situación en el entorno de una época y una sociedad determinadas."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«(…) Al oriente de Europa se alza un imperio temible y casi inaccesible, al que un impulso natural empuja hacia el oeste y hacia el sur. Cada nuevo paso suyo por ese camino lo acercaría a una monarquía universal. No soy enemigo de Rusia, ni tampoco de Alemania; soy enemigo de cualquier dominación universal, porque la tengo por funesta para el bien de todos y para el progreso.",
          "La historia ha reunido en el sureste de Europa, a lo largo de la frontera rusa, a pueblos muy distintos por su lengua, sus costumbres y su pasado: eslavos, rumanos y magiares, por no hablar de griegos, turcos y albaneses. Ninguno de ellos es bastante fuerte para resistir solo a un vecino tan temible, y por eso han juntado sus debilidades. El Danubio es el lazo que los une, y el Estado que los reúne no podría alejarse de él sin peligro. Ese Estado es, además, indispensable para la seguridad de Europa y de la humanidad. En verdad, si el Imperio austriaco no existiera desde hace tiempo, habría que apresurarse a crearlo en interés de Europa y de la propia humanidad (…). Pensad en una Austria deshecha en una multitud de repúblicas: ¡qué base tan incomparable para que Rusia levantara su monarquía universal!",
          "Austria está hoy débil y amenazada porque ha olvidado el fundamento moral de su poder, que es el respeto pleno a los distintos pueblos que la forman. La igualdad de todas las nacionalidades es de justicia natural: ningún pueblo de la tierra puede exigir a otro que renuncie a ser lo que es, y la naturaleza no conoce pueblos señores ni pueblos siervos. Austria ha olvidado esta verdad, y de ahí vienen las dificultades en que se debate; pero aún no es tarde para que vuelva a agarrarse a esa tabla de salvación que es la justicia.",
          "Cuando miro más allá de las fronteras de Bohemia, motivos naturales e históricos me hacen volver los ojos no hacia Fráncfort, sino hacia Viena. Allí busco el poder central capaz de asegurar y defender la paz, la libertad y los derechos de mi pueblo. Por el bien de Europa, no dejemos que Viena quede rebajada a capital de provincia»."
        ],
        solucion: "František Palacký, carta al Comité de los Cincuenta, 11 de abril de 1848.",
        credito: "El mismo pasaje que cayó, completo y en versión propia.",
        enlaces: [["Leer el texto del examen, página 4", "https://rafaelmontes.net/?descargar_pdf=2402"]]
      }
    ]
  },
  {
    id: "vc-2015-3a-arte",
    examen: "vc-2015",
    parte: "Ejercicio 3 de 3, primera imagen",
    disciplina: "Historia del Arte",
    titulo: "Una tumba redonda para una princesa",
    apartados: [
      "Análisis y comentario de una diapositiva o imagen en color de entre tres que deben identificarse, una de cada ámbito: arquitectura, escultura y pintura."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/vc-2015-3a-arte-1.jpg",
        ancho: 1093,
        alto: 857,
        alt: "Interior circular con columnas pareadas, arcos y cúpula iluminada por ventanas altas",
        solucion: "Mausoleo de Santa Constanza, Roma, siglo IV.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "vc-2015-3b-arte",
    examen: "vc-2015",
    parte: "Ejercicio 3 de 3, segunda imagen",
    disciplina: "Historia del Arte",
    titulo: "Monjes que lloran bajo la tumba",
    apartados: [
      "Análisis y comentario de una diapositiva o imagen en color de entre tres que deben identificarse, una de cada ámbito: arquitectura, escultura y pintura."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/vc-2015-3b-arte-1.jpg",
        ancho: 1091,
        alto: 818,
        alt: "Sepulcro con un yacente, ángeles y una fila de pequeñas figuras encapuchadas bajo arcos",
        solucion: "Claus Sluter y Claus de Werve, sepulcro de Felipe el Atrevido, terminado hacia 1410. Museo de Bellas Artes, Dijon.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "vc-2015-3c-arte",
    examen: "vc-2015",
    parte: "Ejercicio 3 de 3, tercera imagen",
    disciplina: "Historia del Arte",
    titulo: "Una Virgen entre cuatro escenas",
    apartados: [
      "Análisis y comentario de una diapositiva o imagen en color de entre tres que deben identificarse, una de cada ámbito: arquitectura, escultura y pintura."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/vc-2015-3c-arte-1.jpg",
        ancho: 1100,
        alto: 679,
        alt: "Tabla dividida en compartimentos rojos y azules, con una Virgen con el Niño en el centro",
        solucion: "Frontal de Avià, hacia 1200. MNAC, Barcelona.",
        credito: "Dominio público; fotografía, CC BY-SA 4.0, Wikimedia Commons."
      }
    ]
  },
  {
    id: "ex-2015-h-historia",
    examen: "ex-2015",
    parte: "Ejercicio práctico",
    disciplina: "Historia",
    titulo: "Una reina de trece años para salir del paso",
    apartados: [
      "Comente el siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Durante la gobernación del general Espartero, no se sabe qué Gobierno ha habido en España. Se llamaba Monarquía constitucional y no hubo rastro ni de una Constitución ni de una Monarquía. Se llamaba Monarquía católica, y la potestad gubernativa era atea. Se llamaba Monarquía representativa, y el símbolo de la potestad no era un cetro, que era un sable. Se llamaba Gobierno de discusión y no discutió sino un partido. (Se acercaron otra vez al oído del Sr. Donoso algunos de sus amigos, y le dijeron algunas palabras). Este fue el Gobierno del general Espartero; no quiero decir más; aunque mucho pudiera añadir, esto basta. Ahora bien, señores, a vista de estos escándalos, que no exceden, pero igualan a los que ha habido en otras ocasiones, ¿no será ya tiempo de aplicar el remedio ya probado en nuestra historia? Y aquí, señores, vuelvo el pensamiento hacia un agüero felicísimo para España y para Doña Isabel II. Por una casualidad muy singular, cuasi todos los Reyes que han empezado a reinar antes de la edad que la ley tenía señalada, han dejado un surco luminoso en la historia […]. A vista de estos ejemplos, aceptemos los agüeros que la historia nos ofrece y declaremos la mayor edad de Doña Isabel II; que sea este el símbolo de una unión proclamada en nombre de la Reina y de la Patria, de esos dos nombres los más bellos en todos los idiomas después del de Dios y el de la virtud. Declarémosla, y así habremos cumplido como buenos ciudadanos, como buenos repúblicos y como buenos patricios.»"
        ],
        solucion: "Juan Donoso Cortés, discurso en el Congreso sobre la mayoría de edad de Isabel II, 1843."
      }
    ]
  },
  {
    id: "ex-2015-g-geografia",
    examen: "ex-2015",
    parte: "Ejercicio práctico",
    disciplina: "Geografía",
    titulo: "Un pueblo dibujado con regla",
    apartados: [
      "Describa los elementos visibles de este espacio geográfico y analice los factores físicos y humanos que han influido en él.",
      "Ubíquelo espacialmente, asócielo con una tipología agraria y valore sus potenciales y problemas desde una perspectiva económica, especialmente desde la entrada en la Unión Europea."
    ],
    documentos: [
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/ex-2015-g-geografia-1.jpg",
        ancho: 1100,
        alto: 825,
        alt: "Vista aérea de un pueblo blanco de calles rectas, rodeado de campos llanos y con silos junto a la carretera",
        solucion: "Guadiana, antes Guadiana del Caudillo (Badajoz), en las Vegas del Guadiana. Pueblo de colonización del Plan Badajoz.",
        credito: "© Ayuntamiento de Guadiana. Se incluye como cita, con fines docentes."
      }
    ]
  },
  {
    id: "ex-2015-a-arte",
    examen: "ex-2015",
    parte: "Ejercicio práctico",
    disciplina: "Historia del Arte",
    titulo: "Un cuerpo que pesa",
    apartados: [
      "Analice y comente la siguiente lámina."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ex-2015-a-arte-1.jpg",
        ancho: 900,
        alto: 705,
        alt: "Hombres que trasladan el cuerpo de Cristo en un lienzo, con mujeres que lloran detrás",
        solucion: "Luis de Morales, detalle de una tabla del retablo mayor de la Asunción, Arroyo de la Luz (Cáceres), hacia 1560-1567.",
        credito: "Imagen de la copia del preparador; la obra está en dominio público."
      }
    ]
  },
  {
    id: "ri-2015-1a-geografia",
    examen: "ri-2015",
    parte: "Supuesto de Geografía, opción 1.A",
    disciplina: "Geografía",
    titulo: "La cima que fue el fondo y un clima con letras",
    apartados: [
      "Análisis y comentario de la imagen y resolución de la cuestión planteada.",
      "Determine la clasificación climática de este lugar según la clasificación de Thornthwaite, con base en los datos climatológicos siguientes."
    ],
    documentos: [
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/ri-2015-1a-geografia-1.jpg",
        ancho: 1089,
        alto: 738,
        alt: "Montaña de cima plana y paredes de roca clara sobre un bosque de pinos",
        solucion: "Castillo de Acher, Pirineo aragonés (Huesca): sinclinal colgado.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        nombre: "Datos climatológicos",
        tipo: "Tabla",
        imagen: "assets/practicas/ri-2015-1a-geografia-2.svg",
        ancho: 760,
        alto: 648,
        alt: "Tabla mensual de precipitación efectiva, evapotranspiración, exceso y deficiencia de agua",
        solucion: "DwA’a’: semiárido, con un exceso moderado de agua en verano, megatérmico y con poca concentración estival de la evapotranspiración.",
        credito: "Tabla rehecha por OPÓgina con los datos del examen."
      }
    ]
  },
  {
    id: "ri-2015-1b-geografia",
    examen: "ri-2015",
    parte: "Supuesto de Geografía, opción 1.B",
    disciplina: "Geografía",
    titulo: "De la sierra al páramo en un solo corte",
    apartados: [
      "Análisis y comentario de la imagen y resolución de la cuestión planteada.",
      "Indique las características climáticas de una zona que, de acuerdo con la clasificación climática de Thornthwaite, se identifica como B₄rA’a’."
    ],
    documentos: [
      {
        nombre: "Bloque geológico",
        tipo: "Gráfico",
        imagen: "assets/practicas/ri-2015-1b-geografia-1.jpg",
        ancho: 1659,
        alto: 821,
        alt: "Bloque en perspectiva, de una sierra con un río encajado a una llanura y una meseta, con números en cada tipo de roca",
        solucion: "De la sierra de Guadarrama a Arganda (Madrid): Montes Carpetanos, fosa del Paular con el río Lozoya, Cuerda Larga, cuenca sedimentaria y páramo. El examen no daba los nombres; se ven en el de Madrid de 2025. B₄, húmedo; r, poca o nula falta de agua; A’, megatérmico; a’, baja concentración en verano.",
        credito: "Bloque del examen redibujado por OPÓgina a partir de la copia, con las mismas rocas, fallas y números; el relieve del fondo es aproximado."
      }
    ]
  },
  {
    id: "ri-2015-2a-historia",
    examen: "ri-2015",
    parte: "Supuesto de Historia, opción 2.A",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "Mezclar para que nadie mande",
    apartados: [
      "Análisis y comentario de documentos históricos, a elegir entre las dos propuestas."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Entonces Clístenes, puesto al frente del pueblo en el cuarto año tras la caída de los tiranos, siendo arconte Iságoras, distribuyó primero a todos en diez tribus en lugar de las cuatro, porque quería mezclarlos, para que participaran más en el gobierno. De ahí viene el dicho de “no andar distinguiendo tribus” contra quienes quieren averiguar los linajes. Después hizo el Consejo de quinientos miembros en lugar de cuatrocientos, cincuenta de cada tribu; antes eran cien. No los repartió en doce tribus para no tener que dividir según las tritías que ya existían, pues de las cuatro tribus había doce tritías, y así la multitud no se habría mezclado.",
          "Repartió también el país por demos en treinta partes: diez de los alrededores de la ciudad, diez de la costa y diez del interior. A estas partes las llamó tritías y asignó por sorteo tres a cada tribu, para que cada una participara de todas las comarcas. Hizo compañeros de demo a los que vivían en cada uno de los demos, para que no se delataran los nuevos ciudadanos al llamarse por el nombre del padre, sino que se nombraran por los demos; por eso los atenienses se llaman a sí mismos por los demos.",
          "Estableció también demarcos, con el mismo cometido que los antiguos naucraros, pues puso los demos en lugar de las naucrarías. A unos demos les dio nombre por los lugares y a otros por sus fundadores, porque no todos se correspondían ya con los lugares. En cuanto a los linajes, las fratrías y los sacerdocios, dejó que cada cual los conservara según la tradición. A las tribus les puso como epónimos los diez héroes que la Pitia designó entre cien fundadores elegidos de antemano»."
        ],
        solucion: "Aristóteles, _Constitución de los atenienses_, 21: las reformas de Clístenes, 508-507 a. C.",
        credito: "El mismo pasaje que cayó, en traducción propia del griego."
      }
    ]
  },
  {
    id: "ri-2015-2b-historia",
    examen: "ri-2015",
    parte: "Supuesto de Historia, opción 2.B",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "Un pacto en el que el rey no firma",
    apartados: [
      "Análisis y comentario de documentos históricos, a elegir entre las dos propuestas."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«En segundo lugar, como el derecho de representar la persona de todos se da a quien hacen soberano solo por un pacto de unos con otros, y no de él con ninguno de ellos, no puede haber quebrantamiento del pacto por parte del soberano; y, en consecuencia, ninguno de sus súbditos puede librarse de su sujeción con el pretexto de una infracción. Que quien es hecho soberano no hace pacto alguno con sus súbditos de antemano es manifiesto, porque o bien debe hacerlo con toda la multitud, como una parte del pacto, o bien debe hacer un pacto particular con cada hombre. Con el conjunto, como una parte, es imposible, porque aún no son una persona; y si hace tantos pactos particulares como hombres hay, esos pactos son nulos una vez que tiene la soberanía, porque cualquier acto que uno de ellos pueda presentar como infracción es acto suyo y de todos los demás, ya que se hace en la persona y por el derecho de cada uno de ellos en particular.",
          "Además, si uno o varios de ellos pretenden que el soberano ha quebrantado el pacto hecho al instituirlo, y otros, o uno solo de sus súbditos, o él mismo, pretenden que no hubo tal quebrantamiento, no hay en ese caso juez que decida la disputa. Todo vuelve entonces a la espada, y cada hombre recobra el derecho de protegerse por su propia fuerza, en contra del propósito que tenían al instituirlo. Es, por tanto, inútil conceder la soberanía por medio de un pacto previo.",
          "La opinión de que un monarca recibe su poder por un pacto, es decir, bajo condición, procede de no entender esta sencilla verdad: que los pactos, al no ser más que palabras y aliento, no tienen fuerza para obligar, contener, constreñir o proteger a ningún hombre, salvo la que reciben de la espada pública; es decir, de las manos libres de aquel hombre o asamblea de hombres que tiene la soberanía, y cuyas acciones son respaldadas por todos y ejecutadas con la fuerza de todos, unidos en él. Pero cuando se hace soberana a una asamblea de hombres, nadie imagina que en la institución haya habido un pacto semejante, pues ningún hombre es tan torpe como para decir, por ejemplo, que el pueblo de Roma hizo un pacto con los romanos para tener la soberanía bajo tales o cuales condiciones que, de no cumplirse, permitieran a los romanos deponer legalmente al pueblo romano. Que los hombres no vean que la razón es la misma en una monarquía y en un gobierno popular procede de la ambición de algunos, más favorables al gobierno de una asamblea, en la que pueden esperar participar, que al de la monarquía, de la que desesperan gozar»."
        ],
        solucion: "Thomas Hobbes, _Leviatán_, 1651, capítulo XVIII.",
        credito: "El mismo pasaje que cayó, completo y en traducción propia del inglés."
      }
    ]
  },
  {
    id: "ri-2015-3a-arte",
    examen: "ri-2015",
    parte: "Supuesto de Historia del Arte, opción 3.A",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Una sala alrededor de la orquesta y un retrato con basura",
    apartados: [
      "Análisis y comentario de documentos relacionados con la historia del arte, a elegir entre las dos propuestas."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ri-2015-3a-arte-1.jpg",
        ancho: 931,
        alto: 661,
        alt: "Planta de un auditorio con la orquesta en el centro y las gradas alrededor; arriba, un alzado pequeño",
        solucion: "Hans Scharoun, Filarmónica de Berlín, 1960-1963.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ri-2015-3a-arte-2.jpg",
        ancho: 805,
        alto: 1000,
        alt: "Perfil humano hecho con objetos pegados: discos, madera, metal y papel",
        solucion: "Kurt Schwitters, _Merzbild 1A (El psiquiatra)_, 1919. Museo Nacional Thyssen-Bornemisza, Madrid.",
        credito: "Se incluye como cita, a baja resolución y con fin docente."
      }
    ]
  },
  {
    id: "ri-2015-3b-arte",
    examen: "ri-2015",
    parte: "Supuesto de Historia del Arte, opción 3.B",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Cápsulas de quita y pon y una piedra para el bosque",
    apartados: [
      "Análisis y comentario de documentos relacionados con la historia del arte, a elegir entre las dos propuestas."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ri-2015-3b-arte-1.jpg",
        ancho: 1090,
        alto: 651,
        alt: "Torre formada por cubos grises con una ventana redonda cada uno",
        solucion: "Kisho Kurokawa, torre de cápsulas Nakagin, Tokio, 1972.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ri-2015-3b-arte-2.jpg",
        ancho: 1000,
        alto: 721,
        alt: "Tres formas redondeadas y pulidas de bronce apoyadas unas en otras",
        solucion: "Jean Arp, _Escultura para perderse en el bosque_, 1932. Colección Peggy Guggenheim, Venecia.",
        credito: "© VEGAP. Obra con derechos de autor: se incluye como cita, a baja resolución y con fin docente."
      }
    ]
  },
  {
    id: "md-2015-1-historia",
    examen: "md-2015",
    parte: "Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Soldados lejos de casa",
    apartados: [
      "Comente el siguiente documento de carácter histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Según el artículo 8.1 de la Constitución española, las Fuerzas Armadas tienen como misión garantizar la soberanía e independencia de España, defender su integridad territorial y el ordenamiento constitucional. Ahora bien, la garantía de la soberanía e independencia y la defensa de la integridad territorial del Estado pueden exigir el despliegue de actividades con proyección exterior por parte de las Fuerzas Armadas, en el marco de una cooperación con otros Estados o en el seno de organizaciones internacionales, universales (Naciones Unidas) o regionales (OTAN, UEO, Unión Europea). Actividades cuya base jurídico-constitucional se encuentra no solo en el citado artículo 8.1 —cuya interpretación no debe llevar a descartar la posibilidad de ejercicio de funciones hacia el exterior, no confinadas, pues, puertas adentro de las fronteras del Estado—, sino en otras disposiciones de la propia Constitución (artículos 63.3, 94.1.b, 96.1, 97) que requieren una lectura contextual entre sí y con el referido precepto básico relativo a las funciones centrales de los ejércitos.",
          "Consecuentemente, y según se apunta en el Libro Blanco de la Defensa, la seguridad y la defensa nacionales se basan, por una parte, en la capacidad de defensa propia, y, por otra, en la seguridad compartida y la defensa colectiva, resultado, en este caso, de la solidaridad y la cohesión entre España y sus socios y aliados, en el marco de lo que se ha dado en llamar una «opción multinacional de defensa colectiva».",
          "Como se sabe, diversas causas de orden político-estratégico hicieron inviable en la práctica el esquema de seguridad colectiva diseñado en el capítulo VII de la Carta de las Naciones Unidas. Superada a finales de la década de los ochenta del pasado siglo la larga etapa de tensión bipolar, parecía que sería posible recuperar en su pureza prístina los mecanismos de aquel esquema. El primer ensayo, la guerra del Golfo en 1991, no respondió a esas expectativas, optándose en aquella ocasión por un _modus operandi_, introducido por la resolución 678 (1990) del Consejo de Seguridad —y reproducido en situaciones de crisis posteriores (Bosnia-Herzegovina, Somalia, Ruanda, Haití)—, consistente en autorizar a un grupo de Estados coaligados a utilizar en caso necesario la violencia bélica contra la parte o las partes transgresoras. Sin entrar aquí en una valoración jurídico-política de esta técnica de autorizaciones para el uso de la fuerza, lo cierto es que se corresponde con una práctica institucional en vías de consolidación, a través de la cual se produjo la participación de contingentes armados de diversos países en operaciones emprendidas en defensa de la legalidad internacional.",
          "En algunos casos, surge la posibilidad de que esas acciones autorizadas por el Consejo de Seguridad concurran con el despliegue de operaciones de paz en las zonas conflictivas y de que ciertos aspectos de tales acciones sean encomendados por los Estados interesados a organizaciones regionales: así, en el caso del conflicto de la ex Yugoslavia —en realidad, una cadena de conflictos interrelacionados—, en cuyo contexto convivieron o se sucedieron acciones coercitivas (conjuntas pero no institucionalizadas) con operaciones de mantenimiento de la paz (UNPROFOR) y, por transferencia de determinados aspectos del mandato de estas operaciones, con actuaciones de fuerzas multinacionales con cometidos específicos (IFOR y, sucesivamente, SFOR, guiadas o gobernadas por la OTAN) o de nuevas operaciones emergentes en el seno de la Organización Mundial (Misión de las Naciones Unidas en Bosnia-Herzegovina, UNMIBH). En estos casos pueden plantearse delicados problemas de deslinde de tareas y responsabilidades entre las operaciones de mantenimiento de la paz, los Estados interesados (en el contexto, en su caso, de un acuerdo de paz específico, como el Acuerdo para la Paz en Bosnia-Herzegovina suscrito a finales de 1995) y los acuerdos regionales delegados por ellos, así como de control institucional sobre la actuación de esas distintas instancias.",
          "Aparte de esas acciones de naturaleza coercitiva autorizadas por el Consejo de Seguridad, existen otros tipos de acciones, llevadas a cabo por fuerzas multinacionales, que pueden surgir de la disposición de ciertos Estados para establecer esas fuerzas y que cuentan con el beneplácito del Consejo de Seguridad. En este caso, las correspondientes acciones, que suelen responder a objetivos de carácter humanitario, necesitan la aceptación del Estado en cuyo territorio va a desarrollarse la operación, y se basan, por una parte, en una resolución del Consejo de Seguridad acogiendo el ofrecimiento de los Estados que se declaran dispuestos a constituir la fuerza multinacional y autorizando a estos a realizar la operación en forma neutral e imparcial para lograr los objetivos deseados, y, por otra parte, en un acuerdo específico entre el Estado receptor de la operación y los Estados integrantes de la fuerza así establecida. Un caso de la práctica que puede servir de ejemplo es el de la Fuerza Multinacional de Protección (FMP) en Albania, desplegada sobre la base de la resolución 1101 (1997) aprobada por el Consejo de Seguridad de las Naciones Unidas el 28 de marzo de 1997 ante la situación de crisis de dicho país, y para cuya actuación —consistente en dispensar protección a fin de que la entrega de asistencia humanitaria se realice en condiciones de seguridad y sin demora— hubo de suscribirse un acuerdo _ad hoc_ entre Albania y los Estados contribuyentes a la FMP (entre ellos España) relativo al estatuto de dicha Fuerza.",
          "Otro caso más reciente lo representa la autorización dada por el Consejo de Seguridad en virtud de su resolución 1386 (2001), adoptada el 20 de diciembre de 2001, para establecer, de acuerdo con lo previsto en el anexo 1 del Acuerdo sobre las disposiciones provisionales en Afganistán (Acuerdo de Bonn, alcanzado unos días antes de la adopción de la resolución), una Fuerza internacional de asistencia para la seguridad (ISAF) que apoye a la Autoridad Provisional afgana para que esta y el personal de las Naciones Unidas puedan realizar sus actividades en un entorno seguro; exhortando en la misma resolución a los Estados miembros de las Naciones Unidas a que aporten personal, equipo y otros recursos a dicha Fuerza y autorizando a aquellos que participen en ella, a que adopten todas las medidas necesarias para cumplir su mandato. Atendiendo esta exhortación, el Consejo de Ministros español aprobó, el 27 de diciembre de 2001, la participación de un máximo de 485 soldados españoles en la ISAF, que, de conformidad con la citada resolución del Consejo de Seguridad, habrá de desplegarse en Kabul y sus alrededores con carácter temporal (tres meses a partir de que la Fuerza sea operativa).",
          "Desde finales de 1988, fecha en que España destacó por vez primera un grupo de observadores militares en una misión de paz (la Misión de Verificación en Angola, UNAVEM), nuestro país viene participando en diversas operaciones de mantenimiento de la paz _lato sensu_, ya se trate de misiones de observación (UNAVEM I y II, MONUA, ONUCA, ONUSAL, MINUGUA, UNMIBH) o de fuerzas de mantenimiento de la paz (UNTAG, ONUMOZ, UNPROFOR, UNCRO, UNAMIR). Ello supone en la actualidad la presencia de más de tres mil militares españoles en operaciones de paz —incluidas aquí algunas lideradas desde el entorno aliado— en diferentes partes del globo, lo cual, como se ha señalado, implica el reconocimiento de España por parte de la comunidad internacional como país responsable, capaz, fiable y comprometido con la defensa de los principios de las Naciones Unidas."
        ],
        solucion: "Instituto de Estudios Estratégicos, texto adaptado por el tribunal, h. 2002. Las operaciones de paz de las Fuerzas Armadas españolas, 1988-2002. Se han corregido las erratas de la copia.",
        enlaces: [["Ver la copia del examen en la web de origen", "https://oposicionesgeografiaehistoria.es/preparador-madrid/wp-content/uploads/2019/06/CONVOCATORIA-2015.pdf"]]
      }
    ]
  },
  {
    id: "md-2015-2-geografia",
    examen: "md-2015",
    parte: "Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "¿Describir lugares o buscar leyes?",
    apartados: [
      "Comente el siguiente documento de carácter geográfico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "La metodología de una disciplina no es un cajón de sastre de técnicas especiales. En geografía, técnicas tales como la elaboración de mapas, los «métodos» de enseñanza, o las exposiciones históricas sobre el desarrollo de la ciencia se toman con frecuencia como metodología. El propósito de este trabajo es el de contribuir a disipar esta confusión. La metodología propiamente trata de la posición y objeto de una disciplina dentro del sistema total de las ciencias, y del carácter y naturaleza de sus conceptos.",
          "Los geógrafos que han escrito sobre el objeto y naturaleza de la geografía comienzan con frecuencia de forma apologética, como si tuvieran que justificar su misma existencia. Y extrañamente o quizás no tan extrañamente, psicológicamente hablando llegan a reivindicar demasiadas cosas. En tales escritos, la geografía, junto con la historia, aparece como la «ciencia integradora», completamente distinta a las otras disciplinas y cuya única importancia encuentra su expresión en los métodos especiales que debe usar para alcanzar sus profundos resultados. Por desgracia, los resultados reales de la investigación geográfica, aunque no deben ser minimizados, están un poco faltos de estas profundas y grandiosas visiones que uno esperaría de tan exuberantes caracterizaciones de la disciplina. En realidad, el desarrollo de la geografía ha sido más lento que el de algunas de las otras ciencias sociales, como por ejemplo la economía. Parte de este retraso quizás se deba a las irreales ambiciones que ha hecho nacer la confusa idea de una única ciencia integradora con una única metodología propia. Por otra parte, no hay necesidad de defensas que con mucha frecuencia preceden lamentaciones exageradas. Después de todo, la existencia de una disciplina es principalmente un resultado de la división del trabajo y no necesita ninguna justificación «metodológica».",
          "En este obvio sentido la geografía es sin ninguna duda un importante campo.",
          "Con el desarrollo de las ciencias naturales en los siglos XVIII y XIX quedó claro que la mera descripción era insuficiente. La descripción, incluso si es seguida por una clasificación, no explica la forma en que se distribuyen los fenómenos en el mundo. Explicar los fenómenos que se han descrito significa siempre reconocerlos como ejemplos de leyes. Otra forma de decir lo mismo es insistir en que la ciencia no está tan interesada en los hechos individuales como en los patrones que presentan. En geografía las variables fundamentales desde el punto de vista de la elaboración de patrones son naturalmente las espaciales, están regidas por leyes. Para esta nueva clase de trabajo deben facilitarse instrumentos en forma de conceptos y leyes. De aquí que la geografía tenga que ser concebida como la ciencia que se refiere a la formulación de leyes que rigen la distribución espacial de ciertas características en la superficie de la tierra. Esta última limitación es esencial: con el notable desarrollo de la geofísica, la astronomía y la geología, la geografía ya no puede seguir tratando de todo nuestro planeta, sino solo de la superficie del mismo y «de los fenómenos terrestres que ocupan su espacio».",
          "Humboldt y Ritter reconocieron como el objeto fundamental de la geografía el estudio de la forma en que los fenómenos naturales, incluyendo el hombre, se distribuyen en el espacio. Esto implica que los geógrafos deben describir y explicar la forma en que las cosas se combinan «para ocupar un área». Naturalmente estas combinaciones se modifican de un área a otra. Áreas distintas contienen distintos factores o los mismos factores en diferentes combinaciones. Tales diferencias, bien en la combinación de factores o bien en su disposición de un lugar a otro, constituyen el fundamento de la noción, de sentido común, de que las áreas son diferentes. Siguiendo a los geógrafos griegos, este punto de vista es denominado corográfico o corológico, según el nivel de abstracción. La geografía, pues, debe prestar atención a la disposición espacial de los fenómenos en un área y no a los fenómenos mismos. Lo que importa en geografía son las relaciones espaciales y no otras. Las relaciones no espaciales existentes entre los fenómenos en un área constituyen el objeto de otros especialistas tales como los geólogos, antropólogos y economistas. De todas las limitaciones que afectan a la geografía esta parece ser la más difícil de observar para los geógrafos. Incluso, a juzgar por algunas investigaciones recientes, los geógrafos no siempre distinguen claramente entre, por ejemplo, las relaciones sociales, por un lado, y las relaciones espaciales entre factores sociales por otro. Realmente, puede decirse sin exagerar que la mayor parte de lo que se encuentra en un área determinada es de primario interés para otros científicos sociales. Por ejemplo, las conexiones entre ideología y comportamiento político o las existentes entre los caracteres psicológicos de una población y sus instituciones económicas no conciernen al geógrafo. Si intenta explicar tales cuestiones, el geógrafo se convierte en un aprendiz de todo y oficia de nada. Lo mismo que los otros especialistas, el geógrafo haría mejor en cultivar su especialidad, es decir, el estudio de las leyes referentes a la organización espacial. Pero ello no significa que alguna de estas leyes «geográficas» no sean de interés de otras disciplinas."
        ],
        solucion: "Fred K. Schaefer, _Excepcionalismo en geografía_, 1953, clave de la geografía cuantitativa. Traducción de Horacio Capel, Universitat de Barcelona, 1971, pp. 32-35. La copia no nombra al autor.",
        enlaces: [["Ver la copia del examen en la web de origen", "https://oposicionesgeografiaehistoria.es/preparador-madrid/wp-content/uploads/2019/06/CONVOCATORIA-2015.pdf"]]
      }
    ]
  },
  {
    id: "md-2015-3-arte",
    examen: "md-2015",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Toledo con tormenta",
    apartados: [
      "Comente el siguiente documento de carácter artístico."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/md-2015-3-arte-1.jpg",
        ancho: 1100,
        alto: 848,
        alt: "Ciudad sobre una colina rocosa bajo un cielo oscuro, con un río y casas en primer término",
        solucion: "Ignacio Zuloaga, _Vista de Toledo_, hacia 1911-1920. Real Academia de Bellas Artes de San Fernando, Madrid.",
        credito: "Dominio público. Fotografía: Real Academia de Bellas Artes de San Fernando, sin el marco."
      }
    ]
  },
  {
    id: "mc-2015-1-geografia",
    examen: "mc-2015",
    parte: "Ejercicio 1 de 3",
    disciplina: "Geografía",
    titulo: "Todo el año llueve en tres meses",
    apartados: [
      "Comente el climograma en todos sus aspectos posibles y deduzca el tipo de clima al que pertenece. Realice un comentario sobre dicho clima, incluyendo la vegetación que le corresponde; sitúelo en el espacio del planeta."
    ],
    documentos: [
      {
        nombre: "Climograma",
        tipo: "Gráfico",
        imagen: "assets/practicas/mc-2015-1-geografia-1.svg",
        ancho: 760,
        alto: 774,
        alt: "Climograma con lluvias concentradas en julio, agosto y septiembre, y tabla con los datos de cada mes",
        solucion: "Climograma de Nueva Delhi. Clima monzónico, con invierno seco; Cwa según la copia.",
        credito: "Gráfico rehecho por OPÓgina con los datos del examen."
      }
    ]
  },
  {
    id: "mc-2015-2-historia",
    examen: "mc-2015",
    parte: "Ejercicio 2 de 3",
    disciplina: "Historia",
    titulo: "Lo que el Estado no puede tocar",
    apartados: [
      "Comente el fragmento del documento. Sitúelo en su contexto histórico, político y cronológico.",
      "Desarrolle sus ideas principales, indique la obra de la que procede y la trascendencia e influencia posterior que tuvo."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«… apelo a la conciencia de quienes persiguen, atormentan, destruyen y matan a otros hombres con el pretexto de la religión, y les pregunto si lo hacen por amistad y bondad hacia ellos o no. (…).",
          "Considero necesario, por encima de todo, distinguir con exactitud los asuntos del gobierno civil de los de la religión, y fijar los justos límites que hay entre unos y otros. (…).",
          "El Estado me parece una sociedad de hombres constituida solo para procurar, conservar y promover sus propios intereses civiles. Llamo intereses civiles a la vida, la libertad, la salud y el bienestar del cuerpo, y a la posesión de cosas externas, como dinero, tierras, casas, muebles y otras semejantes. El deber del magistrado civil es asegurar, mediante la ejecución imparcial de leyes iguales, a todo el pueblo en general y a cada uno de sus súbditos en particular, la justa posesión de estas cosas que pertenecen a la vida presente. (…).",
          "Nadie, en fin, ni las personas particulares, ni las Iglesias, ni siquiera los Estados, tiene título justo para invadir los derechos civiles y los bienes terrenales de otro con el pretexto de la religión»."
        ],
        solucion: "John Locke, _Carta sobre la tolerancia_, 1689.",
        credito: "El mismo pasaje que cayó, en traducción propia del inglés. Los cortes con (…) son del propio examen."
      }
    ]
  },
  {
    id: "mc-2015-3a-arte",
    examen: "mc-2015",
    parte: "Ejercicio 3 de 3, primera obra",
    disciplina: "Historia del Arte",
    titulo: "Un instante antes de ser árbol",
    apartados: [
      "Comente en su contexto histórico y cronológico estas obras de arte. Indique autor, título y la etapa artística a la que pertenece. Establezca las influencias."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/mc-2015-3a-arte-1.jpg",
        ancho: 644,
        alto: 975,
        alt: "Detalle de un grupo de mármol: un joven alcanza a una mujer que alza los brazos y grita",
        solucion: "Gian Lorenzo Bernini, _Apolo y Dafne_, 1622-1625. Galería Borghese, Roma.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "mc-2015-3b-arte",
    examen: "mc-2015",
    parte: "Ejercicio 3 de 3, segunda obra",
    disciplina: "Historia del Arte",
    titulo: "Animales pintados unos sobre otros",
    apartados: [
      "Comente en su contexto histórico y cronológico estas obras de arte. Indique autor, título y la etapa artística a la que pertenece. Establezca las influencias."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/mc-2015-3b-arte-1.jpg",
        ancho: 632,
        alto: 487,
        alt: "Calco en negro de un gran toro, otros animales, figuras humanas y signos superpuestos",
        solucion: "Pinturas rupestres de Cantos de la Visera, Yecla (Murcia): arte levantino y esquemático.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        tipo: "Pintura",
        imagen: "assets/practicas/mc-2015-3b-arte-2.jpg",
        ancho: 1100,
        alto: 741,
        alt: "Pared de roca rojiza con manchas de pintura muy gastadas",
        solucion: "Detalle de la pared con las pinturas.",
        credito: "Clemens Schmillen, CC BY-SA 4.0, Wikimedia Commons."
      }
    ]
  },
  {
    id: "an-2014-1a-historia",
    examen: "an-2014",
    parte: "Ejercicio práctico, 1A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Tres provincias para Augusto",
    apartados: [
      "Analice y comente el siguiente documento histórico."
    ],
    documentos: [
      {
        nombre: "Mapa histórico",
        tipo: "Mapa",
        imagen: "assets/practicas/an-2014-1a-historia-1.jpg",
        ancho: 1700,
        alto: 1161,
        alt: "Mapa de la península ibérica dividida en tres provincias romanas: Tarraconensis, Lusitania y Baetica",
        solucion: "División provincial de Hispania con Augusto: Tarraconense, Bética y Lusitania.",
        credito: "Mapa del examen rehecho por OPÓgina, calcado de la copia del preparador."
      }
    ]
  },
  {
    id: "an-2014-1b-historia",
    examen: "an-2014",
    parte: "Ejercicio práctico, 1B. Se elige A o B",
    disciplina: "Historia",
    titulo: "La península en veinte pedazos",
    apartados: [
      "Analice y comente el siguiente documento histórico."
    ],
    documentos: [
      {
        nombre: "Mapa histórico",
        tipo: "Mapa",
        imagen: "assets/practicas/an-2014-1b-historia-1.jpg",
        ancho: 1668,
        alto: 1318,
        alt: "Mapa de la península en 1080 con reinos cristianos al norte y numerosas taifas al sur",
        solucion: "La península ibérica en 1080: reinos cristianos y taifas.",
        credito: "Mapa del examen rehecho por OPÓgina, calcado de la copia del preparador. En ella casi no se leen Tudela, Huesca, Lérida, Tortosa, Medinaceli y Denia: esos nombres son la lectura más probable."
      }
    ]
  },
  {
    id: "an-2014-2a-geografia",
    examen: "an-2014",
    parte: "Ejercicio práctico, 2A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Cárcavas, cine y muy poca lluvia",
    apartados: [
      "Analice y comente el siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/an-2014-2a-geografia-1.jpg",
        ancho: 555,
        alto: 418,
        alt: "Lomas desnudas surcadas por cárcavas, con luz baja de sol, y sierras al fondo",
        solucion: "Desierto de Tabernas (Almería).",
        credito: "La misma fotografía del examen, con más calidad; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes.",
        enlaces: [["Dónde se publicó", "https://comunidadbiker-mtb.com/cronica-iii-ultra-trail-btt-tabernas-desert-por-anika/"]]
      }
    ]
  },
  {
    id: "an-2014-2b-geografia",
    examen: "an-2014",
    parte: "Ejercicio práctico, 2B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Un lago donde hubo hielo",
    apartados: [
      "Analice y comente el siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/an-2014-2b-geografia-1.jpg",
        ancho: 665,
        alto: 517,
        alt: "Lago al pie de una peña caliza, con praderas y un camino en primer término",
        solucion: "Lago Enol, Covadonga (Asturias).",
        credito: "Imagen tomada del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "an-2014-3a-arte",
    examen: "an-2014",
    parte: "Ejercicio práctico, 3A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Un sol de columnas retorcidas",
    apartados: [
      "Analice y comente la siguiente representación artística."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/an-2014-3a-arte-1.jpg",
        ancho: 668,
        alto: 700,
        alt: "Fachada barroca vista en escorzo desde abajo, con arcos, ventanas y una cúpula de tejas azules",
        solucion: "Leonardo de Figueroa, iglesia de San Luis de los Franceses, Sevilla, 1699-1731.",
        credito: "Imagen tomada del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "an-2014-3b-arte",
    examen: "an-2014",
    parte: "Ejercicio práctico, 3B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Una puerta gótica en la ciudad del Renacimiento",
    apartados: [
      "Analice y comente la siguiente representación artística."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/an-2014-3b-arte-1.jpg",
        ancho: 699,
        alto: 480,
        alt: "Iglesia de piedra vista desde un ángulo, con gran portada gótica de arquivoltas y escalinata",
        solucion: "Iglesia de San Pablo, Úbeda (Jaén), con portada del gótico final.",
        credito: "Imagen tomada del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ar-2014-a1-historia",
    examen: "ar-2014",
    parte: "Apartado a, texto 1",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "Injusta, inicua y tiránica",
    apartados: [
      "Análisis y comentario de uno de los siguientes documentos históricos."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Que esta guerra es injusta se demuestra, en primer lugar, teniendo en cuenta que ninguna guerra es justa si no hay alguna causa para declararla, es decir, si no hay alguna causa por la que el pueblo contra el cual se mueve la guerra la merezca, como haber hecho alguna injuria al atacante. Pero el pueblo infiel que vive en su patria separada de los confines de los cristianos, y al que se decide atacar con la guerra sin más razones que la de sujetarlo al imperio de estos, la de que se disponga a recibir la religión cristiana y la de que se quiten los impedimentos de la fe, no le ha hecho al pueblo cristiano ninguna injuria por la cual merezca ser atacado por la guerra; luego esta guerra es injusta…",
          "Esta guerra es inicua, y la razón es que daña la piedad referente a Dios. La daña disminuyendo o poniendo obstáculos a la misma piedad divina, al culto y honor divinos, obstáculos que se acrecentarán con la dilación de la fe de la conversión de los gentiles a quienes estos hombres escandalizan, despedazan y matan…",
          "Es, finalmente, una guerra tiránica. Primero, porque es violenta y cruel, y se hace sin haber culpa ni causa, como obra propia de ladrones, salteadores y tiranos; porque no tienen ningún derecho para hacer las cosas profundamente injuriosas y nefandas que hacen, trayéndoles a los gentiles las mayores plagas, angustias y calamidades, como si fueran, que de hecho lo son, una ruina de la mayor parte del género humano. Segundo, porque anteponen su propia utilidad particular y temporal, cosa que es propia de los tiranos, al bien común y universal, es decir, al honor divino y a la salvación y vida espiritual y temporal de innumerables personas y pueblos.",
          "De donde se deduce que el principado adquirido con tal guerra es injusto, malo y tiránico, y está lleno de las maldiciones de Dios."
        ],
        solucion: "Bartolomé de las Casas, _De unico vocationis modo omnium gentium ad veram religionem_ (Del único modo de atraer a todos los pueblos a la verdadera religión), 1536-1537.",
        enlaces: [["Ver la copia del preparador, página 3", "https://rafaelmontes.net/?descargar_pdf=2961"]]
      }
    ]
  },
  {
    id: "ar-2014-a2-historia",
    examen: "ar-2014",
    parte: "Apartado a, texto 2",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "Castigo en las calles de Zaragoza",
    apartados: [
      "Análisis y comentario de uno de los siguientes documentos históricos."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«[A Juan de Esperandeo, zurrador, acusado de la muerte de Pedro Arbués,] lo arrastraron vivo, y delante de la puerta mayor de la Seo le cortaron las dos manos, y de allí lo llevaron arrastrando al mercado, y en la horca le cortaron la cabeza y le hicieron cuartos, y las manos las enclavaron en la puerta pequeña de la Diputación, y los cuartos por los caminos.",
          "[A Vidal Durango, su criado y ayudante en el crimen, no se le dio el mismo castigo:] fue Vidau arrastrado por la ciudad, y vuelto a la plaza de la Seo lo ahogaron y cortaron las manos, y esto se hizo por no darle tanta pena como al otro, porque dijo toda la verdad; y después de muerto lo arrastraron hasta el mercado y le hicieron allí cuartos, que los pusieron por los caminos, y las manos en la puerta de la Diputación»."
        ],
        solucion: "Relación de los autos de fe de Zaragoza: ejecución, el 30 de junio de 1486, de Juan de Esperandeu y de su criado Vidau Durango por el asesinato del inquisidor Pedro Arbués (1485). En el examen, citada por José Ángel Sesma Muñoz en su estudio sobre la Inquisición en la Corona de Aragón.",
        credito: "El mismo pasaje que cayó, tomado de la _Memoria de diversos autos_, que publicó Henry Charles Lea en _A History of the Inquisition of Spain_ (1906), con la grafía modernizada. Entre corchetes, lo que el examen aclaraba en otras palabras.",
        enlaces: [["Leer el texto en la copia del preparador, página 4", "https://rafaelmontes.net/?descargar_pdf=2961"]]
      }
    ]
  },
  {
    id: "ar-2014-b1-geografia",
    examen: "ar-2014",
    parte: "Apartado b, propuesta 1",
    disciplina: "Geografía",
    titulo: "Crestas paralelas y el sol de diciembre",
    apartados: [
      "Análisis y comentario de la imagen.",
      "Calcule la inclinación máxima de los rayos solares en Madrid, latitud 40° 24’, el día 22 de diciembre. Razone el proceso.",
      "El día del equinoccio de otoño el Sol pasa por el meridiano de un pueblo situado en el hemisferio sur, a una altura de 67° 14’. ¿Cuál es su latitud? Razone el proceso."
    ],
    documentos: [
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/ar-2014-b1-geografia-1.jpg",
        ancho: 1091,
        alto: 640,
        alt: "Sierras paralelas de crestas parecidas que se alejan entre la bruma, con rocas en primer término",
        solucion: "Relieve apalachense. Madrid: 26° 10’. Pueblo: 22° 46’ sur.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ar-2014-b2-geografia",
    examen: "ar-2014",
    parte: "Apartado b, propuesta 2",
    disciplina: "Geografía",
    titulo: "Un órgano de piedra frente al mar",
    apartados: [
      "Análisis y comentario de la imagen.",
      "Calcule la inclinación máxima de los rayos solares en la isla de Gough, latitud 40° 00’ S, el día 22 de diciembre. Razone el proceso.",
      "Calcule entre qué valores máximo y mínimo oscila el ángulo con que inciden los rayos solares en Madrid, latitud 40° 24’ N, a mediodía, a lo largo del año. Razone el proceso."
    ],
    documentos: [
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/ar-2014-b2-geografia-1.jpg",
        ancho: 938,
        alto: 1250,
        alt: "Acantilado formado por columnas de roca verticales sobre el mar",
        solucion: "Los Órganos, La Gomera: disyunción columnar en una roca volcánica. Gough: 73° 26’. Madrid: entre 26° 10’ y 73° 02’.",
        credito: "El mismo lugar que cayó: CC BY-SA 3.0, Wikimedia Commons."
      }
    ]
  },
  {
    id: "ar-2014-c1-arte",
    examen: "ar-2014",
    parte: "Apartado c, propuesta 1",
    disciplina: "Historia del Arte",
    titulo: "Una novia de cristal que nunca se casa",
    apartados: [
      "Análisis de la obra atendiendo a su contexto histórico y artístico; análisis, materiales, interpretación; importancia del autor en el mundo del arte, influencias y relaciones. Enumeración de otras obras del autor o su entorno."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ar-2014-c1-arte-1.jpg",
        ancho: 866,
        alto: 1088,
        alt: "Dos grandes paneles de vidrio con figuras mecánicas y una red de grietas",
        solucion: "Marcel Duchamp, _La novia desnudada por sus solteros, incluso_ o _El gran vidrio_, 1915-1923. Philadelphia Museum of Art.",
        credito: "© Association Marcel Duchamp / VEGAP. Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ar-2014-c2-arte",
    examen: "ar-2014",
    parte: "Apartado c, propuesta 2",
    disciplina: "Historia del Arte",
    titulo: "Una torre que quería ser árbol",
    apartados: [
      "Análisis de la obra atendiendo a su contexto histórico y artístico; análisis, materiales, interpretación; importancia del autor en el mundo del arte, influencias y relaciones. Enumeración de otras obras del autor o su entorno."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ar-2014-c2-arte-1.jpg",
        ancho: 1030,
        alto: 1100,
        alt: "Planta de una torre: núcleos y estancias circulares agrupados alrededor de una escalera central",
        solucion: "Francisco Javier Sáenz de Oiza, Torres Blancas, Madrid, 1964-1969.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ga-2014-a1-historia",
    examen: "ga-2014",
    parte: "Ejercicio práctico, a.1",
    disciplina: "Historia",
    titulo: "El contador que vio salir la plata",
    apartados: [
      "Análisis y comentario del siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Valladolid, 1 de marzo de 1558",
          "«En el nombre de la Santísima Trinidad (…) la orden que da Luis Ortiz, Contador de Castilla de S. M. y vecino de la ciudad de Burgos, para que no salgan los dineros de estos Reinos de España, antes vengan de otros a ellos, y para que bajen las cosas de los excesivos precios en que al presente están (…)",
          "Lo primero que se deroguen las leyes del Reino por las cuales están los oficiales manuales aniquilados y despreciados y se promulguen y hagan otras a favor de ellos, dándoles honra y trabajo (…)",
          "Lo primero se ha de considerar que la principal fuente del dinero del mundo es España, así por lo que en ella nace como por lo que viene de Indias. Y si se conservase en estos Reinos no podría ser menos sino que el poderosísimo Rey y señor nuestro allanase y sujetase con ello la mayor parte del universo que es de infieles, e hiciese que los otros Príncipes cristianos, no teniendo con qué le hacer la guerra, tuviesen por bien de hacer una paz perpetua con su Majestad, lo que redundaría en gran ensalzamiento de nuestra santa fe católica (…)»."
        ],
        solucion: "Luis Ortiz, _Memorial_ al rey para que no salgan dineros de España, 1558."
      }
    ]
  },
  {
    id: "ga-2014-a2-historia",
    examen: "ga-2014",
    parte: "Ejercicio práctico, a.2",
    disciplina: "Historia",
    titulo: "Europa se llena de raíles",
    apartados: [
      "Análisis y comentario del siguiente mapa."
    ],
    documentos: [
      {
        nombre: "Mapa histórico",
        tipo: "Mapa",
        imagen: "assets/practicas/ga-2014-a2-historia-1.svg",
        ancho: 1100,
        alto: 526,
        alt: "Dos mapas de Europa con la red de ferrocarril en 1840 y en 1880",
        solucion: "La red ferroviaria europea en 1840 y en 1880.",
        credito: "Redibujado en vector por OPÓgina a partir de la imagen del examen, según la copia del preparador; autoría del original sin indicar. Costas y ríos: Natural Earth, dominio público. Las vías están calcadas de la copia; donde la red es más densa, son aproximadas."
      }
    ]
  },
  {
    id: "ga-2014-b1-geografia",
    examen: "ga-2014",
    parte: "Ejercicio práctico, b.1",
    disciplina: "Geografía",
    titulo: "Dos líneas que tardaron en juntarse",
    apartados: [
      "Análisis y comentario de la gráfica."
    ],
    documentos: [
      {
        nombre: "Gráfico de líneas",
        tipo: "Gráfico",
        imagen: "assets/practicas/ga-2014-b1-geografia-1.svg",
        ancho: 1100,
        alto: 760,
        alt: "Dos curvas, de natalidad y mortalidad en España, que descienden desde el siglo XIX",
        solucion: "Transición demográfica en España, 1858-2007.",
        credito: "Redibujado en vector por OPÓgina a partir de la imagen del examen, según la copia del preparador; autoría del original sin indicar. Los valores se han leído sobre la gráfica y son aproximados. Datos: Instituto Nacional de Estadística."
      }
    ]
  },
  {
    id: "ga-2014-b2-geografia",
    examen: "ga-2014",
    parte: "Ejercicio práctico, b.2",
    disciplina: "Geografía",
    titulo: "Pliegues con nombre francés",
    apartados: [
      "Análisis y comentario de la imagen, identificando las principales formas de relieve."
    ],
    documentos: [
      {
        nombre: "Bloque diagrama",
        tipo: "Gráfico",
        imagen: "assets/practicas/ga-2014-b2-geografia-1.svg",
        ancho: 1100,
        alto: 440,
        alt: "Bloque diagrama de un relieve plegado de calizas y margas, con cinco sectores de la A a la E y números",
        solucion: "Relieve jurásico. A, pliegues enteros; B, pliegues que la erosión empieza a abrir; C, relieve invertido, con sinclinales colgados; D, pliegues fallados y volcados, con crestas; E, capas inclinadas hacia un solo lado. Es la lectura de OPÓgina: la copia no da la lista de los números.",
        credito: "Calcado en vector por OPÓgina a partir de la imagen del examen, según la copia del preparador; autoría del original sin indicar."
      }
    ]
  },
  {
    id: "ga-2014-c-arte",
    examen: "ga-2014",
    parte: "Ejercicio práctico, c",
    disciplina: "Historia del Arte",
    titulo: "Dos espirales que cuentan una victoria",
    apartados: [
      "Compare, identifique y comente estas dos láminas de arte."
    ],
    documentos: [
      {
        nombre: "Dibujo",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ga-2014-c-arte-1.jpg",
        ancho: 697,
        alto: 743,
        alt: "Dibujo del proyecto de una torre inclinada de armazón metálico en espiral",
        solucion: "Vladímir Tatlin, _Monumento a la Tercera Internacional_, 1919-1920.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      },
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ga-2014-c-arte-2.jpg",
        ancho: 560,
        alto: 747,
        alt: "Columna romana cubierta por una banda de relieves en espiral",
        solucion: "Columna de Marco Aurelio, Roma, 176-192.",
        credito: "Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "md-2014-1-historia",
    examen: "md-2014",
    parte: "Ejercicio 1 de 3",
    disciplina: "Historia",
    titulo: "Escribir para que no se olvide",
    apartados: [
      "Comente el siguiente documento de carácter histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«A su señor, el serenísimo, invicto y siempre augusto Fernando, por la gracia de Dios rey de Castilla y Toledo, León y Galicia, Córdoba y Murcia, Rodrigo, indigno sacerdote de la silla de Toledo, [dedica] esta obrita, y al Rey de reyes con eterna devoción.",
          "La fiel antigüedad y la antigua fidelidad de los primitivos, maestra y madre de los venideros, creyó que sería tenida en poco si estimaba que ella había nacido para su exclusivo beneficio. Pero como a través de los hechos inmateriales de Dios comprendieran que, por causa de la muerte, no podían subsistir los conocimientos que sobre los comportamientos de las criaturas habían ido acumulando poco a poco con la ayuda de la divina revelación, el trabajo constante, la enseñanza, la experiencia, la memoria y la inteligencia, a fuerza de intentos lograron transmitir a sus descendientes los hechos probados y el significado de las figuras y, teniendo por guía al espíritu, abarcaron el presente y anticiparon el futuro por medio de averiguaciones. Pero el olvido, eterno enemigo de la memoria, y la incuria que siempre le acompaña velaron lo que la escrupulosidad había descubierto. Sin embargo, con el fin de que el abandono, enemigo del saber, no cerrara los caminos del conocimiento, quienes tenían a la sabiduría como punto de referencia y la anteponían a todo lo demás inventaron los signos de las letras y las unieron en sílabas para formar con ellas palabras con las que, como los tejedores con el hilo y el tejido, se pudiese formar el discurso, y, por medio de ello, comunicaran a las siguientes generaciones lo pasado como si fuera del momento y, con la escritura, preservaran para el futuro el permanente avance de las artes liberales y los útiles inventos prácticos.",
          "El curso de las estrellas, el movimiento de los planetas, la posición de los signos, el efecto de los astros —todo lo cual lo halló el infatigable afán de los astrónomos—, las partes de la geometría de las figuras, la diferencia de los grados, la distancia de los puntos, con qué obstáculo se ennegrece la resplandeciente luna, con qué eclipse se oscurece el brillo del sol, con qué método tuvieron conocimiento de las hierbas y su eficacia en la práctica, todo esto, si no existiera la escritura, ¿qué mente podría, por más esfuerzo que aplicara, recordarlo —y no digo ya hallarlo— si no le hubiera precedido la noticia de lo que antecedió y que los primitivos dejaron por escrito a sus descendientes?",
          "Pero como las aficiones de los hombres son tan enormemente dispares, su infatigable preocupación relató con idéntica sabiduría e igual afán las acciones de los sabios y de los necios, de los fieles y de los paganos, los valores católicos y mundanos, las leyes canónicas y civiles, con la finalidad de que por medio de todo ello el curso del mundo prosiga con rectitud; también las hazañas de los príncipes, a algunos de los cuales la indolencia hizo despreciables y a otros la sabiduría, la valentía, la generosidad y la justicia los consagró para los siglos venideros, a fin de que se vea a las claras cuán diferente fue el final de cada uno y aprendan los descendientes a basarse en los buenos ejemplos y a apartarse de la senda de los malos, porque aunque parezca que el Señor se olvida ocasionalmente de los buenos, al final no les niega su misericordia, y también, si los impíos tienen éxito alguna vez, se debe a que son empujados hacia arriba para que su caída sea mayor.",
          "Pues, sobre la creación del mundo, la sucesión de los patriarcas, la salida de Egipto, la ley antigua, los reyes de Tierra Santa, su aniquilación, la Anunciación, Nacimiento, Pasión, Resurrección y Ascensión del Señor Jesucristo, una vez que la muerte ha eliminado a los testigos, ¿quién podría saber algo con exactitud si no dejaran fe de ello las obras canónicas o los Evangelios? Estamos tanto más obligados a sus autores en cuanto que por su doctrina nos adentramos en el conocimiento del pasado.",
          "Del mismo modo, sin la escritura habrían desaparecido del recuerdo los gloriosos combates de los romanos y de los demás pueblos que con sorprendente variedad existieron en el mundo. Pues como el devenir de las Españas, repetido bajo las sangrientas catástrofes de los distintos reyes, no solo ha cambiado su lengua, sino que ha olvidado el principio de su raza, sacudida por la diversidad de sus gobernantes, casi se desconoce ya la gente y el origen de los habitantes de España.",
          "Por tanto, ya que la excelencia de vuestra majestad tuvo a bien recurrir a la ignorancia de mi pobre persona para que me afanara en relatar, a petición vuestra, lo que viniese a mi memoria de las antigüedades de España y también de lo que acaeció en los tiempos antiguos y modernos, y para que a través de la investigación de mis escritos hiciera llegar a conocimiento de vuestra curiosidad los pueblos de los que España sufrió calamidades y el origen de los reyes hispanos y las hazañas de los que persiguieron las glorias de sus antepasados con su gloriosa imitación, yo, ciertamente, me siento incapaz de negarme a los ruegos de tal y tan magnífico señor y, por respeto, me veo obligado a intentar lo que a duras penas me es posible.",
          "Pues en la época de la destrucción de los árabes los escritos y los códices acompañaron en la muerte a la patria, salvo los pocos que se salvaron por el cuidado de los diligentes. De esta forma, a partir de las obras de los Santos Isidoro e Ildefonso y de Isidoro el Joven y de Hidacio, obispo de Galicia, y de Sulpicio de Aquitania y de los Concilios de Toledo y de Jordanes, canciller del sacro palacio, y de Claudio Ptolomeo, magnífico descriptor del orbe de la tierra, y de Dión, que fue escritor cierto de la historia goda, y de Pompeyo Trogo, que fue infatigable descifrador de las historias orientales, y de otros escritos que, leídos con trabajo en pergaminos y pieles, con más trabajo recopilé, me he esforzado con honestidad, en la medida de mis posibilidades, para poner en pie la historia de España que con tanto interés me pedisteis, desde los tiempos de Jafe, hijo de Noé, hasta el vuestro, gloriosísimo rey Fernando.",
          "Entre todos los príncipes los siglos tuvieron por principales a los reyes de los godos y los transmitieron de generación en generación, y sus grandezas las he continuado hasta el tiempo que me precedió, añadiendo algunas leyendas que se cuentan de ellos, y también los desastres que con antelación sufrió España, lugar en el que se asentaron como posesión definitiva después de haber recorrido y asolado las provincias de Asia y Europa, y donde también padecieron el juicio de Dios por medio de los árabes en el reinado de Rodrigo.",
          "Así pues, para vos, ínclito don Fernando, rey de Castilla y Toledo, León y Galicia, Córdoba y Murcia, descendiente de los primeros habitantes de las Españas, yo, Rodrigo, indigno sacerdote de la silla de Toledo, con torpe pluma y escasa sabiduría he recopilado para pregón de nuestro pueblo y gloria de vuestra majestad no solo las batallas que Hércules realizó contra los antepasados y los castigos morales que los romanos les infligieron, sino también las ruinas en las que desaparecieron los vándalos, silingos, alanos y suevos, según he podido recoger de los escritos antiguos y de la fiel narración, pidiendo perdón por haberme atrevido a entregar a la curiosidad de los lectores y a poner al alcance de tan gran rey un presente tan pequeño»."
        ],
        solucion: "Rodrigo Jiménez de Rada, _Historia de los hechos de España_ (_De rebus Hispaniae_), prólogo, 1243.",
        credito: "El texto completo que cayó, en la traducción castellana del examen. Solo se han corregido las erratas de la copia.",
        enlaces: [["Leer el texto en la web de origen", "https://oposicionesgeografiaehistoria.es/preparador-madrid/wp-content/uploads/2019/06/CONVOCATORIA-2014.pdf"]]
      }
    ]
  },
  {
    id: "md-2014-2-geografia",
    examen: "md-2014",
    parte: "Ejercicio 2 de 3",
    disciplina: "Geografía",
    titulo: "Un mapa que tumba el cilindro",
    apartados: [
      "Comente el siguiente documento de carácter geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/md-2014-2-geografia-1.jpg",
        ancho: 667,
        alto: 1046,
        alt: "Mapa del mundo con una red de meridianos curvos y las masas de tierra muy deformadas",
        solucion: "Proyección de Mercator transversa, con meridiano central en 90° O.",
        credito: "Mapa rehecho por OPÓgina con la misma proyección; datos de Natural Earth, dominio público."
      }
    ]
  },
  {
    id: "md-2014-3-arte",
    examen: "md-2014",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Un Cristo a punto de caerse",
    apartados: [
      "Comente el siguiente documento de carácter artístico."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/md-2014-3-arte-1.jpg",
        ancho: 580,
        alto: 1250,
        alt: "Escultura de madera policromada de un hombre delgado con manto dorado y corona de espinas",
        solucion: "Alonso Berruguete, _Ecce Homo_, hacia 1525. Museo Nacional de Escultura, Valladolid.",
        credito: "Rodelar, CC BY-SA 3.0, Wikimedia Commons, recortada."
      }
    ]
  },
  {
    id: "ib-2026-m-a-historia",
    examen: "ib-2026-m-a",
    parte: "Mallorca, opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Un articulista con seudónimo muy conocido",
    apartados: [
      "A partir de la lectura del siguiente texto, y sirviéndose de él, redacte un comentario de texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "¿Democracia?",
          "«El espectáculo lamentable que la Organización de las Naciones Unidas ha dado recientemente al mundo con el que ha dado en llamarse el “caso de España”, si monstruoso resulta para el observador desde el exterior, cuando se conoce en su interior revela el caso de inmoralidad mayor que registra la Historia. Dejando a un lado los hechos, a todas luces ilegales, reconocidos una y otra vez por los propios actores, de falta de jurisdicción, de quebrantamiento de los propios Estatutos de la Organización, de falta a los deberes más elementales por el secretario y presidente de la Organización, de incompatibilidad de muchos de los componentes del Comité y Asamblea y de ausencia absoluta de juridicidad en todos los actos realizados, que quitan todo valor y anulan los acuerdos, que más temprano o más tarde habrá que revisar, existen otros hechos en torno a lo ocurrido, merecedores de nuestra atención.",
          "El espectáculo se ha enunciado bajo la invocación de la democracia, y lo primero es preguntar: ¿Dónde está la democracia? ¿Existe, por acaso, en Rusia, bajo el imperio de la dictadura soviética, durante más de un cuarto de siglo; en la Ucrania o en la Rusia Blanca, tan artificialmente representadas y donde está universalmente reconocido no se disfrutan los menores derechos de la personalidad humana? ¿Existe en Polonia, Checoslovaquia, Bulgaria, Rumania, Yugoslavia y tantos otros pueblos bajo la tiranía de los agentes comunistas? ¿Se practica en las otras naciones, también representadas, de Gobiernos elevados al poder por la revuelta o bajo dictaduras mejor o peor disfrazadas?»",
          "Jakim Boor (diario «Arriba», Madrid, 5 de enero de 1947)."
        ],
        solucion: "Francisco Franco, con el seudónimo de Jakim Boor, _Arriba_, 5 de enero de 1947.",
        enlaces: [["Leer el texto en el examen", "https://fcallejah.github.io/opogina-geh/examenes/2026-illes-balears-practico-opcion-a.pdf"]]
      }
    ]
  },
  {
    id: "ib-2026-m-a-geografia",
    examen: "ib-2026-m-a",
    parte: "Mallorca, opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Las islas que no se pueden urbanizar",
    apartados: [
      "Comente el siguiente mapa."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ib-2026-m-a-geografia-1.jpg",
        ancho: 1100,
        alto: 895,
        alt: "Mapa de las Illes Balears con los espacios naturales protegidos en distintos colores",
        solucion: "Espacios protegidos de las Illes Balears, 2026.",
        credito: "Imagen tomada del examen. Fuente: Govern de les Illes Balears."
      }
    ]
  },
  {
    id: "ib-2026-m-a-arte",
    examen: "ib-2026-m-a",
    parte: "Mallorca, opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Un edificio que duró ocho meses",
    apartados: [
      "Analice, comente y contextualice la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ib-2026-m-a-arte-1.jpg",
        ancho: 1100,
        alto: 769,
        alt: "Edificio bajo de cubierta plana junto a un estanque, con muros de piedra y vidrio",
        solucion: "Ludwig Mies van der Rohe, Pabellón de Alemania en la Exposición Internacional de Barcelona, 1929; reconstruido en 1983-1986.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2026-m-b-historia",
    examen: "ib-2026-m-b",
    parte: "Mallorca, opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "Una revolución que no hizo caso al libro",
    apartados: [
      "A partir de la lectura del siguiente texto, y sirviéndose de él, redacte un comentario de texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«La revolución de los bolcheviques se ha injertado definitivamente en la revolución general del pueblo ruso. Los maximalistas, que hasta hace dos meses habían sido el fermento necesario para que los acontecimientos no se estancaran, para que la marcha hacia el futuro no se detuviera y diera lugar a una forma definitiva de arreglo —que habría sido un arreglo burgués—, se han adueñado del poder, han establecido su dictadura y están elaborando las formas socialistas en las que la revolución tendrá por fin que asentarse para seguir desarrollándose de forma armónica, sin choques demasiado grandes, a partir de las grandes conquistas ya realizadas.",
          "La revolución de los bolcheviques está hecha más de ideología que de hechos. (Por eso, en el fondo, poco nos importa saber más de lo que sabemos). Es la revolución contra “El capital” de Karl Marx. “El capital” de Marx era, en Rusia, el libro de los burgueses más que el de los proletarios. Era la demostración crítica de la necesidad fatal de que en Rusia se formara una burguesía, se iniciara una era capitalista, se instaurase una civilización de tipo occidental, antes de que el proletariado pudiera siquiera pensar en su emancipación, en sus reivindicaciones de clase, en su revolución. Los hechos han superado las ideologías. Los hechos han hecho estallar los esquemas críticos dentro de los cuales la historia de Rusia habría tenido que desarrollarse según los cánones del materialismo histórico. Los bolcheviques reniegan de Karl Marx: afirman, con el testimonio de la acción realizada, de las conquistas logradas, que los cánones del materialismo histórico no son tan férreos como se podría pensar y como se ha pensado.",
          "Y, sin embargo, también en estos acontecimientos hay una fatalidad, y si los bolcheviques reniegan de algunas afirmaciones de “El capital”, no reniegan de su pensamiento inmanente, vivificador. No son “marxistas”, eso es todo; no han compilado con las obras del Maestro una doctrina exterior, de afirmaciones dogmáticas e indiscutibles. Viven el pensamiento marxista, el que no muere nunca, que es la continuación del pensamiento idealista italiano y alemán, y que en Marx se había contaminado de incrustaciones positivistas y naturalistas. Y este pensamiento pone siempre como máximo factor de la historia no los hechos económicos en bruto, sino al hombre, la sociedad de los hombres, de los hombres que se acercan unos a otros, se entienden entre sí, desarrollan a través de estos contactos (civilización) una voluntad social, colectiva, y comprenden los hechos económicos, y los juzgan, y los adaptan a su voluntad, hasta que esta se convierte en el motor de la economía, en la que da forma a la realidad objetiva, que vive, y se mueve, y toma el carácter de una materia telúrica en ebullición, que puede ser encauzada allí donde la voluntad quiera y como la voluntad quiera. (…)",
          "(…) Normalmente, las dos clases del mundo capitalista crean la historia a través de la lucha de clases, cada vez más intensa. El proletariado siente su miseria actual, está en continuo estado de malestar y presiona sobre la burguesía para mejorar sus propias condiciones. Lucha, obliga a la burguesía a mejorar la técnica de la producción, a hacerla más útil, para que sea posible satisfacer sus necesidades más urgentes. (…)",
          "Esto, normalmente. Cuando los hechos se repiten con cierto ritmo. Cuando la historia se desarrolla por momentos cada vez más complejos y ricos de significado y de valor, pero, a pesar de todo, semejantes. (…)",
          "La prédica socialista ha puesto al pueblo ruso en contacto con las experiencias de los otros proletariados. La prédica socialista hace vivir dramáticamente en un instante la historia del proletariado, sus luchas contra el capitalismo, la larga serie de esfuerzos que tiene que hacer para emanciparse idealmente de los vínculos del servilismo que lo hacían abyecto, para convertirse en conciencia nueva, en testigo actual de un mundo por venir. La prédica socialista ha creado la voluntad social del pueblo ruso. ¿Por qué debería esperar ese pueblo a que la historia de Inglaterra se repita en Rusia, a que en Rusia se forme una burguesía, a que se suscite la lucha de clases, para que nazca la conciencia de clase y llegue por fin la catástrofe del mundo capitalista? (…)",
          "Se tiene la impresión de que los maximalistas han sido en este momento la expresión espontánea, biológicamente necesaria, para que la humanidad rusa no cayera en la ruina más horrible; para que, absorbida en el trabajo gigantesco y autónomo de su propia regeneración, pudiera sentir menos los estímulos del lobo hambriento, y Rusia no se convirtiera en un enorme matadero de fieras que se despedazan entre sí»."
        ],
        solucion: "Antonio Gramsci, «La revolución contra “El capital”», _Il Grido del Popolo_, 1 de diciembre de 1917.",
        credito: "Todo el fragmento que cayó, en traducción propia del italiano. El examen lo daba en catalán.",
        enlaces: [["Leer el texto en el examen", "https://fcallejah.github.io/opogina-geh/examenes/2026-illes-balears-practico-opcion-b.pdf"]]
      }
    ]
  },
  {
    id: "ib-2026-m-b-geografia",
    examen: "ib-2026-m-b",
    parte: "Mallorca, opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Rojo alrededor de Madrid, verde alrededor de casi todo",
    apartados: [
      "Comente el siguiente mapa."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ib-2026-m-b-geografia-1.jpg",
        ancho: 1100,
        alto: 518,
        alt: "Mapa de los municipios de España coloreados según la variación de su población entre 2017 y 2024",
        solucion: "Tasa de variación de la población por municipios, 2017-2024.",
        credito: "Imagen tomada del examen. Fuente: _Ciudad y Territorio. Estudios Territoriales_, con datos del INE."
      }
    ]
  },
  {
    id: "ib-2026-m-b-arte",
    examen: "ib-2026-m-b",
    parte: "Mallorca, opción B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "La pintora se pone el traje de otra",
    apartados: [
      "Analice, comente y contextualice la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2026-m-b-arte-1.jpg",
        ancho: 1100,
        alto: 1212,
        alt: "Mujer con turbante y vestido azul que toca un laúd y mira de frente",
        solucion: "Artemisia Gentileschi, _Autorretrato como tañedora de laúd_, hacia 1615-1618. Wadsworth Atheneum, Hartford.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2026-e-a-historia",
    examen: "ib-2026-e-a",
    parte: "Ibiza y Formentera, opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "De la ley a la ley",
    apartados: [
      "Haga el comentario de esta fuente."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Remitido a consulta de la Nación y ratificado por mayoría de votos en el referéndum celebrado el día quince de diciembre de mil novecientos setenta y seis el Proyecto de Ley para la Reforma Política, de rango Fundamental, que había sido aprobado por las Cortes en sesión plenaria del dieciocho de noviembre de mil novecientos setenta y seis, dispongo:",
          "Artículo primero. Uno. La democracia, en el Estado español, se basa en la supremacía de la Ley, expresión de la voluntad soberana del pueblo.",
          "Los derechos fundamentales de la persona son inviolables y vinculan a todos los órganos del Estado.",
          "Dos. La potestad de elaborar y aprobar las leyes reside en las Cortes. El Rey sanciona y promulga las leyes.",
          "Artículo segundo. Uno. Las Cortes se componen del Congreso de los Diputados y del Senado.",
          "Dos. Los Diputados del Congreso serán elegidos por sufragio universal, directo y secreto de los españoles mayores de edad.",
          "Tres. Los Senadores serán elegidos en representación de las Entidades territoriales. El Rey podrá designar para cada legislatura Senadores en número no superior a la quinta parte del de los elegidos.",
          "Cuatro. La duración del mandato de Diputados y Senadores será de cuatro años.",
          "Cinco. El Congreso y el Senado establecerán sus propios Reglamentos y elegirán sus respectivos Presidentes.",
          "Seis. El Presidente de las Cortes y del Consejo del Reino será nombrado por el Rey.",
          "Artículo tercero. Uno. La iniciativa de reforma constitucional corresponderá:",
          "a) Al Gobierno.",
          "b) Al Congreso de los Diputados.",
          "Dos. Cualquier reforma constitucional requerirá la aprobación por la mayoría absoluta de los miembros del Congreso y del Senado. El Senado deliberará sobre el texto previamente aprobado por el Congreso, y si este no fuera aceptado en sus términos, las discrepancias se someterán a una Comisión Mixta, bajo la presidencia de quien ostentara la de las Cortes y de la que formarán parte los Presidentes del Congreso y del Senado, cuatro Diputados y cuatro Senadores, elegidos por las respectivas Cámaras. Si esta Comisión no llegara a un acuerdo o los términos del mismo no merecieran la aprobación de una y otra Cámara, la decisión se adoptará por mayoría absoluta de los componentes de las Cortes en reunión conjunta de ambas Cámaras.",
          "Tres. El Rey, antes de sancionar una Ley de Reforma Constitucional, deberá someter el Proyecto a referéndum de la Nación.",
          "Artículo cuarto. En la tramitación de los Proyectos de Ley ordinaria, el Senado deliberará sobre el texto previamente aprobado por el Congreso. En caso de que este no fuera aceptado en sus términos, las discrepancias se someterán a una Comisión Mixta, compuesta de la misma forma que se establece en el artículo anterior.",
          "Si esta Comisión no llegara a un acuerdo o los términos del mismo no merecieran la aprobación, por mayoría simple, de una y otra Cámara, el Gobierno podrá pedir al Congreso de los Diputados que resuelva definitivamente por mayoría absoluta de sus miembros.",
          "Artículo quinto. El Rey podrá someter directamente al pueblo una opción política de interés nacional, sea o no de carácter constitucional, para que decida mediante referéndum, cuyos resultados se impondrán a todos los órganos del Estado.",
          "Si el objeto de la consulta se refiriera a materia de competencia de las Cortes y estas no tomaran la decisión correspondiente de acuerdo con el resultado del referéndum, quedarán disueltas, procediéndose a la convocatoria de nuevas elecciones.",
          "Disposiciones transitorias. Primera. El Gobierno regulará las primeras elecciones a Cortes para constituir un Congreso de 350 diputados y elegir 207 senadores a razón de cuatro por provincia y uno más por cada provincia insular, dos por Ceuta y dos por Melilla.",
          "Los Senadores serán elegidos por sufragio universal, directo y secreto, de los españoles mayores de edad que residan en el respectivo territorio.",
          "Las elecciones al Congreso se inspirarán en criterios de representación proporcional, conforme a las siguientes bases:",
          "Primera. Se aplicarán dispositivos correctores para evitar fragmentaciones inconvenientes de la Cámara, a cuyo efecto se fijarán porcentajes mínimos de sufragios para acceder al Congreso.",
          "Segunda. La circunscripción electoral será la provincia, fijándose un número mínimo inicial de Diputados para cada una de ellas.",
          "Las elecciones al Senado se inspirarán en criterios de escrutinio mayoritario.",
          "Segunda. Una vez constituidas las nuevas Cortes:",
          "Uno. Una Comisión compuesta por los Presidentes de las Cortes, del Congreso de los Diputados y del Senado, por cuatro diputados elegidos por el Congreso y por cuatro Senadores elegidos por el Senado, asumirá las funciones que el artículo 13 de la Ley de Cortes encomienda a la Comisión que en él se menciona.",
          "Dos. Cada Cámara constituirá una Comisión que asuma las demás funciones encomendadas a la Comisión prevista en el artículo 12 de la Ley de Cortes.",
          "Tres. Cada Cámara elegirá de entre sus miembros cinco Consejeros del Reino para cubrir las vacantes producidas por el cese de los actuales Consejeros electivos.",
          "Tercera. Desde la constitución de las nuevas Cortes y hasta que cada Cámara establezca su propio Reglamento, se regirán por el de las actuales Cortes en lo que no esté en contradicción con la presente Ley, sin perjuicio de la facultad de acordar, de un modo inmediato, las modificaciones parciales que resulten necesarias o se estimen convenientes.",
          "Disposición final. La presente Ley tendrá rango de Ley Fundamental.",
          "Dada en Madrid a cuatro de enero de mil novecientos setenta y siete.",
          "Juan Carlos",
          "El Presidente de las Cortes Españolas, Torcuato Fernández-Miranda y Hevia»."
        ],
        solucion: "Ley 1/1977, de 4 de enero, para la Reforma Política. _BOE_, 5 de enero de 1977.",
        credito: "Texto oficial, completo, como lo daba el examen.",
        enlaces: [["Leer la ley completa en el examen", "https://fcallejah.github.io/opogina-geh/examenes/2026-illes-balears-practico-opcion-a-2.pdf"]]
      }
    ]
  },
  {
    id: "ib-2026-e-a-geografia",
    examen: "ib-2026-e-a",
    parte: "Ibiza y Formentera, opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Cero cruceristas y, cuatro años después, el récord",
    apartados: [
      "Analice y comente la gráfica con los datos de la tabla estadística.",
      "Relacione esta dinámica con el modelo productivo de la isla y sus repercusiones a escala social y ambiental."
    ],
    documentos: [
      {
        nombre: "Gráfico de líneas y tabla",
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2026-e-a-geografia-1.jpg",
        ancho: 1100,
        alto: 1184,
        alt: "Gráfico de líneas y tabla con los cruceristas en tránsito en el puerto de Ibiza de 2006 a 2025",
        solucion: "Cruceristas en régimen de tránsito en el puerto de Ibiza, 2006-2025.",
        credito: "Imagen tomada del examen. Datos de IBESTAT y de la Autoridad Portuaria de Baleares."
      }
    ]
  },
  {
    id: "ib-2026-e-a-arte",
    examen: "ib-2026-e-a",
    parte: "Ibiza y Formentera, opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "¿A quién señala el dedo?",
    apartados: [
      "Analice y comente la obra siguiente."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2026-e-a-arte-1.jpg",
        ancho: 1100,
        alto: 605,
        alt: "Grupo de hombres alrededor de una mesa con monedas; a la derecha, dos figuras en penumbra y una mano que señala",
        solucion: "Caravaggio, _La vocación de san Mateo_, 1599-1600. Capilla Contarelli, San Luis de los Franceses, Roma.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2026-e-b-historia",
    examen: "ib-2026-e-b",
    parte: "Ibiza y Formentera, opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "Repartirse una isla antes de tomarla",
    apartados: [
      "Haga el comentario de esta fuente."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Nueve meses y veintitrés días era el plazo de que disponía Montgrí para preparar a sus soldados y la flota que tendría que trasladarlos a las costas de Ibiza. En esos meses quedaba incluido el verano, en teoría el mejor tiempo para la navegación, y el que fue elegido.",
          "1235, abril, 12. En esta fecha Guillem de Montgrí suscribe un contrato o convenio con Pedro, infante de Portugal, y Nuño Sánchez, conde del Rosellón, para llevar a cabo la conquista de Ibiza y Formentera.",
          "Antes de entrar en el análisis del texto de este convenio, anotemos que su escritura nos ha llegado a través de una copia impresa de comienzos del siglo XVII. Aunque hemos de admitir que esta copia contiene en lo sustancial todo lo que figuraba en su redacción original, no puede pasar inadvertida alguna interpolación posterior, como, por ejemplo, que Pedro de Portugal y Nuño Sánchez prometan fidelidad a los arzobispos de Tarragona como sucesores de Montgrí, cuando este no había dicho todavía, ni podía decirlo, quiénes iban a ser sus sucesores. Recuérdese que Montgrí otorgó su testamento en 1247 y que murió en 1273.",
          "Las cláusulas más destacables del convenio son:",
          "1.ª Erección y dotación de una iglesia parroquial en Ibiza, para gloria de Jesucristo y de su Madre la Virgen María.",
          "2.ª Cada uno de los tres se resarcirá de los gastos que le haya ocasionado la expedición con los bienes que se tomen en el saqueo.",
          "3.ª Se repartirán en partes iguales el Castillo y la Villa de Ibiza. Pedro de Portugal y Nuño Sánchez poseerán esas partes como feudatarios de Montgrí, al estilo de Barcelona.",
          "4.ª Se repartirá, en partes proporcionales al número de soldados que aporte cada uno, todo el resto que haya fuera de la Villa, tanto en el mar como en la tierra, los estanques de la sal y cualesquiera otras pertenencias de las islas. Cada uno poseerá esas porciones por derecho propio."
        ],
        original: [
          "De nou mesos i vint-i-tres dies era el termini de què disposava Montgrí per preparar els seus soldats i l’estol que hauria de traslladar-los a les costes d’Eivissa. En aquests mesos quedava inclòs l’estiu, teòricament el temps millor per a la navegació, i el que va ser elegit.",
          "1235, abril, 12. En aquesta data Guillem de Montgrí subscriu un contracte o conveni amb Pere, infant de Portugal, i Nunó Sanç, comte de Rosselló, per dur a terme la conquista d’Eivissa i Formentera.",
          "Abans d’entrar en l’anàlisi del text d’aquest conveni, anotem que la seva escriptura ens ha arribat a través d’una còpia impresa del començ del segle XVII. Per bé que hem d’admetre que aquesta còpia conté substancialment tot allò que figurava en la seva redacció original, no hi pot passar inadvertida alguna interpolació posterior, com, per exemple, que Pere de Portugal i Nunó Sanç prometin fidelitat als arquebisbes de Tarragona com a successors de Montgrí, quan aquest no havia dit encara, ni podia dir-ho, quins havien de ser els seus successors. Recordi’s que Montgrí atorgà el seu testament el 1247 i que morí el 1273.",
          "Les clàusules més remarcables del conveni són:",
          "1a. Erecció i dotació d’una església parroquial a Eivissa, per a glòria de Jesucrist i de la seua Mare la Verge Maria.",
          "2a. Cada un dels tres rescabalarà de les despeses que li hagi ocasionat l’expedició amb els béns que es prenguin en el saqueig.",
          "3a. Es repartiran en parts iguals el Castell i la Vila d’Eivissa. Pere de Portugal i Nunó Sanç posseiran aquestes parts com a feudataris de Montgrí, a l’estil de Barcelona.",
          "4a. Es repartirà en parts proporcionals al nombre de soldats que aporti cada u, tota la resta que hi hagi fora de la Vila, tant a la mar com a la terra, els estanys de la sal i altres qualssevol pertinences de les illes. Cada u posseirà aquestes porcions per dret propi."
        ],
        solucion: "Joan Marí Cardona, _La conquista catalana de 1235_, Illes Pitiüses, I, 2.ª ed., Eivissa, Institut d’Estudis Eivissencs, 2007, pp. 25-26. Convenio para la conquista de Ibiza y Formentera. En el examen iba en catalán; traducción de OPÓgina."
      }
    ]
  },
  {
    id: "ib-2026-e-b-geografia",
    examen: "ib-2026-e-b",
    parte: "Ibiza y Formentera, opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "La hoguera junto a la sabana",
    apartados: [
      "Relacione el climograma con la imagen adjunta.",
      "Identifique y caracterice el tipo de clima, describa el paisaje bioclimático resultante y razone la influencia que el medio ejerce sobre el modo de vida de la población."
    ],
    documentos: [
      {
        nombre: "Climograma",
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2026-e-b-geografia-1.jpg",
        ancho: 968,
        alto: 715,
        alt: "Climograma con lluvias fuertes de noviembre a marzo y meses secos en el centro del año",
        solucion: "Climograma de Gorongosa (Mozambique). Clima tropical con estación seca.",
        credito: "Imagen tomada del examen. Fuente: climate-data.org."
      },
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/ib-2026-e-b-geografia-2.jpg",
        ancho: 1250,
        alto: 833,
        alt: "Una mujer cocina en una olla sobre el fuego ante una casa de barro, con niños alrededor y monte al fondo",
        solucion: "Vida cotidiana cerca del Parque Nacional de Gorongosa.",
        credito: "Fotografía: Charlie Hamilton James, National Geographic. Se incluye como cita, con fines docentes.",
        enlaces: [["Ver el reportaje de National Geographic", "https://www.nationalgeographic.com.es/mundo-ng/gorongosa-paraiso-natural-mozambique_14250"]]
      }
    ]
  },
  {
    id: "ib-2026-e-b-arte",
    examen: "ib-2026-e-b",
    parte: "Ibiza y Formentera, opción B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Un hotel con piel de cerámica",
    apartados: [
      "Analice y comente el edificio de la imagen."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ib-2026-e-b-arte-1.jpg",
        ancho: 1100,
        alto: 817,
        alt: "Edificio de esquina de piedra clara con miradores, escultura y remates de cerámica",
        solucion: "Lluís Domènech i Montaner, Gran Hotel de Palma, 1901-1903.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2024-e-a-historia",
    examen: "ib-2024-e-a",
    parte: "Ibiza y Formentera, opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Una ley que protege y reparte a la vez",
    apartados: [
      "Haga el comentario de esta fuente."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Doña Juana, reina de Castilla […] por cuanto que el rey mi señor y padre y la reina mi señora madre que esté en Santa Gloria, siempre tuvieron mucha voluntad en que los caciques e indios de la isla Española viniesen en conocimiento de nuestra santa fe católica […]",
          "Artículo 1. Ordenamos y mandamos […] mudar a los indios y hacerles sus estancias junto con las de los españoles […] a quien estén encomendados […]",
          "Artículo 3. Ordenamos y mandamos que el encomendero esté obligado a tener una casa para iglesia juntamente con la hacienda […]",
          "Artículo 4. Ordenamos y mandamos que cada quincena el encomendero examine a los indios a su cargo para comprobar lo que han aprendido y que asimismo les enseñe los diez mandamientos, los siete pecados capitales y los artículos de la fe […]",
          "Artículo 9. Ordenamos y mandamos que cada encomendero que tuviere 50 indios o más encomendados […] enseñen a un muchacho a leer y a escribir y las cosas de nuestra fe […]",
          "Artículo 11. Ordenamos y mandamos que ninguna persona […] eche carga a cuestas a los indios […]",
          "Artículo 13. Ordenamos y mandamos […] que cojan oro con los indios que […] tuvieran encomendados cinco meses al año y que cumplidos estos cinco meses huelguen los dichos indios cuarenta días […]",
          "Artículo 17. Ordenamos y mandamos que todos los hijos de caciques […] de edad de trece años se le den a los frailes […] para que les enseñen a leer y a escribir y las cosas de nuestra fe durante cuatro años […]",
          "Artículo 18. Ordenamos y mandamos que a ninguna mujer preñada de más de cuatro meses se le envíe a las minas sino que las tengan en las estancias […] y después de parir, críe a su hijo hasta que sea de tres años sin que en todo este tiempo le manden ir a las minas […]",
          "Artículo 24. Ordenamos y mandamos que nadie ose pegar o insultar a ningún indio […]"
        ],
        solucion: "Leyes de Burgos, 1512: _Ordenanzas reales para el buen regimiento y tratamiento de los indios_.",
        credito: "El texto completo del examen, que ya venía adaptado. Los cortes con […] son del propio examen.",
        enlaces: [["Leer el texto en el examen", "https://fcallejah.github.io/opogina-geh/examenes/2024-illes-balears-practico-opcion-a.pdf"]]
      }
    ]
  },
  {
    id: "ib-2024-e-a-geografia",
    examen: "ib-2024-e-a",
    parte: "Ibiza y Formentera, opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Tres poblaciones en una misma isla",
    apartados: [
      "Haga el comentario de estas gráficas, compárelas y aporte unas conclusiones sobre la incidencia en las Illes Balears de esta realidad."
    ],
    documentos: [
      {
        nombre: "Pirámide 1",
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2024-e-a-geografia-1.jpg",
        ancho: 1100,
        alto: 653,
        alt: "Pirámide de la población española de Baleares",
        solucion: "Población española en Baleares, 2018.",
        credito: "Imagen tomada del examen. Observatori Balear de la Cooperació i les Migracions, con datos del INE."
      },
      {
        nombre: "Pirámide 2",
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2024-e-a-geografia-2.jpg",
        ancho: 1100,
        alto: 763,
        alt: "Pirámide de la población extranjera no comunitaria, muy ancha entre 30 y 45 años",
        solucion: "Población extranjera no comunitaria.",
        credito: "Imagen tomada del examen. Misma fuente."
      },
      {
        nombre: "Pirámide 3",
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2024-e-a-geografia-3.jpg",
        ancho: 1100,
        alto: 723,
        alt: "Pirámide de la población extranjera comunitaria, ancha entre 35 y 50 años",
        solucion: "Población extranjera comunitaria.",
        credito: "Imagen tomada del examen. Misma fuente."
      }
    ]
  },
  {
    id: "ib-2024-e-a-arte",
    examen: "ib-2024-e-a",
    parte: "Ibiza y Formentera, opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Los mismos Reyes, dos mundos",
    apartados: [
      "Comente, analice y compare estas dos obras."
    ],
    documentos: [
      {
        nombre: "Obra a",
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2024-e-a-arte-1.jpg",
        ancho: 1100,
        alto: 1071,
        alt: "Pintura circular con una larga comitiva que llega ante la Virgen y el Niño junto a un establo",
        solucion: "Fra Angelico y Fra Filippo Lippi, _La Adoración de los Magos_, hacia 1440-1460. National Gallery of Art, Washington.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Obra b",
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2024-e-a-arte-2.jpg",
        ancho: 1100,
        alto: 779,
        alt: "Escena agitada con reyes, criados musculosos y caballos ante la Virgen y el Niño",
        solucion: "Peter Paul Rubens, _La Adoración de los Magos_, 1609 y 1628-1629. Museo del Prado, Madrid.",
        credito: "Imagen tomada del examen, girada: allí salía tumbada."
      }
    ]
  },
  {
    id: "ib-2024-e-b-historia",
    examen: "ib-2024-e-b",
    parte: "Ibiza y Formentera, opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "Dos emperadores permiten creer",
    apartados: [
      "Haga el comentario de esta fuente."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Habiéndonos reunido felizmente en Milán yo, Constantino Augusto, y yo, Licinio Augusto, y habiendo tratado de todo lo que toca al bienestar y a la seguridad públicos, creímos que, entre las demás cosas que veíamos que iban a ser provechosas para la mayoría de los hombres, debía regularse ante todo lo relativo al respeto a la divinidad: dar a los cristianos y a todos libre facultad de seguir la religión que cada uno quiera, para que cuanto hay de divino en la sede celeste nos sea favorable y propicio a nosotros y a todos los que están bajo nuestro poder. Por eso, con criterio sano y muy recto, creímos que debía tomarse esta decisión: que a nadie en absoluto se le niegue la facultad de entregar su espíritu a la observancia de los cristianos o a aquella religión que él sienta como la más apropiada para sí. […]",
          "Además, hemos decidido establecer respecto a los cristianos que, si alguien parece haber comprado antes, a nuestro fisco o a cualquier otro, los lugares en que solían reunirse […], los devuelva a los cristianos sin dinero y sin pedir precio alguno, dejando aparte todo engaño y toda ambigüedad. […]",
          "Y como se sabe que esos mismos cristianos no solo tenían los lugares en que solían reunirse, sino también otros que pertenecían por derecho a su comunidad, es decir, a las iglesias y no a personas particulares, mandarás que todos ellos, según la ley que hemos expuesto, se devuelvan sin duda ni discusión alguna a los mismos cristianos. […]»"
        ],
        solucion: "El llamado Edicto de Milán, 313, según Lactancio, _Sobre la muerte de los perseguidores_, 48.",
        credito: "El mismo pasaje que cayó, completo y en traducción propia del latín. Los cortes con […] son del propio examen.",
        enlaces: [["Leer el texto en el examen", "https://fcallejah.github.io/opogina-geh/examenes/2024-illes-balears-practico-opcion-b.pdf"]]
      }
    ]
  },
  {
    id: "ib-2024-e-b-geografia",
    examen: "ib-2024-e-b",
    parte: "Ibiza y Formentera, opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "La misma bahía con 66 años de diferencia",
    apartados: [
      "Haga el comentario comparado de estas imágenes, atendiendo a los aspectos relativos a la transformación del territorio, los cambios de actividad económica y las consecuencias derivadas a nivel humano y físico."
    ],
    documentos: [
      {
        nombre: "1956",
        tipo: "Fotografía",
        imagen: "assets/practicas/ib-2024-e-b-geografia-1.jpg",
        ancho: 1100,
        alto: 586,
        alt: "Fotografía aérea en blanco y negro de una bahía con un pueblo pequeño y campos de cultivo",
        solucion: "La bahía de Sant Antoni de Portmany (Ibiza) en 1956.",
        credito: "Imagen tomada del examen. Infraestructura de Dades Espacials de les Illes Balears."
      },
      {
        nombre: "2022",
        tipo: "Fotografía",
        imagen: "assets/practicas/ib-2024-e-b-geografia-2.jpg",
        ancho: 1100,
        alto: 582,
        alt: "Fotografía aérea en color de la misma bahía, con puerto deportivo y edificios por toda la orilla",
        solucion: "La misma bahía en 2022.",
        credito: "Imagen tomada del examen. Misma fuente."
      }
    ]
  },
  {
    id: "ib-2024-e-b-arte",
    examen: "ib-2024-e-b",
    parte: "Ibiza y Formentera, opción B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Dos maneras de estrenar el hierro",
    apartados: [
      "Comente, analice y compare estas dos obras."
    ],
    documentos: [
      {
        nombre: "Obra a",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ib-2024-e-b-arte-1.jpg",
        ancho: 1021,
        alto: 1250,
        alt: "Edificio alto de ladrillo con ventanas repetidas entre pilares verticales y cornisa saliente",
        solucion: "Louis Sullivan y Dankmar Adler, edificio Wainwright, San Luis (Misuri), 1890-1891.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Obra b, fachada",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ib-2024-e-b-arte-2.jpg",
        ancho: 911,
        alto: 1212,
        alt: "Fachada estrecha de piedra con un mirador curvo de hierro y vidrio",
        solucion: "Victor Horta, casa Tassel, Bruselas, 1892-1893. Fachada.",
        credito: "Imagen tomada del examen, girada: allí salía tumbada."
      },
      {
        nombre: "Obra b, escalera",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ib-2024-e-b-arte-3.jpg",
        ancho: 954,
        alto: 1212,
        alt: "Escalera interior con barandilla y columnas de hierro en forma de tallos",
        solucion: "Victor Horta, casa Tassel. Escalera.",
        credito: "Imagen tomada del examen, girada."
      }
    ]
  },
  {
    id: "ib-2024-n-a-historia",
    examen: "ib-2024-n-a",
    parte: "Menorca, opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Sesenta y siete palabras con larga historia",
    apartados: [
      "Explique el contexto histórico en el que se realizó esta declaración.",
      "¿Cuál era la posición de las potencias de la Entente respecto a la región de Oriente Medio?",
      "Describa el reparto territorial de esta región tras los tratados de paz, una vez acabada la Primera Guerra Mundial.",
      "¿Qué implicó a la larga esta declaración para la región de Palestina?",
      "Describa la evolución de las relaciones entre árabes y judíos desde la formación del Estado de Israel hasta la actualidad."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«El Gobierno de Su Majestad contempla con agrado el establecimiento en Palestina de un hogar nacional para el pueblo judío, y hará todo lo posible por facilitar el logro de este objetivo, quedando claramente entendido que no se hará nada que pueda perjudicar los derechos civiles y religiosos de las comunidades no judías existentes en Palestina, ni los derechos y el estatuto político de que gozan los judíos en cualquier otro país»."
        ],
        solucion: "Declaración Balfour, 2 de noviembre de 1917.",
        credito: "Traducción propia del inglés. En el examen estaba en catalán."
      }
    ]
  },
  {
    id: "ib-2024-n-a-geografia",
    examen: "ib-2024-n-a",
    parte: "Menorca, opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Una ciudad de piedra que nadie construyó",
    apartados: [
      "Comente estas dos imágenes con referencia a la geomorfología, a la climatología y al desarrollo económico del lugar donde están ubicadas."
    ],
    documentos: [
      {
        nombre: "Imagen 1",
        tipo: "Paisaje",
        imagen: "assets/practicas/ib-2024-n-a-geografia-1.jpg",
        ancho: 1100,
        alto: 723,
        alt: "Rocas grises en capas horizontales, como platos apilados, entre matorral",
        solucion: "El Torcal de Antequera (Málaga).",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Imagen 2",
        tipo: "Paisaje",
        imagen: "assets/practicas/ib-2024-n-a-geografia-2.jpg",
        ancho: 1100,
        alto: 738,
        alt: "Torres de roca caliza en capas bajo un cielo con nubes",
        solucion: "El Torcal de Antequera (Málaga).",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2024-n-a-arte",
    examen: "ib-2024-n-a",
    parte: "Menorca, opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Un paseo en barca con el pincel suelto",
    apartados: [
      "Comente la obra siguiendo estas pautas: identificación y datación del estilo (concrete al máximo si conoce la obra: autor o autora, fecha, ubicación, etc.); contexto histórico y características del estilo; análisis técnico y formal; y aspectos iconográficos y función."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2024-n-a-arte-1.jpg",
        ancho: 1100,
        alto: 671,
        alt: "Dos mujeres con sombrero en una barca, con agua verde y un pato detrás",
        solucion: "Berthe Morisot, _Día de verano_, 1879. National Gallery, Londres.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2024-n-b-historia",
    examen: "ib-2024-n-b",
    parte: "Menorca, opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "Un hijo escribe a su padre que ya no hay dinero",
    apartados: [
      "Desarrolle el contexto histórico en el que se inscribe esta carta.",
      "Describa cómo era el sistema impositivo castellano en el momento de redacción de la misiva.",
      "Relacione la política internacional de Carlos I y Felipe II con el problema de la hacienda castellana y el papel de la banca extranjera.",
      "Explique las consecuencias económicas y sociales que se derivan de esta acción política."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Y porque viene a propósito, no quiero dejar de decir a V. M. que la comparación que hace del servicio que el reino de Francia ha hecho ahora a su Rey, estando consumido de amigos y enemigos, no es igual para todos los reinos, porque, además de que la fertilidad de aquel reino es tan grande que lo puede sufrir y soportar, la esterilidad de estos reinos es la que V. M. sabe, y de un año contrario queda la gente muy pobre, de manera que no pueden levantar cabeza en otros muchos (…). La gente común, a quien toca pagar los servicios, está reducida a tan extrema calamidad y miseria que muchos de ellos andan desnudos, sin tener con qué cubrirse, y es tan universal el daño que no solo se extiende esta pobreza a los vasallos de V. M., sino que aún es mayor en los de los señores, que ni les pueden pagar sus rentas ni tienen con qué, y las cárceles están llenas y todos se van a perder»."
        ],
        solucion: "El príncipe Felipe al emperador Carlos V, Valladolid, 25 de marzo de 1545.",
        credito: "El texto completo del examen, que iba en catalán, en versión propia. Lo tomaba de Ramón Carande, _Carlos V y sus banqueros_."
      }
    ]
  },
  {
    id: "ib-2024-n-b-geografia",
    examen: "ib-2024-n-b",
    parte: "Menorca, opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Cuando arreglar el barrio echa a los vecinos",
    apartados: [
      "¿Cuál es el proceso del que habla el autor? ¿Cómo se ha manifestado?",
      "¿Cómo ha influido la neoliberalización de las políticas urbanísticas?",
      "¿Qué papel ha tenido la reestructuración del modelo turístico balear?",
      "¿Cómo ha afectado el proceso a la promoción del patrimonio cultural?",
      "¿Cuáles son las implicaciones sociales para los residentes?",
      "¿Cómo ha evolucionado el movimiento vecinal y cuál ha sido su respuesta ante este proceso?"
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "En los últimos años, compradores e inversores se han lanzado sobre el centro histórico de Palma atraídos por su «calma y belleza» y, sobre todo, por las suculentas plusvalías que podían extraer de él. Más allá de la financiarización de la vivienda y del auge inmobiliario del primer quinquenio de este siglo, la incorporación de esta zona urbana a los circuitos de inversión de capital ha sido fruto de un desarrollo largo y complejo en el que han intervenido de forma decisiva procesos aparentemente diferentes, como la neoliberalización de las políticas urbanísticas, la reestructuración del modelo turístico balear, la promoción del patrimonio cultural o la progresiva rearticulación y pérdida de autonomía del movimiento vecinal heredero de las luchas antifranquistas.",
          "Este libro estudia ese desarrollo y sus profundas implicaciones sobre las prácticas sociales de los habitantes del centro histórico a través del análisis etnográfico del proceso de regeneración urbanística y posterior gentrificación del barrio de sa Calatrava."
        ],
        original: [
          "En els darrers anys, compradors i inversors s’han llençat sobre el centre històric de Palma atrets per la seva «calma i bellesa» i, sobretot, per les suculentes plusvàlues que en podien extreure. Més enllà de la financerització de l’habitatge i el boom immobiliari del primer quinquenni d’aquest segle, la incorporació d’aquesta zona urbana dins els circuits d’inversió de capital ha estat fruit d’un desenvolupament llarg i complex en què han intervingut decisivament processos aparentment diferents com la neoliberalització de les polítiques urbanístiques, la reestructuració del model turístic balear, la promoció del patrimoni cultural, o la progressiva rearticulació i pèrdua d’autonomia del moviment veïnal hereu de les lluites antifranquistes.",
          "Aquest llibre estudia aquest desenvolupament i les seves profundes implicacions sobre les pràctiques socials dels habitants del centre històric a través de l’anàlisi etnogràfica del procés de regeneració urbanística i posterior gentrificació del barri de sa Calatrava."
        ],
        solucion: "Jaume Franquesa, _Sa Calatrava mon amour. Etnografia d’un barri atrapat en la geografia del capital_, 2010. Presentación del libro. Gentrificación. En el examen iba en catalán; traducción de OPÓgina."
      }
    ]
  },
  {
    id: "ib-2024-n-b-arte",
    examen: "ib-2024-n-b",
    parte: "Menorca, opción B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Una caja blanca sobre patas",
    apartados: [
      "Comente el edificio siguiendo estas pautas: identificación y datación del estilo (concrete al máximo si conoce la obra: autor o autora, fecha, ubicación); contexto histórico y características del estilo; análisis formal (cuestiones constructivas, técnicas y funcionales, etc.); modelos e influencias; y función."
    ],
    documentos: [
      {
        nombre: "Vista exterior",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ib-2024-n-b-arte-1.jpg",
        ancho: 1100,
        alto: 490,
        alt: "Casa blanca elevada sobre pilares delgados, con una ventana corrida",
        solucion: "Le Corbusier y Pierre Jeanneret, villa Saboya, Poissy, 1928-1931.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Plantas y alzados",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ib-2024-n-b-arte-2.jpg",
        ancho: 1100,
        alto: 540,
        alt: "Plantas, alzados y sección de la casa",
        solucion: "Villa Saboya: plantas, alzados y sección.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2023-a-historia",
    examen: "ib-2023-a",
    parte: "Opción A. Se elige A o B",
    cuenta: "3 textos: se elige uno",
    disciplina: "Historia",
    titulo: "Tres miradas a unas islas partidas en dos",
    apartados: [
      "De los tres textos que se presentan elija uno. A partir del texto elegido, y sirviéndose de él, analice y comente el contexto internacional, español e insular."
    ],
    documentos: [
      {
        nombre: "Texto 1",
        tipo: "Texto",
        lectura: [
          "El 29 de mayo de 1937 el acorazado alemán Deutschland, que se encontraba ante el puerto de Vila, fue atacado por la aviación republicana. Barcos con bandera republicana hicieron también un leve bombardeo sobre la ciudad que causó un buen número de muertos y heridos. Como represalia, la armada nazi del Mediterráneo bombardeó duramente la ciudad de Almería el día 31, lo que provocó un grave incidente internacional y demostró la inoperancia del Comité de No Intervención —creado por los Estados europeos para evitar la injerencia internacional en la guerra española—, pero que en la práctica contribuyó a la victoria de Franco con la ayuda italoalemana.",
          "Fue el único incidente bélico de importancia que afectó a las Pitiusas durante los meses siguientes a la ocupación franquista: Ibiza y Formentera siguieron desempeñando un papel marginal en los acontecimientos militares posteriores. Su participación se redujo a enviar algunos reemplazos al frente peninsular y a servir de apoyo a los bombardeos de la costa peninsular que se realizaban desde Mallorca, o de puerto de llegada para barcos nacionales y de la escuadra alemana, como demuestra el caso del Deutschland. Con todo, la conquista de las columnas republicanas de Bayo se había debido a una expedición mucho más amplia e importante, la de Mallorca, y ahora, una vez recuperadas por los franquistas, las Pitiusas confirmaban su carácter secundario en los acontecimientos de la Guerra Civil."
        ],
        original: [
          "El 29 de maig de 1937 el cuirassat alemany Deutschland, que es trobava davant el port de Vila, fou atacat per l’aviació republicana. Vaixells amb bandera republicana també feren un lleu bombardeig damunt la ciutat que causà un bon nombre de morts i ferits. Com a represàlia, l’armada nazi de la Mediterrània bombardejà durament la ciutat d’Almeria el dia 31, cosa que provocà un greu incident internacional, tot demostrant la inoperància del Comitè de No-Intervenció —creat pels estats europeus per evitar la ingerència internacional en la guerra espanyola—, però que en la pràctica contribuí a la victòria de Franco amb l’ajuda italoalemanya.",
          "Fou l’únic incident bèl·lic d’importància que afectà les Pitiüses durant els mesos següents a l’ocupació franquista: Eivissa i Formentera seguiren desenvolupant un paper marginal en els esdeveniments militars posteriors. La seva participació es reduí a enviar alguns reemplaçaments al front peninsular i a servir de suport als bombardejos de la costa peninsular que es realitzaven des de Mallorca o com a port d’arribada per a vaixells nacionals i de l’esquadra alemanya, com demostra el cas del Deutschland. Tanmateix, la conquesta de les columnes republicanes de Bayo havia estat deguda a una expedició molt més ampla i important com la de Mallorca, i ara, un cop recuperades pels franquistes, les Pitiüses confirmaven el seu caràcter secundari en els esdeveniments de la Guerra Civil."
        ],
        solucion: "Artur Parron, _La guerra civil a Eivissa i Formentera_, Palma, Documenta Balear, 2000, pp. 40-41. En el examen iba en catalán; traducción de OPÓgina."
      },
      {
        nombre: "Texto 2",
        tipo: "Texto",
        lectura: [
          "La gente se pregunta por qué no se ha tomado Mahón. ¿Por qué no se ha conquistado Menorca? Ha sido quizás lo más razonable hacer lo que se ha hecho, o sea sitiarla, procurar rendirla a la impotencia a pesar de las enormes baterías modernas que guarnecen los fuertes de La Mola y de San Felipe y de sus poderosos grupos antiaéreos que disparan a granel tan pronto la aviación se acerca a la isla.",
          "(…) ¿Tan importante es esta isla que excite las codicias de las potencias? Sí. Tan importante es, que aparte de los trabajos técnicos de las más encopetadas autoridades de la estrategia naval que os hablan del valor de las posiciones claves, en oposición a la teoría de los puntos continentales, en funciones de ataque, y de otras muchas cosas inaccesibles a los profanos de geopolítica, conviene que España se dé cuenta del inmenso valor que para su independencia tienen las islas baleáricas y especialmente la de Menorca.",
          "(…) Nos hemos extendido en estas curiosas notas históricas para quienes mediten sobre nuestra guerra, piensen que alrededor de estas posiciones estratégicas de tan alto valor como posee España, gira todo el nervio de la actitud que adoptan Francia e Inglaterra en relación a nuestra guerra."
        ],
        solucion: "R. Gay de Montellà, _Atalayas de Mallorca. La Guerra en el mar latino (julio 1936-abril 1939)_, Barcelona, Bosch, 1940, pp. 122-123. Escrito desde el bando vencedor."
      },
      {
        nombre: "Texto 3",
        tipo: "Texto",
        lectura: [
          "Benjumeda, el comandante militar (Military Governor) de las Baleares, era íntimo amigo de Franco y, ahora que el miedo a la anexión «roja» ya había desaparecido (a partir de entonces, subrayado en el original), adoptaba el punto de vista de Franco en Mallorca. Había tenido que aceptar con cortesía la influencia italiana, porque la ayuda militar de los italianos ya se había iniciado antes de que él accediera al cargo. Veía las cosas al margen de Rossi y a veces se mostraba frío con él. Aunque autorizaba a la prensa a publicar artículos proitalianos, lo criticaba. No veía con buenos ojos a los británicos, y el hecho de que hubiera un crucero británico permanente en Palma no le contrariaba. Sabía por qué estaba el crucero en Mallorca —es decir, para vigilar a los italianos— y lo mismo quería que se quedara como que fuese y viniese. Se daba cuenta de que un barco, al menos, traía buen dinero a la ciudad. No le gustaban los arrebatos de Rossi.",
          "(…) Benjumeda censuraba la prensa y, aunque vigilaba la propaganda proitaliana y no la censuraba, no se preocupaba por lo que se decía de los ingleses. No había ninguna razón para que se mostrara condescendiente con los ingleses, ahora que el miedo a una invasión había desaparecido y sabiendo, como sabía, que los ingleses no le ayudarían."
        ],
        original: [
          "Benjumeda, el comandant militar (Military Governor) de les Balears, era íntim amic de Franco i, aleshores que la por de l’annexió «roja» ja havia desaparegut (a partir d’aleshores, subratllat a l’original), adoptava el punt de vista de Franco a Mallorca. Havia hagut d’acceptar amb cortesia la influència italiana, perquè l’ajuda militar dels italians ja s’havia iniciat abans que ell accedís al càrrec. Veia les coses al marge de Rossi i a vegades es mostrava fred amb ell. Tot i que autoritzava la premsa a publicar articles pro-italians, ho criticava. No veia amb bons ulls els britànics i el fet que hi hagués un creuer britànic permanent a Palma no el contrariava. Sabia per què el creuer era a Mallorca —és a dir, per vigilar els italians— i tan aviat volia que s’hi quedés com que anés i vingués. S’adonava que un vaixell almenys duia bon diner a la ciutat. No li agradaven els rampells de Rossi.",
          "(…) Benjumeda censurava la premsa, i encara que vigilava la propaganda pro-italiana i no la censurava, no es preocupava pel que es deia sobre els anglesos. No hi havia cap raó perquè es mostrés condescendent amb els anglesos, aleshores que la por d’una invasió havia desaparegut i sabent com sabia que els anglesos no l’ajudarien."
        ],
        solucion: "Josep Massot i Muntaner, _El cònsol Alan Hillgarth i les Illes Balears (1936-1939)_, Barcelona, Publicacions de l’Abadia de Montserrat, 1995, pp. 103-104. En el examen iba en catalán; traducción de OPÓgina."
      }
    ]
  },
  {
    id: "ib-2023-a-arte",
    examen: "ib-2023-a",
    parte: "Opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "La ciudad después de la lluvia",
    apartados: [
      "Se proporciona la identificación de la obra. Base el comentario en la técnica, el tema, el estilo, la función y la composición."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2023-a-arte-1.jpg",
        ancho: 1100,
        alto: 912,
        alt: "Vista de una ciudad con torres y puertas junto al agua, bajo un cielo de nubes",
        solucion: "Johannes Vermeer, _Vista de Delft_, hacia 1660-1661. Óleo sobre lienzo, 96,5 × 115,7 cm. Mauritshuis, La Haya.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2023-a-geografia",
    examen: "ib-2023-a",
    parte: "Opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "El barrio que cambió de vecinos",
    apartados: [
      "A partir de las imágenes y los datos que se proporcionan, analice el fenómeno que representan, describa sus efectos y proponga posibles soluciones."
    ],
    documentos: [
      {
        nombre: "Una calle",
        tipo: "Fotografía",
        imagen: "assets/practicas/ib-2023-a-geografia-1.jpg",
        ancho: 1100,
        alto: 619,
        alt: "Calle estrecha con persianas pintadas, una joven con dos perros y un hombre apoyado en la pared",
        solucion: "Barrio del Raval, Barcelona, 2017.",
        credito: "Imagen tomada del examen. Foto: M. Cedrón."
      },
      {
        nombre: "Otra calle",
        tipo: "Fotografía",
        imagen: "assets/practicas/ib-2023-a-geografia-2.jpg",
        ancho: 1100,
        alto: 619,
        alt: "Calle con fachadas antiguas y escaparates de tiendas modernas",
        solucion: "Calle de Joaquín Costa, barrio del Raval.",
        credito: "Imagen tomada del examen. Foto: Time Out."
      },
      {
        nombre: "Los datos",
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2023-a-geografia-3.jpg",
        ancho: 1100,
        alto: 656,
        alt: "Gráfico de barras que sube de cuatro a cuarenta entre los años ochenta y 2016",
        solucion: "Población con estudios superiores en el Raval, 1981-2016.",
        credito: "Imagen tomada del examen. Datos: Martínez y Departamento de Estadística del Ayuntamiento de Barcelona."
      }
    ]
  },
  {
    id: "ib-2023-b-historia",
    examen: "ib-2023-b",
    parte: "Opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "¿Un imperio tan absoluto como dicen?",
    apartados: [
      "Identifique las ideas principales de este texto.",
      "Contextualice una de las ideas que ha extraído. Utilice su conocimiento histórico, siempre referido al caso español.",
      "Más allá de la cronología de este texto, y utilizando la fuente y sus conocimientos, argumente si se puede establecer algún paralelismo entre el siglo XIX español y el siglo XIX hispanoamericano."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "La historia de España y su imperio suele ser interpretada en directa comparación con la historia de Inglaterra y la de sus colonias en Norteamérica. Varios paralelos estimulan esta interpretación. Ambas metrópolis emergieron de la fase medieval más tardía de la formación y consolidación de los estados nación europeos. Ellas determinaron el desarrollo de remotas partes del mundo como «mother countries» de dos de los imperios más extensos del Occidente moderno. Las dos son reconocidas o criticadas por el legado institucional, político y social que caracteriza la formación del Estado en las nuevas naciones independientes que emergieron de esos imperios a finales del siglo XVIII y principios del siglo XIX. Sin embargo, las trayectorias institucionales que siguieron ambos imperios (y sus herederos), no podían ser más diferentes, tanto en lo político como en lo social y económico.",
          "Esta particular diferencia en el desempeño y en la historia de ambas regiones en el Nuevo Mundo ha inspirado una reflexión sobre la naturaleza institucional de España e Hispanoamérica en el espejo del Imperio Británico. En ese proceso se han definido algunas de las grandes metanarrativas sobre el desarrollo del mundo atlántico a partir del siglo XVI. Las mismas se fundan en una interpretación de la citada divergencia entre España e Inglaterra que puede resumirse de la siguiente manera: España era absolutista, intervencionista, centralista, estatista, burocrática y constitucionalmente adversa a otorgarle a sus súbditos coloniales amplios márgenes de gobierno local, a la vez que realizaba grandes esfuerzos para extraer la mayor cantidad posible de recursos fiscales y económicos de sus posesiones. Inglaterra o Gran Bretaña, por el contrario, era parlamentaria, trataba a sus colonias con una benigna negligencia, a la vez que su constitución les confería a aquéllas mecanismos de autogobierno mucho más amplios, y la metrópoli raramente interfería en la vida interna, política o económica de sus súbditos."
        ],
        solucion: "Alejandra Irigoin y Regina Grafe, «Absolutismo negociado: la trayectoria hispana en la formación del Estado y el Imperio», en C. Marichal y J. von Grafenstein (coords.), _El secreto del Imperio español: los situados coloniales en el siglo XVIII_, México, El Colegio de México e Instituto Mora, 2012. El título adelanta que las autoras discuten ese relato clásico."
      }
    ]
  },
  {
    id: "ib-2023-b-geografia",
    examen: "ib-2023-b",
    parte: "Opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Un mar que guarda el calor",
    apartados: [
      "A partir de la lectura del texto, mencione la contribución de los mares y océanos a la estabilidad climática.",
      "Analice los impactos del cambio climático sobre el mar Mediterráneo, con especial referencia a los efectos sobre el mar Balear.",
      "Proponga medidas de mitigación para que el impacto sea menor."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "La cuenca mediterránea es un área económicamente explotada por el turismo, las rutas comerciales y la pesca, donde la zona de costa se utiliza como área de ocio y de actividades económicas y donde hay diversas actividades en alta mar, incluidas la extracción de gas y petróleo y la explotación de fuentes de energía renovable. La cuenca está fuertemente afectada por la variabilidad climática y es especialmente vulnerable al calentamiento de la superficie causado por la emisión de gases de efecto invernadero (Von Schuckmann et al. 2014). De hecho, el Mediterráneo ha sido identificado como uno de los puntos calientes (hot spots) a escala global en las proyecciones del cambio climático futuro (Giorgi 2006). Los modelos climáticos predicen que la cuenca mediterránea será una de las regiones más afectadas por el aumento del calentamiento y por el incremento de los episodios extremos (Lejeusne et al. 2009).",
          "Esto se traducirá en condiciones más secas en verano y en cambios en la precipitación en invierno (Leckebusch et al. 2014). Además, como consecuencia de estos cambios, puede haber alteraciones importantes en la agricultura o en los bosques, donde se espera un incremento de la vulnerabilidad, la pérdida de área boscosa, cambios en la distribución de las especies y una disminución de la biomasa (Zeydanli et al. 2014).",
          "En cuanto al mar, el Mediterráneo dispone de una hidrología específica, con masas de agua bien identificadas en cada subcuenca y a diferentes profundidades. El primer indicio de cambio anómalo de la temperatura se ha encontrado en las aguas profundas. A causa de fuertes anomalías en los intercambios de calor con la atmósfera y en el régimen de precipitaciones, se ha producido un cambio en la hidrología de las profundidades del Mediterráneo (Roether et al. 2007). 4·10⁻³ °C por año"
        ],
        original: [
          "La conca Mediterrània és una àrea econòmicament explotada pel turisme, les rutes comercials, la pesca, on s’utilitza la zona de costa com a àrea d’oci i activitats econòmiques i on hi ha diverses activitats en alta mar, incloses l’extracció de gas i petroli i l’explotació de fonts d’energia renovable. La conca està fortament afectada per la variabilitat climàtica i és especialment vulnerable a l’escalfament de la superfície causada per l’emissió de gasos d’efecte hivernacle (Von Schuckmann et al. 2014). De fet, el Mediterrani ha estat identificat com un dels punts calents (hot spots) en l’àmbit global en les projeccions del canvi climàtic futur (Giorgi 2006). Els models climàtics prediuen que la conca mediterrània serà una de les regions més afectades per l’augment de l’escalfament i per l’increment dels esdeveniments extrems (Lejeusne et al. 2009).",
          "Això es traduirà en condicions més seques a l’estiu i en canvis en la precipitació a l’hivern (Leckebusch et al. 2014). A més, a conseqüència d’aquests canvis, hi pot haver alteracions importants en l’agricultura o sobre els boscs, on s’espera un increment de la vulnerabilitat, la pèrdua de l’àrea boscosa, canvis en la distribució de les espècies i una disminució de la biomassa (Zeydanli et al. 2014).",
          "Pel que fa a la mar, el Mediterrani disposa d’una hidrologia específica, amb masses d’aigua ben identificades en cada subconca i a diferents profunditats. El primer indici de canvi anòmal de la temperatura s’ha trobat a les aigües profundes. A causa de fortes anomalies en els intercanvis de calor amb l’atmosfera i en el règim de precipitacions, s’ha produït un canvi en la hidrologia de les profunditats del Mediterrani (Roether et al. 2007). 4·10⁻³ °C per any"
        ],
        solucion: "José Antonio Vives i Gabriel Jordà, «Escenaris de canvi climàtic regionalitzats per al mar Balear», _Revista de Menorca_, 98, 2019, pp. 179-217. IMEDEA (UIB-CSIC). En el examen iba en catalán; traducción de OPÓgina."
      }
    ]
  },
  {
    id: "ib-2023-b-arte",
    examen: "ib-2023-b",
    parte: "Opción B. Se elige A o B",
    cuenta: "3 figuras: se elige una",
    disciplina: "Historia del Arte",
    titulo: "Roma en tres piezas isleñas",
    apartados: [
      "De las tres figuras que se presentan elija una para hacer el comentario: contexto, técnica e iconografía.",
      "A continuación complete el ejercicio con un texto sobre la romanización de las islas Baleares y Pitiusas."
    ],
    documentos: [
      {
        nombre: "Figura A",
        tipo: "Escultura",
        imagen: "assets/practicas/ib-2023-b-arte-1.jpg",
        ancho: 574,
        alto: 1224,
        alt: "Estatua de mármol sin cabeza ni brazos, vestida con coraza",
        solucion: "Estatua _thoracata_, 1,68 m. Museo Arqueológico de Ibiza y Formentera.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Figura B",
        tipo: "Escultura",
        imagen: "assets/practicas/ib-2023-b-arte-2.jpg",
        ancho: 579,
        alto: 808,
        alt: "Cabeza masculina de bronce con flequillo recto y ojos claros",
        solucion: "Retrato del emperador Tiberio, 38,7 cm. Bibliothèque nationale de France; copia en el Museo de Menorca.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Figura C",
        tipo: "Escultura",
        imagen: "assets/practicas/ib-2023-b-arte-3.jpg",
        ancho: 512,
        alto: 670,
        alt: "Cabeza masculina joven de mármol con mechones sobre la frente",
        solucion: "Retrato del emperador Augusto, 38,5 cm. Museo de Mallorca.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2022-m-a-historia",
    examen: "ib-2022-m-a",
    parte: "Mallorca, opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Piedras contra una flota",
    apartados: [
      "A partir de la lectura del siguiente texto, y sirviéndose de él, redacte un comentario de texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Como la familia de Metelo estaba acostumbrada a los sobrenombres de guerra (a uno de sus hijos lo llamaban Crético), no hubo que esperar mucho para que al otro lo llamaran Baleárico.",
          "Por aquel tiempo los isleños de las Baleares habían infestado los mares con furor de piratas. Sorprende que unos hombres feroces y salvajes se atrevieran siquiera a mirar el mar desde sus peñas; pues hasta subían a naves mal construidas y aterraban con ataques inesperados a los que pasaban navegando.",
          "Al ver venir de alta mar la flota romana, la creyeron una presa y se atrevieron a atacarla, y en el primer choque la cubrieron con una enorme nube de piedras y cantos (…). Pero la pedrea no asustó mucho tiempo a los romanos. Cuando se llegó de cerca a los espolones y les cayeron encima los dardos, huyeron hacia la costa gritando como un rebaño y se dispersaron por los túmulos vecinos, y hubo que buscarlos para vencerlos»."
        ],
        solucion: "Floro, _Epítome de la historia de Tito Livio_, I, 43: conquista de Mallorca y Menorca por Quinto Cecilio Metelo, 123 a. C.",
        credito: "El texto completo del examen, en versión propia en castellano. El corte con (…) es del propio examen."
      }
    ]
  },
  {
    id: "ib-2022-m-a-geografia",
    examen: "ib-2022-m-a",
    parte: "Mallorca, opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Dos curvas que se separan y se encuentran",
    apartados: [
      "Comente la siguiente representación gráfica."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2022-m-a-geografia-1.jpg",
        ancho: 1100,
        alto: 835,
        alt: "Curvas de natalidad, mortalidad y crecimiento natural con tres momentos marcados",
        solucion: "Modelo general de la transición demográfica, según Massimo Livi Bacci (2002).",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2022-m-a-arte",
    examen: "ib-2022-m-a",
    parte: "Mallorca, opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Una ciudad puesta en vertical",
    apartados: [
      "Analice, comente y contextualice la siguiente obra arquitectónica."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/ib-2022-m-a-arte-1.jpg",
        ancho: 1100,
        alto: 913,
        alt: "Gran bloque de viviendas de hormigón sobre pilares, con balcones de colores",
        solucion: "Le Corbusier, _Unité d’Habitation_. El modelo es la de Marsella, 1947-1952; la fachada y los pilares de la foto parecen los de la unidad de Berlín, 1957.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2022-m-b-historia",
    examen: "ib-2022-m-b",
    parte: "Mallorca, opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "El servicio en silencio",
    apartados: [
      "A partir de la lectura del siguiente texto, y sirviéndose de él, redacte un comentario de texto."
    ],
    documentos: [
      {
        nombre: "El artículo",
        tipo: "Texto",
        lectura: [
          "Cada uno tiene su manera de servir dentro de la Falange, y lo propio de la Sección Femenina es el servicio en silencio, la labor abnegada, sin prestancia exterior, pero profunda. Como es el temperamento de las mujeres: abnegación y silencio. Como es la Falange.",
          "La madre va educando al niño calladamente en su casa, no se pone en medio de la calle para que todo el mundo la vea, y, sin embargo, aquellas primeras enseñanzas no se borran nunca de la mente ni del corazón del hijo y van influyendo en él durante todos los actos de su vida, actos que muchas veces influyen en la vida de la Patria.",
          "Pues nosotras igual: como una madre universal, educando a las que luego han de educar a sus hijos, y así la influencia de la Sección Femenina en todos los hogares de España.",
          "Pero ya lo sabéis: calladas, con verdadero espíritu de abnegación y sacrificio permanente, porque mientras más abnegadas, más falangistas y más femeninas seremos, y así nos haremos dignas de que hoy nos repita José Antonio aquello que les dijo en Don Benito a las mujeres extremeñas:"
        ],
        solucion: "Pilar Primo de Rivera, «Manera de servir», _Arriba_, Madrid, 20 de noviembre de 1940."
      },
      {
        nombre: "El discurso que cita",
        tipo: "Texto",
        lectura: [
          "«La Falange también es así. Los que militamos en ella tenemos que renunciar a las comodidades, al descanso, incluso a amistades antiguas y a afectos muy hondos. Tenemos que tener nuestra carne dispuesta a la desgarradura de las heridas. Tenemos que contar con la muerte; bien nos lo enseñaron bastante nuestros mejores, como acto de servicio. Y, lo que es peor de todo: tenemos que ir de sitio en sitio desgañitándonos, en medio de la deformación, de la interpretación torcida, del egoísmo indiferente, de la hostilidad de quienes nos suponen servidores de miras ocultas o simuladores de inquietudes auténticas. Así es la Falange. Y como si se hubiera operado un milagro, cuanto menos puede esperar en ella el egoísmo, más crece y se multiplica. Por cada uno que cae, heroico; por cada uno que deserta, acobardado, surgen diez, cien, quinientos, para ocupar el sitio.",
          "Ved, mujeres, cómo hemos hecho virtud capital de una virtud, la abnegación, que es, sobre todo, vuestra. Ojalá lleguemos en ella a tanta altura; ojalá lleguemos a ser en esto tan femeninos que algún día podáis de veras considerarnos ¡hombres!»."
        ],
        solucion: "José Antonio Primo de Rivera, discurso a las mujeres en Don Benito (Badajoz), 1935."
      }
    ]
  },
  {
    id: "ib-2022-m-b-geografia",
    examen: "ib-2022-m-b",
    parte: "Mallorca, opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Un verano que empieza en diciembre",
    apartados: [
      "Comente el siguiente climograma."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2022-m-b-geografia-1.jpg",
        ancho: 1100,
        alto: 910,
        alt: "Climograma con lluvias máximas en junio y julio y temperatura mínima en los mismos meses",
        solucion: "Clima mediterráneo del hemisferio sur, Csa. El examen no dice el lugar; los valores recuerdan a los del suroeste de Australia.",
        credito: "Imagen tomada del examen. Fuente: Climate-Data.org."
      }
    ]
  },
  {
    id: "ib-2022-m-b-arte",
    examen: "ib-2022-m-b",
    parte: "Mallorca, opción B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Una reina con otro rey en la mano",
    apartados: [
      "Analice, comente y contextualice la siguiente obra pictórica."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2022-m-b-arte-1.jpg",
        ancho: 738,
        alto: 1250,
        alt: "Dama de pie con vestido negro y joyas, que sostiene un pequeño retrato junto a una columna",
        solucion: "Sofonisba Anguissola, _Isabel de Valois sosteniendo un retrato de Felipe II_, 1561-1565. Museo Nacional del Prado.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2022-e-a-arte",
    examen: "ib-2022-e-a",
    parte: "Ibiza, opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Los que disparan no tienen cara",
    apartados: [
      "Clasifique y comente estas dos obras pictóricas y analícelas de forma comparada."
    ],
    documentos: [
      {
        nombre: "Obra 1",
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2022-e-a-arte-1.jpg",
        ancho: 1100,
        alto: 851,
        alt: "Soldados de espaldas apuntan a un hombre con camisa blanca y brazos en alto, de noche",
        solucion: "Francisco de Goya, _El 3 de mayo en Madrid_ o _Los fusilamientos_, 1814. Museo Nacional del Prado.",
        credito: "Imagen tomada del examen, puesta derecha."
      },
      {
        nombre: "Obra 2",
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2022-e-a-arte-2.jpg",
        ancho: 1100,
        alto: 451,
        alt: "Figuras con armaduras y armas apuntan a un grupo de mujeres y niños desnudos",
        solucion: "Pablo Picasso, _Masacre en Corea_, 1951. Museo Picasso de París.",
        credito: "© Sucesión Pablo Picasso / VEGAP. Imagen tomada del examen, puesta derecha; se incluye como cita con fin docente."
      }
    ]
  },
  {
    id: "ib-2022-e-a-historia",
    examen: "ib-2022-e-a",
    parte: "Ibiza, opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Una muralla vista por un archiduque",
    apartados: [
      "Realice un comentario de los siguientes documentos históricos."
    ],
    documentos: [
      {
        nombre: "El texto",
        tipo: "Texto",
        lectura: [
          "«La forma de la muralla determinó la construcción de la ciudad; por eso hay que conocer primero la fortificación para entender la disposición urbana. Fue Carlos V quien mandó levantar la muralla que aún existe alrededor de la ciudad, y confió la dirección al famoso ingeniero Gianbattista Calvi, constructor de las fortificaciones de Rosas, de Perpiñán, de una parte de Cádiz y de otros lugares. Debía proteger la ciudad contra un ataque de los berberiscos o magrebíes que la amenazaban. Como al Estado le faltaban medios para estas obras, se pidió un préstamo de 20 000 ducados al arzobispo de Valencia, entonces santo Tomás de Villanueva. Pero fue Felipe II quien acabó la obra empezada por su padre, según consta en la inscripción que hay encima del portal principal, del que hablaremos más adelante. Hoy la fortaleza ha perdido todo su significado militar; por eso el Gobierno tenía la intención de derribarla, pero el proyecto se abandonó por demasiado costoso.",
          "Entre estos dos baluartes (…) está la puerta principal, llamada portal de ses Taules o Principal, a la que se sube por un camino (…) que parte de la plaza de la Constitución, situada en la Marina. (…) Un puente levadizo comunica todavía hoy el camino con la ciudad; en agosto de 1867, por miedo a las revueltas que hubieran podido provocar los movimientos de la Península, se construyó de nuevo, siguiendo el estilo antiguo (…).",
          "El portal en sí es sencillo y de dovelas toscas. Encima hay un gran escudo de armas español, tallado en piedra, que lleva debajo esta inscripción:",
          "_Philippo rege catholico et invictissimo Hispaniarum Indiarumque Orientalium et Occidentalium haec construebantur et huius insulae pro sua S. C. R. M.te gubernatore et cap.eo gnali. nobili don Ferdinando Çanoguera. Anno 1585._",
          "[Siendo Felipe rey católico e invictísimo de las Españas y de las Indias Orientales y Occidentales se construyó esto, y para bien de esta isla era su gobernador y capitán general, por la Sacra Católica Real Majestad, el noble don Fernando Zanoguera. Año 1585.]",
          "Esta inscripción se puede ver, reproducida fielmente, en nuestro grabado en madera de boj “Portal de ses Taules”»."
        ],
        solucion: "Archiduque Luis Salvador de Austria, _Die Balearen_, volumen I, _Las antiguas Pitiusas_, 1869.",
        credito: "El texto completo del examen, en versión propia en castellano."
      },
      {
        nombre: "El grabado",
        tipo: "Grabado",
        imagen: "assets/practicas/ib-2022-e-a-historia-2.jpg",
        ancho: 1100,
        alto: 880,
        alt: "Grabado de una rampa que sube a la puerta de una muralla, con un rebaño",
        solucion: "«Subida al portal», grabado de _Die Balearen_, 1869.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2022-e-a-geografia",
    examen: "ib-2022-e-a",
    parte: "Ibiza, opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Donde acaban los móviles viejos",
    apartados: [
      "Analice y comente el siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ib-2022-e-a-geografia-1.jpg",
        ancho: 1100,
        alto: 560,
        alt: "Mapa del mundo con zonas de origen en naranja, destinos en verde y flechas entre unas y otros",
        solucion: "«La ruta de la basura electrónica»: flujos de residuos entre países ricos y países receptores.",
        credito: "Imagen tomada del examen, puesta derecha. Fuente: «Derribando el muro digital», _El Periódico_."
      }
    ]
  },
  {
    id: "ib-2022-e-b-arte",
    examen: "ib-2022-e-b",
    parte: "Ibiza, opción B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Antes y después de la piedra",
    apartados: [
      "Clasifique y comente estas obras escultóricas y analícelas de forma comparada."
    ],
    documentos: [
      {
        nombre: "Obra 1",
        tipo: "Escultura",
        imagen: "assets/practicas/ib-2022-e-b-arte-1.jpg",
        ancho: 937,
        alto: 1250,
        alt: "Joven de mármol que gira el cuerpo con una honda tensa",
        solucion: "Gian Lorenzo Bernini, _David_, 1623-1624. Galería Borghese, Roma.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "Obra 2",
        tipo: "Escultura",
        imagen: "assets/practicas/ib-2022-e-b-arte-2.jpg",
        ancho: 715,
        alto: 1250,
        alt: "Joven de bronce con coraza ceñida y espada, con una cabeza cortada a los pies",
        solucion: "Andrea del Verrocchio, _David_, hacia 1466-1475. Museo Nacional del Bargello, Florencia.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2022-e-b-historia",
    examen: "ib-2022-e-b",
    parte: "Ibiza, opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "Un emperador escribe su propia leyenda",
    apartados: [
      "Realice un comentario del siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«A pesar de todas las difamaciones, no tengo ningún miedo por mi fama futura. He librado cincuenta batallas campales, la mayoría de las cuales he ganado. He estructurado y llevado a cabo un código de leyes que llevará mi nombre a la más lejana posteridad. Me he hecho a mí mismo de la nada hasta ser el monarca más poderoso del mundo. Europa estuvo a mis pies.",
          "Siempre he sido de la opinión de que la soberanía reside en el pueblo. De hecho, el gobierno imperial fue una especie de república. Habiéndome llamado la nación a dirigirla, mi máxima fue: “la carrera está abierta al talento, sin distinción de nacimiento o fortuna”, y por ese sistema igualitario es por lo que la oligarquía me odia tanto».",
          "Isla de Santa Elena, 3 de marzo de 1817."
        ],
        solucion: "Napoleón Bonaparte, conversación en Santa Elena, 3 de marzo de 1817.",
        credito: "El texto completo del examen, en versión propia en castellano."
      }
    ]
  },
  {
    id: "ib-2022-e-b-geografia",
    examen: "ib-2022-e-b",
    parte: "Ibiza, opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "De cada tres litros, uno no llega al contador",
    apartados: [
      "Haga un análisis de las siguientes estadísticas y fundamente sus conclusiones."
    ],
    documentos: [
      {
        nombre: "Ibiza",
        tipo: "Tabla",
        imagen: "assets/practicas/ib-2022-e-b-geografia-1.jpg",
        ancho: 1001,
        alto: 1250,
        alt: "Tabla y gráfico del agua subterránea y desalinizada de Ibiza entre 2000 y 2020",
        solucion: "Abastecimiento urbano de agua en Ibiza, 2000-2020, en hectómetros cúbicos.",
        credito: "Imagen tomada del examen. Fuente: Portal de l’Aigua de les Illes Balears."
      },
      {
        nombre: "Formentera",
        tipo: "Tabla",
        imagen: "assets/practicas/ib-2022-e-b-geografia-2.jpg",
        ancho: 1100,
        alto: 1168,
        alt: "Tabla y gráfico del agua desalinizada de Formentera entre 2000 y 2020",
        solucion: "Abastecimiento urbano de agua en Formentera, 2000-2020, en hectómetros cúbicos.",
        credito: "Imagen tomada del examen. Fuente: Portal de l’Aigua de les Illes Balears."
      }
    ]
  },
  {
    id: "ib-2021-m-a-historia",
    examen: "ib-2021-m-a",
    parte: "Mallorca, opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Justicia, justicia, justicia",
    apartados: [
      "La autora se refiere a una fracción revolucionaria en el bando agermanado. ¿Qué sabe de ella? (5 %)",
      "¿Fue la Germanía fruto de la espontaneidad? Razone la respuesta. (20 %)",
      "De acuerdo con las afirmaciones y citas del texto, analice si la Germanía fue una revuelta o una revolución. (20 %)",
      "En el último párrafo hay una referencia a la represión. Indique las consecuencias que tuvo el aplastamiento de la Germanía sobre la estructura socioeconómica de Mallorca. (35 %)",
      "¿Qué tratamiento historiográfico ha tenido la Germanía? (20 %)"
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "En Mallorca, desde el mes de septiembre de 1521, ganaría la fracción revolucionaria más radical, protagonizada por la figura de Joanot Colom, y en otoño se iniciaron los primeros combates armados con el asedio formal puesto a la villa de Alcúdia. […]",
          "Frente a los agermanados estaban primordialmente los gentilhombres, es decir, caballeros, donceles y generosos. Así lo afirmaba el mercader mallorquín Miquel Mora: la Germanía era «bando de los gentilhombres con los menestrales». […]",
          "El mercader mallorquín Pere Cerdà había precisado un nuevo paso que cumplir. No se trataba ya solo de matar a todos los gentilhombres, sino de que el pueblo soberano los sustituyera como señores de las fortalezas, y añadía además que «los menestrales habían de señorear». Señorear, es decir, hacer los menestrales todo aquello que hasta entonces hacían los caballeros y que a ellos les había estado vedado.",
          "¿Qué reclamaban los agermanados? En primer lugar justicia, es decir, igualdad de todos los estamentos ante la justicia y ante las cargas fiscales. […] El 25 de febrero de 1521 una súplica del pueblo mallorquín a los jurados hacía constar que «hace largo tiempo que no se administra justicia alguna en el presente reino... todo el pueblo de Mallorca pide y clama continuamente ¡justicia, justicia, justicia!» […]",
          "Para romper el monopolio del gobierno municipal por las clases privilegiadas y evitar las injusticias que eso comportaba, había que intervenir en ese gobierno y fiscalizar directamente las cuentas. Una palabra, libertad, aparece con insistencia en las reclamaciones de los menestrales, palabra que hay que interpretar en aquel momento como sinónimo de participación amplia en el gobierno y de no tener que pagar ni obedecer sino de acuerdo con la propia voluntad, es decir, libremente, a través de un gobierno propio elegido por la comunidad. […] Joan Crespí lo expresó así: «¿hemos de vivir toda la vida agraviados y sufrir los oprobios de los caballeros y hombres de honor? ¿Privados de nuestra común libertad y franqueza? ¿O llevar yugo y áspera servidumbre? Mostrémosles que ya no podemos sufrir mayores tiranías, démosles a entender que somos hombres que sabemos defender nuestros derechos y poner las vidas por nuestras libertades».",
          "Para la lucha contra los gentilhombres y los «mascarats» en general había que unir esfuerzos, agermanarse. De ahí el nombre […] que implicaba ayuda mutua por encima de cualquier rivalidad particular. […]",
          "... había que reducir a los agermanados con las armas, combatirlos. Y así fue... Tras la victoria armada vendría la represión, y los clamores para conseguir una indemnización por los daños sufridos duraron años. Así se iniciaba la última fase de la Germanía."
        ],
        original: [
          "A Mallorca, des del mes de setembre del 1521, guanyaria la fracció revolucionària més radical, protagonitzada per la figura de Joanot Colom, i a la tardor s’iniciaren els primers combats armats amb el setge formal posat contra la vila d’Alcúdia. […]",
          "Enfront dels agermanats hi havia primordialment els gentilhomes, és a dir, cavallers, donzells i generosos. Així ho afirmava el mercader mallorquí Miquel Mora que la Germania era «bàndol dels gentilhòmens ab los menestrals». […]",
          "El mercader mallorquí Pere Cerdà havia precisat un nou pas a acomplir. No es tractava ja només de matar tots els gentilhomes sinó que el poble sobirà els havia de substituir com a senyors de les fortaleses i encara afegia que «los menestrals havien de senyoretjar». Senyoretjar, és a dir, fer els menestrals tot allò que fins aleshores feien cavallers i que els havia estat vedat.",
          "Què reclamaven els agermanats? En primer lloc justícia, és a dir igualtat de tots els estaments davant la justícia i davant les càrregues fiscals. […] El 25 de febrer del 1521 una suplicació del poble mallorquí als jurats feia constar com «lonch temps ha no se administra justicia alguna en lo present regne... tot lo poble de Mallorca demana y crida continuament justícia, justícia, justícia!» […]",
          "Per trencar el monopoli del govern municipal per les classes privilegiades i evitar les injustícies que això comportava, calia intervenir en aquest govern i fiscalitzar directament els comptes. Una paraula, llibertat, apareix amb insistència en les reclamacions dels menestrals, paraula que cal interpretar en aquell moment com a sinònim de participació àmplia en el govern i no haver de pagar ni obeir sinó d’acord amb la pròpia voluntat, és a dir, lliurement a través d’un govern propi elegit per la comunitat. […] Joan Crespí ho expressà així: «havem de viure tota la vida agraviats y sufrir los oprobis de los cavallers i hòmens d’honor? Privats de nostra comú llibertat i franquesa? O dur jou i áspera servitud? Mostrem-los com ja no porem sufrir majors tiranies, donem-los entendre que som hòmens que sabem defensar nostres drets y posar las vidas per nostres llibertats!»",
          "Per la lluita contra gentilhomes i mascarats en general calia unir esforços, agermanar-se. D’aquí el nom […] que implicava ajuda mútua per sobre de qualsevol rivalitat particular. […]",
          "... calia reduir els agermanats amb les armes, combatre’ls. I així fou... Després de la victòria armada vindria la repressió i els clams per aconseguir una indemnització pels danys soferts duraren anys. Així s’iniciava la darrera fase de la Germania."
        ],
        solucion: "Eulàlia Duran, «Aspectes ideològics de les Germanies», _Pedralbes. Revista d’Història Moderna_, 2, 1982, pp. 54-66. En el examen iba en catalán; traducción de OPÓgina."
      }
    ]
  },
  {
    id: "ib-2021-m-a-arte",
    examen: "ib-2021-m-a",
    parte: "Mallorca, opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Dos mujeres hacen fuerza",
    apartados: [
      "Elabore el comentario formal e iconográfico y deduzca el estilo, la escuela y la autoría, con referencia a las influencias presentes en la obra. (40 %)",
      "Realice la interpretación iconológica de la obra y relaciónela con la trayectoria del artista. (25 %)",
      "Valore la trascendencia de esta escuela en la pintura europea y su influencia en las demás escuelas, con referencia a los autores más significativos. (35 %)"
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2021-m-a-arte-1.jpg",
        ancho: 887,
        alto: 1171,
        alt: "Dos mujeres sujetan a un hombre sobre una cama y una de ellas le corta el cuello",
        solucion: "Artemisia Gentileschi, _Judit decapitando a Holofernes_, hacia 1620. Galería de los Uffizi, Florencia.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2021-m-a-geografia",
    examen: "ib-2021-m-a",
    parte: "Mallorca, opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Querer a alguien, según el país",
    apartados: [
      "Elabore una descripción y una definición del fenómeno geográfico representado. (40 %)",
      "De acuerdo con la información de la fuente, ¿cuál es el panorama de los Estados miembros de las Naciones Unidas en relación con las leyes sobre la orientación sexual en el mundo? (40 %)",
      "¿En base a qué disposiciones se aplica la pena de muerte por actos sexuales consentidos entre personas del mismo sexo en países como Arabia Saudí, Brunéi o Irán? (20 %)"
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ib-2021-m-a-geografia-1.jpg",
        ancho: 1100,
        alto: 782,
        alt: "Mapa del mundo con los países en azul, crema, naranja y rojo según sus leyes",
        solucion: "«Leyes sobre orientación sexual en el mundo», ILGA Mundo, diciembre de 2020.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2021-m-b-historia",
    examen: "ib-2021-m-b",
    parte: "Mallorca, opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "Ni un hogar sin lumbre, ni un español sin pan",
    apartados: [
      "De acuerdo con lo que se expone en el texto y sus conocimientos, ¿es el régimen de Franco un régimen fascista canónico? Razone la respuesta. (30 %)",
      "De acuerdo con el texto, el racionamiento de los alimentos no contribuyó a paliar el hambre e incentivó la aparición del mercado negro y la corrupción. Describa los mecanismos de funcionamiento del mercado negro y analice las reacciones del régimen ante la corrupción. (30 %)",
      "¿Qué balance se puede hacer del boicot a los tranvías de Barcelona en 1951? (10 %)",
      "En el texto se cita el lema falangista «ni un hogar sin lumbre, ni un español sin pan». De acuerdo con este lema y sus conocimientos, evalúe la política económica del Nuevo Estado en la década tratada. (30 %)"
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Una de las tesis más polémicas de Michael Richards […] es que la miseria cotidiana característica de la década de los cuarenta había sido una opción voluntaria del régimen con el que pretendía remachar la sumisión social de los vencidos, sumisión conseguida a través de múltiples mecanismos, entre los que destaca la represión. Aunque de forma mucho más acotada, Francisco Alburquerque afirmaba hace veinte años que «el poder totalitario impuesto por las armas iba a utilizar todo un sistema de racionamiento de alimentos y productos básicos, fuertemente deficiente y deficitario en cuanto a la atención a las necesidades más elementales de la población civil, que acabó resultando un poderoso sistema de control político deliberadamente utilizado por el poder en tal sentido coactivo». La tesis que se sostiene en este texto es que ciertamente el sistema de racionamiento formaba parte de la política autárquica, una política voluntariamente adoptada por los dirigentes franquistas; por otro lado, el racionamiento era un sistema que se adecuaba perfectamente a la concepción orgánica del Nuevo Estado, y el control social era uno de los objetivos prioritarios del régimen franquista. Ello, sin embargo, no significa que la degradación de las condiciones de vida de buena parte de la población fuese un objetivo perseguido por el régimen. Contrariamente, las autoridades franquistas, especialmente a nivel local y provincial, vivieron la falta de abastecimientos como uno de los problemas más graves a los que tenía que enfrentarse el nuevo régimen, un problema que le reportaba el rechazo de buena parte de la población y que impedía dar verosimilitud a la retórica falangista de «ni un hogar sin lumbre, ni un español sin pan».",
          "A lo largo de la década de los años cuarenta, los dirigentes franquistas percibían las difíciles condiciones de supervivencia como uno de los más graves retos a que tenía que hacer frente el Nuevo Estado. No escondían que la gente aguantaba las múltiples penurias por el miedo, pero por eso mismo consideraban que la situación era insostenible. (…)",
          "La corrupción aparecía como la gran responsable de aquella situación. Los informes venían a confirmar la creencia extendida de que si la mayoría no podía comprar a precios de tasa era porque las autoridades permitían tanto el mercado negro como que los precios libres resultaran prohibitivos para la gente común. (…)",
          "Al inicio de la década de los cincuenta el malestar acumulado por la persistencia de la escasez y todo tipo de restricciones explotó en Barcelona. El boicot a los tranvías de febrero-marzo de 1951 se convirtió en un acontecimiento colectivo de primera magnitud en el que participaron miles de personas que tenían en común su hartazgo de una situación insoportable y que fueron adquiriendo progresivamente conciencia de las consecuencias políticas de su acción. El boicot fue seguido el 12 de marzo de una huelga obrera que fue apoyada por unos 300.000 trabajadores, y que representó un nuevo desafío a las autoridades franquistas."
        ],
        solucion: "Carme Molinero y Pere Ysàs, «El malestar popular por las condiciones de vida. ¿Un problema político para el régimen franquista?», _Ayer_, 52, 2003, pp. 270-272 y 277."
      }
    ]
  },
  {
    id: "ib-2021-m-b-geografia",
    examen: "ib-2021-m-b",
    parte: "Mallorca, opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "El fuego cambia de hemisferio",
    apartados: [
      "Describa y justifique la distribución del fuego en el continente africano utilizando la leyenda. (40 %)",
      "Al hablar del fuego estamos condicionados por sus efectos negativos, pero las sociedades tradicionales africanas ven en él efectos positivos. ¿Cuáles son los efectos negativos desde nuestra perspectiva y cuáles los positivos que ven en África? Justifique la respuesta. (40 %)",
      "La FAO propone desde 1996 una gestión comunitaria de los incendios. ¿En qué consiste? (20 %)"
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ib-2021-m-b-geografia-1.jpg",
        ancho: 1100,
        alto: 1128,
        alt: "Mapa de África con puntos de colores según los meses en que ardió cada zona",
        solucion: "Áreas quemadas en África entre noviembre de 1990 y octubre de 1991, a partir de imágenes de satélite.",
        credito: "Imagen tomada del examen. Fuente: Barbosa, 1997."
      }
    ]
  },
  {
    id: "ib-2021-m-b-arte",
    examen: "ib-2021-m-b",
    parte: "Mallorca, opción B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Un caballero con Palma al fondo",
    apartados: [
      "Elabore el análisis formal e iconográfico y deduzca el estilo, la escuela y la autoría, con referencia a las influencias presentes en la obra. (40 %)",
      "Realice el análisis iconológico y establezca las conexiones con el contexto histórico en que se produce la obra. (25 %)",
      "Sintetice la evolución de este estilo en el ámbito insular, con referencia a los principales autores y obras. (35 %)"
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2021-m-b-arte-1.jpg",
        ancho: 733,
        alto: 1250,
        alt: "San Jorge a caballo clava la lanza a un dragón; detrás, una princesa, un castillo y una ciudad con puerto",
        solucion: "Pere Niçard, con Rafel Móger, _San Jorge y el dragón_, tabla central de un retablo, 1468-1470. Museo Diocesano de Mallorca.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2021-e-a-historia",
    examen: "ib-2021-e-a",
    parte: "Ibiza, opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Instrucciones enviadas por quien no puede ir",
    apartados: [
      "Comente este texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Escribo estas líneas el 8 de octubre, con poca esperanza de que lleguen a manos de los camaradas de Petrogrado para el 9. Es posible que lleguen ya tarde, pues el Congreso de los Sóviets de la región del Norte está convocado para el 10 de octubre. (…) Está claro que todo el poder debe pasar a los Sóviets. También debe ser indiscutible para todo bolchevique que un poder proletario revolucionario (o bolchevique, que hoy es lo mismo) tendría aseguradas la mayor simpatía y el apoyo abnegado de los trabajadores y explotados del mundo entero en general, de los países beligerantes en particular y, sobre todo, de los campesinos rusos. (…) En lo que sí hay que detenerse es en algo que seguramente no está del todo claro para todos los camaradas: que el paso del poder a los Sóviets significa hoy, en la práctica, la insurrección armada. (…) Renunciar hoy a la insurrección armada significaría renegar de la consigna principal del bolchevismo (“¡Todo el poder a los Sóviets!”) y de todo el internacionalismo proletario revolucionario en general.",
          "Pero la insurrección armada es un tipo especial de lucha política, sometido a leyes especiales, que hay que analizar con atención. Karl Marx (…) escribió que “la insurrección es un arte, lo mismo que la guerra”. Entre las reglas más importantes de ese arte destaca las siguientes:",
          "1. No jugar nunca a la insurrección y, una vez empezada, saber con firmeza que hay que llevarla hasta el final.",
          "2. Hay que concentrar en el lugar y en el momento decisivos fuerzas muy superiores, porque, de lo contrario, el enemigo, mejor preparado y organizado, aniquilará a los insurrectos.",
          "3. Una vez empezada la insurrección, hay que obrar con la mayor energía y pasar obligatoria e incondicionalmente a la ofensiva. “La defensiva es la muerte de todo alzamiento armado”.",
          "4. Hay que esforzarse por sorprender al enemigo y aprovechar el momento en que sus tropas estén todavía dispersas.",
          "5. Hay que conquistar éxitos cada día (incluso podría decirse que cada hora, si se trata de una sola ciudad), aunque sean pequeños, y mantener por encima de todo la “superioridad moral”.",
          "Marx resume las enseñanzas de todas las revoluciones, en lo que toca a la insurrección armada, con unas palabras de Danton, el mayor maestro de la táctica revolucionaria que se ha conocido: “_De l’audace, de l’audace, encore de l’audace_” [Audacia, audacia y siempre audacia].",
          "Aplicado a Rusia y al mes de octubre de 1917, esto quiere decir: ofensiva simultánea, y lo más repentina y rápida posible, sobre Petrogrado; (…) combinar nuestras tres fuerzas principales, la flota, los obreros y las unidades militares, de modo que, por encima de todo, podamos ocupar y mantener, cueste las bajas que cueste: a) la central de teléfonos; b) la central de telégrafos; c) las estaciones de ferrocarril, y d) los puentes en primer término. Elegir a los elementos más decididos (nuestras “tropas de choque” y la juventud obrera, así como a los mejores marinos) y formar con ellos pequeños destacamentos destinados a (…) cercar y aislar Petrogrado (…); formar con los mejores obreros destacamentos armados de fusiles y bombas de mano para atacar y rodear los “centros” del enemigo (escuelas militares, centrales de telégrafos y teléfonos, etc.). La consigna de estos destacamentos debe ser: antes perecer todos que dejar pasar al enemigo (…).",
          "El triunfo de la revolución rusa y de la revolución mundial depende de dos o tres días de lucha»."
        ],
        solucion: "Lenin, _Consejos de un ausente_, 8 de octubre de 1917 (21 de octubre en nuestro calendario).",
        credito: "El texto completo del examen, en versión propia en castellano. Los cortes con (…) son del propio examen."
      }
    ]
  },
  {
    id: "ib-2021-e-a-geografia",
    examen: "ib-2021-e-a",
    parte: "Ibiza, opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Agua de una fuente para un valle entero",
    apartados: [
      "Comente esta imagen con referencia al espacio agrario, el desarrollo rural y la sostenibilidad."
    ],
    documentos: [
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/ib-2021-e-a-geografia-1.jpg",
        ancho: 1100,
        alto: 836,
        alt: "Valle verde con bancales sostenidos por muros de piedra, frutales y pinar",
        solucion: "Es Broll de Buscastell (Ibiza): bancales regados con el agua de una fuente.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2021-e-a-arte",
    examen: "ib-2021-e-a",
    parte: "Ibiza, opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Catorce personas en una barca",
    apartados: [
      "Comente esta pintura."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2021-e-a-arte-1.jpg",
        ancho: 885,
        alto: 1142,
        alt: "Barca con vela que se levanta entre olas, con figuras asustadas y una luz a la izquierda",
        solucion: "Rembrandt, _La tormenta en el mar de Galilea_, 1633. Óleo sobre lienzo, 160 × 127 cm. Robada en 1990 del museo Isabella Stewart Gardner, de Boston.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2021-e-b-historia",
    examen: "ib-2021-e-b",
    parte: "Ibiza, opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "Tres caminos para hacerse rey de España",
    apartados: [
      "Comente este texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Tenga Vuestra Majestad por el negocio más importante de su monarquía el hacerse rey de España; quiero decir, Señor, que no se contente Vuestra Majestad con ser rey de Portugal, de Aragón, de Valencia, conde de Barcelona, sino que trabaje y piense con consejo maduro y secreto por reducir estos reinos de que se compone España al estilo y las leyes de Castilla […].",
          "(…) conociendo que la división presente de leyes y fueros enflaquece su poder y le estorba conseguir fin tan justo y glorioso, (…), y conociendo que los fueros y prerrogativas particulares que no tocan en el punto de la justicia (que esa en todas partes es una y se ha de guardar) reciben alteración por la diversidad de los tiempos y por mayores conveniencias se alteran cada día y los mismos naturales lo pueden hacer en sus cortes, (…)",
          "Tres son, Señor, los caminos que a Vuestra Majestad le puede ofrecer la ocasión y la atención en esta parte, y aunque muy diferentes, podría la disposición de Vuestra Majestad juntarlos y que, sin parecerlo, se ayudasen el uno al otro.",
          "El primero, Señor, y el más dificultoso de conseguir, pero el mejor pudiendo ser, sería que Vuestra Majestad favoreciese los de aquellos reinos introduciéndolos en Castilla, casándolos en ella y los de acá allá. […] por la admisión a los oficios y dignidades de Castilla se olvidasen de los corazones de manera que aquellos privilegios […].",
          "El segundo sería si hallándose Vuestra Majestad con alguna gruesa armada y gente desocupada introdujese el tratar de estas materias por vía de negociación, dándole la mano a aquel poder con la inteligencia y procurando que, obrando mucho la fuerza, se desconozca lo más que se pudiere, disponiendo como sucedido acaso, lo que tocare a las armas y al poder.",
          "El tercer camino, aunque no con medio tan justificado, pero el más eficaz, sería que, hallándose Vuestra Majestad con esta fuerza que dije, fuera en persona como a visitar aquel reino donde hubiere de hacer el efecto y hacer que se ocasione algún tumulto popular grande, y con este pretexto meter la gente, y con ocasión de sosiego general y prevención en adelante, como por nueva conquista, asentar y disponer las leyes en la conformidad de las de Castilla, y de esta misma manera irlo ejecutando en los otros reinos»."
        ],
        solucion: "Conde-duque de Olivares, _Gran Memorial_ a Felipe IV, diciembre de 1624.",
        credito: "El fragmento completo del examen. Los cortes son del propio examen."
      }
    ]
  },
  {
    id: "ib-2021-e-b-geografia",
    examen: "ib-2021-e-b",
    parte: "Ibiza, opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "De los Picos de Europa a Gredos en una línea",
    apartados: [
      "Comente estas imágenes con referencia a la evolución geomorfológica, la influencia en la climatología y la incidencia en las actividades económicas."
    ],
    documentos: [
      {
        nombre: "El corte",
        tipo: "Corte topográfico",
        imagen: "assets/practicas/ib-2021-e-b-geografia-1.jpg",
        ancho: 1100,
        alto: 529,
        alt: "Perfil de norte a sur con montañas a los lados y una llanura en el centro",
        solucion: "Esquema norte-sur de la llanura del Duero y su enlace con las montañas.",
        credito: "Imagen tomada del examen. Fuente: Méndez y Molinero (coords.), _Geografía de España_, 1993."
      },
      {
        nombre: "El trazado",
        tipo: "Mapa",
        imagen: "assets/practicas/ib-2021-e-b-geografia-2.jpg",
        ancho: 1032,
        alto: 727,
        alt: "Mapa físico de la península ibérica con una línea roja de norte a sur",
        solucion: "Mapa físico con el trazado del corte.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2021-e-b-arte",
    examen: "ib-2021-e-b",
    parte: "Ibiza, opción B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Un museo que atrapa la luz por el techo",
    apartados: [
      "Comente estas imágenes."
    ],
    documentos: [
      {
        nombre: "El edificio",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ib-2021-e-b-arte-1.jpg",
        ancho: 1100,
        alto: 726,
        alt: "Edificio blanco de volúmenes cúbicos con lucernarios curvos y una torre",
        solucion: "Josep Lluís Sert, Fundació Joan Miró, Barcelona, 1972-1975.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "La planta",
        tipo: "Planta",
        imagen: "assets/practicas/ib-2021-e-b-arte-2.jpg",
        ancho: 706,
        alto: 696,
        alt: "Planta con salas alrededor de un patio y una torre octogonal",
        solucion: "Planta de la Fundació Joan Miró.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2021-n-a-historia",
    examen: "ib-2021-n",
    parte: "Menorca, opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "¡Ahí queda eso!",
    apartados: [
      "Contextualice históricamente la imagen y explique el proceso que se narra a partir de los elementos simbólicos y de los personajes que aparecen en ella."
    ],
    documentos: [
      {
        tipo: "Caricatura",
        imagen: "assets/practicas/ib-2021-n-a-historia-1.jpg",
        ancho: 1100,
        alto: 723,
        alt: "Un hombre con el número 191 en la espalda da una patada a un fardo de banderas ante varios políticos; en el trono pone «Se alquila»",
        solucion: "Caricatura sobre la abdicación de Amadeo I, febrero de 1873.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2021-n-a-geografia",
    examen: "ib-2021-n",
    parte: "Menorca, opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Dos pirámides y muchas flechas",
    apartados: [
      "Comente las siguientes pirámides de población con referencia a los elementos que aparecen en ellas para reforzar sus argumentos."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2021-n-a-geografia-1.jpg",
        ancho: 1100,
        alto: 627,
        alt: "Pirámides de población de España en 2018 y 2050, con flechas que añaden inmigrantes en las edades de trabajo",
        solucion: "Pirámides de población de España, 2018 y proyección a 2050, con la aportación de la inmigración.",
        credito: "Imagen tomada del examen, puesta derecha. Fuente: INE."
      }
    ]
  },
  {
    id: "ib-2021-n-a-arte",
    examen: "ib-2021-n",
    parte: "Menorca, opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Leones y pavos en el suelo",
    apartados: [
      "Realice el comentario artístico de la siguiente obra."
    ],
    documentos: [
      {
        nombre: "La reconstrucción",
        tipo: "Dibujo",
        imagen: "assets/practicas/ib-2021-n-a-arte-1.jpg",
        ancho: 1054,
        alto: 692,
        alt: "Reconstrucción de una iglesia pequeña con mosaicos en el suelo y un altar",
        solucion: "Reconstrucción de la basílica de es Fornàs de Torelló (Mahón, Menorca).",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "El mosaico",
        tipo: "Mosaico",
        imagen: "assets/practicas/ib-2021-n-a-arte-2.jpg",
        ancho: 1100,
        alto: 380,
        alt: "Vista desde arriba de un mosaico alargado con nudos, leones y aves",
        solucion: "Mosaico de la basílica de es Fornàs de Torelló, siglo VI.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ib-2021-n-b-historia",
    examen: "ib-2021-n",
    parte: "Menorca, opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "Siete días de cañones sobre Ciudadela",
    apartados: [
      "Analice y contextualice el siguiente documento."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Ítem, que dichos regente y capitán, viéndose cercados de los enemigos, quisieron ver y saber en secreto qué gente había dentro de la villa para poder pelear, pidiendo a cada capitán lista y nómina de la gente que tenía, y hallaron que los de Ciudadela eran unos cuatrocientos hombres, los de Alayor ciento diez, los de Mercadal cien y los de Mahón siete u ocho, que entre todos eran seiscientos veinte hombres, contando cuarenta soldados de la compañía de dicho capitán Negrete.",
          "Ítem, que dicha armada turca constaba de ciento cuarenta velas, todas galeras, salvo seis o siete galeotas, y aquellas armadas de buenos remeros, salvo cinco o seis de forzados; y sacó dicha armada veinticuatro cañones gruesos, con los que durante siete días seguidos, de día y de noche, batieron y derribaron la muralla y los bastiones. […]",
          "Ítem, mientras los enemigos batían la muralla sin cesar, los de dentro les tiraban así con la artillería como con la arcabucería, matando a muchos de los enemigos, desmontándoles muchas piezas de artillería y desbaratándoles las trincheras y los bastiones; y, por otra parte, aunque la gente era poca, con la ayuda de las mujeres y doncellas se fortificaban y se abastionaban con ramas, leña y tierra, lanas, colchones, sacas de ropa y otras cosas, y así trabajaban de noche y de día hasta caer en tierra de puro sueño y cansancio; y en esto morían muchos por las piedras que saltaban de la muralla con los golpes de la artillería. […]",
          "Ítem, que, gastada la mayor parte de la munición, prendió fuego en la casa de la Universidad, donde se quemó todo lo que quedaba de las municiones, esto es, pólvora, dardos e hilo de ballesta; en fin, que no quedó nada para resistir a los enemigos. […]",
          "Ítem, que los jurados y capitanes de dicha villa, y otras muchas personas principales, viendo la gran fuerza de los enemigos […], requirieron a dicho regente y capitán que una noche desampararan y dejaran la villa y con buen orden se fueran, llevándose a mujeres y niños, hacia Mahón. […] Ítem, que, siendo dos horas de noche, toda la gente, así hombres como mujeres, se fueron al portal de Mahón para salir […].",
          "Ítem, que por la mañana, teniendo los turcos información de todo por algunos que prendieron aquella noche, arremetieron con gran ímpetu contra la muralla, donde, hallando poca resistencia y la entrada tan fácil, entraron en dicha villa, matando a muchos hombres que resistían con valor; y al llegar los enemigos al Born, se rehicieron algunos cristianos, que hicieron retroceder a los enemigos hasta la batería; y, si no hubieran sido muy pocos, con la ayuda divina los habrían echado de la villa; pero como eran pocos y los turcos muchos, no pudieron resistir tanto, y así entraron matando, saqueando y quemando con mucha crueldad»."
        ],
        original: [
          "«Item, que lo dit Regent e Capità, vent-se çercats dels inimichs, volgueren veure y entendre secretament quina gent havia dins la vila per a poder pelear, demenant a cada capità lista e nòmina de la gent que tenia, e trobaren que los de Ciutadella eren circa quatre-cents hòmens, y los de Alayor cent y deu, y los de Mercadal cent, y los de Mahó set o vuit hòmens, que per tot eren sis-cents y vint hòmens, compresos quoranta soldats de la companyia del dit capità Negret.",
          "Item, que la dita armada turquesca consistia en cent quoranta veles, tot galeres sinó sis o set galeotas, y aquelles armades de bona voga sinó sinch o sis de forçats; e tragué dita armada vint-y-quatre canons grosos ab los quals, set dies arreu, de die y de nit, donaren bateria e derrocaren la murada y bestions. […]",
          "Item, al temps que los inimichs batien la muralle incessantment y los de dintre los tiraven axí ab la artilleria com arcabusseria, metant molts dels inimichs, desencavalcant-los moltes peses de artilleria e desbertant-los les trinxeas y bestions; e de altre part, no obstant que la gent era poca, ab la ajuda de les dones y donzelles se fortificaven y bestionaven ab rames, lenya y terre, llanes, matalasos y saques de robes y altres coses, y axí trebellaven de nit e de dia, fins a caure en terra de pura son y cansancio; y en açò morien molts de les pedres que sortien de la muralle per los colps de la artilleria. […]",
          "Item, que havent despesa la major part de la monició, se posà foch en la case de la Universitat, a hont se cremà tot lo restant de les monicions, ço és, pòlvore, dardells y fil de ballesta; finalment, que no restà res per a resistir als inimichs. […]",
          "Item, que los jurats e capitans de dita vila, e moltes altres persones principals, veent la molta força dels inimichs […] requeriren lo dit Regent e Capità que deguessen una nit desemperar y dexar la vila y ab algun bon orde anar-se’n, aportant-se’n dones y minyons, a la volta de Mahó. […] Item, que essent dos ores de nit, tota la gent, axí hòmens com dones, s’anaren al portal de Mahó per a ixir […]",
          "Item, que en lo metí, tenint los turchs informació de tota cose per alguns que prengueren aquelle nit, arremeteren ab molts impetut a la murada, a hont trobant poca resistència y la entrada tant fàcil, entraren en dita vila, matant molts hòmens que virilment resistien; e arribant los inimichs al Born, se refferen alguns crestians qui feren tornar atràs los inimichs fins a la bateria; e sinó que eren molt pochs, ab lo adjutori divinal, los hagueren trets de la vila, però com que eren pochs e los turchs molts, no pogueren tant resistir, y axí entraren matant, saquejant y cremant ab molta crueldat»."
        ],
        solucion: "_Acta de Constantinopla_, del notario Pere Quintana, 7 de octubre de 1558: asalto turco a Ciudadela, 9 de julio de 1558.",
        credito: "El texto completo del examen, en versión propia en castellano. Los cortes con […] son del propio examen, que lo daba en el catalán del siglo XVI, adaptado."
      }
    ]
  },
  {
    id: "ib-2021-n-b-geografia",
    examen: "ib-2021-n",
    parte: "Menorca, opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Molinos nuevos en el mapa de Europa",
    apartados: [
      "Analice y comente el siguiente mapa referido al consumo de energía eólica."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ib-2021-n-b-geografia-1.jpg",
        ancho: 1100,
        alto: 1078,
        alt: "Mapa de Europa con círculos de cuatro colores y la potencia de cada país",
        solucion: "Potencia eólica instalada en Europa a finales de 2012, en megavatios.",
        credito: "Imagen tomada del examen. Fuente: EWEA, informe anual de 2012."
      }
    ]
  },
  {
    id: "ib-2021-n-b-arte",
    examen: "ib-2021-n",
    parte: "Menorca, opción B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "La espada entra y ella arruga la frente",
    apartados: [
      "Desarrolle el comentario artístico de la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2021-n-b-arte-1.jpg",
        ancho: 1100,
        alto: 779,
        alt: "Una joven con camisa blanca corta el cuello a un hombre en la cama; una anciana espera al lado",
        solucion: "Caravaggio, _Judit y Holofernes_, hacia 1599. Galería Nacional de Arte Antiguo, Palacio Barberini, Roma.",
        credito: "Imagen tomada del examen, puesta derecha."
      }
    ]
  },
  {
    id: "ib-2019-m-a-arte",
    examen: "ib-2019-m",
    parte: "Mallorca, opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Una ventana que tapa la ventana",
    apartados: [
      "Analice y comente la siguiente obra pictórica."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2019-m-a-arte-1.jpg",
        ancho: 972,
        alto: 1250,
        alt: "Cuadro sobre un caballete delante de una ventana, que continúa el paisaje de fuera",
        solucion: "René Magritte, _La condición humana_, 1933. National Gallery of Art, Washington.",
        credito: "© René Magritte / ADAGP / VEGAP. Imagen tomada del examen, fotocopiado; se incluye como cita con fin docente."
      }
    ]
  },
  {
    id: "ib-2019-m-a-geografia",
    examen: "ib-2019-m",
    parte: "Mallorca, opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "La tierra que se cansa",
    apartados: [
      "Utilizando el siguiente mapa, indique las causas y las consecuencias de la desertificación y las dificultades para frenar el proceso."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ib-2019-m-a-geografia-1.jpg",
        ancho: 1100,
        alto: 712,
        alt: "Mapa del mundo con las zonas vulnerables a la desertificación en amarillo, naranja y rojo",
        solucion: "Vulnerabilidad a la desertificación. Servicio de Conservación de Recursos Naturales de Estados Unidos (USDA), 1998.",
        credito: "El mismo mapa que cayó, en color: USDA, dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "ib-2019-m-a-historia",
    examen: "ib-2019-m",
    parte: "Mallorca, opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Un segundón que llega a modelo de príncipe",
    apartados: [
      "Contextualización de los dos modelos que presenta la autora.",
      "Mención detallada de las virtudes de Fernando II para convertirse en el prototipo de príncipe renacentista.",
      "Tomando como referencia el texto, evolución del modelo autoritario de la monarquía hispánica."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "En primer lugar, Italia, sede de su nacimiento y brillante desarrollo, destaca precisamente por su precaria situación política, fragmentada en múltiples Estados y bajo soberanías foráneas: el norte, teóricamente integrado en el Imperio germánico por relaciones vasalláticas feudales (salvo las repúblicas de Venecia, Florencia y Génova); el centro, bajo el dominio temporal de la Iglesia de Roma; al sur, el reino de Nápoles, bajo el dominio de la Corona de Aragón. […]",
          "En segundo lugar, la Europa occidental, que, a diferencia de Italia, tiende a configurar las fronteras estatales modernas: Francia, liberada de la soberanía inglesa y tras haber incorporado la Provenza en 1482; España, con la unión de las dos grandes coronas bajo los mismos reyes, los Reyes Católicos, y con la incorporación a la corona de Castilla de los reinos de Granada y de Navarra; Inglaterra, afianzada después de la guerra de las Dos Rosas, retirada a su situación insular. Es verdad que el Imperio germánico mantiene, por su parte, su estructura laxa por encima de una constelación de Estados y principados. Pero una familia, la de los Habsburgo de Viena, que posee la corona imperial, ha formado un territorio propio en torno a los ducados de Austria y de Estiria. Y dominará pronto las coronas hispánicas y los Países Bajos. […]",
          "Por último, no hay que olvidar otra arma política al servicio de las monarquías europeas, esta en el campo utópico del imaginario. Se trata de la numerosa literatura político-profética. Todas las monarquías se sirvieron de ella para legitimar y prestigiar su propia política expansionista. Estos textos, destinados sobre todo a la opinión pública, mantenían viva la expectativa de la inminencia del fin del mundo: antes de que este se produjera, había de aparecer un monarca universal que, con la ayuda de un papa santo (el buen pastor), vencería al mal personificado en el Anticristo e inauguraría un periodo de mil años de paz y de abundancia, en el que reinaría una sola religión, la católica. El interés radica en la identificación del monarca universal con un monarca concreto, por la aureola mesiánica que ello le comportaba. […]",
          "En el último tercio del siglo XV diversos soberanos aspiraron a esta candidatura: el emperador, el rey de Francia y el rey de Aragón y de Castilla. Todos ellos tenían detrás una tradición profética fuerte. Fernando el Católico supo jugar bien sus cartas, y su política pudo ser considerada fácilmente como un cumplimiento profético: pacificación de Castilla y de Cataluña tras las respectivas guerras civiles; implantación de una sola fe gracias a la expulsión de los judíos y la aniquilación del reino musulmán de Granada; lucha contra los musulmanes en África. A su muerte, sin haber acabado el programa anunciado, Carlos V heredó la candidatura, y esta pasaría a los reyes sucesivos. Con armas reales y utópicas, el hecho es que Fernando II consiguió superar, con habilidad, es decir, con virtud, según la terminología de la época, su destino de hijo segundo con pocas esperanzas de reinar, hasta convertirse en uno de los reyes más importantes del momento. Por eso fue visto por Maquiavelo como un modelo de príncipe renacentista."
        ],
        original: [
          "En primer lloc, Itàlia, seu del seu naixement i brillant desenvolupament destaca, precisament, per la seva precària situació política, fragmentada en múltiples estats i sota sobiranies foranes: el nord teòricament integrat a l’imperi germànic per relacions vassallàtiques feudals (llevat de les repúbliques de Venècia, Florència i Gènova); el centre sota el domini temporal de l’Església de Roma; al sud el regne de Nàpols, sota el domini de la Corona d’Aragó. […]",
          "En segon lloc, l’Europa occidental, que, a diferència d’Itàlia, tendeix a configurar les fronteres estatals modernes: França, alliberada de la sobirania anglesa i havent incorporat la Provença el 1482; Espanya, amb la unió de les dues grans corones sota els mateixos reis, els Reis Catòlics, i amb la incorporació a la corona de Castella dels regnes de Granada i de Navarra; Anglaterra, afermada després de la guerra de les dues Roses, retirada a la seva situació insular. És veritat que l’imperi Germànic manté, per la seva banda, la seva estructura laxa per damunt d’una constel·lació d’estats i principats. Però una família, la dels Habsburg de Viena, que deté la corona imperial, ha format un territori propi al voltant dels ducats d’Àustria i d’Estíria. I dominarà aviat les corones hispàniques i els Països Baixos. […]",
          "Finalment, cal no oblidar una altra arma política al servei de les monarquies europees, aquesta en el camp utòpic de l’imaginari. Es tracta de la nombrosa literatura político-profètica. Totes les monarquies se’n serviren per tal de legitimar i prestigiar la pròpia política expansionista. Aquests textos, destinats sobretot a l’opinió pública, mantenien viva l’expectativa de la imminència de la fi del món: abans que aquesta es produís, havia d’aparèixer un monarca universal que, amb l’ajuda d’un papa sant (el bon pastor), venceria el mal personificat en l’Anticrist i inauguraria un període de mil anys de pau i d’abundància, en el qual regnaria una sola religió, la catòlica. L’interès rau en la identificació del monarca universal amb un monarca concret per l’aurèola messiànica que això li comportava. […]",
          "Al darrer terç del segle XV diversos sobirans aspiraren a aquesta candidatura: l’emperador, el rei de França, i el rei d’Aragó i de Castella. Tots ells tenien al seu darrera una tradició profètica forta. Ferran el Catòlic sabé jugar bé les seves cartes i la seva política pogué ser considerada fàcilment com un acompliment profètic: pacificació de Castella i de Catalunya després de les respectives guerres civils; implantació d’una sola fe gràcies a l’expulsió dels jueus i l’aniquilació del regne musulmà de Granada; lluita contra els musulmans a l’Àfrica. A la seva mort, sense haver acabat el programa anunciat, Carles V heretà la candidatura i aquesta passaria als reis successius. Amb armes reals i utòpiques, el fet és que Ferran II aconseguí superar, amb habilitat, és a dir, amb virtut, segons la terminologia de l’època, el seu destí de fill segon amb poques esperances de regnar, fins a esdevenir un dels reis més importants del moment. Per això fou vist per Maquiavel com un model de príncep renaixentista."
        ],
        solucion: "Eulàlia Duran, «Renaixement: l’inici de les nacionalitats», en _Els ideals de la Mediterrània dins la cultura europea_, 1995, pp. 245 y 249-251. En el examen iba en catalán; traducción de OPÓgina."
      }
    ]
  },
  {
    id: "ib-2019-m-b-geografia",
    examen: "ib-2019-m",
    parte: "Mallorca, opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "La playa que se quedó detrás del puerto",
    apartados: [
      "Analice y compare las dos imágenes aéreas con referencias a la dinámica del litoral y a las actividades humanas."
    ],
    documentos: [
      {
        nombre: "Hacia 1980",
        tipo: "Fotografía aérea",
        imagen: "assets/practicas/ib-2019-m-b-geografia-1.jpg",
        ancho: 1100,
        alto: 764,
        alt: "Vista aérea antigua de una costa con edificios altos, playa y un puerto pequeño",
        solucion: "S’Arenal (Mallorca), postal de Edicions Bohigas, 1980.",
        credito: "Imagen tomada del examen, que se conserva fotocopiado."
      },
      {
        nombre: "En 2019",
        tipo: "Fotografía aérea",
        imagen: "assets/practicas/ib-2019-m-b-geografia-2.jpg",
        ancho: 1100,
        alto: 642,
        alt: "Vista vertical de la misma costa con un puerto deportivo mayor",
        solucion: "S’Arenal con el puerto ampliado. Imagen de Google con datos del Instituto Geográfico Nacional, 2019. El examen anota: club náutico de 1952, puerto de 1969 y ampliación de 1981.",
        credito: "Imagen tomada del examen, que se conserva fotocopiado."
      }
    ]
  },
  {
    id: "ib-2019-m-b-arte",
    examen: "ib-2019-m",
    parte: "Mallorca, opción B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Una fachada que hace de retablo en la calle",
    apartados: [
      "Analice y comente la planta y el alzado de esta obra arquitectónica."
    ],
    documentos: [
      {
        nombre: "El alzado",
        tipo: "Arquitectura",
        imagen: "assets/practicas/ib-2019-m-b-arte-1.jpg",
        ancho: 1024,
        alto: 768,
        alt: "Fachada monumental curva, con columnas, nichos y un gran remate semicircular",
        solucion: "Catedral de Murcia, fachada principal, de Jaime Bort, 1737-1754.",
        credito: "La misma foto que cayó, en color. Publicada en erasmusu.com, que no indica el autor."
      },
      {
        nombre: "La planta",
        tipo: "Planta",
        imagen: "assets/practicas/ib-2019-m-b-arte-2.jpg",
        ancho: 770,
        alto: 869,
        alt: "Planta de una catedral de tres naves con girola, capillas, claustro y torre",
        solucion: "Planta de la catedral de Murcia, de 1394 en adelante.",
        credito: "Imagen tomada del examen, que se conserva fotocopiado."
      }
    ]
  },
  {
    id: "ib-2019-m-b-historia",
    examen: "ib-2019-m",
    parte: "Mallorca, opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "Cuando liberación nacional sonaba a izquierda",
    apartados: [
      "El proceso de descolonización de la segunda mitad del siglo XX y su contexto en relación con las consecuencias de la Segunda Guerra Mundial.",
      "La influencia del pensamiento político y económico de los siglos XIX y XX en relación con el imperialismo y el proceso de descolonización.",
      "Enmarque el texto en el debate de la historiografía del siglo XX."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "A pesar de todo, el movimiento general hacia la independencia y la descolonización, en especial a partir de 1945, estuvo asociado de modo indiscutible con el antiimperialismo socialista/comunista, lo cual es quizá la razón de que tantos estados descolonizados y con la independencia recién adquirida, y no únicamente aquellos en que los socialistas y comunistas habían desempeñado un papel importante en las luchas por la liberación, se declararan «socialistas» en algún sentido. La liberación nacional se había convertido en una consigna de la izquierda. Paradójicamente, los nuevos movimientos étnicos y separatistas de la Europa occidental llegaron a adoptar la fraseología social-revolucionaria y marxista-leninista que tan mal encaja en sus orígenes ideológicos en la ultraderecha de antes de 1914, y el historial pro fascista e incluso, durante la guerra, colaboracionista de algunos de sus militantes de más edad. Que jóvenes intelectuales de la izquierda radical se apresurasen a ingresar en tales movimientos cuando 1968 no produjo el milenio esperado dio más ímpetu a esta transformación de la retórica nacionalista, mediante la cual pueblos ancestrales a los que se impedía ejercer su derecho natural a la autodeterminación fueron reclasificados como «colonias» que también se liberaban a sí mismas de la explotación imperialista.",
          "Cabe argüir que desde el decenio de 1930 hasta el de 1970 el discurso dominante de la emancipación nacional se hizo eco de las teorías de la izquierda, y, en particular, de lo que ocurría en el marxismo del Komintern.",
          "Que el idioma alternativo de la aspiración nacional se hubiera desacreditado tanto a causa de su asociación con el fascismo, hasta el punto de quedar virtualmente excluido del uso público durante una generación, meramente hacía que esta hegemonía del discurso izquierdista fuese más obvia. Hitler y la descolonización parecían haber restaurado la alianza del nacionalismo con la izquierda que tan natural parecía antes de 1848. Hasta el decenio de 1970 no volvieron a aparecer legitimaciones alternativas para el nacionalismo. En Occidente, las principales agitaciones nacionalistas del período, que iban dirigidas fundamentalmente contra regímenes comunistas, volvieron a adoptar formas más sencillas y más viscerales de afirmación nacional, incluso cuando, de hecho, no rechazaban ninguna ideología que emanase de partidos comunistas gobernantes. En el «Tercer Mundo» el auge del integrismo religioso, sobre todo bajo varias formas islámicas, pero también en otras variantes religiosas (por ejemplo, el budismo entre los ultras cingaleses de Sri Lanka), proporcionó los cimientos tanto para un nacionalismo revolucionario como para la represión nacional. Vista en retrospectiva, la hegemonía ideológica de la izquierda desde el decenio de 1930 puede aparecer como un ínterin o incluso una ilusión."
        ],
        solucion: "Eric J. Hobsbawm, _Naciones y nacionalismo desde 1780_, Barcelona, Crítica, 1991 (original de 1990). El examen escribe 1870 por error."
      }
    ]
  },
  {
    id: "ib-2019-e-a-geografia",
    examen: "ib-2019-e",
    parte: "Ibiza, opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Mucha gente en agosto y ni una gota en julio",
    apartados: [
      "Comente y analice de forma comparada los siguientes documentos."
    ],
    documentos: [
      {
        nombre: "El clima",
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2019-e-a-geografia-1.svg",
        ancho: 970,
        alto: 636,
        alt: "Climograma con lluvias máximas en octubre y casi nulas en julio",
        solucion: "Climograma de Ibiza: 17,4 °C de media y 443 mm al año, según los datos del gráfico.",
        credito: "Climograma del examen rehecho por OPÓgina con los valores leídos en él. Fuente: Climate-Data.org."
      },
      {
        nombre: "Los acuíferos",
        tipo: "Mapa",
        imagen: "assets/practicas/ib-2019-e-a-geografia-2.jpg",
        ancho: 698,
        alto: 989,
        alt: "Mapa de Ibiza y Formentera con zonas en verde, amarillo y rojo",
        solucion: "Vulnerabilidad de los acuíferos a la contaminación en Ibiza y Formentera.",
        credito: "Imagen tomada del examen. Fuente: Plan Hidrológico de las Illes Balears, 2015-2021."
      }
    ]
  },
  {
    id: "ib-2019-e-a-arte",
    examen: "ib-2019-e",
    parte: "Ibiza, opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "El miedo deja herencia",
    apartados: [
      "Elabore un comentario y análisis comparado de estas obras y destaque la influencia de la primera en la corriente artística de la segunda."
    ],
    documentos: [
      {
        nombre: "Obra 1",
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2019-e-a-arte-1.jpg",
        ancho: 681,
        alto: 1250,
        alt: "Un viejo desnudo de ojos muy abiertos devora un cuerpo",
        solucion: "Francisco de Goya, _Saturno devorando a un hijo_, 1820-1823. Museo Nacional del Prado.",
        credito: "La misma obra que cayó: Wikimedia Commons, dominio público."
      },
      {
        nombre: "Obra 2",
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2019-e-a-arte-2.jpg",
        ancho: 942,
        alto: 1250,
        alt: "Cinco mujeres alargadas con sombreros de plumas sobre fondo amarillo verdoso",
        solucion: "Ernst Ludwig Kirchner, _Cinco mujeres en la calle_, 1913. Museo Ludwig, Colonia.",
        credito: "La misma obra que cayó: Wikimedia Commons, dominio público."
      }
    ]
  },
  {
    id: "ib-2019-e-a-historia",
    examen: "ib-2019-e",
    parte: "Ibiza, opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Un mapa de la fe y una plaza llena",
    apartados: [
      "Realice un comentario y análisis comparado de estos documentos."
    ],
    documentos: [
      {
        nombre: "El mapa",
        tipo: "Mapa",
        imagen: "assets/practicas/ib-2019-e-a-historia-1.jpg",
        ancho: 1100,
        alto: 858,
        alt: "Mapa de Europa con colores según la religión en el siglo XVI",
        solucion: "División religiosa de Europa en el siglo XVI.",
        credito: "Imagen tomada del examen. Fuente: _Geografia i Història_, 2.º de ESO, Santillana, 2016."
      },
      {
        nombre: "El cuadro",
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2019-e-a-historia-2.jpg",
        ancho: 1100,
        alto: 697,
        alt: "Plaza con gradas llenas de gente y un estrado central",
        solucion: "Francisco Rizi, _Auto de fe en la plaza Mayor de Madrid_, 1683. Museo Nacional del Prado.",
        credito: "La misma obra que cayó: Wikimedia Commons, dominio público."
      }
    ]
  },
  {
    id: "ib-2019-e-b-geografia",
    examen: "ib-2019-e",
    parte: "Ibiza, opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Una fábrica que cierra y un hidrógeno que llega",
    apartados: [
      "Comente y analice de forma comparada los siguientes documentos."
    ],
    documentos: [
      {
        nombre: "Los datos",
        tipo: "Tabla",
        imagen: "assets/practicas/ib-2019-e-b-geografia-1.svg",
        ancho: 800,
        alto: 719,
        alt: "Tabla de ocupados en la industria y la construcción de 2001 a 2010",
        solucion: "Población ocupada en la industria y la construcción en las Illes Balears, 2001-2010.",
        credito: "Tabla del examen rehecha por OPÓgina y traducida del catalán. Fuente: _Geografia_, 3.º de ESO, Santillana, 2011."
      },
      {
        nombre: "La noticia",
        tipo: "Texto",
        lectura: [
          "La planta de hidrógeno de Lloseta entrará en funcionamiento en 2021",
          "Las empresas Cemex, Enagas, Acciona y Redexis explican el desarrollo del principal proyecto alternativo a la clausurada fábrica de cemento",
          "La futura planta de producción de hidrógeno líquido de Lloseta entrará en funcionamiento en el año 2021. Así lo han asegurado hoy por la mañana la presidenta del Govern, Francina Armengol, y los representantes de las empresas promotoras del proyecto industrial, Cemex, Enagas, Acciona y Redexis, firma que se ha incorporado recientemente al plan de reindustrialización que tiene el objetivo de ofrecer una alternativa a la clausurada fábrica de cemento de Cemex.",
          "La ejecución del proyecto permitirá disponer de una planta de producción de hidrógeno verde con el objetivo de proporcionar energía no contaminante a vehículos tanto de las flotas de transporte público (autobuses de la EMT) como al transporte privado. Las plantas hoteleras de las bahías de Alcúdia y Pollença y el polígono industrial de Inca también son clientes potenciales de la futura planta de hidrógeno. (…)",
          "El presupuesto de la construcción del proyecto es de unos 50 millones de euros que aportarán a partes iguales las cuatro empresas privadas participantes. La planta permitirá generar hasta 10 MW de producción, según las necesidades. «Cuando esté operativa, la planta será capaz de evitar la producción diaria de hasta 16.000 toneladas anuales de CO₂ o, en equivalencia, salvar 3.300 ejemplares de encina balear», han explicado.",
          "El Govern indica que la puesta en marcha de este ambicioso proyecto, pionero en el Estado español, persigue un doble objetivo: la descarbonización de las islas y la participación en la transformación de la economía balear hacia unas industrias más sostenibles."
        ],
        solucion: "Joan Frau, «La planta de hidrógeno de Lloseta entrará en funcionamiento en 2021», _Diario de Mallorca_, 7 de mayo de 2019. En el examen, los mismos párrafos, traducidos al catalán.",
        enlaces: [["La noticia completa", "https://www.diariodemallorca.es/part-forana/2019/05/07/planta-hidrogeno-lloseta-entrara-funcionamiento-2878692.html"]]
      }
    ]
  },
  {
    id: "ib-2019-e-b-arte",
    examen: "ib-2019-e",
    parte: "Ibiza, opción B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Marte se deja abrazar dos veces",
    apartados: [
      "Elabore un comentario y análisis comparado de estas obras y destaque la influencia de la primera en la corriente artística de la segunda."
    ],
    documentos: [
      {
        nombre: "Obra 1",
        tipo: "Escultura",
        imagen: "assets/practicas/ib-2019-e-b-arte-1.jpg",
        ancho: 758,
        alto: 1250,
        alt: "Mujer con túnica que toca el pecho de un hombre desnudo con casco y manto",
        solucion: "Pareja imperial como Marte y Venus, siglo II. Museos Capitolinos, Roma. El examen la identifica con Marco Aurelio y Faustina.",
        credito: "La misma foto que cayó: Wikimedia Commons, archivo «Marco aurelio e faustina minore come marte e venere, 187-189 ca.»."
      },
      {
        nombre: "Obra 2",
        tipo: "Escultura",
        imagen: "assets/practicas/ib-2019-e-b-arte-2.jpg",
        ancho: 625,
        alto: 1250,
        alt: "Hombre desnudo con casco y lanza, abrazado por una mujer semidesnuda",
        solucion: "_Venus y Marte_, círculo de Antonio Canova, 1820-1830. Museo Nacional del Prado. Versión del grupo de Canova de 1816-1822 que está en el palacio de Buckingham.",
        credito: "© Museo Nacional del Prado. La misma foto que cayó; se ha aclarado el fondo, que era negro, como en el examen."
      }
    ]
  },
  {
    id: "ib-2019-e-b-historia",
    examen: "ib-2019-e",
    parte: "Ibiza, opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "Españoles a los dos lados",
    apartados: [
      "Realice un comentario y análisis comparado de estos dos documentos."
    ],
    documentos: [
      {
        nombre: "El artículo",
        tipo: "Texto",
        lectura: [
          "La madrugada del 24 de agosto de 1944, un grupo de tanques de la segunda división blindada del general Leclerc irrumpió en París. Eran las primeras fuerzas aliadas que entraban en la capital francesa tras una larga y humillante ocupación nazi. Pero en el morro los tanques llevaban pintados nombres como Madrid, Guadalajara, Guernica o Ebro; y dentro no había soldados franceses, sino españoles. Eran los hombres de la Nueve, una compañía formada mayoritariamente por excombatientes republicanos de la Guerra Civil que continuaron su combate contra el fascismo luchando contra los nazis en las filas del ejército aliado durante la Segunda Guerra Mundial (…)."
        ],
        original: [
          "La matinada del 24 d’agost del 1944, un grup de tancs de la segona divisió blindada del general Leclerc va irrompre a París. Eren les primeres forces aliades que entraven a la capital francesa després d’una llarga i humiliant ocupació nazi. Però al morro els tancs hi portaven pintats noms com Madrid, Guadalajara, Guernica o Ebre; i a dins no hi havia soldats francesos, sinó espanyols. Eren els homes de la Nueve, una companyia formada majoritàriament per excombatents republicans de la Guerra Civil que van continuar el seu combat contra el feixisme lluitant contra els nazis a les files de l’exèrcit aliat durant la Segona Guerra Mundial (…)."
        ],
        solucion: "Fragmento de un artículo del diario _Ara_ sobre La Nueve, compañía de la 2.ª División Blindada francesa. En el examen iba en catalán; traducción de OPÓgina.",
        enlaces: [["El artículo en Ara", "https://www.ara.cat/cultura/nueve-soldats-que-alliberar-paris_1_1729669.html"]]
      },
      {
        nombre: "La fotografía",
        tipo: "Fotografía",
        imagen: "assets/practicas/ib-2019-e-b-historia-2.jpg",
        ancho: 808,
        alto: 872,
        alt: "Soldados con uniforme alemán alrededor de una bandera con el yugo y las flechas",
        solucion: "Voluntarios de la División Azul, con uniforme alemán y bandera con el yugo y las flechas.",
        credito: "Imagen tomada del examen, que la recoge de historiavera.com."
      }
    ]
  },
  {
    id: "ib-2019-n-a-arte",
    examen: "ib-2019-n",
    parte: "Menorca, opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "El techo también pinta",
    apartados: [
      "Analice y comente la siguiente imagen de las pinturas de la cueva de Altamira."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ib-2019-n-a-arte-1.jpg",
        ancho: 1100,
        alto: 640,
        alt: "Bisontes rojos y negros pintados en el techo amarillento de una cueva",
        solucion: "Bisontes del techo de los polícromos, cueva de Altamira (Santillana del Mar, Cantabria), Magdaleniense, hacia 14 000 a. C.",
        credito: "La misma foto que cayó, en color y con el mismo encuadre. Difundida por familiayturismo.com, que no indica el autor."
      }
    ]
  },
  {
    id: "ib-2019-n-a-geografia",
    examen: "ib-2019-n",
    parte: "Menorca, opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Dos islas, dos maneras de beber",
    apartados: [
      "Analice y comente los siguientes gráficos y relaciónelos entre sí."
    ],
    documentos: [
      {
        nombre: "Ibiza",
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2019-n-a-geografia-1.svg",
        ancho: 1070,
        alto: 608,
        alt: "Gráfico del agua urbana de Ibiza, con barras de agua subterránea y desalinizada y dos líneas que suben",
        solucion: "Consumo urbano de agua en Ibiza, 2000-2015, en hectómetros cúbicos.",
        credito: "Gráfico del examen, que se conserva fotocopiado, rehecho por OPÓgina con los valores leídos en él y traducido del catalán. Los colores son nuestros."
      },
      {
        nombre: "Menorca",
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2019-n-a-geografia-2.svg",
        ancho: 1070,
        alto: 608,
        alt: "Gráfico del agua urbana de Menorca, con barras solo de agua subterránea y líneas que bajan",
        solucion: "Consumo urbano de agua en Menorca, 2000-2015, en hectómetros cúbicos.",
        credito: "Gráfico del examen, que se conserva fotocopiado, rehecho por OPÓgina con los valores leídos en él y traducido del catalán. Los colores son nuestros."
      }
    ]
  },
  {
    id: "ib-2019-n-a-historia",
    examen: "ib-2019-n",
    parte: "Menorca, opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Un reparto con regla y lápiz",
    apartados: [
      "Analice y comente el siguiente mapa histórico, titulado «Tratado de Sèvres»."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ib-2019-n-a-historia-1.jpg",
        ancho: 1100,
        alto: 1047,
        alt: "Mapa de Oriente Próximo con mandatos rayados y fechas de independencia de cada país",
        solucion: "El Próximo Oriente tras la Primera Guerra Mundial: tratado de Sèvres, mandatos y fechas de independencia.",
        credito: "Imagen tomada del examen, que se conserva fotocopiado."
      }
    ]
  },
  {
    id: "ib-2019-n-b-arte",
    examen: "ib-2019-n",
    parte: "Menorca, opción B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Un solo espacio y muchas capillas",
    apartados: [
      "Analice y comente la siguiente imagen de la catedral de Menorca."
    ],
    documentos: [
      {
        tipo: "Planta",
        imagen: "assets/practicas/ib-2019-n-b-arte-1.svg",
        ancho: 1102,
        alto: 586,
        alt: "Planta de una iglesia de una nave con capillas laterales y cabecera poligonal",
        solucion: "Planta de la catedral de Ciudadela (Menorca), siglos XIV y posteriores.",
        credito: "Dibujo propio, calcado de la planta del examen, que se conserva fotocopiada. En gris, las partes que el original dibuja en ese tono."
      }
    ]
  },
  {
    id: "ib-2019-n-b-geografia",
    examen: "ib-2019-n",
    parte: "Menorca, opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Más dinero, más años... hasta cierto punto",
    apartados: [
      "Analice y comente el gráfico «Health & Income of Nations in 2015» («Salud e ingresos de las naciones en 2015»). GDP: renta per cápita. Life expectancy: esperanza de vida."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/ib-2019-n-b-geografia-1.jpg",
        ancho: 1100,
        alto: 771,
        alt: "Gráfico de burbujas con la renta en horizontal y la esperanza de vida en vertical",
        solucion: "Salud e ingresos de las naciones en 2015: renta por habitante, esperanza de vida y población.",
        credito: "Imagen tomada del examen, puesta derecha. Fuente: Gapminder."
      }
    ]
  },
  {
    id: "ib-2019-n-b-historia",
    examen: "ib-2019-n",
    parte: "Menorca, opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "La libertad que solo salió en la Gaceta",
    apartados: [
      "Analice y comente el siguiente texto histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Esa libertad no se cuidaron más que de escribirla en la “Gaceta” creyendo que a eso se reducía todo; porque no se cuidaron de afianzarla dándole cuerpo y raíz en el cerebro y en el estómago; en el cerebro mejorando y universalizando la instrucción; en el estómago promoviendo una transformación honda en la agricultura (…). Se contentaron con la sombra, olvidando la verdadera sustancia de la libertad y su verdadera garantía, que se hallan en la escuela y en la despensa; y el fracaso era inevitable. No vieron que la libertad sin garbanzos no es libertad. Ni vieron que por encima de todas las constituciones y de todos los derechos individuales y de todas las urnas electorales, el que tiene la llave del estómago tiene la llave de la conciencia, y, por tanto, el que tiene el estómago dependiente de ajenas despensas no puede ir a donde quiere, no puede hacer lo que quiere, no puede el día de las elecciones votar a quien quiere»."
        ],
        solucion: "Joaquín Costa, texto de 1902 recogido en _La tierra y la cuestión social_."
      }
    ]
  },
  {
    id: "ct-2021-1-arte",
    examen: "ct-2021",
    parte: "Supuesto 1. Se elige uno entre tres",
    disciplina: "Historia del Arte",
    titulo: "Un retablo que cuenta quién pagaba",
    apartados: [
      "Cuestión previa. Describa, brevemente, las características de la burguesía rural entre los siglos XVIII y XIX, la consolidación del campesinado acomodado y la relación con los contratos de enfiteusis.",
      "Cuestión previa. Comente los factores principales que propician la revolución agraria del siglo XVIII en Cataluña.",
      "Cuestión previa. Describa las principales características del Barroco rural.",
      "Situación de aprendizaje. Describa con detalle el desarrollo de una sesión: actividades, organización y trabajo del alumnado y estrategias para garantizar la participación de todos.",
      "Concrete los aprendizajes competenciales que prevé que adquiera el alumnado en esa sesión.",
      "Concrete elementos relacionados con la evaluación de los aprendizajes previstos en la sesión."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Como docente, ha sido destinado a un instituto rural donde la escuela y el instituto de la población se han fusionado este curso para convertirse en un Instituto Escuela vinculado a una Zona Escolar Rural (ZER). El centro comparte proyecto con cuatro escuelas rurales, que agrupan a 120 alumnos más. La voluntad de este proyecto es cohesionar y arraigar a los alumnos en el territorio para contribuir a frenar la despoblación y apostar por un modelo de transformación educativa para la mejora. Los casi 170 alumnos de entre P3 y 4.º de ESO han empezado el curso repartidos en comunidades, en lugar de ciclos.",
          "En la clase de 3.º de ESO, donde imparte la materia de Ciencias Sociales, hay un alumno con altas capacidades y otro que presenta dislexia y tienen aprobado un plan de apoyo individual.",
          "Con el fin de profundizar en la dimensión cultural y artística y valorar el patrimonio artístico de la localidad, ha enlazado la programación con dos contenidos clave: 12. Las manifestaciones artísticas en su contexto histórico. Valoración estética. Estilos y lenguajes expresivos, y 14. Defensa, protección y difusión del patrimonio histórico-artístico y cultural.",
          "Para ello, se ha planteado hacer un proyecto sobre el terreno relacionado con el retablo barroco del ábside de la iglesia de la localidad y piensa que esta unidad se podría vincular con la dimensión de sociedad y cultura del área artística. Quiere incluir algunos elementos de trabajo cooperativo, que ya llevan trabajando desde primero, pero quiere romper la tendencia de unirse en grupos diferenciados entre alumnos procedentes del mismo pueblo."
        ],
        pagina: 2,
        solucion: "Supuesto didáctico: el Barroco rural y el patrimonio local. Traducido del catalán por OPÓgina."
      }
    ]
  },
  {
    id: "ct-2021-2-historia",
    examen: "ct-2021",
    parte: "Supuesto 2. Se elige uno entre tres",
    disciplina: "Historia",
    titulo: "Las brujas de la playa eran vecinas",
    apartados: [
      "Cuestión previa. Defina los conceptos de «leyenda negra» y _fake news_ y ponga algunos ejemplos ligados a la unidad que plantea.",
      "Cuestión previa. Mencione algunos de los principios metodológicos de la historia local, así como sus fuentes.",
      "Cuestión previa. Argumente sobre el potencial pedagógico de la historia local e identifique sus limitaciones.",
      "Situación de aprendizaje. Describa con detalle el desarrollo de una sesión: actividades, organización y trabajo del alumnado y estrategias para garantizar la participación de todos.",
      "Concrete los aprendizajes competenciales que prevé que adquiera el alumnado en esa sesión.",
      "Concrete elementos relacionados con la evaluación de los aprendizajes previstos en la sesión."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Ha sido destinado como docente a un centro de Cataluña situado en una población de 15 000 habitantes. Imparte la materia de Ciencias Sociales a los dos grupos que hay en 3.º de ESO. Como no conoce la localidad, decide buscar información sobre su historia y descubre que el territorio ha sido escenario de diferentes fenómenos durante la época moderna: episodios de hambre y peste, el inicio de las devociones locales a la Virgen del Rosario y a san Roque, la construcción de algunos edificios religiosos y civiles gracias al comercio del aguardiente o el vínculo colonial, por citar algunos ejemplos. Incluso en el cortejo de la fiesta mayor participa un Baile de Serrallonga.",
          "Pero lo que más le llama la atención es la existencia de leyendas vinculadas a la brujería femenina, tan arraigadas en la villa que se han convertido en todo un referente popular desde hace unos pocos años gracias al papel difusor de la escuela, que las ha convertido en personajes de cuentos infantiles, y la existencia de topónimos ligados a este hecho, como la playa de las brujas.",
          "Estos elementos le parecen muy atractivos para trabajar la historia del Principado en época moderna, así como los aprendizajes vinculados a las competencias de la dimensión histórica. Además, el nuevo equipo directivo quiere introducir el trabajo por proyectos y cree que esta temática se ajusta a sus objetivos, ya que se podría vincular con otras materias, como lenguas, ciencias naturales y tecnología.",
          "En un principio, quiere desarrollar el trabajo cooperativo, pero en el centro no se ha hecho nunca y, presumiblemente, los alumnos no estén muy predispuestos a facilitar el cambio metodológico, ya que, a esta edad, las relaciones personales ya están muy definidas. Uno de los grupos está bastante cohesionado y el otro muy poco, y existe un pequeño grupo de alumnado muy desmotivado con riesgo de abandono de los estudios."
        ],
        pagina: 4,
        solucion: "Supuesto didáctico: caza de brujas, bandolerismo e historia local en la Cataluña moderna. Traducido del catalán por OPÓgina."
      }
    ]
  },
  {
    id: "ct-2021-3-historia",
    examen: "ct-2021",
    parte: "Supuesto 3. Se elige uno entre tres",
    disciplina: "Historia",
    titulo: "De la peste negra a la clase cerrada",
    apartados: [
      "Cuestión previa. Defina qué es una pandemia y ponga ejemplos.",
      "Cuestión previa. Haga un breve repaso histórico de pandemias con gran impacto social: ¿cuándo se dieron?, ¿por qué?, ¿qué consecuencias tuvieron?",
      "Cuestión previa. La pandemia y su gestión han agravado las desigualdades sociales y económicas. Explique los problemas de la economía «congelada», sus consecuencias económicas, sociales y políticas y las iniciativas para superar la crisis.",
      "Situación de aprendizaje. Describa con detalle el desarrollo de una sesión: actividades, organización y trabajo del alumnado y estrategias para garantizar la participación de todos.",
      "Concrete los aprendizajes competenciales que prevé que adquiera el alumnado en esa sesión.",
      "Concrete elementos relacionados con la evaluación de los aprendizajes previstos en la sesión."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Como docente, ha sido destinado a un instituto de máxima complejidad situado en una ciudad dormitorio de las cercanías de Barcelona. Tiene que impartir la materia común de Ciencias Sociales a dos grupos de 4.º de ESO. Tiene 3 alumnos recién llegados en cada grupo que desconocen las lenguas catalana y castellana y asisten al aula de acogida, pero los tiene en las horas de Ciencias Sociales dentro del aula.",
          "Se ha planteado la posibilidad de iniciar la materia con una unidad introductoria sobre la pandemia del coronavirus con el objetivo de trabajar algunos aspectos de gran complejidad vividos estos meses, a partir de las miradas y las preguntas de las ciencias sociales (cambio y continuidad, temporalidad, causalidades, paisaje, arte y mentalidades, ciudadanía, economía, medios de comunicación, problemas ecosociales…).",
          "El Departamento de Humanidades del centro ha acordado trabajar por proyectos y con grupos cooperativos las Ciencias Sociales de 4.º de ESO. Debe tener presente que los alumnos proceden de 5 nacionalidades diferentes, con predominio de los magrebíes."
        ],
        pagina: 5,
        solucion: "Supuesto didáctico: pandemias, desigualdad y pensamiento histórico. Traducido del catalán por OPÓgina."
      }
    ]
  },
  {
    id: "ct-2021-4-historia",
    examen: "ct-2021",
    parte: "Supuesto 1. Alternativo; se elige uno entre tres",
    disciplina: "Historia",
    titulo: "Votar en Atenas y votar con el móvil",
    apartados: [
      "Cuestión previa. Defina el concepto de democracia y contextualícelo en la Antigüedad griega y en la actualidad.",
      "Cuestión previa. Mencione y comente algunos de los sistemas políticos alternativos a este.",
      "Cuestión previa. Comente las fortalezas y debilidades de un sistema que avanzase hacia la llamada «democracia digital participativa».",
      "Situación de aprendizaje. Describa con detalle el desarrollo de una sesión: actividades, organización y trabajo del alumnado y estrategias para garantizar la participación de todos.",
      "Concrete los aprendizajes competenciales que prevé que adquiera el alumnado en esa sesión.",
      "Concrete elementos relacionados con la evaluación de los aprendizajes previstos en la sesión."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Este curso tendrá que impartir la materia de Ciencias Sociales de primero de ESO a un grupo de 25 alumnos, en el que hay dos alumnos que tienen aprobado un plan de apoyo individual: una chica con altas capacidades y un chico con TEA.",
          "El instituto en el que trabaja incluye en su ideario, como uno de los pilares básicos de su proyecto educativo, el conocimiento y el ejercicio de los derechos, deberes y responsabilidades propios de una sociedad democrática y, por ello, han pedido a todos los departamentos didácticos que lo programen, de manera transversal, en algún momento del curso.",
          "Está trabajando la unidad didáctica 4, que dedica, entre otros aspectos, al funcionamiento político de las polis griegas y, en concreto, al sistema democrático de Atenas. Se ha planteado una actividad cooperativa en grupos heterogéneos, que tiene como objetivo investigar para encontrar las semejanzas y diferencias de este sistema político de la Antigüedad con el actual.",
          "En concreto, en esta unidad quiere trabajar las competencias de las dimensiones histórica y ciudadana, y las competencias transversales personal y digital."
        ],
        pagina: 6,
        solucion: "Supuesto didáctico: democracia ateniense y ciudadanía actual. Traducido del catalán por OPÓgina."
      }
    ]
  },
  {
    id: "ct-2021-5-arte",
    examen: "ct-2021",
    parte: "Supuesto 2. Alternativo; se elige uno entre tres",
    disciplina: "Historia del Arte",
    titulo: "Preguntar a las piedras antes de verlas",
    apartados: [
      "Cuestión previa. ¿Qué es el Románico de influencia lombarda?",
      "Cuestión previa. Explique cómo llegó la influencia del Románico lombardo a los condados catalanes y sus principales características y realizaciones.",
      "Cuestión previa. Explique las características iconográficas e iconológicas de una obra escultórica o pictórica del Románico catalán, solo una. Diga dónde se puede visitar.",
      "Situación de aprendizaje. Describa con detalle el desarrollo de una sesión: actividades, organización y trabajo del alumnado y estrategias para garantizar la participación de todos.",
      "Concrete los aprendizajes competenciales que prevé que adquiera el alumnado en esa sesión.",
      "Concrete elementos relacionados con la evaluación de los aprendizajes previstos en la sesión."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Como docente, ha sido destinado a un instituto escuela situado en una capital de comarca con importantes restos de arte románico. Tiene que impartir la materia de Ciencias Sociales a dos grupos de 2.º de ESO. En cada grupo tiene un alumno con TDAH y una alumna con altas capacidades.",
          "El equipo docente de 2.º de ESO tiene organizada una estancia de 3 días, entre el segundo y el tercer trimestre, en el campo de aprendizaje de la Vall de Boí; concretamente, trabajarán la actividad competencial «¿Las piedras hablan en la Vall de Boí?». Una de las actividades centrales que trabajarán en la estancia es «el románico lombardo». Uno de los contenidos de segundo curso del currículo es «El arte medieval: románico, gótico e islámico», y quiere profundizar en la dimensión cultural y artística.",
          "Antes de realizar la estancia, tiene que realizar una unidad o proyecto como introducción o complemento del trabajo que se llevará a cabo en ella. El equipo docente ha acordado trabajar con grupos cooperativos las Ciencias Sociales de 2.º de ESO."
        ],
        pagina: 7,
        solucion: "Supuesto didáctico: el Románico de la Vall de Boí. Traducido del catalán por OPÓgina."
      }
    ]
  },
  {
    id: "ct-2021-6-historia",
    examen: "ct-2021",
    parte: "Supuesto 3. Alternativo; se elige uno entre tres",
    disciplina: "Historia",
    titulo: "Un barrio cómodo con un problema incómodo",
    apartados: [
      "Cuestión previa. Defina el concepto de igualdad de género y explique brevemente cómo se recoge en el sistema educativo.",
      "Cuestión previa. Mencione y comente algunos de los hitos contemporáneos en la consecución de derechos sobre la igualdad de género.",
      "Cuestión previa. Explique el concepto de «paridad de género» y ponga algún ejemplo de los ámbitos económico, social o político.",
      "Situación de aprendizaje. Describa con detalle el desarrollo de una sesión: actividades, organización y trabajo del alumnado y estrategias para garantizar la participación de todos.",
      "Concrete los aprendizajes competenciales que prevé que adquiera el alumnado en esa sesión.",
      "Concrete elementos relacionados con la evaluación de los aprendizajes previstos en la sesión."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Este curso tendrá que impartir la materia de Ciencias Sociales de cuarto de ESO a un grupo de 25 alumnos.",
          "El instituto en el que trabaja pertenece a una zona residencial de clase acomodada. La dirección del centro ha entrado en un programa municipal de concienciación ciudadana para combatir las situaciones de desigualdad, injusticia y discriminación social derivadas de estereotipos y prejuicios de género, dado que en el barrio se han dado últimamente casos de bandas adolescentes con esta problemática y temen que estas situaciones se reproduzcan entre el alumnado del centro.",
          "Está trabajando una unidad didáctica que dedica, entre otros aspectos, a analizar el papel de las mujeres en el mundo actual y el proceso de lucha contra la discriminación por razón de género. Se ha planteado una actividad cooperativa en grupos heterogéneos, que tiene como objetivo investigar y concienciar al grupo clase sobre este tema.",
          "En concreto, en esta unidad quiere trabajar las competencias de las dimensiones histórica y ciudadana, y las competencias transversales personal y digital."
        ],
        pagina: 8,
        solucion: "Supuesto didáctico: igualdad de género y derechos de las mujeres. Traducido del catalán por OPÓgina."
      }
    ]
  },
  {
    id: "ct-2024-a-historia",
    examen: "ct-2024",
    parte: "Opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Davos entra en clase de 4.º",
    apartados: [
      "Cuestión previa. Explique brevemente qué es y qué impacto tiene y puede tener la inteligencia artificial en nuestra sociedad, con perspectiva histórica.",
      "Cuestión previa. Explique brevemente la guerra de Ucrania y el conflicto árabe-israelí y sus implicaciones geopolíticas.",
      "Cuestión previa. Comente brevemente las diferentes propuestas económicas que se plantean en la actualidad para garantizar la supervivencia y el bienestar de la población del planeta.",
      "Situación de aprendizaje. Describa con detalle el desarrollo de una sesión: actividades, organización y trabajo del alumnado y estrategias para garantizar la participación de todos.",
      "Concrete los aprendizajes competenciales que prevé que adquiera el alumnado en esa sesión.",
      "Concrete elementos relacionados con la evaluación de los aprendizajes previstos en la sesión."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Ha sido destinado a un instituto del cinturón industrial de Barcelona. Imparte la materia de «Ciencias Sociales: Geografía e Historia» en 4.º de ESO. Tiene un grupo de 25 alumnos, en el que hay dos alumnos que tienen aprobado un plan de apoyo individual: una chica con altas capacidades y un chico con TEA. Asimismo, tiene 2 alumnos recién llegados que van al aula de acogida, pero hacen las Ciencias Sociales con el grupo clase, uno proveniente de Marruecos y el otro de Ucrania.",
          "El instituto en el que trabaja ha pedido a los diferentes departamentos didácticos que introduzcan de forma sistemática y transversal el trabajo de los objetivos de desarrollo sostenible (ODS); en el caso de la asignatura de Geografía e Historia, con énfasis en los objetivos 5, 10, 11, 12, 13, 15 y 16. También en los vectores «ciudadanía democrática y conciencia global» y «perspectiva de género».",
          "Para trabajar las Ciencias Sociales de 4.º de ESO, ha decidido partir de algunos de los debates que se han producido en la cumbre de Davos de enero de 2024 y de la admonición hecha por el secretario general de la ONU, António Guterres, que alerta de la pérdida de fe en la política y el sistema económico y del riesgo de un mundo «caótico»:",
          "• Inteligencia artificial.",
          "• Fragmentación geopolítica: guerra de Ucrania; conflicto árabe-israelí.",
          "• Pulso ideológico: planteamientos del ultraliberalismo salvaje; liberalismo que cree en los poderes públicos; socialdemocracia.",
          "Introducirá los contenidos de Ciencias Sociales de 4.º de ESO a través de situaciones de aprendizaje basadas en los debates de la cumbre de Davos."
        ],
        pagina: 3,
        solucion: "Supuesto didáctico: el mundo actual a partir de la cumbre de Davos. Traducido del catalán por OPÓgina."
      }
    ]
  },
  {
    id: "ct-2024-b-geografia",
    examen: "ct-2024",
    parte: "Opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "El barco que da la vuelta a África",
    apartados: [
      "Cuestión previa. Explique brevemente el inicio de las rutas transoceánicas entre Europa y Asia desde finales de la Edad Media hasta nuestros días: principales hitos, protagonistas y productos de intercambio.",
      "Cuestión previa. Explique brevemente los orígenes y la evolución del actual conflicto del mar Rojo, así como sus consecuencias.",
      "Cuestión previa. Defina el concepto de piratería y haga una pequeña síntesis de su evolución en la Edad Moderna y Contemporánea, con especial énfasis en la piratería actual del océano Índico y su incidencia en nuestro mundo globalizado.",
      "Situación de aprendizaje. Describa con detalle el desarrollo de una sesión: actividades, organización y trabajo del alumnado y estrategias para garantizar la participación de todos.",
      "Concrete los aprendizajes competenciales que prevé que adquiera el alumnado en esa sesión.",
      "Concrete elementos relacionados con la evaluación de los aprendizajes previstos en la sesión."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Ha sido destinado a un instituto escuela de una población rural de la Cataluña Central. Imparte la materia de «Ciencias Sociales: Geografía e Historia» en 2.º de ESO. Tiene un grupo de 25 alumnos, en el que hay dos alumnos que tienen aprobado un plan de apoyo individual: una chica con altas capacidades y un chico con TDAH. Asimismo, tiene 3 alumnos recién llegados que van al aula de acogida, pero hacen las Ciencias Sociales con el grupo clase, dos provenientes de Marruecos y el otro de Ghana.",
          "Este instituto escuela participa en un programa _Global Scholars_ (programa internacional de aprendizaje en línea que conecta a estudiantes de escuelas situadas en ciudades de todo el mundo con el objetivo de prepararlos para ser ciudadanos globales. La iniciativa, dirigida a estudiantes de entre 10 y 13 años, facilita la interacción y el debate a través de foros en línea, permite que los jóvenes compartan ideas y experiencias, y promueve el desarrollo de proyectos multimedia en torno a temas de interés general). Desde la materia de Ciencias Sociales participa activamente, ya que le facilita el trabajo de los saberes «Retos del mundo actual», «Sociedades y territorios» y «Compromiso cívico» del currículo.",
          "A través de una noticia de periódico, proyecta este mapa a sus alumnos, que le sirve como reto para diseñar una situación de aprendizaje: «El tráfico marítimo hacia Europa en la crisis del mar Rojo» (_La Vanguardia_, 4 de febrero de 2024).",
          "La situación de aprendizaje le permitirá introducir diferentes cuestiones del currículo y establecer comparaciones históricas:",
          "• Introducción de las rutas comerciales Europa-Asia y su control desde finales de la Edad Media hasta nuestros días por las grandes potencias mundiales.",
          "• Apertura del canal de Suez, colonialismo, neocolonialismo y conflicto árabe-israelí, afectaciones a todo el Próximo Oriente.",
          "• Inflación, globalización y comercio mundial, nuevos protagonistas geoeconómicos y geopolíticos."
        ],
        pagina: 6,
        solucion: "Supuesto didáctico: rutas marítimas y globalización. Traducido del catalán por OPÓgina."
      },
      {
        nombre: "El mapa",
        tipo: "Mapa",
        imagen: "assets/practicas/ct-2024-b-geografia-2.jpg",
        ancho: 935,
        alto: 823,
        alt: "Mapa con dos rutas marítimas entre Asia y Europa: por Suez y rodeando África",
        solucion: "Tráfico marítimo hacia Europa en la crisis del mar Rojo, 2024.",
        credito: "Imagen tomada del examen. Fuente: A. Rodríguez Rata, _La Vanguardia_, 4 de febrero de 2024."
      }
    ]
  },
  {
    id: "cn-2018-1-geografia",
    examen: "cn-2018",
    parte: "Supuesto 1 de 3. Se elige uno",
    disciplina: "Geografía",
    titulo: "El huerto, el volcán y la urbanización",
    apartados: [
      "Elabore una intervención didáctica que tenga en cuenta alguna de estas redes y que implique el aprendizaje de los elementos y unidades del relieve, los continentes, islas y archipiélagos más importantes, así como los elementos del clima y la identificación de las zonas bioclimáticas. El eje debe favorecer las actitudes ecológicas y la valoración del patrimonio natural e histórico.",
      "Plantee también una salida."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Usted se encuentra en un centro situado en el norte de la isla, en un entorno rururbano, en el que se han ido abandonando las actividades agrícolas para construir urbanizaciones. El nivel socioeconómico es diverso y con escasa implicación de las familias en el centro educativo. Como señas de identidad, en el Proyecto Educativo se recoge que desea ser un centro que no quiere olvidar sus raíces, pero también abierto al exterior, intentando concienciar al alumnado a través de los diferentes proyectos y redes con los que se trabaja para lograr madurez y responsabilidad con el entorno natural.",
          "Para ello participa en varios proyectos y en la Red Canaria de Centros GLOBE, Red Canaria de Centros Educativos para la Sostenibilidad (RedECOS) y Red Canaria de Huertos Escolares Ecológicos. Usted tiene un curso de 1.º de la ESO con 24 alumnos/as, con un alumno INTARSE, un ECOPHE y un alumno absentista."
        ],
        pagina: 1,
        solucion: "Supuesto didáctico: relieve, clima y medio ambiente en Canarias. INTARSE: incorporación tardía al sistema educativo. ECOPHE: especiales condiciones personales o de historia escolar."
      }
    ]
  },
  {
    id: "cn-2018-2-historia",
    examen: "cn-2018",
    parte: "Supuesto 2 de 3. Se elige uno",
    disciplina: "Historia",
    titulo: "Dos mundos y seis sesiones",
    apartados: [
      "Programe seis sesiones, siguiendo el criterio o los criterios de evaluación correspondientes, que relacionen la sociedad de los antiguos pobladores de Canarias con la de los nuevos conquistadores y colonizadores de las islas, que pertenecían al mundo moderno. Su alumnado debe enlazar dos tiempos de la historia en un espacio y en un momento concreto.",
      "Plantee una exposición final en la que participe todo el grupo, de manera que los objetivos queden constatados a través de los contenidos y las competencias trabajadas. También puede plantear una visita al casco histórico de la ciudad."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Está destinado en un IES situado en una ciudad grande de las islas Canarias. El centro se caracteriza por su multiculturalidad y porque las familias tienen un índice socioeconómico ligeramente bajo. El centro está implicado en varios proyectos. El departamento de Geografía e Historia está integrado en el Programa Bilingüe AICLE.",
          "Imparte docencia en un grupo de 3.º ESO con una ratio de 29 alumnos y alumnas: 14 chicos y 15 chicas; 1 alumno NEE con discapacidad auditiva, 4 repetidores y 1 alumna INTARSE. En su clase hay 8 nacionalidades diferentes, por lo que los niveles de aprendizaje son heterogéneos."
        ],
        pagina: 1,
        solucion: "Supuesto didáctico: aborígenes y conquista de Canarias en el siglo XV. INTARSE: incorporación tardía al sistema educativo. AICLE: aprendizaje integrado de contenidos y lenguas extranjeras."
      }
    ]
  },
  {
    id: "cn-2018-3-geografia",
    examen: "cn-2018",
    parte: "Supuesto 3 de 3. Se elige uno",
    disciplina: "Geografía",
    titulo: "Cincuenta años contados por sus alumnos",
    apartados: [
      "Diseñe un aprendizaje basado en proyectos que incluya todas las fases necesarias para vincular los contenidos, competencias y criterios de evaluación correspondientes al contexto de la actividad y que permita diseñar un producto final, preferentemente en formato digital."
    ],
    documentos: [
      {
        nombre: "Contexto",
        tipo: "Texto",
        lectura: [
          "Un centro urbano celebra sus cincuenta años de existencia. Para el «Día de Canarias» se ha pedido a los distintos departamentos que realicen propuestas para implicar al alumnado en su celebración diseñando un producto que, a partir de los contenidos curriculares, sirva para integrar y exponer en el contexto de la celebración a finales de mayo. El centro se caracteriza por un elevado absentismo y una alta implicación del profesorado. Los alumnos provienen de familias con escasos recursos económicos.",
          "El departamento de Geografía e Historia ha decidido trabajar con los tres cursos de 4.º de la ESO, compuestos por alumnado heterogéneo entre los que se encuentra un alumno asperger y un alumno con dislexia, siete repetidores, así como una alumna de reciente incorporación que no domina el español. Los tres grupos de cuarto de la ESO imparten la sesión de Geografía e Historia los mismos días y en la misma franja horaria, con tres docentes distintos, estando integrado uno de los grupos en el programa AICLE."
        ],
        pagina: 1,
        solucion: "Supuesto didáctico: medio siglo de cambios en Canarias."
      }
    ]
  },
  {
    id: "pv-2025-geografia",
    examen: "pv-2025",
    parte: "Ejercicio de Geografía",
    disciplina: "Geografía",
    titulo: "Un lago que no debería estar ahí",
    apartados: [
      "Comentario geográfico de la imagen."
    ],
    documentos: [
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/pv-2025-geografia-1.jpg",
        ancho: 952,
        alto: 723,
        alt: "Laguna verdosa en una hondonada con taludes, prados y un pueblo al fondo",
        solucion: "La Arboleda (Zugaztieta), Bizkaia: antiguas minas de hierro a cielo abierto, hoy lagunas y zona de recreo.",
        credito: "Imagen tomada del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "pv-2025-arte",
    examen: "pv-2025",
    parte: "Ejercicio de Arte",
    disciplina: "Historia del Arte",
    titulo: "Torres con piel de espino",
    apartados: [
      "Comentario artístico de la imagen."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/pv-2025-arte-1.jpg",
        ancho: 1400,
        alto: 810,
        alt: "Fachada de piedra entre dos torres cubiertas de puntas, con una torre más alta a la izquierda",
        solucion: "Francisco Javier Sáenz de Oiza y Luis Laorga, santuario de Arantzazu, Oñati, desde 1950. Esculturas de la fachada de Jorge Oteiza.",
        credito: "Imagen tomada del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "pv-2025-historia",
    examen: "pv-2025",
    parte: "Ejercicio de Historia",
    disciplina: "Historia",
    titulo: "Casacas rojas al otro lado del río",
    apartados: [
      "Comentario del texto."
    ],
    documentos: [
      {
        nombre: "El texto de la copia; puede no ser el exacto",
        tipo: "Texto",
        lectura: [
          "Escucharon en silencio el sonido de los morteros que los aliados disparaban sin descanso desde hacía días y al que, curiosamente, los vecinos de alguna manera habían acabado por acostumbrarse. (…)",
          "Los dos boquetes que ellos recordaban se habían convertido en uno por el que podía pasar un ejército, de manera similar a como lo había hecho otro cien años atrás, por más que dicho ejército tendría primero que superar el profundo escarpe situado a los pies de la muralla. No hacían falta los catalejos para detectar movimientos al otro lado del Urumea. Cientos, miles de casacas rojas cruzaban el río por un puente de barcazas que sustituía al de Santa Catalina, destruido por orden del general Rey; muchos más se aproximaban a través del istmo aprovechando la marea baja al tiempo que las baterías aliadas disparaban sin cesar desde San Bartolomé, el Txofre y la isla de Santa Clara. (…)",
          "Toda la zona de la Zurriola y las calles adyacentes, hasta donde ellos podían ver, estaban ocupadas por soldados franceses y las bocas de sus cañones colocados en lugares estratégicos permanecían mudas, a la espera para descargar a que el objetivo estuviera a tiro fijo. Los atacantes habían inutilizado la mayoría de sus piezas de artillería y las baterías enemigas se hallaban a demasiada distancia; no era cuestión de malgastar proyectiles. Debajo del tejadillo, los dos amigos mantenían el aliento. Podían ver, amontonados, un gran número de barriles de pólvora y cajones repletos de municiones, granadas y bombas cerca de la brecha. (…)"
        ],
        solucion: "Fragmento adaptado de _La brecha_, novela de Toti Martínez de Lezea, 2006: asedio de San Sebastián, 1813. Se incluye como cita, con fines docentes. El preparador avisa de que puede no ser el texto exacto.",
        enlaces: [["Leer el fragmento en la copia, página 4", "https://rafaelmontes.net/?descargar_pdf=13363"]]
      }
    ]
  },
  {
    id: "ri-2025-historia",
    examen: "ri-2025",
    parte: "Supuesto práctico de Historia",
    disciplina: "Historia",
    titulo: "El pecado de Adán, por decreto",
    apartados: [
      "Comente el siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Para que nuestra fe católica, “sin la cual es imposible agradar a Dios” (Heb 11, 6), limpia de errores, se mantenga íntegra y sin mancha en su pureza, y para que el pueblo cristiano no “sea llevado de un lado a otro por cualquier viento de doctrina” (Ef 4, 14); como aquella antigua serpiente, enemiga perpetua del género humano, entre los muchísimos males que perturban a la Iglesia de Dios en estos tiempos nuestros, ha levantado discordias nuevas, y también viejas, sobre el pecado original y su remedio; el sacrosanto, ecuménico y universal (…), reunido legítimamente en el Espíritu Santo y presidido por los mismos tres legados de la Sede Apostólica, con el deseo de hacer volver a los que yerran y de afianzar a los que dudan, siguiendo los testimonios de las Sagradas Escrituras, de los Santos Padres (…), y el juicio y el sentir de la propia Iglesia, establece, confiesa y declara lo siguiente sobre el pecado original.",
          "1. Si alguno no confiesa que el primer hombre, Adán, al desobedecer en el paraíso el mandato de Dios, perdió al instante la santidad y la justicia en que había sido puesto, y que por la ofensa de esa falta incurrió en la ira y la indignación de Dios y, por ello, en la muerte con que Dios lo había amenazado antes, y con la muerte, en el cautiverio bajo el poder de aquel “que tuvo el imperio de la muerte” (Heb 2, 14), es decir, del diablo; y que todo Adán, por la ofensa de aquella falta, cambió a peor en el cuerpo y en el alma: sea anatema.",
          "2. Si alguno afirma que la falta de Adán le dañó solo a él, y no a su descendencia; que la santidad y la justicia que había recibido de Dios, y que perdió, las perdió solo para sí y no también para nosotros; o que, manchado él por el pecado de desobediencia, pasó a todo el género humano “solo la muerte” y las penas “del cuerpo, pero no el pecado, que es la muerte del alma”: sea anatema, pues contradice al Apóstol, que dice: “Por un solo hombre entró el pecado en el mundo, y por el pecado la muerte, y así la muerte pasó a todos los hombres, pues todos pecaron en él” (Rom 5, 12) (…)."
        ],
        solucion: "Concilio de Trento, sesión V, 17 de junio de 1546: decreto sobre el pecado original. Preámbulo y cánones 1 y 2. El mismo pasaje que cayó, en traducción propia del latín.",
        enlaces: [["Ver la copia del preparador, página 2", "https://rafaelmontes.net/?descargar_pdf=14013"]]
      }
    ]
  },
  {
    id: "ri-2025-geografia",
    examen: "ri-2025",
    parte: "Supuesto práctico de Geografía",
    disciplina: "Geografía",
    titulo: "Un país que engorda por las costas",
    apartados: [
      "Comente el siguiente documento geográfico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ri-2025-geografia-1.jpg",
        ancho: 1200,
        alto: 904,
        alt: "Arriba, mapa de Estados Unidos por condados en rojos y azules; debajo, el mismo mapa muy deformado, con las zonas azules hinchadas",
        solucion: "Elecciones presidenciales de Estados Unidos de 2024, por condados. Arriba, mapa de coropletas: el color indica quién ganó y con qué porcentaje. Debajo, cartograma: cada lugar ocupa según su población. Trump, 312 votos electorales y el 49,8 %; Harris, 226 y el 48,3 %.",
        credito: "Mapa del examen, que iba sin título ni leyenda: © Worldmapper.org, CC BY-NC-SA 4.0.",
        enlaces: [["Ver el mapa completo en Worldmapper", "https://worldmapper.org/maps/us-presidential-election-2024-results/"]]
      }
    ]
  },
  {
    id: "ri-2025-arte",
    examen: "ri-2025",
    parte: "Supuesto práctico de Historia del Arte",
    disciplina: "Historia del Arte",
    titulo: "La misma cruz, casi tres siglos después",
    apartados: [
      "Comente las siguientes obras."
    ],
    documentos: [
      {
        nombre: "Obra 1",
        tipo: "Pintura",
        imagen: "assets/practicas/ri-2025-arte-1.jpg",
        ancho: 426,
        alto: 741,
        alt: "Cristo solo en la cruz, con la cabeza alzada, sobre un cielo casi negro",
        solucion: "Peter Paul Rubens, _Cristo en la cruz_, hacia 1610-1611. Museo Real de Bellas Artes de Amberes.",
        credito: "Dominio público. Imagen tomada del examen."
      },
      {
        nombre: "Obra 2",
        tipo: "Pintura",
        imagen: "assets/practicas/ri-2025-arte-2.jpg",
        ancho: 643,
        alto: 817,
        alt: "Cristo de color amarillo en la cruz, tres mujeres con cofia al pie y un paisaje de otoño",
        solucion: "Paul Gauguin, _El Cristo amarillo_, 1889. Buffalo AKG Art Museum, antes Albright-Knox.",
        credito: "Dominio público. Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ce-2025-historia-1",
    examen: "ce-2025",
    parte: "Ejercicio 1, texto 1. Se elige uno de los dos",
    disciplina: "Historia",
    titulo: "Un río para dos imperios",
    apartados: [
      "Realice el comentario histórico del siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "[Los romanos] mandaron legados a Asdrúbal y concluyeron con él un pacto en el que, pasando por alto el resto del territorio hispano, se dispuso que los cartagineses no atravesarían con fines bélicos el río denominado Iber.",
          "Con este, Asdrúbal, dado que había demostrado una sorprendente habilidad para atraerse a los pueblos e incorporarlos a su dominio, había renovado el pueblo romano el tratado de alianza, según el cual el río Hiberus constituiría la línea de demarcación entre ambos imperios y se respetaría la independencia de los saguntinos, situados en la zona intermedia entre los dominios de ambos pueblos."
        ],
        solucion: "Tratado del Ebro, 226 a. C. El primer párrafo es de Polibio, _Historias_, II, 13; el segundo, de Tito Livio, _Historia de Roma desde su fundación_, XXI, 2. Textos de la copia, palabra por palabra.",
        enlaces: [["Ver la copia del preparador, página 2", "https://rafaelmontes.net/?descargar_pdf=14028"]]
      }
    ]
  },
  {
    id: "ce-2025-historia-2",
    examen: "ce-2025",
    parte: "Ejercicio 1, texto 2. Se elige uno de los dos",
    disciplina: "Historia",
    titulo: "No iré, porque eres mi enemigo",
    apartados: [
      "Realice el comentario histórico del siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Por su parte, Leovigildo les dio [a Hermenegildo y su esposa Ingunda] una de sus ciudades, en la que residiendo ejerciesen el gobierno. Tras marchar a la cual comenzó Ingunda a predicar a su marido para que, abandonando el engaño de la herejía, reconociera la verdad del dogma católico. Lo que rechazando aquel durante bastante tiempo, conmovido finalmente por sus predicaciones se convirtió al dogma católico y en el momento de ser ungido se hizo llamar Juan. Lo que tan pronto como oyó Leovigildo, comenzó a buscar los medios con que perderle.",
          "Pero teniendo aquel conocimiento de ello, se unió a la causa del emperador, ligando amistad con su prefecto, que entonces atacaba a Hispania. Por su parte, Leovigildo le envió un embajador diciéndole: “Ven a mí, puesto que existen razones que podemos intercambiarnos a la vez”. Y aquel: “No iré, puesto que eres mi enemigo por ser yo católico”. Pero aquel, tras entregar al prefecto del emperador treinta mil sólidos, para que se negase a apoyarle, movilizado un ejército, vino contra él. Por su parte, Hermenegildo, tras convocar a los griegos, marchó contra su padre, dejada en la ciudad su esposa. Y al echársele Leovigildo encima por la espalda, abandonado del apoyo [de los griegos], viendo que en absoluto podía vencer, huyó a una iglesia, que estaba próxima, diciendo: “No vendrá sobre mí mi padre; pues sacrílego es que el padre por el hijo, o el hijo por el padre, sea muerto”."
        ],
        solucion: "Gregorio de Tours, _Historias_, V, 38, finales del siglo VI: la conversión y la rebelión de Hermenegildo. Texto de la copia, palabra por palabra.",
        enlaces: [["Ver la copia del preparador, página 2", "https://rafaelmontes.net/?descargar_pdf=14028"]]
      }
    ]
  },
  {
    id: "ce-2025-arte-1",
    examen: "ce-2025",
    parte: "Ejercicio 2, arte 1. Se elige una de las dos",
    disciplina: "Historia del Arte",
    titulo: "Dos mujeres junto a una fuente",
    apartados: [
      "Realice el comentario artístico de la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ce-2025-arte-1-1.jpg",
        ancho: 800,
        alto: 318,
        alt: "Una mujer vestida de blanco y otra casi desnuda, sentadas en un sarcófago que sirve de fuente; un niño mete la mano en el agua",
        solucion: "Tiziano, _Amor sagrado y amor profano_, hacia 1514. Galería Borghese, Roma.",
        credito: "Dominio público. Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ce-2025-arte-2",
    examen: "ce-2025",
    parte: "Ejercicio 2, arte 2. Se elige una de las dos",
    disciplina: "Historia del Arte",
    titulo: "Un cuerpo contra el viento",
    apartados: [
      "Realice el comentario artístico de la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ce-2025-arte-2-1.jpg",
        ancho: 800,
        alto: 997,
        alt: "Figura de bronce que camina, sin brazos, con volúmenes que se prolongan hacia atrás como llamas",
        solucion: "Umberto Boccioni, _Formas únicas de continuidad en el espacio_, 1913; bronce fundido en 1931. MoMA, Nueva York.",
        credito: "Imagen tomada del examen, según la copia del preparador. Obra en dominio público; fotografía de autoría sin indicar."
      }
    ]
  },
  {
    id: "ce-2025-geografia-1",
    examen: "ce-2025",
    parte: "Ejercicio 3, geografía 1. Se elige una de las dos",
    disciplina: "Geografía",
    titulo: "Una ladera al sol y otra a la sombra",
    apartados: [
      "Realice el comentario geográfico del siguiente documento."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/ga-2022-b-geografia-1.jpg",
        ancho: 1400,
        alto: 627,
        alt: "Perfil de una montaña con vegetación distinta en la ladera sur y la norte",
        solucion: "Cliserie de la sierra de Grazalema (Cádiz): encinar en la solana; encinar con quejigo y pinsapar en la umbría. Es la misma imagen que había caído en Galicia en 2022.",
        credito: "Imagen tomada del examen. IGN (2019), España en mapas."
      }
    ]
  },
  {
    id: "ce-2025-geografia-2",
    examen: "ce-2025",
    parte: "Ejercicio 3, geografía 2. Se elige una de las dos",
    disciplina: "Geografía",
    titulo: "Dos aires que se encuentran",
    apartados: [
      "Realice el comentario geográfico del siguiente documento."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ce-2025-geografia-2-1.jpg",
        ancho: 2000,
        alto: 1373,
        alt: "Mapa de isobaras del Atlántico y Europa, con un anticiclón cerca de las islas Británicas y una borrasca al suroeste de la península",
        solucion: "Análisis en superficie del 8 de enero de 2021: borrasca Filomena.",
        credito: "Mapa de la misma situación; la copia no asegura que sea el exacto. © AEMET. Redibujado por OPÓgina.",
        enlaces: [["Vídeo del preparador que lo resuelve", "https://rafaelmontes.net/blog/como-comentar-un-mapa-del-tiempo-en-las-oposiciones-de-geografia-e-historia/"]]
      }
    ]
  },
  {
    id: "ml-2025-a-arte",
    examen: "ml-2025",
    parte: "Arte, opción A. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Veintidós siglos con un animal a cuestas",
    apartados: [
      "Comentario comparativo de las siguientes obras tomando como hilo conductor la evolución iconográfica e iconológica del buen pastor."
    ],
    documentos: [
      {
        nombre: "Obra 1",
        tipo: "Escultura",
        imagen: "assets/practicas/ml-2025-a-arte-1.jpg",
        ancho: 250,
        alto: 425,
        alt: "Hombre barbado de mármol que lleva un ternero sobre los hombros",
        solucion: "_Moscóforo_, hacia 570 a. C. Mármol. Museo de la Acrópolis, Atenas.",
        credito: "Imagen tomada del examen, según la copia del preparador. Obra en dominio público; fotografía de autoría sin indicar."
      },
      {
        nombre: "Obra 2",
        tipo: "Pintura",
        imagen: "assets/practicas/ml-2025-a-arte-2.jpg",
        ancho: 540,
        alto: 541,
        alt: "Pastor joven con una cabra a hombros, entre dos ovejas y dos árboles, dentro de un círculo",
        solucion: "_Buen pastor_, siglo III. Pintura mural. Catacumba de Priscila, Roma.",
        credito: "Imagen tomada del examen, según la copia del preparador. Obra en dominio público; fotografía de autoría sin indicar."
      },
      {
        nombre: "Obra 3",
        tipo: "Pintura",
        imagen: "assets/practicas/ml-2025-a-arte-3.jpg",
        ancho: 330,
        alto: 411,
        alt: "Niño sentado con un cayado que apoya la mano en una oveja",
        solucion: "Bartolomé Esteban Murillo, _El buen pastor_, hacia 1660. Museo del Prado, Madrid.",
        credito: "Dominio público. Imagen tomada del examen."
      }
    ]
  },
  {
    id: "ml-2025-b-arte",
    examen: "ml-2025",
    parte: "Arte, opción B. Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Un cuerno, unas alas y ocho patas",
    apartados: [
      "Comentario comparativo de las siguientes obras."
    ],
    documentos: [
      {
        nombre: "Obra 1",
        tipo: "Escultura",
        imagen: "assets/practicas/ml-2025-b-arte-1.jpg",
        ancho: 387,
        alto: 533,
        alt: "Relieve en piedra de una mujer de caderas anchas que sostiene un cuerno",
        solucion: "_Venus de Laussel_, Gravetiense, hace unos 25 000 años. Relieve en caliza. Musée d’Aquitaine, Burdeos.",
        credito: "Imagen tomada del examen, según la copia del preparador. Obra en dominio público; fotografía de autoría sin indicar."
      },
      {
        nombre: "Obra 2",
        tipo: "Escultura",
        imagen: "assets/practicas/ml-2025-b-arte-2.jpg",
        ancho: 399,
        alto: 530,
        alt: "Mujer alada sin cabeza ni brazos sobre la proa de un barco de piedra",
        solucion: "_Victoria de Samotracia_, hacia 190 a. C. Mármol. Museo del Louvre, París. Se ha atribuido a Pitócrito de Rodas.",
        credito: "Imagen tomada del examen, según la copia del preparador. Obra en dominio público; fotografía de autoría sin indicar."
      },
      {
        nombre: "Obra 3",
        tipo: "Escultura",
        imagen: "assets/practicas/ml-2025-b-arte-3.jpg",
        ancho: 598,
        alto: 528,
        alt: "Araña gigante de metal junto a un edificio de titanio",
        solucion: "Louise Bourgeois, _Maman_, 1999. Bronce, acero y mármol. Museo Guggenheim Bilbao.",
        credito: "© The Easton Foundation, VEGAP. Imagen tomada del examen. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ml-2025-a-historia",
    examen: "ml-2025",
    parte: "Historia, opción A. Se elige A o B",
    disciplina: "Historia",
    titulo: "Un mapa hecho añicos",
    apartados: [
      "Comente el siguiente mapa histórico."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ml-2025-a-historia-1.jpg",
        ancho: 1108,
        alto: 863,
        alt: "Mapa de la península con los reinos cristianos en gris y más de veinte taifas en tonos verdes",
        solucion: "Primeros reinos de taifas, tras el fin del califato en 1031.",
        credito: "Imagen de la copia del preparador, que avisa de que no es la exacta del examen; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ml-2025-b-historia",
    examen: "ml-2025",
    parte: "Historia, opción B. Se elige A o B",
    disciplina: "Historia",
    titulo: "Un continente sin práctica de gobernarse",
    apartados: [
      "Comente el siguiente texto histórico."
    ],
    documentos: [
      {
        nombre: "El texto de la copia; puede no ser el exacto",
        tipo: "Texto",
        lectura: [
          "[…] Por el contrario, la América todo lo recibía de España, que realmente la había privado del goce y ejercicio de la tiranía activa, no permitiéndonos sus funciones en nuestros asuntos domésticos y administración interior. Esta abnegación nos había puesto en la imposibilidad de conocer el curso de los negocios públicos; tampoco gozábamos de la consideración personal que inspira el brillo del poder a los ojos de la multitud, y que es de tanta importancia en las grandes revoluciones. Lo diré de una vez: estábamos abstraídos, ausentes del universo en cuanto era relativo a la ciencia del Gobierno.",
          "Uncido el pueblo americano al triple yugo de la ignorancia, de la tiranía y del vicio, no hemos podido adquirir ni saber, ni poder, ni virtud. Discípulos de tan perniciosos maestros, las lecciones que hemos recibido y los ejemplos que hemos estudiado son los más destructores. Por el engaño se nos ha dominado más que por la fuerza, y por el vicio se nos ha degradado más bien que por la superstición. La esclavitud es la hija de las tinieblas; un pueblo ignorante es un instrumento ciego de su propia destrucción. […]",
          "[…] Un Gobierno republicano ha sido, es y debe ser el de Venezuela; sus bases deben ser la soberanía del pueblo, la división de los poderes, la libertad civil, la proscripción de la esclavitud, la abolición de la monarquía y de los privilegios."
        ],
        solucion: "Simón Bolívar, _Discurso de Angostura_, 15 de febrero de 1819. El preparador avisa de que cayó un texto sobre la independencia de América y de que no sabe si fue este.",
        enlaces: [["Ver la copia del preparador, página 5", "https://rafaelmontes.net/?descargar_pdf=14014"]]
      }
    ]
  },
  {
    id: "ml-2025-a-geografia",
    examen: "ml-2025",
    parte: "Geografía, opción A. Se elige A o B",
    disciplina: "Geografía",
    titulo: "Ceniza para sembrar",
    apartados: [
      "Comente la siguiente imagen."
    ],
    documentos: [
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/ml-2025-a-geografia-1.jpg",
        ancho: 1377,
        alto: 771,
        alt: "Claro recién quemado en un bosque, con tocones, humo y una persona que trabaja",
        solucion: "Agricultura itinerante de roza, tumba y quema en la zona tropical.",
        credito: "Imagen de la copia del preparador, que avisa de que no es la exacta del examen; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "ml-2025-b-geografia",
    examen: "ml-2025",
    parte: "Geografía, opción B. Se elige A o B",
    disciplina: "Geografía",
    titulo: "El mar sube despacio, pero no para",
    apartados: [
      "Comente el siguiente texto."
    ],
    documentos: [
      {
        nombre: "El texto de la copia; puede no ser el exacto",
        tipo: "Texto",
        lectura: [
          "(…) A finales del pasado año, la organización independiente Climate Central, formada por científicos y organizaciones ambientales, creó un mapa interactivo que detalla las áreas del planeta que se hallan en riesgo de quedar sumergidas bajo las aguas. (…)",
          "En cuanto al litoral de Cataluña, se encuentra en una situación límite, y la fisonomía de la costa (reducción de playas, desaparición de dunas, degradación y pérdida de hábitats) ya se ha ido transformando en los últimos años.",
          "La comunidad científica concuerda con que la subida del nivel del mar es inevitable. Las diferencias radican en los posibles escenarios. (…) un informe del Grupo Intergubernamental de Expertos sobre el Cambio Climático de Naciones Unidas estimaba que, en los próximos dos mil años, el nivel medio del agua de los mares aumentará entre dos y tres metros si el calentamiento global se limita a 1,5 grados. En caso de que sean 2 más, la subida alcanzaría los seis metros. El documento (…) subraya que “los efectos del calentamiento global acelerado son inevitables en los próximos siglos o milenios y supondrán descalabros ecológicos y humanitarios”. Sin embargo, señala que “una reducción profunda, rápida y sostenida” de las emisiones de dióxido de carbono y otros gases de efecto invernadero podría desacelerar el aumento del nivel del mar.",
          "(…) los datos demuestran que el nivel del mar está subiendo tres milímetros cada año, más rápidamente de lo previsto. Si esta tendencia sigue, sin que se reduzcan las emisiones de efecto invernadero, a finales de siglo el nivel del mar habrá subido 0,9 metros. Sin embargo, si cumplimos con los objetivos del Acuerdo de París, en el año 2050 el nivel del mar posiblemente habría subido solo un poco en comparación con el actual. El Acuerdo de París (2016) estableció, por primera vez en un tratado internacional, el objetivo de mantener el incremento de la temperatura media global por debajo de los 2 grados respecto a los niveles preindustriales y de impulsar todas las acciones posibles para limitar el calentamiento global a 1,5 grados."
        ],
        solucion: "Artículo «Los litorales se hunden», _Barcelona Metròpolis_, sobre la subida del nivel del mar. Se incluye como cita, con fines docentes. El preparador avisa de que puede no ser el que cayó.",
        enlaces: [["Leer el artículo", "https://www.barcelona.cat/metropolis/es/contenidos/los-litorales-se-hunden"], ["Ver el fragmento en la copia, página 7", "https://rafaelmontes.net/?descargar_pdf=14014"]]
      }
    ]
  },
  {
    id: "ri-2023-historia",
    examen: "ri-2023",
    parte: "Supuesto práctico de Historia",
    disciplina: "Historia",
    titulo: "Una felicitación de Año Nuevo muy poco alegre",
    apartados: [
      "Comente el siguiente documento histórico."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "(…) Lo peor es que vivimos en un ambiente moralmente podrido. Estamos moralmente enfermos, ya que nos hemos acostumbrado a decir una cosa y pensar otra (…). Solo pocos de nosotros se han atrevido a decir en voz alta que los poderosos no deberían ser todopoderosos (…).",
          "El régimen que teníamos —provisto de su ideología orgullosa e intolerante— degradó al hombre a nivel de fuerza de trabajo y la naturaleza, a herramienta de producción. Atacó, de ese modo, su misma esencia y la relación entre ellos. A la gente con talento y juicio sano (…) la convirtió en tornillos de una máquina monstruosa, traqueteante y hedionda, de la que nadie se imagina el sentido (…).",
          "Todos nos acostumbramos al régimen totalitario y lo aceptamos como un hecho irrevocable y, con ello, sustentábamos su existencia. En otras palabras, todos nosotros —aunque cada uno en distinta medida— somos responsables del funcionamiento de la maquinaria totalitaria. Ninguno de nosotros es solo su víctima, sino que todos somos, al mismo tiempo, sus creadores.",
          "¿Por qué hablo de ello? Sería muy poco razonable entender el triste legado de los últimos cuarenta años como algo ajeno, algo que nos ha dejado en herencia un pariente lejano. Al contrario, tenemos que aceptar esta herencia como algo que hicimos nosotros mismos. Si lo aceptamos así, entenderemos que depende de cada uno de nosotros que algo cambie (…).",
          "El último periodo —destacando las últimas seis semanas de nuestra revolución apacible— mostró cuánta fuerza espiritual, moral y humana, y cuánta cultura cívica dormitaban en nuestra sociedad tras una máscara de apatía (…). Y nos preguntamos ¿de dónde los jóvenes, que nunca han conocido otro sistema, sacan su anhelo de verdad, su librepensamiento, su fantástica política, su coraje cívico y también su razonamiento cívico? ¿Y cómo puede ser que también sus padres —es decir, justo la generación considerada como perdida— se sumaron a ellos? (…).",
          "Enseñémonos a nosotros mismos, y enseñemos a los demás, que la política debería ser la expresión del deseo de aportar algo para la felicidad de la comunidad, y no engañar o violar sus necesidades. Enseñémonos a nosotros mismos, y enseñemos a los demás, que la política no tiene que ser el arte de lo posible, sobre todo si con ello nos referimos al arte de las especulaciones, cálculos, intrigas, pactos secretos y maniobras pragmáticas, sino que también puede ser el arte de lo imposible, es decir, el arte de hacer mejor a uno mismo y al mundo que nos rodea (…).",
          "Nos esperan las elecciones libres, que conlleva la lucha preelectoral. No permitamos que esta lucha ensucie la hasta ahora limpia cara de nuestra apacible revolución (…).",
          "Quizá preguntarán con qué república estoy soñando. Les responderé: con una república autónoma, libre, democrática, con una república económicamente próspera y, a la vez, socialmente justa; en resumen, con una república humana y al servicio del hombre y, por ello, con la esperanza de que el hombre le sirva (…)."
        ],
        solucion: "Václav Havel, presidente de Checoslovaquia, discurso de Año Nuevo, 1 de enero de 1990. Fragmentos.",
        enlaces: [["Ver la copia del preparador, página 2", "https://rafaelmontes.net/?descargar_pdf=3025"]]
      }
    ]
  },
  {
    id: "ri-2023-geografia",
    examen: "ri-2023",
    parte: "Supuesto práctico de Geografía",
    disciplina: "Geografía",
    titulo: "Una sierra que se monta sobre un valle",
    apartados: [
      "Analice y comente la siguiente imagen: tipo de documento y fuente de información; analice los elementos indicados, su diversidad y tipología; explique su origen y evolución; sintetice la información, valore su singularidad y sus implicaciones o relevancia."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/ri-2023-geografia-1.svg",
        ancho: 1455,
        alto: 745,
        alt: "Mapa geológico con zonas de colores numeradas y una línea negra gruesa con triángulos",
        solucion: "Mapa geológico del IGME: cabalgamiento de la sierra de Cameros sobre la depresión del Ebro. Por el color: morado, Triásico; azul, Jurásico; verde, Cretácico; naranja y amarillo, Cenozoico; gris, Cuaternario. «cg» son conglomerados, e «y», yesos.",
        credito: "Redibujado en vector por OPÓgina a partir de la captura del examen: visor del Instituto Geológico y Minero de España, © IGME-CSIC. El mapa pequeño de situación es un esquema."
      }
    ]
  },
  {
    id: "ri-2023-arte",
    examen: "ri-2023",
    parte: "Supuesto práctico de Historia del Arte",
    disciplina: "Historia del Arte",
    titulo: "Servidos en bandeja",
    apartados: [
      "Analice y comente la siguiente obra a partir de la imagen que se le presenta."
    ],
    documentos: [
      {
        tipo: "Objeto",
        imagen: "assets/practicas/ri-2023-arte-1.jpg",
        ancho: 1000,
        alto: 809,
        alt: "Zapatos blancos de tacón atados con cuerda sobre una bandeja de metal, con papel rizado en los tacones",
        solucion: "Meret Oppenheim, _Ma gouvernante – My nurse – Mein Kindermädchen_ (_Mi institutriz_), 1936. Moderna Museet, Estocolmo.",
        credito: "© Meret Oppenheim / VEGAP. Obra con derechos de autor: se incluye como cita, a baja resolución y con fin docente."
      }
    ]
  },
  {
    id: "an-2004-1-arte",
    examen: "an-2004",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Cuatro emperadores en un abrazo",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/an-2004-1-arte-1.jpg",
        ancho: 833,
        alto: 1250,
        alt: "Cuatro figuras de piedra oscura con espada, abrazadas de dos en dos",
        solucion: "_Los tetrarcas_, hacia el año 300. Pórfido. San Marcos de Venecia.",
        credito: "La misma obra que recordaron los opositores: Nino Barbieri, CC BY 2.5, Wikimedia Commons."
      }
    ]
  },
  {
    id: "an-2004-2-arte",
    examen: "an-2004",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Una iglesia dibujada con triángulos",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Planta",
        imagen: "assets/practicas/an-2004-2-arte-1.jpg",
        ancho: 1100,
        alto: 1168,
        alt: "Planta de una iglesia que combina triángulos y semicírculos",
        solucion: "Francesco Borromini, planta de Sant’Ivo alla Sapienza, Roma, 1642-1660.",
        credito: "Grabado de Sebastiano Giannini, 1720, Getty Research Institute, dominio público. No se sabe qué dibujo de la planta se usó en el examen."
      }
    ]
  },
  {
    id: "an-2004-3-arte",
    examen: "an-2004",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Un torero sin toro",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/an-2004-3-arte-1.jpg",
        ancho: 1100,
        alto: 538,
        alt: "Hombre vestido de torero tendido en el suelo, visto en escorzo",
        solucion: "Édouard Manet, _El torero muerto_, 1864. National Gallery of Art, Washington.",
        credito: "La misma obra que recordaron los opositores: Wikimedia Commons, dominio público."
      }
    ]
  },
  {
    id: "an-2006-1-arte",
    examen: "an-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "«Demasiado verdadero»",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/an-2006-1-arte-1.jpg",
        ancho: 980,
        alto: 1250,
        alt: "Hombre maduro sentado en un sillón, con manto rojo y mirada desconfiada",
        solucion: "Diego Velázquez, _Retrato de Inocencio X_, 1650. Galería Doria Pamphilj, Roma.",
        credito: "La misma obra que recordaron los opositores: Wikimedia Commons, dominio público."
      }
    ]
  },
  {
    id: "an-2006-2-arte",
    examen: "an-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Un templo pequeño en el borde de la roca",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/an-2006-2-arte-1.jpg",
        ancho: 1100,
        alto: 765,
        alt: "Templo griego pequeño con cuatro columnas jónicas en el frente",
        solucion: "Calícrates, templo de Atenea Niké, Acrópolis de Atenas, hacia 427-421 a. C.",
        credito: "La misma obra que recordaron los opositores: Jebulon, CC0, Wikimedia Commons."
      }
    ]
  },
  {
    id: "as-2006-1-geografia",
    examen: "as-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Geografía",
    titulo: "Cuatro países que dejan de tener hijos",
    apartados: [
      "Analice y comente el siguiente gráfico."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/as-2006-1-geografia-1.jpg",
        ancho: 1100,
        alto: 674,
        alt: "Líneas de fecundidad de Francia, España, Italia y Suecia entre 1960 y 1999, todas descendentes",
        solucion: "Tasa de fecundidad de Francia, España, Italia y Suecia, 1960-1999.",
        credito: "Gráfico rehecho por OPÓgina con los países y los años que recordaron los opositores. Datos: Banco Mundial, CC BY 4.0."
      }
    ]
  },
  {
    id: "as-2006-1-arte",
    examen: "as-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "El que se ata la cinta",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/as-2006-1-arte-1.jpg",
        ancho: 723,
        alto: 1250,
        alt: "Joven atleta desnudo con los brazos levantados hacia la cabeza",
        solucion: "Policleto, _Diadúmeno_, hacia 430 a. C. Copia romana del Museo Arqueológico Nacional de Atenas.",
        credito: "La misma obra que recordaron los opositores; puede ser otra copia: CC BY-SA 3.0, Wikimedia Commons."
      }
    ]
  },
  {
    id: "as-2006-2-arte",
    examen: "as-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Robots contra madres",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/as-2006-2-arte-1.jpg",
        ancho: 1100,
        alto: 576,
        alt: "Figuras con armaduras apuntan a un grupo de mujeres y niños desnudos",
        solucion: "Pablo Picasso, _Masacre en Corea_, 1951. Museo Picasso de París.",
        credito: "© Sucesión Pablo Picasso / VEGAP. Obra con derechos de autor: se incluye como cita, a baja resolución y con fin docente."
      }
    ]
  },
  {
    id: "as-2006-3-arte",
    examen: "as-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Un arco de triunfo a la puerta de misa",
    apartados: [
      "En el examen se daban la planta y el interior del siguiente edificio. Analícelo y coméntelo."
    ],
    documentos: [
      {
        nombre: "La planta",
        tipo: "Planta",
        imagen: "assets/practicas/as-2006-3-arte-1.jpg",
        ancho: 710,
        alto: 1250,
        alt: "Planta de una iglesia de una nave con capillas y cúpula en el crucero",
        solucion: "Leon Battista Alberti, planta de San Andrés de Mantua, proyectada hacia 1470.",
        credito: "El mismo edificio; puede ser otro dibujo. Charles Herbert Moore, dominio público."
      },
      {
        nombre: "El interior",
        tipo: "Arquitectura",
        imagen: "assets/practicas/as-2006-3-arte-2.jpg",
        ancho: 905,
        alto: 1250,
        alt: "Interior con gran bóveda de cañón con casetones y capillas a los lados",
        solucion: "Interior de San Andrés de Mantua.",
        credito: "El mismo edificio; puede ser otra fotografía. Zairon, CC BY-SA 4.0, Wikimedia Commons."
      }
    ]
  },
  {
    id: "cm-2006-historia",
    examen: "cm-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia",
    titulo: "Una frontera trazada con regla en París",
    apartados: [
      "Analice y comente el siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Art. 4.º El límite entre las posesiones españolas y francesas del Golfo de Guinea partirá del punto de intersección del thalweg del río Muni con una línea recta trazada desde la punta Coco Beach hasta la punta Dieké. Después seguirá por el thalweg del río Muni y el del río Utamboni hasta el punto en que este último río es cortado por primera vez por el primer grado de latitud Norte […]. A partir de este punto, la línea de demarcación estará formada por dicho meridiano 9° Este de París, hasta su encuentro con la frontera meridional de la colonia alemana de Camarones»."
        ],
        solucion: "Convenio entre España y Francia sobre el Sáhara y el golfo de Guinea, París, 27 de junio de 1900.",
        credito: "El mismo tratado que recordaron los opositores; el fragmento puede variar. Wikisource."
      }
    ]
  },
  {
    id: "cm-2006-arte",
    examen: "cm-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "El protagonista es el caballo",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cm-2006-arte-1.jpg",
        ancho: 951,
        alto: 1250,
        alt: "Hombre caído en el suelo con los brazos abiertos, bajo un caballo",
        solucion: "Caravaggio, _La conversión de san Pablo_, 1600-1601. Capilla Cerasi, Santa Maria del Popolo, Roma.",
        credito: "La misma obra que recordaron los opositores: Wikimedia Commons, dominio público."
      }
    ]
  },
  {
    id: "cl-2006-geografia",
    examen: "cl-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Geografía",
    titulo: "Un diluvio con fecha de llegada",
    apartados: [
      "Analice y comente el siguiente climograma."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/cl-2006-geografia-1.jpg",
        ancho: 1100,
        alto: 698,
        alt: "Climograma con lluvias muy altas de junio a septiembre y casi nulas el resto del año",
        solucion: "Climograma de Benarés (Varanasi), India.",
        credito: "Climograma rehecho por OPÓgina, de la misma ciudad que recordaron los opositores. Datos: India Meteorological Department, 1991-2020."
      }
    ]
  },
  {
    id: "cl-2006-1-arte",
    examen: "cl-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Una cúpula tejida con arcos",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/cl-2006-1-arte-1.jpg",
        ancho: 1100,
        alto: 1246,
        alt: "Cúpula vista desde abajo, con nervios que se cruzan y forman una estrella",
        solucion: "Guarino Guarini, cúpula de San Lorenzo, Turín, 1668-1687.",
        credito: "La misma obra que recordaron los opositores: Elisa Marianini, CC BY-SA 4.0, Wikimedia Commons."
      }
    ]
  },
  {
    id: "cl-2006-2-arte",
    examen: "cl-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Un asesino con cara de héroe",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/cl-2006-2-arte-1.jpg",
        ancho: 938,
        alto: 1250,
        alt: "Busto de hombre con la cabeza girada y manto sujeto con un broche",
        solucion: "Miguel Ángel, _Bruto_, hacia 1539-1540. Museo Nacional del Bargello, Florencia.",
        credito: "La misma obra que recordaron los opositores: Miguel Hermoso Cuesta, CC BY-SA 4.0, Wikimedia Commons."
      }
    ]
  },
  {
    id: "ex-2006-arte",
    examen: "ex-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "El dolor en voz baja",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ex-2006-arte-1.jpg",
        ancho: 955,
        alto: 1250,
        alt: "Virgen con manto oscuro que abraza a Cristo muerto sobre fondo negro",
        solucion: "Luis de Morales, _La Piedad_, segunda mitad del siglo XVI. Versión de Pollok House, Glasgow.",
        credito: "El mismo autor y tema que recordaron los opositores; puede ser otra versión. Wikimedia Commons, dominio público."
      }
    ]
  },
  {
    id: "ga-2006-historia",
    examen: "ga-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia",
    titulo: "Derechos, siempre que no molesten",
    apartados: [
      "Analice y comente el siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Artículo 1. El Estado español proclama como principio rector de sus actos el respeto a la dignidad, la integridad y la libertad de la persona humana, reconociendo al hombre, en cuanto portador de valores eternos y miembro de una comunidad nacional, titular de deberes y derechos, cuyo ejercicio garantiza en orden al bien común.",
          "Artículo 2. Los españoles deben servicio fiel a la Patria, lealtad al Jefe del Estado y obediencia a las leyes. […]",
          "Artículo 12. Todo español podrá expresar libremente sus ideas mientras no atenten a los principios fundamentales del Estado. […]",
          "Artículo 33. El ejercicio de los derechos que se reconocen en este Fuero no podrá atentar a la unidad espiritual, nacional y social de España»."
        ],
        solucion: "_Fuero de los Españoles_, 17 de julio de 1945.",
        credito: "La misma ley que recordaron los opositores; el fragmento puede variar. Wikisource."
      }
    ]
  },
  {
    id: "ga-2006-1-arte",
    examen: "ga-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Una criada que ya no mira a otro lado",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/ga-2006-1-arte-1.jpg",
        ancho: 1028,
        alto: 1250,
        alt: "Dos mujeres sujetan a un hombre en la cama y una le corta el cuello",
        solucion: "Artemisia Gentileschi, _Judit decapitando a Holofernes_, hacia 1620. Galería de los Uffizi, Florencia.",
        credito: "La misma obra que recordaron los opositores: Wikimedia Commons, dominio público."
      }
    ]
  },
  {
    id: "ga-2006-2-arte",
    examen: "ga-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Eva se tumba en un dintel",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/ga-2006-2-arte-1.jpg",
        ancho: 1100,
        alto: 657,
        alt: "Relieve de una mujer desnuda tendida entre plantas, con una mano en la mejilla",
        solucion: "Gislebertus, _Eva_, hacia 1130. Dintel de la portada norte de San Lázaro de Autun; Musée Rolin.",
        credito: "La misma obra que recordaron los opositores: Benjamin Smith, CC BY-SA 4.0, Wikimedia Commons."
      }
    ]
  },
  {
    id: "md-2006-arte",
    examen: "md-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Diez pisos que quieren parecer altos",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/md-2006-arte-1.jpg",
        ancho: 1100,
        alto: 1232,
        alt: "Edificio de ladrillo rojo con pilares verticales seguidos y gran cornisa",
        solucion: "Louis Sullivan y Dankmar Adler, Wainwright Building, San Luis (Misuri), 1890-1891.",
        credito: "La misma obra que recordaron los opositores: HABS, dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "mc-2006-historia",
    examen: "mc-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia",
    titulo: "Prohibido estudiar fuera",
    apartados: [
      "Analice y comente el siguiente texto."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Fue acordado: que debíamos mandar y mandamos a todas las Justicias de nuestros Reynos y a todas cualesquier personas de cualquier calidad que sean a quien toca y atañe lo que en esta ley está contenido, que de aquí adelante ninguno de los nuestros súbditos y naturales, eclesiásticos y seglares, frailes y clérigos ni otros algunos, no puedan ir ni salir de estos Reinos a estudiar ni enseñar ni aprender, ni estar ni residir en Universidades, Estudios ni Colegios fuera de estos Reinos; y que los que fasta agora y al presente estuvieren y residieren en las tales Universidades Estudios y Colegios, se salgan y no estén más en ellos dentro de cuatro meses después de la data y publicación de nuestra ley. Y que las dichas personas que, contra lo contenido y mandado en esta nuestra carta, fueren y salieren a estudiar seyendo frailes o clérigos pierdan y les sean tomadas las temporalidades que en ellos tuvieren; y los legos, caigan o incurran en perdimiento de todos sus bienes y destierro perpetuo de estos Reinos»."
        ],
        solucion: "Pragmática de Felipe II que prohíbe estudiar en universidades extranjeras, 1559.",
        credito: "La misma ley que recordaron los opositores; el fragmento puede variar."
      }
    ]
  },
  {
    id: "mc-2006-geografia",
    examen: "mc-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Geografía",
    titulo: "Un viaje en diagonal de Galicia a Murcia",
    apartados: [
      "Comente la composición litológica de la península ibérica y los cultivos regionales a lo largo de la línea trazada entre la Estaca de Bares y el cabo de Palos."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/mc-2006-geografia-1.jpg",
        ancho: 1100,
        alto: 941,
        alt: "Mapa físico de España con una línea del norte de Galicia al cabo de Palos",
        solucion: "Mapa del relieve con la línea entre la Estaca de Bares y el cabo de Palos.",
        credito: "Mapa equivalente, con la misma línea que recordaron los opositores: Captain Blood, CC BY-SA 3.0; línea añadida."
      }
    ]
  },
  {
    id: "mc-2006-1-arte",
    examen: "mc-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Un templo que tuvo que pedir perdón a todos",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Planta",
        imagen: "assets/practicas/mc-2006-1-arte-1.jpg",
        ancho: 1100,
        alto: 914,
        alt: "Planta irregular de un templo con pórticos distintos en tres lados",
        solucion: "Planta del Erecteion, Acrópolis de Atenas, 421-406 a. C.",
        credito: "La misma obra que recordaron los opositores; puede ser otro dibujo de la planta: UndercoverClassicist, CC BY-SA 4.0, Wikimedia Commons; rótulos borrados."
      }
    ]
  },
  {
    id: "mc-2006-2-arte",
    examen: "mc-2006",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Tres duermen y uno suda sangre",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/mc-2006-2-arte-1.jpg",
        ancho: 865,
        alto: 1250,
        alt: "Cristo arrodillado ante un ángel en un huerto; abajo, tres discípulos dormidos",
        solucion: "Sandro Botticelli, _La oración en el huerto_, hacia 1498-1500. Capilla Real de Granada.",
        credito: "La misma obra que recordaron los opositores: Wikimedia Commons, dominio público."
      }
    ]
  },
  {
    id: "vc-2008-arte",
    examen: "vc-2008",
    parte: "Recordado por opositores; no se conserva el enunciado",
    disciplina: "Historia del Arte",
    titulo: "Carlomagno en pequeño",
    apartados: [
      "Analice y comente la siguiente obra."
    ],
    documentos: [
      {
        tipo: "Arquitectura",
        imagen: "assets/practicas/vc-2008-arte-1.jpg",
        ancho: 1100,
        alto: 884,
        alt: "Iglesia de piedra pequeña con ábsides semicirculares y torre central",
        solucion: "Oratorio de Germigny-des-Prés (Loiret, Francia), consagrado en 806.",
        credito: "El mismo edificio que recordaron los opositores: Manfred Heyde, CC BY-SA 3.0, Wikimedia Commons."
      }
    ]
  },
  {
    id: "cb-2024-a-historia",
    examen: "cb-2024",
    parte: "Opción A · Ejercicio 1 de 3 (40 %). Se elige A o B",
    disciplina: "Historia",
    titulo: "Los leales también pierden sus fueros",
    apartados: [
      "a) Introducción: naturaleza del texto, circunstancias espacio-temporales, autor o autores, destinatarios… (Hasta 1 punto)",
      "b) Análisis del documento: defina los términos relevantes, aclare las alusiones históricas y resuma o explique brevemente sus partes. (Hasta 2 puntos)",
      "c) Comentario: visión general del proceso en el que se inscribe el texto (antecedentes y consecuencias) y, si es así, sus implicaciones posteriores. (Hasta 5 puntos)",
      "d) Crítica del texto que ponga de manifiesto su trascendencia histórica. (Hasta 1 punto)",
      "e) Expresión escrita y lenguaje científico y técnico preciso. (Hasta 1 punto)"
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Por mi Real decreto de 29 de junio próximo (ley anterior) fui servido derogar que todos los fueros, leyes, usos y costumbres de los Reynos de Aragón y Valencia, mandando se gobiernen por las leyes de Castilla.",
          "Y respecto de que en los motivos que en el citado decreto se expresan, suenan generalmente comprehendidos ambos reinos y sus habitadores, por haber ocasionado sus motivos la mayor parte de los pueblos; y porque muchos de ellos, y de las ciudades, villas y lugares, y demás Comunes y particulares, así eclesiásticos como seculares, y en todos los más de los Nobles, Caballeros, Infanzones, Hidalgos y Ciudadanos honrados han sido muy finos y leales, padeciendo la pérdida de sus haciendas, y otras persecuciones y trabajos que ha sufrido su constante y acrisolada fidelidad; y siendo esto notorio, en ningún caso puede haberse entendido con razón fuese mi Real ánimo notar, ni castigar como delincuentes a los que conozco por leales.",
          "Pero para que más claramente conste de esta distinción, no solo declaro que la mayor parte de la Nobleza, y otros buenos vasallos del estado general, y muchos pueblos enteros han conservado en ambos Reinos pura e indemne su fidelidad, rindiéndose solo a la fuerza incontrastable de los enemigos los que no han podido defenderse, pero también les concedo la manutención de todos sus privilegios, exenciones, franquezas y libertades concedidas por los Señores Reyes mis antecesores, o por otro justo título adquiridas, de que mandaré expedir nuevas confirmaciones a favor de los referidos lugares, casas, familias y personas (de cuya fidelidad estoy enterado): no entendiéndose esto en cuanto al modo de gobierno, leyes y fueros de dichos reinos, así porque los que gozaban, y la diferencia de gobierno fue en gran parte ocasión de las turbaciones pasadas, como porque en el modo de gobernarse los reinos y pueblos no debe haber diferencia de leyes y estilos, que han de ser comunes a todos para la conservación de la paz y humana sociedad: y porque mi Real intención es, que todo el continente de España se gobierne por unas mismas leyes, en que son más interesados Aragoneses y Valencianos, por la comunicación que mi benignidad les franquea con los Castellanos en los puestos, honores, y otras conveniencias que van experimentando en los reinos de Castilla algunos de los leales vasallos de Aragón y Valencia»."
        ],
        solucion: "Felipe V, segundo decreto de Nueva Planta de Aragón y Valencia, 29 de julio de 1707. El primero, que el texto cita, es del 29 de junio."
      }
    ]
  },
  {
    id: "cb-2024-a-geografia",
    examen: "cb-2024",
    parte: "Opción A · Ejercicio 2 de 3 (30 %). Se elige A o B",
    disciplina: "Geografía",
    titulo: "Tortas de piedra",
    apartados: [
      "Comente la imagen del siguiente paisaje natural:",
      "a) Identifique la imagen según criterios como su tipología, características… (Hasta 1 punto)",
      "b) Analice la información: conceptos relevantes, tipología morfoestructural, áreas peninsulares en las que se distribuye… (Hasta 3 puntos)",
      "c) Describa el origen y la evolución que explican la distribución del fenómeno y relaciónelo con otros procesos que configuran el paisaje peninsular e insular. (Hasta 5 puntos)",
      "d) Lenguaje técnico adecuado, expresión y ortografía. (Hasta 1 punto)"
    ],
    documentos: [
      {
        tipo: "Paisaje",
        imagen: "assets/practicas/cb-2024-a-geografia-1.jpg",
        ancho: 1100,
        alto: 727,
        alt: "Torres de roca gris en capas horizontales apiladas, con bloques sueltos y matorral en un pasillo entre ellas",
        solucion: "El Torcal de Antequera (Málaga): modelado kárstico en calizas jurásicas de estratos horizontales.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cb-2024-a-arte",
    examen: "cb-2024",
    parte: "Opción A · Ejercicio 3 de 3 (30 %). Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Una conductora y un profeta",
    apartados: [
      "Comente separadamente las siguientes imágenes:",
      "a) Identificación: título, autor, estilo y cronología. (Hasta 2 puntos)",
      "b) Analice las obras desde el punto de vista formal, material… (Hasta 4 puntos)",
      "c) Contexto histórico-artístico y posibles relaciones con otras obras o periodos. (Hasta 3 puntos)",
      "d) Lenguaje técnico, expresión escrita y corrección ortográfica. (Hasta 1 punto)"
    ],
    documentos: [
      {
        nombre: "A",
        tipo: "Pintura",
        imagen: "assets/practicas/cb-2024-a-arte-1.jpg",
        ancho: 920,
        alto: 1202,
        alt: "Mujer con casco y guantes al volante de un coche verde, mirando de reojo",
        solucion: "Tamara de Lempicka, _Autorretrato en el Bugatti verde_, 1929. Art déco. Colección particular.",
        credito: "© Tamara de Lempicka Estate. Imagen tomada del examen; se incluye como cita con fin docente."
      },
      {
        nombre: "B",
        tipo: "Escultura",
        imagen: "assets/practicas/cb-2024-a-arte-2.jpg",
        ancho: 779,
        alto: 1078,
        alt: "Figura de bronce hueca, de pie, con un brazo en alto y un bastón en la otra mano",
        solucion: "Pablo Gargallo, _El profeta_, 1933. Bronce.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cb-2024-b-historia",
    examen: "cb-2024",
    parte: "Opción B · Ejercicio 1 de 3 (40 %). Se elige A o B",
    disciplina: "Historia",
    titulo: "Un discurso sobre Italia que habla de España",
    apartados: [
      "a) Introducción: naturaleza del texto, circunstancias espacio-temporales, autor o autores, destinatarios… (Hasta 1 punto)",
      "b) Análisis del documento: defina los términos relevantes, aclare las alusiones históricas y resuma o explique brevemente sus partes. (Hasta 2 puntos)",
      "c) Comentario: visión general del proceso en el que se inscribe el texto (antecedentes y consecuencias) y, si es así, sus implicaciones posteriores. (Hasta 5 puntos)",
      "d) Crítica del texto que ponga de manifiesto su trascendencia histórica. (Hasta 1 punto)",
      "e) Expresión escrita y lenguaje científico y técnico preciso. (Hasta 1 punto)"
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "«Ya voy a terminar, rogando a todos que escuchen la lectura de un párrafo que es instructivo […]. En él se hace una descripción de la situación del campo en Italia, en 1920. Esta era: “La agricultura partía de un desorden inaudito de muchos años y de la guerra social que había tocado intensivamente a muchas de las más ricas comarcas agrícolas de Italia. Durante el año 1920 hubo 189 huelgas agrarias, en las cuales participaron un millón de huelguistas, las invasiones en las tierras que no se impedían, las contribuciones comunales destinadas abiertamente por la Administración socialista a la confiscación de la propiedad, una política manteniendo los precios de los productos alimenticios por debajo del nivel general de los precios, la revolución monetaria y la imposibilidad de toda previsión seria en la organización de la producción, transferencias de tierras de propietarios empobrecidos y entregadas a los especuladores y obreros no capacitados para dirigir la explotación agraria. Las clases rurales, consternadas y atontadas por las continuas intervenciones del Estado, que no tenían por objeto los fines superiores de la nación, respondiendo únicamente a las reclamaciones parlamentarias del momento, a las pequeñas combinaciones y a los compromisos de las fuerzas sociales en lucha entre ellas y con el Estado, o no respondiendo, por lo menos, a las necesidades urgentes del momento, sedientas, más que ninguna otra clase, del orden, del trabajo productivo, de la autoridad, de la obediencia, habían dado en los años 1920-22 una amplia contribución al movimiento fascista. Antes la burguesía agrícola, en grandes masas de paisanos, había participado en este movimiento, particularmente pequeños propietarios, cansados de la tiranía de los jefes socialistas y adversarios de la socialización de la tierra y de la proletarización que aquellos anhelaban. En el año 1922, más de un tercio de los miembros inscritos en el partido fascista estaba formado por miembros rurales. En los Sindicatos, dos terceras partes eran rurales”.",
          "Esta era la situación de Italia en 1920. ¡Parece un reflejo exacto de la situación del campo español de 1936! Pues bien: yo digo a los agricultores españoles, especialmente a la pequeña y media burguesía rural, y a los arrendatarios, y a los cultivadores de la tierra, que hoy ven ensombrecido su horizonte por falta absoluta de fijeza en la situación presente y de seguridad en la situación del porvenir; yo les digo que su remedio no está en este Parlamento, ni en otro que como este se elija, ni en el Gobierno actual, ni en otro Gobierno que el Frente Popular forjase, ni en el Frente Popular mismo, ni en los partidos políticos […]. Yo les digo a los agricultores españoles que la solución de sus problemas se logrará en un Estado corporativo…»."
        ],
        solucion: "José Calvo Sotelo, discurso en las Cortes, 1 de julio de 1936, doce días antes de su asesinato. El párrafo que lee procede, según él, de un trabajo presentado en la Conferencia Internacional de Economía Agraria de Bad Eilsen (1934)."
      }
    ]
  },
  {
    id: "cb-2024-b-geografia",
    examen: "cb-2024",
    parte: "Opción B · Ejercicio 2 de 3 (30 %). Se elige A o B",
    disciplina: "Geografía",
    titulo: "Dos mapas para una sola tormenta",
    apartados: [
      "Comente la siguiente imagen, compuesta por dos mapas, que se corresponden a la misma situación meteorológica:",
      "a) Identifique la imagen según criterios como su tipología, características… (Hasta 1 punto)",
      "b) Analice la información: conceptos relevantes, centros de acción y su correspondencia con la circulación en altura, áreas afectadas… (Hasta 3 puntos)",
      "c) Describa el origen de la situación, sus posibles efectos en el tiempo y su relación con los ciclos estacionales y la evolución climática. (Hasta 5 puntos)",
      "d) Lenguaje técnico adecuado, expresión y ortografía. (Hasta 1 punto)"
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cb-2024-b-geografia-1.jpg",
        ancho: 903,
        alto: 1250,
        alt: "Dos mapas del tiempo de Europa occidental: arriba, altura de una superficie de presión en metros; abajo, isobaras en superficie con un anticiclón sobre las islas Británicas",
        solucion: "Mapas de altura (500 hPa, por sus cotas de 5280 a 5700 m) y de superficie de una misma situación: DANA o gota fría sobre la península ibérica, con anticiclón en las islas Británicas. Fuente citada en la imagen: Martín Vide, _Interpretación de los mapas del tiempo_, 1984.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cb-2024-b-arte",
    examen: "cb-2024",
    parte: "Opción B · Ejercicio 3 de 3 (30 %). Se elige A o B",
    disciplina: "Historia del Arte",
    titulo: "Una planta de casillas y un abrazo",
    apartados: [
      "Comente separadamente las siguientes imágenes:",
      "a) Identificación: título, autor, estilo y cronología. (Hasta 2 puntos)",
      "b) Analice las obras desde el punto de vista formal, material… (Hasta 4 puntos)",
      "c) Contexto histórico-artístico y posibles relaciones con otras obras o periodos. (Hasta 3 puntos)",
      "d) Lenguaje técnico, expresión escrita y corrección ortográfica. (Hasta 1 punto)"
    ],
    documentos: [
      {
        nombre: "A",
        tipo: "Planta",
        imagen: "assets/practicas/cb-2024-b-arte-1.jpg",
        ancho: 873,
        alto: 671,
        alt: "Planta rectangular dividida en compartimentos, con tres cabeceras cuadradas y cuatro pilares con medias columnas",
        solucion: "Santa María de Lebeña (Cantabria), hacia 925. Arte de repoblación o mozárabe. Identificación de OPÓgina por la forma de la planta; el examen no la nombra.",
        credito: "Imagen tomada del examen."
      },
      {
        nombre: "B",
        tipo: "Pintura",
        imagen: "assets/practicas/cb-2024-b-arte-2.jpg",
        ancho: 874,
        alto: 1250,
        alt: "Dos muchachas abrazadas en una habitación gris, una de rojo y otra de verde, junto a una mesa con un tiesto",
        solucion: "María Blanchard, _Las dos hermanas_, 1921. Regreso a la figuración desde el cubismo.",
        credito: "Imagen tomada del examen."
      }
    ]
  },
  {
    id: "cm-2021-historia",
    examen: "cm-2021",
    parte: "Práctico de Historia",
    disciplina: "Historia",
    titulo: "Un muñeco con corona",
    apartados: [
      "Análisis y comentario de un documento histórico (texto, mapa, imagen, gráfico, estadística, etc.)."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Crónica que cuenta cómo unos nobles quitan las insignias a una estatua.",
        lectura: [
          "[…] se fizo un grande cadahalso, abierto, como de todas partes los que allí eran por ver este acto podiesen ver todo lo que encima se fiziese. E allí se puso una silla real, con todo el aparato acostumbrado de se poner a los reyes, y en la silla una estatua, a la forma del rey don Enrrique, con corona en la cabeça e çetro real en la mano. Y en su presencia se leyeron muchas querellas que antél fueron dadas, de muy grandes eçesos, crímines e delitos antél muchas vezes presentadas, sin las querellas aver avido cumplimiento de justiçia.",
          "E allí se leyeron todos los agravios por él fechos en el Reino, e las causas de su depusiçión, e la estrema necesidad en que todo el Reino estaba para fazer dicha depusiçión, aunque con gran pesar e mucho contra su voluntad.",
          "Las quales cosas ansí leídas, el arçobispo de Toledo […] subió en el cadahalso, y quitole la corona de la cabeça, como primado de Castilla; y el marqués de Villena […] le quitó el çetro real de la mano (aviéndole fecho marqués de Villena, que su padre Diego Telles no tenía más de a Belmonte en La Mancha de Aragón); y el conde de Plazencia, don Álvaro de Estúñiga, le quitó la espada, como justicia mayor de Castilla; y el maestre de Alcántara, don Gómez de Solis (al qual el Rey fizo maestre, de un escudero fijodalgo, natural de Cáceres), y el conde de Benavente, don Rodrigo Pimentel, y el conde de Paredes, don Rodrigo Manrique, le quitaron todos los otros ornatos reales, y con los pies le derribaron del cadahalso en tierra, y dixeron: “¡A tierra puto!”",
          "Y a todo esto gimían y lloraban la gente que lo veían. E luego, incontinente, el príncipe don Alonso subió en el mismo lugar, donde por todos los grandes que ende estavan le fue besada la mano por rey y señor natural destos Reinos; y luego sonaron las trompetas y se fizo muy grande alegría […]."
        ],
        solucion: "Farsa de Ávila, 5 de junio de 1465: destronamiento simbólico de Enrique IV, en una crónica castellana del siglo XV."
      }
    ]
  },
  {
    id: "cm-2021-geografia",
    examen: "cm-2021",
    parte: "Práctico de Geografía",
    disciplina: "Geografía",
    titulo: "Llueve cuando es junio",
    apartados: [
      "Análisis y comentario de un documento geográfico (texto, representación cartográfica, mapa, plano, imagen, gráfico, estadístico, etc.). Sin calculadora."
    ],
    documentos: [
      {
        tipo: "Climograma",
        imagen: "assets/practicas/cm-2021-geografia-1.svg",
        ancho: 760,
        alto: 472,
        alt: "Climograma con lluvias máximas de mayo a agosto y temperaturas mínimas en julio",
        solucion: "Climograma de Ciudad del Cabo (Sudáfrica).",
        credito: "Redibujado por OPÓgina con los valores leídos en la imagen de la copia de un preparador; son aproximados."
      }
    ]
  },
  {
    id: "cm-2021-arte",
    examen: "cm-2021",
    parte: "Práctico de Arte",
    disciplina: "Historia del Arte",
    titulo: "Un rey con una caña",
    apartados: [
      "Análisis y comentario de una representación artística."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/cm-2021-arte-1.jpg",
        ancho: 452,
        alto: 926,
        alt: "Escultura de un hombre con corona de espinas, manto rojo y una caña en la mano",
        solucion: "Luisa Roldán, la Roldana, _Ecce Homo_, 1684. Catedral de Cádiz.",
        credito: "Imagen de la copia de un preparador; coincide con la de otra copia."
      }
    ]
  },
  {
    id: "cm-2018-geografia",
    examen: "cm-2018",
    parte: "Ejercicio 1 de 3",
    disciplina: "Geografía",
    titulo: "Un hexágono dentro de otro",
    apartados: [
      "Análisis y comentario de un documento geográfico (texto, representación cartográfica, mapa, plano, imagen, gráfico, estadístico, etc.)."
    ],
    documentos: [
      {
        tipo: "Esquema",
        imagen: "assets/practicas/cm-2018-geografia-1.jpg",
        ancho: 1320,
        alto: 1280,
        alt: "Red de hexágonos de tres tamaños, unos dentro de otros, con un centro marcado en rojo",
        solucion: "Teoría de los lugares centrales, de Walter Christaller, 1933.",
        credito: "Esquema del examen redibujado por OPÓgina con los mismos hexágonos, centros y colores."
      }
    ]
  },
  {
    id: "cm-2018-historia",
    examen: "cm-2018",
    parte: "Ejercicio 2 de 3",
    disciplina: "Historia",
    titulo: "Una excepción en Asia",
    apartados: [
      "Análisis y comentario de un documento histórico (texto, mapa, imagen, gráfico, estadística, etc.)."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "Por su población y su posición geográfica, el Japón constituye una excepción en la historia del desarrollo económico del siglo XIX, una serie de características diferencian a este país del resto del Tercer Mundo. En primer lugar, hay que recordar que el Japón de mediados del siglo XIX no formaba parte en absoluto de las sociedades llamadas primitivas cuyo débil nivel técnico anulaba las esperanzas de una transmisión rápida y espontánea de los progresos. La sociedad japonesa formaba parte de ese conjunto de centros evolucionados conscientes de la existencia de una diferencia significativa entre ellos y las sociedades europeas tradicionales del siglo XVIII. Bajo este aspecto nada se oponía a una transmisión de la nueva tecnología al Japón."
        ],
        solucion: "Paul Bairoch, _La agricultura y la revolución industrial, 1700-1914_, sobre la industrialización de Japón.",
        enlaces: [["Ver la copia del preparador, página 3", "https://rafaelmontes.net/?descargar_pdf=2929"]]
      }
    ]
  },
  {
    id: "cm-2018-arte",
    examen: "cm-2018",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Un cuerpo hecho a brochazos",
    apartados: [
      "Análisis y comentario de una representación artística."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/cm-2018-arte-1.jpg",
        ancho: 850,
        alto: 1094,
        alt: "Pintura en blanco, negro y gris con trazos violentos que sugieren una figura con los brazos en alto",
        solucion: "Antonio Saura, _Grito n.º 7_, 1959. Museo Nacional Centro de Arte Reina Sofía, Madrid.",
        credito: "© Succession Antonio Saura, VEGAP. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "cm-2015-geografia",
    examen: "cm-2015",
    parte: "Ejercicio 1 de 3",
    disciplina: "Geografía",
    titulo: "Cuatro números sobre Asia",
    apartados: [
      "Análisis y comentario de un documento geográfico (texto, representación cartográfica, mapa, plano, imagen, gráfico, estadístico, etc.)."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/cm-2015-geografia-1.jpg",
        ancho: 1300,
        alto: 1021,
        alt: "Mapa del relieve de Asia y el Índico con cuatro números: África oriental, océano Índico, sur del Tíbet y mar al este de Japón",
        solucion: "Relieve y tectónica de placas. 1, valle del Rift; 2, dorsal del Índico; 3, Himalaya; 4, zona de subducción de la placa pacífica bajo la filipina.",
        credito: "Mapa propio sobre ETOPO1 (NASA y NOAA). Tiene el mismo encuadre y los mismos números que la copia de un preparador; el del examen era en blanco y negro.",
        enlaces: [["Ver el mapa de placas con los cuatro números", "https://fcallejah.github.io/opogina-geh/assets/practicas/cm-2015-geografia-placas.svg"]]
      }
    ]
  },
  {
    id: "cm-2015-historia",
    examen: "cm-2015",
    parte: "Ejercicio 2 de 3",
    disciplina: "Historia",
    titulo: "Un chiste que acabó en asalto",
    apartados: [
      "Análisis y comentario de un documento histórico (texto, mapa, imagen, gráfico, estadística, etc.)."
    ],
    documentos: [
      {
        tipo: "Prensa",
        imagen: "assets/practicas/cm-2015-historia-1.jpg",
        ancho: 1100,
        alto: 1082,
        alt: "Viñeta en blanco y negro: un hombre de paisano y un militar hablan junto a la puerta de un frontón al que entra mucha gente",
        solucion: "Joan Junceda, _Al Frontón Condal_, revista satírica _¡Cu-Cut!_, 23 de noviembre de 1905. Provocó el asalto de militares a la redacción.",
        credito: "Dominio público, Wikimedia Commons."
      }
    ]
  },
  {
    id: "cm-2015-arte",
    examen: "cm-2015",
    parte: "Ejercicio 3 de 3",
    disciplina: "Historia del Arte",
    titulo: "Dos figuras en un solo bloque",
    apartados: [
      "Análisis y comentario de una representación artística."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/cm-2015-arte-1.jpg",
        ancho: 997,
        alto: 1100,
        alt: "Bloque de piedra tallado como dos figuras abrazadas, de perfil y frente a frente",
        solucion: "Constantin Brancusi, _El beso_, 1907-1908.",
        credito: "© Succession Brancusi, ADAGP, VEGAP. Imagen del examen, según la copia del preparador; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes."
      }
    ]
  },
  {
    id: "mc-2021-historia",
    examen: "mc-2021",
    parte: "Parte A · Ejercicio 1",
    disciplina: "Historia",
    titulo: "Europa con países nuevos",
    apartados: [
      "Análisis y comentario del siguiente mapa histórico, en relación al contexto espacio-temporal que representa y a la influencia que la situación representada pudo tener sobre el devenir histórico posterior."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/mc-2021-historia-1.jpg",
        ancho: 1475,
        alto: 1408,
        alt: "Mapa de Europa con estados nuevos en rojo y antiguos imperios en colores",
        solucion: "Mapa político de Europa en 1923, tras la Primera Guerra Mundial.",
        credito: "El mismo mapa, en mejor calidad y con el recorte del examen: allí no llevaba leyenda. Mapa: Dove, Wikimedia Commons, CC BY-SA 3.0."
      }
    ]
  },
  {
    id: "mc-2021-geografia",
    examen: "mc-2021",
    parte: "Parte A · Ejercicio 2",
    disciplina: "Geografía",
    titulo: "Una pirámide que ya no lo es",
    apartados: [
      "Análisis y comentario del gráfico adjunto. Considere las tendencias y posibles repercusiones sociales, demográficas y económicas, a corto y medio plazo, que ponen de manifiesto los datos representados."
    ],
    documentos: [
      {
        tipo: "Gráfico",
        imagen: "assets/practicas/mc-2021-geografia-1.svg",
        ancho: 1100,
        alto: 859,
        alt: "Pirámide de población con la parte más ancha entre 40 y 49 años",
        solucion: "Pirámide de población de España, 2019.",
        credito: "Gráfico rehecho por OPÓgina con los números que trae escritos, los mismos que en el examen. Aquí el eje llega al 6 %; en el original, al 10 %."
      }
    ]
  },
  {
    id: "mc-2021-arte",
    examen: "mc-2021",
    parte: "Parte A · Ejercicio 3",
    disciplina: "Historia del Arte",
    titulo: "Profetas alrededor de un pilar",
    apartados: [
      "Análisis y comentario de la siguiente obra de arte."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/mc-2021-arte-1.jpg",
        ancho: 2000,
        alto: 846,
        alt: "Tres vistas de un pilar con figuras de pie, ángeles y letreros en la base",
        solucion: "Claus Sluter, _Pozo de Moisés_, 1395-1405. Cartuja de Champmol, Dijon. Tres vistas del conjunto.",
        credito: "Las mismas fotografías del enunciado oficial, a mayor resolución: Wikimedia Commons."
      }
    ]
  },
  {
    id: "vc-2021-historia",
    examen: "vc-2021",
    parte: "Práctico de Historia",
    disciplina: "Historia",
    titulo: "Católicos que querían reformar la Iglesia",
    apartados: [
      "Haga una interpretación y comentario de texto histórico. Interesa su situación en el entorno de una época y una sociedad determinadas."
    ],
    documentos: [
      {
        tipo: "Texto",
        lectura: [
          "El regalismo, basado en la tradición española y en el influjo de Bossuet y de Van Espen, encontrará la manifestación más acusada en las _Observaciones sobre el concordato de 1753_ de Mayans.",
          "El criticismo histórico que con la herencia de Nicolás Antonio y de Mondéjar supo unir la actitud de los maurinos franceses y de Muratori. Pese a las dificultades que encontró Mayans, al editar en 1742 la _Censura de historias fabulosas_ de Nicolás Antonio, y Burriel, al verse obligado a entregar los documentos copiados en la catedral de Toledo, la historia crítica se impuso.",
          "El rigorismo moral que encontrará en los obispos y clérigos a los grandes propagadores. Todos sienten profundo desprecio por el probabilismo, que tienden a identificar con el laxismo, mantienen el sentido riguroso del ayuno y exigen la contrición para obtener el perdón en el sacramento de la penitencia. Del rigorismo participa Mayans, Climent será su abanderado y Pérez Bayer despreciará la moral laxa, «a cuya facultad renuncio todos mis derechos, acciones, usos, costumbres…».",
          "Oposición a los jesuitas: a su doctrina teológica de la ciencia media, al método de enseñanza, al afán político de controlar los instrumentos de cultura. Finalmente, el conciliarismo. Los componentes del grupo son enemigos del centralismo romano. Todos defienden, más bien, los derechos episcopales frente a la Curia y a los religiosos. En consecuencia, son partidarios de los concilios nacionales."
        ],
        solucion: "Antonio Mestre, «El jansenismo español en el siglo XVIII. Estado actual de investigación», 1975."
      }
    ]
  },
  {
    id: "vc-2021-geografia",
    examen: "vc-2021",
    parte: "Práctico de Geografía",
    disciplina: "Geografía",
    titulo: "Ocho mil municipios en ocho filas",
    apartados: [
      "Interprete y haga un comentario del siguiente documento de carácter geográfico que contiene datos relativos a España en el año 2016."
    ],
    documentos: [
      {
        tipo: "Tabla",
        imagen: "assets/practicas/vc-2021-geografia-1.svg",
        ancho: 1000,
        alto: 546,
        alt: "Tabla con número de municipios y población por tamaño del municipio",
        solucion: "Distribución de la población española según el tamaño de los municipios.",
        credito: "Tabla rehecha por OPÓgina con los números de la copia de un preparador, que coinciden con los de otra copia."
      }
    ]
  },
  {
    id: "vc-2021-arte",
    examen: "vc-2021",
    parte: "Práctico de Arte",
    disciplina: "Historia del Arte",
    titulo: "El año entero en el suelo",
    apartados: [
      "Analice y comente la siguiente obra de arte."
    ],
    documentos: [
      {
        tipo: "Mosaico",
        imagen: "assets/practicas/vc-2021-arte-1.jpg",
        ancho: 768,
        alto: 576,
        alt: "Mosaico romano con medallones figurados y cenefas geométricas",
        solucion: "Mosaico de las Estaciones y los Meses, Hellín (Albacete), siglo III. Museo Arqueológico Nacional, Madrid.",
        credito: "Imagen de la copia de un preparador; coincide con la de otra copia."
      }
    ]
  },
  {
    id: "an-2021-1a",
    examen: "an-2021",
    parte: "Historia · Opción 1A",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "Escuelas en cada rincón",
    apartados: [
      "Analice y comente el siguiente documento histórico (elegir solo 1A o 1B). Calificación: 4 puntos."
    ],
    documentos: [
      {
        tipo: "Texto",
        texto: "Texto que defiende extender la instrucción a todo el pueblo.",
        lectura: [
          "(…) mi propósito es persuadir la necesidad de la instrucción pública, y nada debo omitir de cuanto conduzca a él. Obsérvese que la utilidad de la instrucción, considerada políticamente, no proviene de la suma de conocimientos que un pueblo posee, ni tampoco de la calidad de estos conocimientos, cuanto de su buena distribución. Puede una nación tener algunos, o muchos y muy eminentes sabios, mientras que la gran masa de su pueblo yace en la más eminente ignorancia, ya se ve que en tal estado, la instrucción será de poca utilidad, porque siendo ella hasta cierto punto necesaria a todas las clases, los individuos de las que son productivas y más útiles serán ineptos para sus respectivas profesiones, mientras sus sabios compatriotas se levantan a las especulaciones más sublimes. Y así vendrá a suceder que, en medio de una esfera de luz y sabiduría, la agricultura, la industria y la navegación, fuentes de la prosperidad pública, yacerán en las tinieblas de la ignorancia.",
          "Mallorquines, si deseáis el bien de vuestra patria, abrid a todos sus hijos el derecho de instruirse, multiplicad las escuelas de primeras letras; no haya pueblo, no haya rincón donde los niños, de cualquier clase y sexo que sean, carezcan de este beneficio.",
          "(…) donde apenas es conocida la propiedad pública, donde la propiedad individual está acumulada en pocas manos y dividida en grandes suertes, y donde el cultivo de estas suertes corre a cargo de sus dueños, ¿a qué podrá aspirar un pueblo sin educación, sino a la servil y precaria condición de jornalero? Ilustradle, pues, en las primeras letras y refundid en ellas toda la educación que conviene a su clase (…). Abridle así la entrada a las profesiones industriosas y ponedle a los senderos de la virtud y de la fortuna (…)."
        ],
        solucion: "Gaspar Melchor de Jovellanos, _Memoria sobre educación pública_, 1802."
      }
    ]
  },
  {
    id: "an-2021-1b",
    examen: "an-2021",
    parte: "Historia · Opción 1B",
    esOpcion: true,
    disciplina: "Historia",
    titulo: "Un círculo rosa entre dos mares",
    apartados: [
      "Analice y comente el siguiente documento histórico (elegir solo 1A o 1B). Calificación: 4 puntos."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/an-2021-1b-1.jpg",
        ancho: 1200,
        alto: 960,
        alt: "Mapa de Europa con ciudades, ferias y rutas marítimas y terrestres",
        solucion: "El comercio europeo en la Baja Edad Media: ferias de Champaña, ciudades de la Hansa y grandes rutas por mar y por tierra.",
        credito: "Mapa de OPÓgina, con las mismas ciudades, rutas y leyenda que el del examen."
      }
    ]
  },
  {
    id: "an-2021-2a",
    examen: "an-2021",
    parte: "Geografía · Opción 2A",
    esOpcion: true,
    disciplina: "Geografía",
    titulo: "Un mar de plástico junto al mar",
    apartados: [
      "Analice y comente el siguiente documento geográfico (elegir solo 2A o 2B). Calificación: 3 puntos."
    ],
    documentos: [
      {
        tipo: "Mapa",
        imagen: "assets/practicas/an-2021-2a-1.jpg",
        ancho: 1000,
        alto: 686,
        alt: "Mapa por municipios de la mitad sur de Huelva con manchas grises de cultivos",
        solucion: "Superficie cultivada bajo plástico por municipios en la provincia de Huelva, 2019. Junta de Andalucía.",
        credito: "Imagen de la copia de un preparador; coincide con la de otra copia."
      }
    ]
  },
  {
    id: "an-2021-2b",
    examen: "an-2021",
    parte: "Geografía · Opción 2B",
    esOpcion: true,
    disciplina: "Geografía",
    titulo: "Ladrillo abajo, torres arriba",
    apartados: [
      "Analice y comente el siguiente documento geográfico (elegir solo 2A o 2B). Calificación: 3 puntos."
    ],
    documentos: [
      {
        tipo: "Fotografía",
        imagen: "assets/practicas/an-2021-2b-1.jpg",
        ancho: 800,
        alto: 534,
        alt: "Casas de ladrillo apretadas y, detrás, una línea de rascacielos",
        solucion: "Contraste urbano en una ciudad de América Latina, según la fuente. Parece Paraisópolis, São Paulo (Brasil); identificación de OPÓgina.",
        credito: "La misma fotografía del examen, con más calidad; autoría sin indicar. Se incluye como cita, para su análisis y comentario con fines docentes.",
        enlaces: [["Dónde se publicó", "https://desinformemonos.org/escasez-de-agua-y-solidaridad-como-las-favelas-brasilenas-se-enfrentan-a-la-pandemia/"]]
      }
    ]
  },
  {
    id: "an-2021-3a",
    examen: "an-2021",
    parte: "Arte · Opción 3A",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Un joven de bronce con las manos vacías",
    apartados: [
      "Analice y comente la siguiente obra de arte (elegir solo 3A o 3B)."
    ],
    documentos: [
      {
        tipo: "Escultura",
        imagen: "assets/practicas/an-2021-3a-1.jpg",
        ancho: 368,
        alto: 788,
        alt: "Estatua de bronce de un joven desnudo con los brazos extendidos",
        solucion: "Efebo de Antequera, siglo I. Museo de la Ciudad de Antequera.",
        credito: "Imagen de la copia de un preparador; coincide con la de otra copia."
      }
    ]
  },
  {
    id: "an-2021-3b",
    examen: "an-2021",
    parte: "Arte · Opción 3B",
    esOpcion: true,
    disciplina: "Historia del Arte",
    titulo: "Una mujer que ocupa todo el cuadro",
    apartados: [
      "Analice y comente la siguiente obra de arte (elegir solo 3A o 3B)."
    ],
    documentos: [
      {
        tipo: "Pintura",
        imagen: "assets/practicas/an-2021-3b-1.jpg",
        ancho: 460,
        alto: 345,
        alt: "Mujer tumbada con una túnica corta de color rojizo",
        solucion: "Tamara de Lempicka, _La túnica rosa_, 1927.",
        credito: "© Tamara de Lempicka Estate. Imagen de la copia de un preparador; coincide con la de otra copia."
      }
    ]
  }
];
