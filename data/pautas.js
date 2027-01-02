// Pauta de resolución de cada práctica, por su id. Son orientaciones de OPÓgina, no correcciones oficiales.
// pista: por dónde empezar, sin desvelar la respuesta. pasos: guion. terminos: [palabra, significado]. error: qué evitar. nota: opcional, texto o [texto, enlace].
const pautas = {
  "cl-2026-t12-historia": {
    pista: "Mira quién habla y con qué tono. No es una víctima ni un historiador: es alguien que presume de tener a esos prisioneros.",
    pasos: [
      "Clasifica: discurso político de un cargo nazi, fuente primaria y propagandística, de junio de 1941, justo cuando Alemania ataca la URSS.",
      "Reconstruye el camino: derrota republicana, exilio en Francia, compañías de trabajadores, captura alemana en 1940 y deportación.",
      "Usa el documento 2 para explicar el triángulo azul de los apátridas y el 3 para el exilio. El texto dice que Franco los rechazó.",
      "Cierra con los documentos 4 y 5: homenajes y piedras de tropiezo como memoria pública, y para qué sirve en el aula."
    ],
    terminos: [["Triángulo azul", "distintivo de los apátridas, que llevaron los españoles, con una S."], ["Kommando", "grupo de trabajo forzado que dependía de un campo."], ["_Stolperstein_", "placa en la acera ante la última casa de una víctima."]],
    error: "Dar por buenas las cifras y las etiquetas del discurso. «Rojos» es el lenguaje del verdugo: hay que entrecomillarlo y explicarlo."
  },
  "cl-2026-t12-geografia": {
    pista: "Los cinco documentos hablan de la misma zona del noroeste. Busca primero qué provincia se repite.",
    pasos: [
      "Clasifica el documento 1: dos mapas de coropletas provinciales. Avisa de que los intervalos cambian: el máximo pasa de 77 a 341.",
      "Lee la pirámide de Zamora: base muy estrecha y cúspide más ancha que la nacional. Relaciónala con el éxodo rural y la baja natalidad.",
      "Une los incendios con el abandono: menos ganado y menos cultivo dejan más matorral continuo. El calor y la sequía agravan el riesgo.",
      "Propón medidas concretas: ganadería extensiva, gestión del monte todo el año, servicios y vivienda en el medio rural."
    ],
    terminos: [["Índice de envejecimiento", "mayores de 64 años por cada 100 menores de 16, según el INE."], ["Combustible vegetal", "masa de plantas secas que alimenta el fuego."], ["Interfaz urbano-forestal", "franja donde las casas tocan el monte."]],
    error: "Comparar los colores de 1975 y 2025 como si la escala fuera la misma."
  },
  "cl-2026-t12-arte": {
    pista: "Las tres comparten el motivo, pero no la intención. Pregúntate cuál es un sermón, cuál un ejercicio y cuál una broma.",
    pasos: [
      "Ordénalas en el tiempo: Valdés Leal, barroco sevillano; Van Gogh, etapa de Amberes; Cézanne, última etapa.",
      "Valdés Leal: la muerte apaga la vela sobre los signos del poder y del saber. Se pintó para el Hospital de la Caridad, por encargo de Miguel Mañara.",
      "Van Gogh: esqueleto de academia con un cigarrillo, irónico, de pincelada suelta. Cézanne: calaveras tratadas como volúmenes.",
      "Compara la función: mensaje religioso, burla del estudio académico y meditación privada sobre la forma y la muerte."
    ],
    terminos: [["Vanitas", "imagen que recuerda lo pasajero de la vida y los bienes."], ["_In ictu oculi_", "«en un abrir y cerrar de ojos»."], ["Memento mori", "«recuerda que morirás»."]],
    error: "Leer las tres como vanitas religiosas. En Van Gogh y Cézanne ya no hay un programa de Iglesia detrás."
  },
  "cl-2026-fm-historia": {
    pista: "Los dos textos responden a la misma pregunta con respuestas opuestas. ¿Cuál es la pregunta?",
    pasos: [
      "Texto 1: sermón de Montesino en 1511, que conocemos por Las Casas. Es un testimonio indirecto y con intención.",
      "Relaciónalo con las imágenes: la violencia de los conquistadores y la viruela, que fue la mayor causa de muerte.",
      "Texto 2: Sepúlveda justifica la guerra con la idea aristotélica de la servidumbre natural.",
      "Sigue la evolución: Leyes de Burgos (1512), Leyes Nuevas (1542) y Junta de Valladolid (1550-1551). Valora su eco en los derechos humanos."
    ],
    terminos: [["Encomienda", "reparto de indígenas que debían trabajo o tributo a un español."], ["Guerra justa", "la que se considera legítima por su causa."], ["Requerimiento", "texto que se leía a los indígenas para exigirles sumisión."]],
    error: "Contar un duelo entre buenos y malos. Las Casas también pertenece al mundo colonial y propuso, al principio, llevar esclavos africanos; después se arrepintió."
  },
  "cl-2026-fm-geografia": {
    pista: "Pon los dos primeros mapas uno al lado del otro. En superficie apenas pasa nada; en altura, sí.",
    pasos: [
      "Clasifica: mapa de isobaras en superficie (documento 1) y mapa de zonas inundables (documento 3), de escala continental y comarcal.",
      "Explica el episodio: una bolsa de aire frío aislada en altura sobre el sureste y viento húmedo del Mediterráneo. El contraste provoca lluvias torrenciales.",
      "Añade el factor humano: cauces ocupados, suelo sellado y urbanización de llanos de inundación junto a l'Albufera.",
      "Relaciónalo con un mar más cálido y propón medidas: no construir en zona inundable, avisos, parques inundables y ordenación del territorio."
    ],
    terminos: [["DANA", "depresión aislada en niveles altos; el nombre técnico de lo que se llama gota fría."], ["Isohipsa", "línea que une puntos con la misma altitud de una superficie de presión."], ["Periodo de retorno", "tiempo medio entre dos crecidas iguales. T = 10 es frecuente."]],
    error: "Decir que el cambio climático causó este episodio. Lo prudente es decir que aumenta la probabilidad o la intensidad de estas lluvias."
  },
  "cl-2026-fm-arte": {
    pista: "Mira qué momento de la historia eligió cada pintor: antes, durante o después del golpe.",
    pasos: [
      "Identifica el tema: Judit libra a su ciudad matando al general asirio Holofernes. Es un relato bíblico, no mitológico.",
      "Artemisia: dos mujeres fuertes, esfuerzo físico, sangre y claroscuro de Caravaggio. Goya: pintura negra, casi sin color, hecha para su casa.",
      "Klimt: ya no hay lucha. Pan de oro, gesto sensual y la cabeza cortada casi fuera del cuadro.",
      "Compara: heroína activa en Artemisia, violencia sombría en Goya y mujer fatal en Klimt. Relaciona cada una con su época."
    ],
    terminos: [["Tenebrismo", "contraste fuerte entre zonas iluminadas y fondo oscuro."], ["Femme fatale", "tipo de mujer seductora y peligrosa, muy usado hacia 1900."], ["Sezession", "grupo de artistas de Viena que rompió con la academia en 1897."]],
    error: "Explicar la obra de Artemisia solo por la violación que sufrió. Es un dato relevante, pero no sustituye el análisis de la pintura."
  },
  "cl-2026-t5-historia": {
    pista: "Fíjate en qué premia el documento: no pagar portazgos, heredar sin trabas, alojar al rey solo si quieren. ¿A quién se quiere atraer?",
    pasos: [
      "Clasifica: fuero municipal, texto jurídico, confirmado por Alfonso VI en 1076 sobre costumbres anteriores.",
      "Agrupa los artículos: términos, justicia propia, exenciones y obligaciones militares. No los comentes uno a uno.",
      "Relaciónalo con el mapa: concejos de villa y tierra entre el Duero y el Tajo, zona de frontera que hay que poblar y defender.",
      "Usa la galería porticada como huella de esa sociedad concejil y sigue hasta hoy: comunidades de villa y tierra, comunales y despoblación."
    ],
    terminos: [["Concejo", "asamblea de vecinos que gobierna la villa y su tierra."], ["Mañería", "derecho del señor a quedarse los bienes de quien moría sin hijos."], ["Fonsado", "expedición militar del rey a la que había que acudir."]],
    error: "Presentar el fuero como una democracia. Los privilegios favorecen sobre todo a los caballeros y dependen del rey."
  },
  "cl-2026-t5-geografia": {
    pista: "Usa un solo color como guía: sigue el de los climas esteparios y mira cuánto avanza entre un mapa y otro.",
    pasos: [
      "Clasifica: dos mapas corocromáticos, de manchas de color, con la clasificación de Köppen. El segundo no describe: proyecta el peor escenario, RCP 8.5.",
      "Localiza el cambio: las estepas ganan el interior y el este, se reducen los climas húmedos del norte y casi desaparece la alta montaña.",
      "Explica las causas: más temperatura y más evaporación, con lluvia menor o más irregular.",
      "Baja al paisaje: menos agua, vegetación que sube en altitud, incendios y cultivos desplazados. Propón mitigación y adaptación por separado."
    ],
    terminos: [["BSk y BSh", "estepa fría y estepa cálida."], ["RCP 8.5", "escenario de emisiones muy altas durante todo el siglo."], ["Adaptación", "preparar el territorio; mitigación: reducir las emisiones."]],
    error: "Presentar el mapa de 2071-2100 como un pronóstico seguro. Es un escenario, y el más extremo."
  },
  "cl-2026-t5-arte": {
    pista: "Las tres bocas están abiertas, pero no gritan por lo mismo. Pregúntate de dónde viene el miedo en cada una.",
    pasos: [
      "Bernini: busto de mármol, estudio de una emoción extrema. Representa el alma condenada y forma pareja con el alma bienaventurada.",
      "Munch: el paisaje ondula con la angustia de la figura. Es un precedente del expresionismo.",
      "Bacon: toma el retrato de Velázquez y lo encierra entre líneas verticales. La boca remite también al cine de Eisenstein.",
      "Compara: castigo religioso, angustia individual y soledad del hombre tras la Segunda Guerra Mundial."
    ],
    terminos: [["Expresionismo", "deformar la realidad para mostrar una emoción."], ["Teoría de las pasiones", "estudio barroco de los gestos del rostro."], ["Cita", "uso consciente de una obra anterior dentro de otra nueva."]],
    error: "Decir que la figura de Munch es quien grita. Según el propio pintor, se tapa los oídos ante un grito que atraviesa la naturaleza."
  },
  "ga-2026-a-geografia": {
    pista: "No busques qué ha aparecido, sino qué falta. ¿Qué ríos deberían llenar esa cuenca?",
    pasos: [
      "Identifica: dos imágenes de satélite de la misma zona, separadas por veinticinco años. Es el mar de Aral, entre Kazajistán y Uzbekistán.",
      "Describe el cambio: la gran lámina de agua se parte en restos al norte y al oeste, y queda al aire un fondo claro, salino.",
      "Explica la causa: desde los años sesenta se desvían el Amu Daria y el Sir Daria para regar algodón en un clima árido y sin salida al mar.",
      "Consecuencias: ruina de la pesca, tormentas de sal y polvo, problemas de salud y clima más extremo. Añade la presa que recupera en parte el norte."
    ],
    terminos: [["Cuenca endorreica", "la que no desagua en el mar."], ["Salinización", "aumento de sales que arruina el agua y el suelo."], ["Aralkum", "desierto nuevo formado sobre el lecho seco."]],
    error: "Echar la culpa solo al cambio climático. La causa principal es el regadío a gran escala."
  },
  "ga-2026-a-historia": {
    pista: "El río que se reparte es la mejor pista. Localízalo en el golfo de Guinea y piensa qué dos potencias eran vecinas allí.",
    pasos: [
      "Clasifica: tratado internacional entre España y Francia, de 1900. Texto jurídico y público.",
      "Analiza: facilidades iguales para los barcos, navegación y pesca libres, y asuntos pendientes para acuerdos futuros.",
      "Contextualiza: reparto de África tras la Conferencia de Berlín y una España recién salida de la derrota de 1898.",
      "Trascendencia: fija los límites de Río Muni y del Sáhara español. España obtiene mucho menos de lo que reclamaba."
    ],
    terminos: [["Reciprocidad", "dar al otro el mismo trato que se recibe."], ["_Hinterland_", "territorio interior que se reclama desde la costa ocupada."], ["Río Muni", "parte continental de la actual Guinea Ecuatorial."]],
    error: "Olvidar a la población africana. El tratado decide sobre su territorio sin nombrarla: ese silencio también se comenta."
  },
  "ga-2026-a-arte": {
    pista: "Las dos imágenes son de la misma habitación. Una engaña mirando hacia arriba; la otra te mete en una reunión.",
    pasos: [
      "Identifica la imagen 1: óculo fingido de Mantegna en la Cámara de los Esposos, Palacio Ducal de Mantua.",
      "Encuadra: Quattrocento, corte de los Gonzaga. El pintor es artista de corte y la sala sirve para recibir y para impresionar.",
      "Analiza el óculo: escorzo extremo, visto desde abajo, con una balaustrada y amorcillos. El techo parece abrirse.",
      "Analiza la corte: retratos reconocibles, ritmo pausado y arquitectura fingida que une la pared con la sala real."
    ],
    terminos: [["Di sotto in sù", "figuras pintadas para verse desde abajo."], ["Trampantojo", "pintura que engaña al ojo."], ["Escorzo", "cuerpo representado en profundidad, acortado."]],
    error: "Llamarla barroca por el techo abierto. Es del siglo XV, y precisamente por eso anticipa los techos barrocos."
  },
  "ga-2026-b-geografia": {
    pista: "Olvida los continentes un momento: ¿qué une a las zonas azules que no comparten territorio?",
    pasos: [
      "Clasifica: mapa temático de áreas y símbolos, con una proyección poco habitual que acerca América del Norte, Europa y Japón.",
      "Lee la leyenda: centro, periferia, núcleos político-económicos, núcleos secundarios y centros contrahegemónicos.",
      "Explica el modelo: la teoría del sistema-mundo de Immanuel Wallerstein, con intercambio desigual entre regiones.",
      "Discute sus límites: China, India o Brasil no encajan bien, y el mapa es de 2017. Cierra con la multipolaridad."
    ],
    terminos: [["Centro", "concentra capital, tecnología y decisiones."], ["Periferia", "aporta materias primas y trabajo barato."], ["Semiperiferia", "situación intermedia, que este mapa no dibuja aparte."]],
    error: "Tomar el mapa por una descripción neutra. Es una interpretación, y elige qué países destacar."
  },
  "ga-2026-b-historia": {
    pista: "Es un elogio en un funeral, pero habla poco de los muertos y mucho de la ciudad. ¿Para qué sirve decirlo en plena guerra?",
    pasos: [
      "Clasifica: discurso político recogido en una obra de historia. Pericles lo pronuncia y Tucídides lo reelabora.",
      "Contexto: Atenas, primer invierno de la guerra del Peloponeso, 431 a. C. Honran a los caídos.",
      "Analiza las ideas: gobierno de la mayoría, igualdad ante la ley y mérito por encima de la riqueza.",
      "Contrasta con la realidad: quedan fuera mujeres, metecos y esclavos, y Atenas domina a sus aliados de la Liga de Delos."
    ],
    terminos: [["Isonomía", "igualdad de los ciudadanos ante la ley."], ["Meteco", "extranjero libre residente en Atenas, sin derechos políticos."], ["Epitafio", "discurso fúnebre público."]],
    error: "Leerlo como el acta exacta de lo que se dijo. Tucídides reconoce que recompone los discursos de su obra."
  },
  "ga-2026-b-arte": {
    pista: "Fíjate en el contraste entre los dos materiales: qué pesa, qué parece flotar y qué función pueden tener dentro.",
    pasos: [
      "Identifica: Centro de Cálculo de Caixa Galicia, de Andrés Fernández-Albalat, en A Coruña, construido entre 1979 y 1983.",
      "Encuadra: la modernidad en Galicia, la Transición y la informatización de la banca. Es arquitectura de empresa en un polígono industrial.",
      "Analiza: basamento de hormigón visto y volumen amarillo en voladizo. El color y la estructura hacen de imagen de marca.",
      "Valora: su lugar en la arquitectura industrial gallega y los cambios que ha sufrido desde entonces."
    ],
    terminos: [["Voladizo", "parte que sobresale sin apoyo debajo."], ["Hormigón visto", "el que queda sin revestir."], ["Movimiento Moderno", "arquitectura que antepone función, estructura y claridad."]],
    error: "Limitarse a decir «edificio moderno». Explica qué hace que lo sea: planta útil, materiales a la vista y volumen sin adornos."
  },
  "md-2018-historia": {
    pista: "Busca tres palabras al final del texto. Fueron el título con el que se recuerda y dicen a quién se dirige de verdad.",
    pasos: [
      "Clasifica: discurso político de Azaña, presidente de la República, en Barcelona, dos años después del golpe. Fuente primaria.",
      "Primera idea: la no intervención perjudica al Gobierno legal, mientras Alemania e Italia ayudan a los sublevados.",
      "Segunda idea: la guerra solo pueden acabarla los españoles, sin ejércitos extranjeros. Al final pide reconciliación.",
      "Contexto y balance: julio de 1938, a días de la batalla del Ebro. Múnich, en septiembre, acaba con la esperanza de una mediación."
    ],
    terminos: [["Comité de No Intervención", "organismo de Londres que debía impedir la ayuda exterior."], ["Mediación", "salida negociada con ayuda de otras potencias."], ["Resistencia", "línea de Negrín, que confiaba en enlazar con la guerra europea."]],
    error: "Confundir la postura de Azaña con la de Negrín. Coinciden en el Gobierno, pero no en la forma de acabar la guerra."
  },
  "md-2018-arte": {
    pista: "Mira la ventana antes que las figuras. Ese paisaje es un lugar real y ayuda a saber para quién se pintó.",
    pasos: [
      "Identifica: _El tránsito de la Virgen_, de Mantegna, hacia 1462, en el Prado. Pintado para los Gonzaga de Mantua.",
      "Analiza el espacio: el suelo en damero y las pilastras llevan la vista a la ventana, con los lagos de Mantua al fondo.",
      "Analiza las figuras: apóstoles de dibujo firme y pliegues duros, casi de estatua. Es la huella de la escultura antigua y de Donatello.",
      "Proyección: difunde la perspectiva en el norte de Italia e influye en Giovanni Bellini, su cuñado, y en Durero."
    ],
    terminos: [["Perspectiva lineal", "líneas que se juntan en un punto de fuga."], ["Tránsito", "muerte de la Virgen, previa a su asunción."], ["Arqueologismo", "gusto por reproducir formas de la Antigüedad."]],
    error: "Olvidar que la tabla está cortada. La parte superior, con Cristo recibiendo el alma, se conserva en Ferrara."
  },
  "md-2018-geografia": {
    pista: "No trates de adivinar el título. Mira qué flechas son más gruesas y qué dos territorios unen.",
    pasos: [
      "Clasifica: mapa de flujos con flechas de doble punta. Di de entrada que no tiene título, leyenda ni fecha.",
      "Lee los ejes: Mediterráneo, Ebro y Madrid-Andalucía son los más gruesos. La cornisa cantábrica forma otro eje.",
      "Propón una hipótesis razonada: transporte interior de personas o mercancías entre comunidades. Apóyala en dónde están la población y la industria.",
      "Cierra con las consecuencias: concentración en Madrid y el litoral, y un interior de paso con flujos débiles."
    ],
    terminos: [["Mapa de flujos", "representa movimientos; el grosor indica cantidad."], ["Eje", "corredor que concentra población, transporte y actividad."], ["Red radial", "la que parte de un centro, en este caso Madrid."]],
    error: "Afirmar el tema como si estuviera escrito. Aquí puntúa más una hipótesis bien justificada que un título inventado."
  },
  "cl-2024-t12-geografia": {
    pista: "La leyenda no tiene texto, pero hay dos colores que no dejan duda: el que ocupa todo el oeste y el que solo aparece en Canarias.",
    pasos: [
      "Completa la leyenda: rosa, silíceo; verde, calizo; amarillo, arcilloso; granate, volcánico.",
      "Explica el origen: zócalo paleozoico al oeste; calizas marinas plegadas en la orogenia alpina; arcillas que rellenan las cuencas; volcanes en Canarias.",
      "Une cada foto a su dominio: berrocal, silíceo; lapiaz, calizo; muelas, arcilloso con una capa dura arriba; roques, volcánico.",
      "Termina con los usos: dehesa y pasto en suelo silíceo, cereal en las arcillas, olivo y ganado en la caliza, vid y cultivos enarenados en suelo volcánico."
    ],
    terminos: [["Lapiaz", "surcos que abre el agua al disolver la caliza."], ["Erosión diferencial", "lo blando se gasta antes que lo duro."], ["Colada", "lava que corre por la ladera y se solidifica."]],
    error: "Repartir las fotos sin localizarlas. El enunciado pide decir dónde podrían estar: Guadarrama, Torcal, páramos o Gran Canaria, por ejemplo."
  },
  "cl-2024-t12-historia": {
    pista: "Lo dice una diputada republicana y de izquierdas. Eso es lo que sorprende y lo que tienes que explicar.",
    pasos: [
      "Clasifica: discurso parlamentario de Victoria Kent, 1 de octubre de 1931, en el debate de la Constitución.",
      "Analiza su argumento: no niega el derecho, pide aplazarlo. Teme que las mujeres voten influidas por la Iglesia y dañen a la República.",
      "Contrapón a Clara Campoamor, que defiende el derecho sin condiciones. Se aprueba, y las mujeres votan en las generales de 1933.",
      "Relaciona el cartel de junio de 1977: vuelven las elecciones libres tras cuarenta años, y las mujeres votan de nuevo en igualdad."
    ],
    terminos: [["Sufragio activo y pasivo", "derecho a votar y a ser elegido."], ["Cortes Constituyentes", "las que redactan una constitución."], ["Artículo 36", "el que reconoció el voto a ambos sexos en 1931."]],
    error: "Decir que las mujeres dieron la victoria a la derecha en 1933. La división de la izquierda y la abstención anarquista pesaron mucho."
  },
  "cl-2024-t12-arte": {
    pista: "Compara la mirada y la mano de las tres mujeres. Luego fíjate en el animal que tienen a los pies, o en lo que ocupa su lugar.",
    pasos: [
      "Identifica: Tiziano, Renacimiento veneciano; Manet, realismo francés; Cézanne, primera etapa, cerca de los impresionistas.",
      "Comenta la de Tiziano: color cálido, diagonal del cuerpo, perro como fidelidad y criadas al fondo. Se discute si es un cuadro de matrimonio.",
      "Manet toma la postura y cambia el sentido: una prostituta de París que mira al cliente. La pintura es plana y escandaliza en 1865.",
      "Cézanne cita a Manet y mete al espectador dentro del cuadro. Cierra con el paso de diosa a mujer real y a imagen que se cuestiona a sí misma."
    ],
    terminos: [["Venus púdica", "diosa que se tapa con la mano."], ["Colorismo veneciano", "construir la forma con color antes que con dibujo."], ["Mirada masculina", "idea de que la imagen se hace para un hombre que mira."]],
    error: "Ignorar a la sirvienta negra de _Olympia_. Fue modelo real, se llamaba Laure, y su presencia forma parte del significado."
  },
  "cl-2024-t5-geografia": {
    pista: "En cada pareja, empieza por el mapa de altura. Busca una B rodeada de líneas cerradas y mira dónde está.",
    pasos: [
      "Explica qué compara el ejercicio: presión en superficie y topografía de 500 mb, a unos 5 500 metros.",
      "Mapa 1, 20 de marzo de 1982: anticiclón en las islas Británicas y bolsa fría aislada en el sureste. Riesgo de lluvia fuerte en el Mediterráneo.",
      "Mapa 2, verano: poca diferencia de presión en superficie y aire cálido en altura. Calor y tiempo seco, con tormentas locales posibles.",
      "Compara: la primera situación bloquea el paso normal del oeste; la segunda es el verano típico de la península."
    ],
    terminos: [["Dorsal", "lengua de altas presiones que avanza hacia el norte."], ["Vaguada", "lengua de aire frío que baja hacia el sur."], ["Pantano barométrico", "superficie sin apenas diferencias de presión."]],
    error: "Interpretar solo la superficie. Con el anticiclón del primer mapa dirías «buen tiempo» y fallarías."
  },
  "cl-2024-t5-historia": {
    pista: "Una frase en latín y otra en alemán dentro de un discurso en inglés. ¿Qué une a un ciudadano de Roma con uno de Berlín?",
    pasos: [
      "Clasifica: discurso de Kennedy en Berlín Occidental, 26 de junio de 1963. Texto político y propagandístico.",
      "Analiza los recursos: repetición de «que vengan a Berlín», contraste entre dos mundos y el muro como prueba.",
      "Contexto: Alemania dividida, muro levantado en agosto de 1961 y crisis de los misiles de 1962. Busca tranquilizar a los aliados.",
      "Relaciona el mural: Brézhnev y Honecker, pintado en 1990 sobre el muro ya abierto. Del símbolo de la división al recuerdo."
    ],
    terminos: [["Telón de acero", "frontera política entre las dos Europas."], ["Contención", "estrategia de Estados Unidos para frenar el avance soviético."], ["RDA", "República Democrática Alemana, el Estado comunista."]],
    error: "Fechar la imagen por los personajes. _El beso_ fue en 1979, pero la pintura es de 1990."
  },
  "cl-2024-t5-arte": {
    pista: "Tapa las caras y mira solo cómo se reparten los dos grupos. El mismo esquema aparece tres veces.",
    pasos: [
      "Identifica: Goya, 1814; Manet, 1868-1869; Picasso, 1951. La obra que pide comentar es la de Manet.",
      "Comenta Manet: ejecución de Maximiliano en Querétaro, 1867. Tono frío y soldados con uniforme parecido al francés: crítica a Napoleón III.",
      "Relaciona con Goya: toma el esquema, pero elimina la emoción, la luz y el héroe. Picasso toma ambos y vuelve máquinas a los verdugos.",
      "Contexto de cada una: represión francesa en Madrid en 1808, intervención en México y guerra de Corea."
    ],
    terminos: [["Pintura de historia", "género que narra un hecho relevante."], ["Anonimato del verdugo", "soldados sin rostro, frente a víctimas con cara."], ["Denuncia", "uso del arte para acusar un hecho."]],
    error: "Creer que Goya pintó lo que vio en ese momento. Lo hizo seis años después, en 1814."
  },
  "cl-2021-t12-historia": {
    pista: "Subraya cuántas veces aparece «interés individual». Es la llave de todo el texto.",
    pasos: [
      "Clasifica: informe económico de Jovellanos para la Sociedad Económica de Madrid, 1795. Fuente primaria, reformista.",
      "Idea central: los baldíos sin dueño no producen. Propone pasarlos a propiedad particular y dejar actuar al interés.",
      "Matiz importante: no defiende un único método. Venta, renta o reparto, según cada provincia.",
      "Contexto y alcance: Ilustración y crecimiento de la población. Inspira a los liberales y anuncia las desamortizaciones del XIX."
    ],
    terminos: [["Baldío", "tierra sin cultivar y de uso común, del rey."], ["Enfiteusis", "cesión larga o perpetua a cambio de una renta anual."], ["Mayorazgo", "conjunto de bienes que no se puede dividir ni vender."]],
    error: "Presentar a Jovellanos como revolucionario. Quiere reformar desde el Estado, sin tocar la propiedad de los señores de golpe."
  },
  "cl-2021-t12-geografia": {
    pista: "Son cinco ejercicios cortos. Haz primero los que tienen una respuesta exacta: países, capitales y escala.",
    pasos: [
      "Relieves: estratos inclinados en una cordillera joven, y volcán con lago interior. Da un ejemplo real de cada uno.",
      "Asia central: Uzbekistán, Kazajistán, Kirguistán, Tayikistán y Turkmenistán, con sus capitales. Menciona Afganistán, que limita y no lleva número.",
      "Escala: 8 cm por 78 millones son 6 240 km entre Dakar y Nairobi. Escribe la operación entera.",
      "Mapa demográfico: coropletas de variación entre 2015 y 2020. Ganan Madrid, Girona y las islas; pierden más León y Zamora."
    ],
    terminos: [["Escala numérica", "1:78 000 000 significa que 1 cm son 780 km."], ["Coropletas", "mapa que colorea unidades según un valor."], ["Astaná", "capital de Kazajistán; se llamó Nursultán entre 2019 y 2022."]],
    error: "Confundir variación con población total. Una provincia puede crecer mucho y seguir teniendo poca gente."
  },
  "cl-2021-t12-arte": {
    pista: "Reserva el tiempo para el bodegón: es la única obra que se comenta. Busca en la jarra y en la copa unos reflejos muy pequeños.",
    pasos: [
      "Identifica con cuatro datos cada una: autor, título, estilo y fecha. Oodi, villa Tugendhat, _Costanza Bonarelli_ y Puerta del Paraíso.",
      "Clara Peeters: bodegón flamenco de 1611, óleo sobre tabla. Una de las pocas pintoras con obra firmada de su tiempo.",
      "Analiza: mesa vista de cerca, fondo oscuro, luz lateral y texturas distintas del metal, las flores y los frutos secos.",
      "Interpreta: lujo burgués, comercio y gusto por el detalle. Se autorretrata en los reflejos del metal, casi como una firma."
    ],
    terminos: [["Naturaleza muerta", "pintura de objetos sin figuras."], ["Schiacciato", "relieve muy plano que da sensación de fondo; lo usa Ghiberti."], ["Planta libre", "espacio sin muros de carga; propia de Mies."]],
    error: "Dar significados religiosos seguros a cada objeto. En muchos bodegones el simbolismo es posible, no demostrable."
  },
  "cl-2021-covid-historia": {
    pista: "El texto repite «hasta tanto». Quienes firman creen que el acuerdo será provisional.",
    pasos: [
      "Clasifica: tratado de paz dentro del Imperio, Augsburgo, 1555. Lo negocia Fernando I en nombre de Carlos V.",
      "Analiza: se renuncia a la fuerza en religión mientras llega un acuerdo general que nunca llegó.",
      "Contexto: Lutero, Liga de Esmalcalda, victoria imperial en Mühlberg (1547) y fracaso posterior de Carlos V.",
      "Alcance: cada príncipe elige la religión de su territorio. Usa el mapa para localizar luteranos, calvinistas, anglicanos y católicos."
    ],
    terminos: [["Cuius regio, eius religio", "la religión del príncipe es la del territorio."], ["Reserva eclesiástica", "si un obispo se hace luterano, pierde su cargo y sus tierras."], ["Dieta", "asamblea de los estados del Imperio."]],
    error: "Hablar de libertad religiosa. Elige el príncipe, no el súbdito, y los calvinistas quedan fuera del acuerdo."
  },
  "cl-2021-covid-geografia": {
    pista: "Varios apartados son de cálculo o identificación. En los climogramas, mira solo el verano: ¿llueve o no?",
    pasos: [
      "Climogramas: el primero, inviernos bajo cero y lluvia todo el año, continental húmedo. El segundo, verano seco, mediterráneo.",
      "Husos: Bolivia (UTC−4) y Filipinas (UTC+8), 12 horas. En el vuelo, suma 5 horas y di qué hora de salida tomas como GMT.",
      "Transporte y tiempo: corredores Atlántico y Mediterráneo de la red europea; borrasca profunda al oeste, con viento del suroeste y lluvia.",
      "Didáctica de 3.º de ESO: parte del mapa del tiempo de un día real, trabajo en grupos y relación con Física y Matemáticas."
    ],
    terminos: [["Diagrama ombrotérmico", "climograma con la escala de lluvia al doble que la de temperatura."], ["TEN-T", "red transeuropea de transporte."], ["Isobara", "línea que une puntos con la misma presión."]],
    error: "Poner solo La Paz como capital de Bolivia. Es la sede del Gobierno; la capital constitucional es Sucre."
  },
  "cl-2021-covid-arte": {
    pista: "Reserva el tiempo para el último cuadro. ¿Qué se ve con nitidez y qué se disuelve?",
    pasos: [
      "Identifica las cuatro: _Madrid desde Torres Blancas_, Maison Carrée, un móvil de Calder y el capitel de Isaac en San Pedro de la Nave.",
      "Turner: romanticismo inglés, 1844. Un tren cruza el puente de Maidenhead bajo la lluvia.",
      "Analiza: diagonal que acelera, pincelada suelta y luz que borra los contornos. Lo único sólido es la locomotora.",
      "Interpreta: la máquina en la naturaleza, entre fascinación e inquietud. Influye en los impresionistas, sobre todo en Monet."
    ],
    terminos: [["Lo sublime", "belleza que asombra y asusta."], ["Pseudoperíptero", "templo con columnas adosadas al muro en los lados; así es la Maison Carrée."], ["Arte cinético", "obra que incluye el movimiento."]],
    error: "Clasificar a Turner como impresionista. Es romántico y muere en 1851, veinte años antes del grupo."
  },
  "cl-2021-t5-historia": {
    pista: "Cuenta cuántas veces dice «paz» y fíjate en cómo nombra a la otra Alemania. Que la nombre ya es una novedad.",
    pasos: [
      "Clasifica: declaración de gobierno de Willy Brandt, 28 de octubre de 1969. Primer canciller socialdemócrata de la RFA.",
      "Idea central: dos Estados y una sola nación. Hay que vivir como vecinos y renunciar a la fuerza.",
      "Contexto: distensión tras la crisis de los misiles, muro desde 1961 y fin de la doctrina que aislaba a la RDA.",
      "Consecuencias: tratados con Moscú y Varsovia (1970) y Tratado Básico (1972). Prepara el camino de Helsinki, en 1975."
    ],
    terminos: [["_Ostpolitik_", "política de apertura hacia el Este."], ["Doctrina Hallstein", "la RFA rompía relaciones con quien reconociera a la RDA."], ["Distensión", "etapa de menor tensión en la Guerra Fría."]],
    error: "Decir que Brandt reconoció a la RDA como un país extranjero cualquiera. Insiste en que son relaciones especiales dentro de una nación."
  },
  "cl-2021-t5-geografia": {
    pista: "La pirámide es lo único que pide un comentario largo. Localiza primero su parte más ancha y calcula en qué años nació esa gente.",
    pasos: [
      "Relieves: lengua de un glaciar, y ladera de bloques partidos por el hielo. Da un ejemplo de cada uno.",
      "Mapa: Líbano, Jordania, Irak, Siria y Catar, con sus capitales. Escala: 8 cm por 78 millones, 6 240 km entre Dakar y Nairobi.",
      "Pirámide: base estrecha, máximo entre 40 y 49 años y cúspide ancha con más mujeres. Es regresiva.",
      "Explica: _baby boom_, caída de la natalidad desde finales de los setenta, inmigración y esperanza de vida. Cierra con pensiones y cuidados."
    ],
    terminos: [["Gelifracción", "el agua se hiela en las grietas y rompe la roca."], ["Fecundidad", "hijos por mujer; el reemplazo está en 2,1."], ["Baby boom", "muchos nacimientos; en España, sobre todo entre 1957 y 1977."]],
    error: "Leer la pirámide de abajo arriba como si fuera el tiempo. Cada barra es una generación nacida en un momento distinto."
  },
  "cl-2021-t5-arte": {
    pista: "Los perros están quietos, y eso es raro en una escena de caza. Piensa dónde iba a colgarse el cuadro.",
    pasos: [
      "Identifica las tres: _Perros en traílla_, de Goya; una obra de Rothko de 1950; y la Leona de Baena, escultura ibérica.",
      "Goya: cartón para tapiz de la Real Fábrica, 1775, para El Escorial, de los primeros que hizo.",
      "Analiza: formato apaisado, figuras grandes en primer plano, pocas distancias y contornos claros que ayudan al tejedor.",
      "Valora: pieza decorativa y de encargo, aún cerca de los Bayeu. Compárala con la libertad de su obra posterior."
    ],
    terminos: [["Cartón", "pintura que sirve de modelo para un tapiz."], ["Traílla", "cuerda con la que se atan los perros de caza."], ["Campos de color", "abstracción de grandes zonas de color, como la de Rothko."]],
    error: "Buscar aquí la crítica social de Goya. En 1775 es un pintor joven que cumple un encargo."
  },
  "cl-2018-historia": {
    pista: "¿Qué pasa si el conde muere mientras el rey está fuera? Todo el texto responde a esa duda práctica.",
    pasos: [
      "Clasifica: capitular, norma dictada por un rey carolingio. Quierzy, 877, Carlos el Calvo, antes de ir a Italia.",
      "Analiza: si hay hijo, se espera la decisión del rey con él de por medio; si es pequeño, le ayudan los oficiales y el obispo.",
      "Interpreta: el rey aún se reserva el nombramiento, pero da por normal que el hijo suceda al padre.",
      "Alcance: acompaña el paso de los cargos públicos a bienes de familia y la fragmentación del poder tras Verdún (843)."
    ],
    terminos: [["Honor", "cargo y tierras que el rey entrega a un conde."], ["Ministeriales", "oficiales que administran el condado."], ["Alodio", "tierra en plena propiedad, sin señor."]],
    error: "Decir que esta norma «crea» el feudalismo o hace hereditarios los condados. Es una medida provisional que refleja una costumbre en marcha."
  },
  "cl-2018-arte": {
    pista: "Tres obras sin relación aparente. Trata cada una como un comentario corto e independiente, con el tiempo repartido.",
    pasos: [
      "Donatello: profeta para el campanile de Florencia, pensado para verse desde abajo. Rostro vivo, sin idealizar: Quattrocento.",
      "Pabellón de 1937: Sert y Lacasa, arquitectura racionalista en plena guerra. Dentro estuvieron el _Guernica_, Calder, Miró y Julio González.",
      "Miniatura: David y Goliat, colores planos y contorno negro, propia del románico hispano. Lo más probable es que sea la Biblia de San Isidoro de León, de 1162.",
      "Cierra cada una con su función: devoción cívica, propaganda de la República y enseñanza religiosa."
    ],
    terminos: [["Zuccone", "«calabazón», apodo del profeta por su cabeza calva."], ["Racionalismo", "arquitectura de formas simples al servicio de la función."], ["Iluminación", "decoración pintada de un manuscrito."]],
    error: "Forzar un hilo común entre las tres. El examen pide tres comentarios, no una comparación."
  },
  "cl-2018-geografia": {
    pista: "Una imagen es agua que desaparece; la otra, una montaña con dos caras distintas. ¿Qué factor explica cada una?",
    pasos: [
      "Geografía A: sumidero en roca caliza. El agua se infiltra, circula bajo tierra y sale en otro punto.",
      "Explica el proceso: agua con dióxido de carbono que disuelve la caliza. Cita dolinas, cuevas y surgencias.",
      "Geografía B: cliserie. Encinar y alcornocal abajo, melojar en la umbría y matorral en la cumbre.",
      "Explica la diferencia: en el hemisferio norte la ladera sur recibe más sol y es más seca. La altitud baja la temperatura."
    ],
    terminos: [["Ponor", "sumidero por donde se pierde un curso de agua."], ["Solana y umbría", "laderas soleada y sombría."], ["Melojar", "bosque de roble melojo o rebollo."]],
    error: "Describir los pisos sin mirar la orientación. La clave del gráfico está en que las dos laderas no son iguales."
  },
  "md-2021-ap-historia": {
    pista: "El consejo principal está en la primera frase. Lo demás son tres formas de lograrlo, de la más amable a la más dura.",
    pasos: [
      "Clasifica: memorial secreto de Olivares a Felipe IV, 1624. Texto político y privado, no una ley.",
      "Analiza el objetivo: que el rey gobierne todos sus reinos con el estilo y las leyes de Castilla.",
      "Resume los tres caminos: mezclar a las élites, negociar con un ejército detrás o provocar un tumulto para intervenir.",
      "Contexto y resultado: guerra de los Treinta Años y Castilla agotada. Unión de Armas (1626) y rebeliones de Cataluña y Portugal en 1640."
    ],
    terminos: [["Monarquía compuesta", "un rey y varios reinos con leyes propias."], ["Unión de Armas", "plan para que todos los reinos aportaran soldados."], ["Valido", "hombre de confianza que gobierna en nombre del rey."]],
    error: "Usar «España» con el sentido actual. En 1624 es un conjunto de reinos, y ahí está el problema que plantea el texto."
  },
  "md-2021-ap-arte": {
    pista: "No parece un palacio ni una iglesia. Piensa qué otro edificio de cristal existía ya en los jardines ingleses.",
    pasos: [
      "Identifica: Crystal Palace, de Joseph Paxton, Londres, Exposición Universal de 1851.",
      "Analiza la técnica: piezas iguales de hierro y vidrio hechas en serie y montadas en meses. Viene de los invernaderos.",
      "Analiza el espacio: interior enorme, sin muros y lleno de luz. La gran bóveda permitió conservar los árboles del parque.",
      "Proyección: abre camino a estaciones, mercados y torres de vidrio. Se trasladó a Sydenham y ardió en 1936."
    ],
    terminos: [["Prefabricación", "hacer las piezas en taller y montarlas en la obra."], ["Módulo", "medida que se repite en todo el edificio."], ["Exposición Universal", "feria internacional de industria y progreso."]],
    error: "Olvidar el contexto. El edificio es también propaganda del poder industrial y colonial británico."
  },
  "md-2021-ap-geografia": {
    pista: "Divide la foto en franjas, de abajo arriba. Pregunta por qué el bosque ocupa una franja tan ancha y llana.",
    pasos: [
      "Clasifica: fotografía oblicua desde una fortaleza. Di que el examen no indica el lugar.",
      "Describe por planos: caserío apretado y naves industriales, campos verdes de regadío, gran masa de pinar y cereal al fondo.",
      "Relaciona: el pueblo se agrupa junto a la altura defensiva; el regadío usa el agua de la llanura; el pinar ocupa suelos arenosos, pobres para el cereal.",
      "Interpreta: recuerda a las tierras de pinares del centro de la cuenca del Duero. Habla de resina, madera, industria local, agua y despoblación."
    ],
    terminos: [["Pinar de llanura", "bosque de pinos sobre arenas, en gran parte cuidado o plantado por el hombre."], ["Regadío", "cultivo con aporte de agua; aquí se distingue por el verde."], ["Poblamiento concentrado", "casas reunidas en un núcleo."]],
    error: "Inventar el topónimo. Di a qué tipo de paisaje pertenece y qué pistas lo apoyan."
  },
  "md-2021-historia": {
    pista: "No es un documento de la época, sino un resumen hecho después. Eso cambia toda la primera parte del comentario.",
    pasos: [
      "Clasifica: fuente secundaria, texto historiográfico. El examen no da autor: dilo y no lo inventes.",
      "Ordena el contenido: llegada de Vasco de Gama en 1498, dominio desde la costa, ocupación efectiva en el siglo XIX y guerra colonial.",
      "Explica la independencia: Frelimo, guerra desde 1964, Revolución de los Claveles en 1974 e independencia en junio de 1975.",
      "Amplía: descolonización tardía de Portugal, Guerra Fría en el sur de África y guerra civil posterior."
    ],
    terminos: [["Frelimo", "Frente de Liberación de Mozambique."], ["Prazos", "grandes concesiones de tierra en el valle del Zambeze."], ["Estado Novo", "dictadura portuguesa de Salazar y Caetano."]],
    error: "Contar solo la historia de los portugueses. Incluye a los reinos africanos, la esclavitud y el comercio del Índico."
  },
  "md-2021-arte": {
    pista: "La fachada y el interior no son del mismo siglo. Busca en uno la calma y en la otra el movimiento.",
    pasos: [
      "Identifica: catedral de Jaén. Trazas de Andrés de Vandelvira, siglo XVI; fachada de Eufrasio López de Rojas, desde 1667.",
      "Interior: planta de salón, pilares con columnas corintias adosadas y bóvedas vaídas. Es claridad renacentista.",
      "Fachada: dos torres, columnas gigantes, balcones y esculturas, como un gran retablo de piedra. Es barroca.",
      "Proyección: modelo para catedrales de América. Los balcones servían para mostrar la reliquia del Santo Rostro."
    ],
    terminos: [["Bóveda vaída", "media esfera cortada por planos verticales."], ["Planta de salón", "naves de la misma altura."], ["Orden gigante", "columnas que abarcan más de un piso."]],
    error: "Llamar barroca o renacentista a toda la catedral. Asigna a cada parte su fase."
  },
  "md-2021-geografia": {
    pista: "Hay dos informaciones a la vez: el color y el círculo. Busca una provincia donde no digan lo mismo.",
    pasos: [
      "Clasifica: mapa de coropletas para la densidad y círculos proporcionales para la población total. Datos de 2015.",
      "Localiza: Madrid, País Vasco y litoral, densos; interior por debajo de 25 habitantes por km². Teruel y Soria, entre las menos densas.",
      "Explica: relieve, clima, industrialización, éxodo rural y turismo. Distingue las causas antiguas de las recientes.",
      "Aporta soluciones: servicios básicos, conexión, vivienda y empleo en ciudades medias. Que cada medida responda a un problema del mapa."
    ],
    terminos: [["Densidad", "habitantes por kilómetro cuadrado."], ["Desierto demográfico", "zona con densidad muy baja, a menudo por debajo de 10."], ["Macrocefalia", "peso excesivo de una ciudad sobre su región."]],
    error: "Confundir color con círculo. Badajoz tiene bastante población, pero muy repartida: la densidad sale baja."
  },
  "md-2023-e-historia": {
    pista: "En la planta, busca el patio y la muralla. ¿Es una casa corriente o la de alguien importante?",
    pasos: [
      "Clasifica: fuente secundaria, estudio arqueológico con una planta de excavación. El examen cita a González-Tablas, 2008.",
      "Localiza: pueblos vettones, final de la Segunda Edad del Hierro, entre Ávila, Salamanca y Cáceres. El examen no nombra el yacimiento.",
      "Lee la planta: puerta y patio al norte, ocho estancias, sala central con hogar y muralla al sur. Los puntos marcan cerámica, metales y hueso.",
      "Explica la novedad: más de 250 m² y espacios separados por funciones, frente a la casa tradicional de adobe bajo un techo único, como en El Raso.",
      "Relaciona con la oppidización: poblados mayores, diferencias sociales y contactos con el sur y el Mediterráneo. Cierra con la llegada de Roma."
    ],
    terminos: [["Oppidum", "gran poblado fortificado, con funciones de centro."], ["Tapial", "muro de tierra apisonada dentro de un molde."], ["Verraco", "escultura de toro o cerdo propia de los vettones."]],
    error: "Quedarse en describir muros. El tamaño y el lugar de la casa hablan de poder y de desigualdad."
  },
  "md-2023-e-geografia": {
    pista: "La línea roja marca la media del año. Mira en qué meses la curva va por encima y piensa qué se está fundiendo.",
    pasos: [
      "Clasifica: hidrograma, gráfico de coeficientes mensuales de caudal, 1949-2005. Aclara que K es el caudal del mes dividido entre el medio anual.",
      "Describe: máximo en mayo (1,53) y junio (1,42); mínimo en septiembre (0,54). Las aguas suben desde febrero.",
      "Explica: la nieve retiene agua en invierno y la suelta en primavera. La lluvia sostiene el resto. Es un régimen nivopluvial.",
      "Interpreta: caudal medio de 26,58 m³/s y relativo de 19,10 l/s/km², abundante. Apunta a una cabecera de montaña."
    ],
    terminos: [["Módulo", "caudal medio anual."], ["Caudal relativo", "litros por segundo y kilómetro cuadrado de cuenca."], ["Estiaje", "nivel más bajo del río."]],
    error: "Leer K como metros cúbicos. Un valor de 1,53 significa un 53 % más que la media."
  },
  "md-2023-e-arte": {
    pista: "Olvida las fachadas planas. ¿A qué se parece visto desde lejos: a una caja o a un árbol?",
    pasos: [
      "Identifica: Torres Blancas, de Francisco Javier Sáenz de Oiza, Madrid, 1964-1969.",
      "Analiza la forma: cilindros agrupados que suben como un tronco, con balcones circulares y remate en discos.",
      "Analiza la técnica: el hormigón visto sostiene y da forma a la vez. No hay una estructura de pilares al uso.",
      "Relaciona: organicismo de Wright, ciudad en altura y brutalismo, en el Madrid del desarrollismo."
    ],
    terminos: [["Organicismo", "arquitectura inspirada en formas y crecimiento naturales."], ["Brutalismo", "uso del hormigón a la vista y de volúmenes rotundos."], ["Desarrollismo", "fuerte crecimiento económico y urbano de los años sesenta."]],
    error: "Fiarse del nombre. Es una sola torre y es gris: se proyectaron dos, y debían ser de hormigón blanco."
  },
  "md-2023-r-arte": {
    pista: "El color dominante te dice el tono. Ahora busca una línea recta: casi no hay, y eso también significa algo.",
    pasos: [
      "Identifica: _Metrópolis_, de George Grosz, 1916-1917, Museo Thyssen de Madrid.",
      "Analiza: rojo casi total, planos que se cruzan y perspectivas rotas. Toma la simultaneidad del futurismo y el cubismo.",
      "Describe la multitud: figuras que se atropellan, luces y tranvías. La ciudad es caos, no progreso.",
      "Contexto: Grosz ha pasado por el Ejército en la Primera Guerra Mundial. Está entre el expresionismo y dadá, antes de la nueva objetividad."
    ],
    terminos: [["Simultaneidad", "varios momentos o puntos de vista en una imagen."], ["Dadá", "movimiento que responde a la guerra con burla y absurdo."], ["Arte degenerado", "etiqueta con la que los nazis persiguieron el arte moderno."]],
    error: "Clasificarlo como futurista sin más. Usa sus recursos, pero para criticar la ciudad que los futuristas celebraban."
  },
  "md-2023-r-historia": {
    pista: "Hay un lapsus en el discurso que hace reaccionar a la sala. Quién es el duque nombrado por error te da el contexto.",
    pasos: [
      "Clasifica: discurso parlamentario de Prim, ministro de la Guerra, febrero de 1869, en las Cortes Constituyentes.",
      "Analiza: defensa de la unión entre los vencedores de septiembre y negativa rotunda a que vuelvan los Borbones.",
      "Contexto: Revolución de 1868, Isabel II en el exilio y Gobierno provisional de Serrano, duque de la Torre, con Topete y Prim.",
      "Consecuencias: Constitución de 1869, monarquía democrática, búsqueda de rey y asesinato de Prim en diciembre de 1870."
    ],
    terminos: [["Duque de Valencia", "Narváez, jefe de los moderados, muerto en abril de 1868."], ["La Gloriosa", "nombre de la revolución de septiembre de 1868."], ["Unionistas, progresistas y demócratas", "los tres grupos de la coalición."]],
    error: "Entender ese «jamás» como un rechazo a la monarquía. Prim era monárquico: rechaza a la dinastía."
  },
  "md-2023-r-geografia": {
    pista: "Traza una línea imaginaria desde Galicia hasta Almería. ¿Qué le pasa al color por el camino?",
    pasos: [
      "Clasifica: mapa de isoyetas con tintas de color, periodo 1981-2010. Fuente: AEMET e Instituto Geográfico Nacional.",
      "Localiza: norte por encima de 800 mm, interior entre 400 y 600 y sureste por debajo de 300. Busca las islas de lluvia en las montañas.",
      "Explica: borrascas del oeste, frenadas por el relieve; anticiclón de las Azores en verano; y sombra de lluvia en el sureste.",
      "Consecuencias: vegetación, caudales, regadío y reparto del agua. Señala que una media anual esconde la irregularidad."
    ],
    terminos: [["Isoyeta", "línea que une puntos con la misma precipitación."], ["Efecto foehn", "el aire se seca y calienta al bajar una montaña."], ["Efecto orográfico", "la montaña obliga al aire a subir y a descargar."]],
    error: "Decir «en Canarias llueve poco» sin más. Las laderas al norte, por el alisio, reciben mucho más que las del sur."
  },
  "md-2025-arte": {
    pista: "Seis hombres, pero ninguno manda. Mira las manos, los pies y la soga antes de buscar al protagonista.",
    pasos: [
      "Identifica: _Los burgueses de Calais_, de Rodin, encargo de 1884 terminado en 1889 e instalado en 1895.",
      "Explica la historia: en 1347, durante la guerra de los Cien Años, seis notables se ofrecen a morir para salvar la ciudad.",
      "Analiza: cada figura vive su miedo por separado. Pies y manos enormes, superficie rugosa y hueco en el centro del grupo.",
      "Valora: rompe el monumento heroico. Rodin quería ponerlo casi a ras de suelo, entre la gente."
    ],
    terminos: [["Modelado", "trabajo de la superficie, que aquí deja huella y sombras."], ["Non finito", "aspecto de obra sin acabar, buscado por el autor."], ["Fundición", "paso del modelo al bronce; por eso hay varios ejemplares."]],
    error: "Hablar de «el original» como pieza única. La ley francesa permite doce fundiciones, y están en varias ciudades."
  },
  "md-2025-historia": {
    pista: "El autor no pregunta si hay que desamortizar, sino cómo. Busca quién gana con cada una de las dos opciones.",
    pasos: [
      "Clasifica: escrito político y económico de Álvaro Flórez Estrada, 1836. Es un liberal que critica a otro liberal.",
      "Analiza la crítica: vender deprisa enriquece a los especuladores y perjudica a quien cultiva.",
      "Analiza la propuesta: arrendar en enfiteusis, repartir la renta entre los acreedores del Estado y ganar apoyos para el trono.",
      "Contexto y alcance: guerra carlista, deuda y decretos de Mendizábal. Se vendió, y el problema de la tierra siguió abierto."
    ],
    terminos: [["Dominio útil", "derecho a cultivar y disfrutar una tierra ajena."], ["Enfiteusis", "cesión muy larga a cambio de un canon."], ["Bienes nacionales", "propiedades que el Estado toma de la Iglesia para venderlas."]],
    error: "Tomarlo por un defensor de la Iglesia o del carlismo. Quiere atraer a los campesinos a la causa liberal."
  },
  "md-2025-geografia": {
    pista: "Lee el corte de izquierda a derecha. ¿Dónde están las fallas y a qué lado quedan las capas horizontales?",
    pasos: [
      "Clasifica: corte geológico esquemático, con la altura exagerada, de la sierra de Guadarrama a Arganda.",
      "Sierra: bloques de gneis y granito levantados, y el valle del Lozoya hundido entre fallas. Zócalo paleozoico roto en la orogenia alpina.",
      "Cuenca: relleno del Mioceno. Junto a la sierra, material grueso; más lejos, arcillas, yesos y, arriba, la caliza del páramo.",
      "Relaciona con el paisaje: berrocales, rampa, campiña y páramo. Añade usos: canteras, arcilla, yeso y embalses."
    ],
    terminos: [["Horst y _graben_", "bloque levantado y bloque hundido entre fallas."], ["Pedimento", "rampa suave al pie de una montaña."], ["Evaporitas", "sales y yesos que quedan al secarse el agua."]],
    error: "Decir que el granito es alpino. La roca es paleozoica; lo alpino es la fractura que la levantó."
  },
  "vc-2025-historia": {
    pista: "Un europeo critica a los europeos y da la palabra a los indígenas. ¿Los oyó, o los usa para hablar de los suyos?",
    pasos: [
      "Clasifica: ensayo de Montaigne, 1588. Fuente primaria para conocer las ideas europeas, no para la vida en América.",
      "Analiza: condena de la violencia por el comercio y parodia del requerimiento. Los indígenas responden con lógica y ganan.",
      "Contexto: Francia en guerras de religión y lectura de cronistas como López de Gómara, además de la polémica de Las Casas.",
      "Enfoque competencial: comparar con un texto de la época, distinguir hecho y opinión, y hablar del comercio justo de hoy."
    ],
    terminos: [["Requerimiento", "discurso que exigía obedecer al rey y a la Iglesia."], ["Relativismo", "idea de que cada cultura se juzga con criterios propios."], ["Leyenda negra", "imagen hostil de España difundida por sus rivales."]],
    error: "Creer que la respuesta de los indios es una cita real. Montaigne la toma de una crónica y la vuelve literatura."
  },
  "vc-2025-geografia": {
    pista: "Busca la barra negra antes que la de España. Todo se compara con ella.",
    pasos: [
      "Clasifica: gráfico de barras horizontales, ordenadas de mayor a menor y coloreadas por tramos: menores de 18 años en riesgo de pobreza o exclusión, 2023. Fuente: Eurostat.",
      "Lee: Rumanía 39 %, España 34,5 % y media de la Unión 24,8 %. En el otro extremo, Eslovenia, con 10,7 %.",
      "Explica: paro y empleo precario, precio de la vivienda y poco gasto en ayudas a familias. El orden no coincide con la riqueza del país.",
      "Enfoque competencial: buscar el dato de la Comunitat Valenciana, unirlo al ODS 1 y proponer medidas a su alcance."
    ],
    terminos: [["AROPE", "indicador que suma baja renta, carencia material y poco empleo en el hogar."], ["Umbral de pobreza", "60 % de la renta mediana del país."], ["Transmisión de la pobreza", "paso de la desventaja de padres a hijos."]],
    error: "Decir que un tercio de los niños pasa hambre. Es riesgo de pobreza relativa: se mide frente a la renta del propio país."
  },
  "vc-2025-arte": {
    pista: "Están sentados como dos reyes, pero son animales, peces y juguetes. Piensa en qué movimiento se monta así una figura.",
    pasos: [
      "Identifica: _Capricornio_, de Max Ernst, 1947-1948. Surrealismo, en su etapa de Arizona con Dorothea Tanning.",
      "Analiza: figura con cuernos y cetro, compañera con cola de sirena. Composición frontal y solemne, como un retrato real.",
      "Técnica: primero la hizo en cemento y hierro, con moldes de objetos cotidianos. Se fundió en bronce desde 1964.",
      "Interpreta: familia o pareja mítica, con ironía sobre el poder. Relaciónala con las estatuas de faraones sentados."
    ],
    terminos: [["Ensamblaje", "obra hecha uniendo objetos distintos."], ["Híbrido", "ser que mezcla partes de varias especies."], ["Automatismo", "crear sin control de la razón."]],
    error: "Dar una sola lectura como segura. En el surrealismo conviene proponer y justificar, no descifrar."
  },
  "an-2025-a-historia": {
    pista: "Mira la fecha: falta un mes para el golpe. Relee ahora la frase sobre los uniformes y las armas de la frontera.",
    pasos: [
      "Clasifica: discurso parlamentario de Dolores Ibárruri, 16 de junio de 1936. Fuente primaria, con sesgo de partido.",
      "Analiza: devuelve la acusación de desorden a las derechas y recuerda lo ocurrido entre 1933 y 1936.",
      "Contexto: Gobierno del Frente Popular, violencia en la calle y sesión en la que hablan también Gil-Robles y Calvo Sotelo.",
      "Alcance: Calvo Sotelo es asesinado el 13 de julio; el golpe empieza el 17. Úsalo para mostrar la rotura del diálogo."
    ],
    terminos: [["Bienio radical-cedista", "gobiernos de 1933 a 1935, con reformas frenadas."], ["_Diario de Sesiones_", "transcripción oficial de las Cortes."], ["CEDA", "gran partido de la derecha católica."]],
    error: "Atribuirle una amenaza de muerte a Calvo Sotelo. La frase que se suele citar no figura en el _Diario de Sesiones_."
  },
  "an-2025-b-historia": {
    pista: "Sigue una sola ruta con el dedo, ida y vuelta. No es la misma línea: ¿por qué vuelven más al norte?",
    pasos: [
      "Clasifica: mapa histórico actual, de flujos marítimos. Es una fuente secundaria.",
      "Describe el sistema: salida de Sevilla, escala en Canarias, Veracruz por un lado y Tierra Firme por otro. Se juntan en La Habana.",
      "Explica: monopolio de la Casa de la Contratación, flotas protegidas y vientos. Vuelta por el galeón de Manila en el Pacífico.",
      "Alcance: plata, precios, contrabando y tráfico de personas esclavizadas. El comercio pasa a Cádiz en 1717."
    ],
    terminos: [["Casa de la Contratación", "organismo que controlaba el comercio con América desde 1503."], ["Tierra Firme", "costa del norte de Sudamérica y Panamá."], ["Tornaviaje", "ruta de vuelta de Filipinas a América, hallada en 1565."]],
    error: "Hablar solo de mercancías. El mapa incluye la trata, y omitirla sería dejar fuera a millones de personas."
  },
  "an-2025-a-geografia": {
    pista: "El rojo y el verde son montañas; el amarillo, no. Mira qué hay entre las dos cordilleras.",
    pasos: [
      "Clasifica: mapa de unidades de relieve y litología del sureste peninsular.",
      "Describe: Subbética caliza al norte, Penibética silícea al sur con el Mulhacén, y entre ambas una cadena de hoyas.",
      "Explica: choque de las placas africana e ibérica en la orogenia alpina. Las depresiones se rellenan de arcillas y otros sedimentos.",
      "Relaciona: karst en Cazorla, vegas de regadío en Granada, aridez y cárcavas en Tabernas y riesgo sísmico."
    ],
    terminos: [["Surco intrabético", "serie de depresiones entre las dos cordilleras."], ["Manto de corrimiento", "capa de roca desplazada sobre otra."], ["Hoya", "depresión rodeada de montañas."]],
    error: "Meter Sierra Morena en las Béticas. Es el borde del macizo hercínico, mucho más antiguo."
  },
  "an-2025-b-geografia": {
    pista: "Empieza por los puntos más grandes y no por las manchas. ¿Dónde están más juntas las ciudades?",
    pasos: [
      "Clasifica: mapa temático de símbolos por tamaño de ciudad y áreas de color para los grandes ejes.",
      "Localiza: cuadrilátero central entre París, Milán, Múnich y Hamburgo; arcos atlántico y mediterráneo; ejes emergentes al este.",
      "Explica: industrialización temprana, ríos navegables, puertos y sedes de decisión. Al este pesa la historia del siglo XX.",
      "Sitúa a España: Madrid y Barcelona, conectadas pero en los bordes. Cierra con la cohesión territorial."
    ],
    terminos: [["Sistema urbano", "ciudades unidas por flujos y ordenadas por su peso."], ["Rango-tamaño", "relación entre el puesto de una ciudad y su población."], ["Policentrismo", "varios centros en lugar de uno solo."]],
    error: "Olvidar la fecha del mapa. El Reino Unido aparece en gris: Londres sigue siendo clave, aunque esté fuera de la Unión."
  },
  "an-2025-a-arte": {
    pista: "La torre no parece de la misma época que el pórtico. Piensa qué edificio pudo haber antes en ese solar.",
    pasos: [
      "Identifica: San Lorenzo, en Córdoba, una de las iglesias levantadas tras la conquista cristiana de 1236.",
      "Analiza la fachada: pórtico de tres arcos y gran rosetón, algo poco común en Córdoba.",
      "Analiza el conjunto: tres naves, madera en la cubierta y ábside con nervios. Mezcla gótico y tradición andalusí.",
      "Interpreta: la torre aprovecha el alminar y se rehace en el XVI. El edificio cuenta el cambio de poder en el barrio."
    ],
    terminos: [["Mudéjar", "arte cristiano con técnicas y formas islámicas."], ["Alminar", "torre de la mezquita."], ["Iglesia fernandina", "parroquia fundada en Córdoba tras Fernando III."]],
    error: "Atribuir toda la iglesia al siglo XIII. Distingue la fundación, la obra medieval y la torre renacentista."
  },
  "an-2025-b-arte": {
    pista: "No hay ninguna persona ni ninguna ventana pintada. Imagina las cuatro paredes así y piensa dónde estarías.",
    pasos: [
      "Identifica: jardín de la villa de Livia, en Prima Porta, hacia 30-20 a. C. Pintura al fresco del segundo estilo.",
      "Analiza: valla baja delante, árboles y pájaros detrás, y fondo azul que se difumina. Crea profundidad sin líneas.",
      "Señala lo imposible: florecen a la vez plantas de estaciones distintas. Es un jardín ideal.",
      "Interpreta: sala semienterrada y fresca, y abundancia ligada a la paz de Augusto. Compárala con el Ara Pacis."
    ],
    terminos: [["Segundo estilo", "pintura romana que abre la pared con espacios fingidos."], ["Perspectiva aérea", "lo lejano se ve más borroso y azulado."], ["Triclinio", "comedor romano; pudo ser el uso de la sala."]],
    error: "Situarla en Pompeya. Procede de Roma, y se conserva en el Palazzo Massimo."
  },
  "an-2023-a-historia": {
    pista: "Los castillos no están repartidos al azar. Únelos con una línea y pregunta qué hay al otro lado.",
    pasos: [
      "Clasifica: mapa histórico de castillos con un recuadro ampliado. Combina una base antigua con información añadida.",
      "Localiza: sierra norte de Huelva y Sevilla, en la raya con Portugal. Cita Aracena, Cortegana o Santa Olalla.",
      "Explica: tierra del concejo de Sevilla que hay que defender. Alcañices (1297) fija la frontera, pero sigue habiendo tensión.",
      "Interpreta: los castillos vigilan caminos, atraen pobladores y marcan jurisdicción. Cierra con su valor patrimonial."
    ],
    terminos: [["Banda Gallega", "franja de defensa del noroeste del reino de Sevilla."], ["Raya", "nombre de la frontera entre España y Portugal."], ["Alfoz", "territorio que depende de una villa o ciudad."]],
    error: "Pensar solo en la frontera con los musulmanes. Aquí la amenaza principal es otro reino cristiano."
  },
  "an-2023-b-historia": {
    pista: "El orador no nombra a España, pero en Madrid se dieron por aludidos. Mira qué pasó tres días antes del discurso.",
    pasos: [
      "Clasifica: discurso político de lord Salisbury, primer ministro británico, 4 de mayo de 1898, publicado en _The Times_.",
      "Analiza: divide las naciones en vivas y moribundas, y da por natural que las primeras ocupen el territorio de las segundas.",
      "Contexto: derrota española en Cavite el 1 de mayo, reparto de China y de África, y rivalidad entre potencias.",
      "Alcance: darwinismo social al servicio del imperio. Anuncia los choques que llevan a 1914; en España alimenta el regeneracionismo."
    ],
    terminos: [["Darwinismo social", "aplicar la lucha por la vida a los pueblos."], ["Imperialismo", "dominio de unos países sobre otros, formal o económico."], ["Desastre del 98", "pérdida de Cuba, Puerto Rico y Filipinas."]],
    error: "Dar por hecho que solo hablaba de España. Pensaba también en China, el Imperio otomano y otros Estados."
  },
  "an-2023-a-geografia": {
    pista: "Mira las lomas: están cortadas por surcos muy juntos. ¿Qué tiene que pasar para que el agua haga eso si casi no llueve?",
    pasos: [
      "Clasifica: fotografía aérea oblicua. Advierte que el examen no indica el lugar.",
      "Describe: pueblo blanco al pie de las lomas, cárcavas, casi sin plantas y algún cultivo en el fondo.",
      "Explica: roca blanda, lluvias escasas pero violentas y suelo sin protección. Es el dominio árido del sureste.",
      "Interpreta: uso del agua, abandono, cine y turismo, y energía solar. Relaciónalo con la desertificación."
    ],
    terminos: [["Cárcava", "surco profundo que abre el agua en material blando."], ["Badlands", "terreno de cárcavas, malo para cultivar."], ["Rambla", "cauce seco que solo lleva agua cuando llueve fuerte."]],
    error: "Llamarlo desierto creado por el hombre. La aridez es natural; la acción humana puede agravar la erosión."
  },
  "an-2023-b-geografia": {
    pista: "Fíjate en lo que no está: ¿cuántas ciudades del sur y del este de Europa aparecen?",
    pasos: [
      "Clasifica: mapa de localización de las ciudades premiadas por la Comisión Europea, con su año.",
      "Describe: Estocolmo abre la lista en 2010. Dominan el norte y el oeste; Vitoria-Gasteiz lo logró en 2012 y Lisboa en 2020.",
      "Explica: qué se valora: aire, ruido, agua, residuos, zonas verdes y movilidad. Vitoria destaca por su anillo verde.",
      "Valora: es un estímulo, pero mide a quien se presenta. Discute el desequilibrio y el riesgo de lavado verde."
    ],
    terminos: [["Ciudad sostenible", "la que cubre sus necesidades sin agotar recursos."], ["Anillo verde", "cinturón de parques alrededor de una ciudad."], ["ODS 11", "ciudades y comunidades sostenibles."]],
    error: "Entender que son las ciudades más limpias de Europa. Son las que ganaron un concurso."
  },
  "an-2023-a-arte": {
    pista: "El tamaño importa: es un grupo pequeño, hecho para verse de cerca. Piensa en una casa o un oratorio, no en un paso.",
    pasos: [
      "Identifica: _Los desposorios místicos de santa Catalina_, de Luisa Roldán, la Roldana. Hispanic Society, Nueva York.",
      "Analiza: barro policromado, composición en torno a la Virgen y el Niño, gestos dulces y detalle en telas y rostros.",
      "Contexto: barroco andaluz. Aprende en el taller de su padre, Pedro Roldán, y llega a escultora de cámara de Carlos II.",
      "Valora: devoción privada y tránsito hacia el gusto rococó. Señala la dificultad de ser mujer y artista reconocida."
    ],
    terminos: [["Terracota", "barro cocido."], ["Desposorios místicos", "unión simbólica de una santa con Cristo."], ["Escultora de cámara", "cargo al servicio del rey."]],
    error: "Compararla solo con la imaginería dramática castellana. Aquí mandan la ternura y lo cercano."
  },
  "an-2023-b-arte": {
    pista: "Un retrato oficial suele favorecer. Este no lo intenta: pregúntate qué quiere mostrar en su lugar.",
    pasos: [
      "Identifica: Isabel II, de Lucian Freud, 2000-2001. Royal Collection.",
      "Analiza: formato muy pequeño, rostro que llena el lienzo, pasta espesa y tonos de carne sin suavizar.",
      "Relaciona: Escuela de Londres, con Bacon y Auerbach. Freud pinta del natural en muchas sesiones; la diadema se añadió después.",
      "Interpreta: el símbolo (corona) sobre un cuerpo que envejece. Compáralo con el retrato real de Velázquez o de Goya."
    ],
    terminos: [["Empaste", "pintura aplicada en capa gruesa."], ["Escuela de Londres", "grupo de pintores figurativos de posguerra."], ["Retrato de Estado", "el que representa el cargo antes que a la persona."]],
    error: "Tomarlo por una burla. Freud trata a la reina como a cualquier otro modelo, y ahí está la novedad."
  },
  "ex-2025-a-geografia": {
    pista: "Dos actividades comparten el mismo suelo. ¿Qué gana cada una con la otra, y quién puede salir perdiendo?",
    pasos: [
      "Clasifica: fotografía de paisaje agrario reciente. El examen no da lugar ni fecha.",
      "Describe: hileras de paneles orientadas al sol, pasto debajo y un rebaño de ovejas.",
      "Explica: mucha insolación, terreno llano y baja densidad, como en Extremadura. El ganado controla la hierba y aprovecha la sombra.",
      "Aplicación didáctica: debate por papeles entre ganadera, empresa, vecinos y ecologistas. Úsalo para el conflicto por el uso del suelo."
    ],
    terminos: [["Agrovoltaica", "uso agrario y solar del mismo terreno."], ["Transición energética", "paso de combustibles fósiles a renovables."], ["Externalidad", "efecto que recae en quien no toma la decisión."]],
    error: "Presentarlo como solución perfecta. Depende del tamaño, del suelo elegido y de quién recibe la renta."
  },
  "ex-2025-a-arte": {
    pista: "No es una escultura con un pedestal: hay que entrar en ella. ¿Qué cambia cuando la obra es toda la sala?",
    pasos: [
      "Identifica: _El fin de Parzival_, de Wolf Vostell, 1988, a partir de una idea de Dalí. Museo Vostell Malpartida.",
      "Analiza: motocicletas colgadas en filas en una nave de un antiguo lavadero de lanas. Objetos industriales en un edificio tradicional.",
      "Relaciona: Fluxus y happening. El objeto ya hecho se vuelve signo, y el espectador forma parte de la obra.",
      "Aplicación didáctica: visitar el museo, reconstruir con objetos del aula y hablar de arte y vida rural en Extremadura."
    ],
    terminos: [["Instalación", "obra que ocupa y transforma un espacio."], ["Fluxus", "movimiento de los sesenta que mezcla arte, música y vida."], ["Ready-made", "objeto común presentado como arte."]],
    error: "Dejarlo en «cualquiera puede colgar motos». Explica la elección del objeto, del lugar y de la referencia a Wagner."
  },
  "ex-2025-a-historia": {
    pista: "El texto prohíbe muchas cosas. Cada prohibición te dice qué se estaba haciendo.",
    pasos: [
      "Clasifica: texto legal, Leyes Nuevas, promulgadas por Carlos V en Barcelona el 20 de noviembre de 1542.",
      "Analiza: prohíbe esclavizar indígenas, ordena liberar a los que lo estén sin título y limita la carga y la pesca de perlas.",
      "Contexto: caída de la población y denuncias de Las Casas. La Corona teme también el poder de los encomenderos.",
      "Alcance: rebelión de Gonzalo Pizarro en Perú y marcha atrás parcial en 1545. Llévalo al aula comparando ley y realidad."
    ],
    terminos: [["Naboría", "indígena al servicio personal de un español."], ["Audiencia", "tribunal superior, con funciones de gobierno en América."], ["Encomendero", "español que recibía tributo o trabajo de un grupo de indígenas."]],
    error: "Concluir que se acabó la esclavitud. La ley protege a los indígenas; la esclavitud africana siguió creciendo."
  },
  "ex-2025-b-geografia": {
    pista: "Sin leyenda, empieza por lo seguro: el color que solo está en Canarias. Después, el que cubre Galicia y Extremadura.",
    pasos: [
      "Identifica el tema razonando: verde, silíceo; rojo, calizo; amarillo, arcilloso; azul, volcánico.",
      "Describe la forma: el oeste silíceo, la Z invertida de la caliza y las cuencas de los grandes ríos en arcilla.",
      "Explica la historia: zócalo antiguo, sedimentos marinos plegados, relleno terciario y volcanes.",
      "Aplicación didáctica: dar el mapa sin leyenda y que la clase la deduzca con fotos y muestras de roca."
    ],
    terminos: [["Litología", "tipo de roca que forma un territorio."], ["Berrocal", "conjunto de bloques redondeados de granito."], ["Campiña", "llanura ondulada sobre arcillas."]],
    error: "Tomarlo por un mapa de climas o de vegetación. El límite sigue las rocas, no la lluvia."
  },
  "ex-2025-b-arte": {
    pista: "Mira la cabecera: las tres capillas no se tocan entre sí. Eso ya reduce mucho las opciones.",
    pasos: [
      "Identifica: Santa Lucía del Trampal, en Alcuéscar, Cáceres. Es una planta, no un alzado.",
      "Analiza: tres capillas rectangulares separadas, crucero ancho y paso estrecho hacia la nave. Espacio dividido para la liturgia.",
      "Expón el debate: visigoda del VII o mozárabe de los siglos VIII-IX. Da los argumentos y no cierres en falso.",
      "Aplicación didáctica: visita, maqueta de la planta y ejercicio sobre cómo cambia el saber histórico."
    ],
    terminos: [["Arco de herradura", "el que supera el semicírculo."], ["Iconostasis", "separación entre los fieles y el altar."], ["Mozárabe", "cristiano que vive bajo dominio musulmán."]],
    error: "Dar una fecha única como segura. La discusión sobre la cronología es parte de lo que se comenta."
  },
  "ex-2025-b-historia": {
    pista: "Es fácil pensar en el 23-F. Mira bien: ¿hay alguna señal de asalto o solo un hombre sentado entre asientos vacíos?",
    pasos: [
      "Clasifica: fotografía de prensa, fuente primaria. Marisa Flórez, _El País_. Congreso de los Diputados, 25 de septiembre de 1979.",
      "Describe: Suárez en un extremo y el banco azul vacío ocupa casi toda la imagen. El encuadre convierte un instante en una idea: la soledad.",
      "Sitúa: Suárez gobierna sin mayoría absoluta tras las elecciones de marzo de 1979. Esos días se debate el programa económico, con crisis del petróleo, paro y terrorismo de ETA.",
      "Alcance: la división de UCD, la moción de censura de mayo de 1980 y su dimisión en enero de 1981 hicieron de la foto un símbolo. En el aula, sirve para trabajar fecha, autor y encuadre."
    ],
    terminos: [["Banco azul", "asientos del Gobierno en el Congreso."], ["UCD", "Unión de Centro Democrático, el partido de Suárez."], ["Moción de censura", "votación con la que el Congreso puede retirar la confianza al Gobierno."]],
    error: "Fecharla el 23 de febrero de 1981. También es un error leer en ella la dimisión: faltaban dieciséis meses."
  },
  "ex-2023-a-geografia": {
    pista: "Pon un dedo en Madrid. ¿Cuántas líneas importantes no pasan por ahí?",
    pasos: [
      "Clasifica: mapa de red de transporte, de Adif. Líneas por tipo de vía y ancho.",
      "Describe: red radial de alta velocidad, red convencional más densa y ancho métrico en la cornisa cantábrica.",
      "Explica: trazado del XIX centrado en Madrid, relieve que encarece las obras y ancho ibérico distinto del europeo.",
      "Interpreta: acerca grandes ciudades y deja huecos en el oeste, como Extremadura. Cierra con el corredor Mediterráneo y las mercancías."
    ],
    terminos: [["Ancho ibérico", "1 668 mm entre raíles; el internacional mide 1 435."], ["Red radial", "líneas que salen de un centro."], ["Efecto túnel", "la vía rápida cruza un territorio sin darle servicio."]],
    error: "Valorar la red solo por los kilómetros de alta velocidad. Las cercanías mueven a muchos más viajeros."
  },
  "ex-2023-a-arte": {
    pista: "Parece un castillo y es una iglesia. Mira los materiales y el dibujo de la fachada entre las torres.",
    pasos: [
      "Identifica: monasterio de Guadalupe, Cáceres, siglos XIV y XV, con añadidos posteriores.",
      "Analiza la fachada: tracería gótica en yeso y ladrillo, muy menuda, entre dos torres almenadas.",
      "Añade el interior: claustro mudéjar con templete, y pinturas de Zurbarán en la sacristía.",
      "Contexto: santuario protegido por Alfonso XI y monasterio jerónimo desde 1389. Une peregrinación, Corona y América."
    ],
    terminos: [["Tracería", "dibujo calado de piedra o yeso."], ["Templete", "pequeña construcción en el centro del claustro."], ["Jerónimos", "orden religiosa muy ligada a los reyes de Castilla."]],
    error: "Llamarlo solo gótico. El ladrillo, el yeso y el claustro piden hablar de mudéjar."
  },
  "ex-2023-a-historia": {
    pista: "No son artículos, sino disposiciones adicionales. ¿Qué territorios se nombran y qué se les reconoce?",
    pasos: [
      "Clasifica: texto jurídico, Constitución española de 1978. Fuente primaria, de autor colectivo.",
      "Resume por orden: derechos históricos forales, mayoría de edad y derecho foral, régimen canario y audiencias territoriales.",
      "Contexto: Transición, consenso y Estado de las autonomías. El PNV se abstuvo en el referéndum pese a la primera disposición.",
      "Alcance: base del concierto vasco y del convenio navarro. En el aula sirve para ver qué se pactó y qué quedó abierto."
    ],
    terminos: [["Derechos históricos", "régimen foral anterior que la Constitución ampara y actualiza."], ["Concierto económico", "sistema por el que el País Vasco recauda sus impuestos."], ["REF", "régimen económico y fiscal de Canarias."]],
    error: "Comentar toda la Constitución. Céntrate en estas cuatro disposiciones y en lo que revelan."
  },
  "ex-2023-b-geografia": {
    pista: "Compara solo la barra de abajo en las dos pirámides. Después, la de arriba. Ya tienes medio comentario.",
    pasos: [
      "Clasifica: dos pirámides de población, es decir, dobles histogramas de barras horizontales. España, 1950 y 2022, con porcentajes por sexo y grupos de cinco años.",
      "1950: 28 millones, base ancha con muescas en los nacidos entre 1936 y 1945. Son la guerra y la posguerra.",
      "2022: 47,5 millones, base de un 2 % por sexo y ensanche entre 40 y 59 años. Más mujeres arriba.",
      "Explica: transición demográfica, _baby boom_, caída de la fecundidad e inmigración. Cierra con cuidados, pensiones y despoblación."
    ],
    terminos: [["Transición demográfica", "paso de natalidad y mortalidad altas a bajas."], ["Generación hueca", "la que tiene menos nacidos de lo esperado."], ["Sobremortalidad masculina", "los hombres mueren antes que las mujeres."]],
    error: "Explicarlo todo por la guerra. El envejecimiento de 2022 viene de la baja fecundidad y de vivir más."
  },
  "ex-2023-b-arte": {
    pista: "Un arco normal se cruza de frente. Este se puede cruzar en dos direcciones: ¿qué había debajo?",
    pasos: [
      "Identifica: arco cuadrifronte de Cáparra, Cáceres, finales del siglo I. Granito, época flavia.",
      "Analiza: cuatro pilares, cuatro arcos y bóveda de arista. Pedestales para estatuas que se han perdido.",
      "Sitúa: cruce del cardo y el decumano, en la Vía de la Plata. Marca el centro de la ciudad.",
      "Interpreta: lo paga un particular, Marco Fidio Macro. Es memoria de familia y signo de romanización."
    ],
    terminos: [["Tetrapylon", "monumento de cuatro frentes abiertos."], ["Cardo y decumano", "las dos calles principales de una ciudad romana."], ["Evergetismo", "ricos que pagan obras públicas a cambio de prestigio."]],
    error: "Llamarlo arco de triunfo. No celebra una victoria militar."
  },
  "ex-2023-b-historia": {
    pista: "Empiezan suplicando muy humildemente. Ahora subraya lo que piden: ¿es humilde?",
    pasos: [
      "Clasifica: cuaderno de quejas del tercer estado de Valençay, 1789. Fuente primaria y colectiva.",
      "Analiza: suprimir impuestos y crear uno para todos, pagar bien a los curas y nacionalizar los bienes de los monjes.",
      "Contexto: crisis de la hacienda, malas cosechas y convocatoria de los Estados Generales por Luis XVI.",
      "Alcance: anuncia medidas reales, como la abolición de privilegios en agosto y la nacionalización de los bienes del clero en noviembre."
    ],
    terminos: [["Talla", "impuesto directo del que se libraban los privilegiados."], ["Vigésimo", "impuesto de la vigésima parte de la renta, un 5 %; los privilegiados lo esquivaban."], ["Tercer estado", "todos los que no eran nobles ni clérigos."]],
    error: "Ver aquí un texto republicano. Se dirigen al rey con respeto y confían en él."
  },
  "ex-2021-a-historia": {
    pista: "El orador avisa de un peligro, pero también propone algo. Busca al final qué tierras quiere repartir y a quién.",
    pasos: [
      "Clasifica: discurso parlamentario con una propuesta de ley, Cortes de 1869. Di que el examen no da autor.",
      "Analiza: la revolución ha traído libertades, pero no tierra. El miedo a la «cuestión social» empuja a actuar.",
      "Explica la propuesta: repartir bienes de propios, baldíos y comunes a censo, no regalarlos, entre vecinos necesitados.",
      "Contexto y alcance: desamortización de Madoz de 1855, jornaleros sin tierra y ocupaciones. Enlaza con el anarquismo andaluz y la reforma agraria de 1932."
    ],
    terminos: [["Bienes de propios", "tierras del municipio que daban renta."], ["Dehesa boyal", "pasto comunal para el ganado de labor."], ["Censo reservativo", "se entrega la tierra a cambio de una pensión anual."]],
    error: "Tomarlo por socialista. Quiere crear pequeños propietarios para evitar la revolución."
  },
  "ex-2021-a-geografia": {
    pista: "Antes de mirar la lluvia, busca el mes más frío. Te dice en qué mitad del mundo estás.",
    pasos: [
      "Calcula y da los datos: media de 18,2 °C, amplitud de 14 °C y 1 224 mm al año.",
      "Interpreta: mínimo en julio, hemisferio sur. Ningún mes seco; llueve más de octubre a abril.",
      "Clasifica: subtropical húmedo, Cfa. Fachada oriental de un continente, abierta a aire cálido y húmedo del océano.",
      "Localiza con prudencia: compatible con Buenos Aires y la región del Plata. Une con la pradera pampeana, la soja y el ganado."
    ],
    terminos: [["Cfa", "templado, sin estación seca y con verano cálido."], ["Amplitud térmica", "diferencia entre el mes más cálido y el más frío."], ["Clima chino", "otro nombre del subtropical húmedo."]],
    error: "Llamarlo mediterráneo. En ese clima el verano es seco, y aquí es la época más lluviosa."
  },
  "ex-2021-a-arte": {
    pista: "Nada indica que sea una santa: ni halo grande ni ángeles. Mira las flores y el gesto de la mano.",
    pasos: [
      "Identifica: _La Virgen niña dormida_, de Zurbarán, hacia 1655. Catedral de Jerez.",
      "Analiza: figura grande sobre fondo oscuro, rojo y azul intensos, silla baja y mesa con flores. Quietud total.",
      "Símbolos: rosa, azucena y clavel; el rojo puede anunciar la Pasión. El libro alude a la oración.",
      "Contexto: Sevilla, devoción a la infancia de María y etapa final del pintor, más suave, cuando triunfa Murillo."
    ],
    terminos: [["Naturalismo", "representar personas y objetos como se ven."], ["Contrarreforma", "impulso católico tras Trento, que usa imágenes cercanas."], ["Bodegón a lo divino", "objetos corrientes con sentido religioso."]],
    error: "Quedarse en la ternura. La escena cotidiana es un medio para la devoción."
  },
  "ex-2021-b-historia": {
    pista: "El orador dimite de un Estado que está a punto de no existir. ¿Quién decidió eso, según él, y sin consultar a quién?",
    pasos: [
      "Clasifica: discurso televisado de Gorbachov, 25 de diciembre de 1991. Fuente primaria, con tono de balance.",
      "Analiza: rechaza la ruptura de la Unión, justifica las reformas y culpa al autoritarismo burocrático y a los armamentos.",
      "Contexto: perestroika, golpe fallido de agosto de 1991, acuerdos de Belavezha y reunión de Alma Ata.",
      "Alcance: fin de la URSS y de la Guerra Fría. Rusia ocupa su sitio, con Yeltsin."
    ],
    terminos: [["Perestroika", "reforma económica y política desde 1985."], ["Glasnost", "transparencia y mayor libertad de expresión."], ["CEI", "Comunidad de Estados Independientes."]],
    error: "Aceptar sin más su autorretrato. Compara con quienes lo culpan del hundimiento o de quedarse corto."
  },
  "ex-2021-b-geografia": {
    pista: "El año empieza en octubre. Localiza los dos momentos en que la línea sube: no tienen la misma causa.",
    pasos: [
      "Clasifica: tabla y gráfico de caudales por año hidrológico, con caudal en m³/s y coeficiente mensual.",
      "Describe: gran pico en marzo (224 m³/s), otro menor en junio (131) y mínimo en agosto (36).",
      "Explica: lluvias al final del invierno y fusión de nieve al final de la primavera. Estiaje por calor y sequía.",
      "Interpreta: módulo de 91,58 m³/s y caudal relativo de 9,52. Río medio, irregular; di que no se indica cuál es."
    ],
    terminos: [["Año hidrológico", "de octubre a septiembre."], ["Irregularidad", "relación entre el mes con más y con menos caudal; aquí, unas seis veces."], ["Régimen pluvionival", "manda la lluvia, con ayuda de la nieve."]],
    error: "Atribuir el pico de marzo solo a la nieve. Si fuera nival, el máximo estaría en mayo o junio."
  },
  "ex-2021-b-arte": {
    pista: "¿De dónde viene la luz y quién queda en la sombra? Fíjate luego en los pies del hombre que está de pie.",
    pasos: [
      "Identifica: _Escena de prisión_, de Goya, hacia 1808-1812. Óleo sobre tabla, 31 x 40 cm. Monasterio de Guadalupe, Cáceres.",
      "Analiza: tres presos. Uno de pie con manta y grilletes; otro sentado, con las manos atadas; el tercero, tumbado. Fondo oscuro, tonos pardos y pincelada suelta.",
      "Relaciona: años de la guerra de la Independencia y de _Los desastres de la guerra_. Goya trató las cárceles en otros cuadros y grabados.",
      "Interpreta: crítica ilustrada al castigo cruel, en línea con Beccaria. Los presos no actúan: esperan. Esa quietud es la denuncia."
    ],
    terminos: [["Grillete", "hierro que sujeta los pies del preso."], ["Claroscuro", "juego de luces y sombras."], ["Beccaria", "autor de De los delitos y las penas (1764), contra la tortura y los castigos desmedidos."]],
    error: "Buscar una historia concreta detrás de los personajes. No tienen nombre, y por eso representan a cualquier preso."
  },
  "ex-2021-c-historia": {
    pista: "Subraya los adjetivos: beneméritos, honrados, heroico. Al otro lado, delincuentes. ¿A quién quiere convencer y de qué?",
    pasos: [
      "Clasifica: alocución de propaganda de Franco a la Guardia Civil, verano de 1936. Fuente primaria, muy sesgada.",
      "Analiza el lenguaje: elogio al cuerpo, memoria del desorden y presentación del golpe como «alzamiento» justo.",
      "Contexto: golpe de julio fallido en parte. La Guardia Civil se dividió: en Barcelona, por ejemplo, ayudó a la República.",
      "Alcance: construcción del relato de los vencedores. Contrasta con otras fuentes sobre la represión."
    ],
    terminos: [["Alocución", "discurso breve a un grupo, a menudo militar."], ["Benemérita", "nombre tradicional de la Guardia Civil."], ["Alzamiento", "término de los sublevados para nombrar el golpe."]],
    error: "Copiar su vocabulario en tu comentario. Escribe «golpe» o «sublevación» y deja «alzamiento» entre comillas."
  },
  "ex-2021-c-geografia": {
    pista: "Mira la carretera y el río: van juntos y casi rectos. ¿Qué puede obligar a un río a ir tan derecho?",
    pasos: [
      "Clasifica: fragmento de mapa topográfico nacional. Señala que no aparece la escala en el recorte.",
      "Relieve: curvas muy juntas en las laderas y abiertas en el fondo. Valle encajado con vega estrecha.",
      "Explica: el río aprovecha la falla de Plasencia. Roca granítica y laderas con terrazas de cultivo.",
      "Ocupación: N-110, campings, ruinas y la ciudad al suroeste. Añade cerezos, turismo y riesgo de incendios."
    ],
    terminos: [["Curva de nivel", "línea que une puntos de igual altitud."], ["Equidistancia", "diferencia de altitud entre dos curvas seguidas."], ["Valle de fractura", "el que sigue una falla."]],
    error: "Describir símbolos uno a uno. Úsalos para explicar cómo el relieve ordena la vida del valle."
  },
  "ex-2021-c-arte": {
    pista: "A la enferma la cuidan dos personas, una a cada lado. El título del cuadro está en esa simetría.",
    pasos: [
      "Identifica: _Ciencia y caridad_, de Picasso, 1897. Lo pintó con quince años. Museu Picasso de Barcelona.",
      "Analiza: composición clásica, colores apagados y cama en diagonal. El médico es un retrato de su padre.",
      "Contexto: realismo social, pintura de salón y formación académica. Ganó una mención en Madrid.",
      "Valora: demuestra que dominaba la norma antes de romperla. Diez años después pinta Las señoritas de Aviñón."
    ],
    terminos: [["Realismo social", "pintura de la vida y los problemas de la gente humilde."], ["Academicismo", "respeto a las reglas de la enseñanza oficial."], ["Alegoría", "figuras que representan ideas."]],
    error: "Buscar rasgos cubistas. Aquí no los hay, y decirlo es parte del comentario."
  },
  "pv-2023": {
    pista: "El texto nombra ríos en orden. Síguelos en un mapa y tendrás la ruta; la planta es su final.",
    pasos: [
      "Zona: del Ebro a León, por la cuenca del Duero. Afluentes que bajan del norte, llanura cerealista y clima de interior.",
      "Texto: guía de peregrinos del siglo XII, dentro del Códice Calixtino. Información práctica, con prejuicios sobre lugares y gentes.",
      "Imagen: planta de la catedral de Santiago, cruz latina, girola y capillas. Pensada para que circulen los peregrinos.",
      "Contexto común y aula: Alfonso VI, Cluny y reliquias. En 2.º de ESO, seguir el camino con mapa, texto y planta."
    ],
    terminos: [["Girola", "pasillo que rodea el altar mayor."], ["Iglesia de peregrinación", "tipo románico con girola y tribuna."], ["Códice Calixtino", "manuscrito dedicado al culto de Santiago."]],
    error: "Parafrasear el texto. El enunciado lo prohíbe: pide clasificarlo y analizarlo."
  },
  "pv-2021-arte": {
    pista: "La forma alargada y el tema te recordarán a otro cuadro muy famoso. ¿Qué ha cambiado en el color?",
    pasos: [
      "Identifica: _Homenaje al Gernika de Picasso_, de José Luis Zumeta, 1999. Busca la firma abajo a la derecha.",
      "Analiza: formato mural, figuras rotas, fuego y animales. Color intenso y pincelada agresiva, frente al gris de Picasso.",
      "Relaciona: bombardeo del 26 de abril de 1937, expresionismo y arte vasco de la segunda mitad del siglo XX.",
      "Interpreta: no copia, responde. Actualiza la denuncia y la hace local."
    ],
    terminos: [["Apropiación", "tomar una obra anterior para crear otra."], ["Escuela vasca", "renovación artística de los años sesenta, con grupos como Gaur."], ["Expresividad", "fuerza emocional del color y el trazo."]],
    error: "Comentar el _Guernica_ en lugar de este cuadro. Úsalo como referencia, no como tema."
  },
  "pv-2021-geografia": {
    pista: "El gráfico no muestra cuánta población extranjera hay, sino cuánto cambia cada año. Relee el título.",
    pasos: [
      "Clasifica: gráfico de líneas con marcadores y etiquetas de valor, en cifras absolutas, 1998-2021. Dato de crecimiento interanual.",
      "Divide en etapas: subida hasta 2008 (20 288), caída, saldos negativos en 2013 y 2014, recuperación y desplome en 2021 (4 777).",
      "Explica: empleo en la construcción y los servicios, crisis de 2008, recuperación y cierre de fronteras por la pandemia.",
      "Interpreta: la inmigración compensa el saldo natural negativo de Euskadi. Cierra con convivencia, vivienda y empleo."
    ],
    terminos: [["Saldo migratorio", "entradas menos salidas."], ["Crecimiento interanual", "diferencia con el año anterior."], ["Origen extranjero", "nacidos fuera, aunque ya tengan la nacionalidad."]],
    error: "Decir que en 2009 bajó la población extranjera. Siguió creciendo, 17 153 personas, pero menos que en 2008."
  },
  "pv-2021-historia": {
    pista: "El autor dice que lleva muchos años pidiendo lo mismo. ¿Qué dos «tiranías» denuncia?",
    pasos: [
      "Clasifica: memorial de Bartolomé de las Casas al Consejo de Indias, hacia 1562-1563, al final de su vida.",
      "Analiza: denuncia la conquista y la encomienda. Salva a los reyes y culpa a quienes no cumplen las leyes.",
      "Contexto: Leyes Nuevas de 1542, Junta de Valladolid de 1550-1551 y presión para hacer perpetuas las encomiendas.",
      "Alcance: influye en la idea de derechos de los pueblos y se usa en la leyenda negra. Distingue su obra de ese uso."
    ],
    terminos: [["Consejo de Indias", "órgano que asesoraba al rey sobre América."], ["Repartimiento", "asignación de indígenas para trabajar."], ["Obispo de Chiapas", "cargo de Las Casas desde 1543."]],
    error: "Usar sus cifras como datos seguros. Exagera para convencer, aunque el descenso de población fue enorme."
  },
  "pv-2018-geografia": {
    pista: "¿Es un río o es el mar? La respuesta es que las dos cosas, según la hora.",
    pasos: [
      "Clasifica: fotografía aérea oblicua. El examen no dice el lugar; por la forma parece Urdaibai, en Bizkaia.",
      "Describe: canal con meandros, bancos de arena, marismas, playa y pueblos en las orillas, entre montes.",
      "Explica: valle fluvial inundado al subir el mar tras la última glaciación. La marea y el río reparten los sedimentos.",
      "Didáctica para 1.º de ESO: unir ría, cueva pintada y paisaje en una salida. Preguntar cómo ha cambiado la costa."
    ],
    terminos: [["Ría", "valle de río invadido por el mar."], ["Marisma", "terreno bajo que se inunda con la marea."], ["Reserva de la biosfera", "título de la Unesco; Urdaibai lo tiene desde 1984."]],
    error: "Llamarla estuario y ría como si no hubiera relación. Es una ría que funciona como estuario."
  },
  "pv-2018-arte": {
    pista: "El pintor no llenó la figura: dejó que la roca hiciera parte del trabajo. Busca dónde.",
    pasos: [
      "Identifica: bisontes pintados en negro, arte paleolítico franco-cantábrico, Magdaleniense. La cueva está por confirmar.",
      "Analiza: contorno firme, sombreado, animales sin suelo ni escena. Se aprovecha el relieve de la pared.",
      "Explica la técnica: carbón o manganeso, luz de grasa y lugares de acceso difícil.",
      "Interpreta con prudencia: magia de caza, chamanismo o signos de grupo. En el aula, comparar hipótesis y no elegir una sin pruebas."
    ],
    terminos: [["Magdaleniense", "última gran etapa del Paleolítico superior, hace unos 17 000-12 000 años."], ["Arte parietal", "el que se hace en las paredes."], ["Policromía", "uso de varios colores; aquí domina el negro."]],
    error: "Hablar de «arte primitivo» o de torpeza. El dibujo es preciso y responde a una intención."
  },
  "pv-2018-historia": {
    pista: "Mira la fecha y busca la palabra «temporalmente». ¿Volvió alguna vez la convertibilidad?",
    pasos: [
      "Clasifica: discurso televisado de Nixon, 15 de agosto de 1971. Fuente primaria, dirigida a los estadounidenses.",
      "Analiza: culpa a los especuladores, presume de economía fuerte y suspende el cambio de dólares por oro.",
      "Contexto: Bretton Woods (1944), gasto en Vietnam, déficit y más dólares en el mundo que oro para respaldarlos.",
      "Alcance: tipos de cambio flotantes desde 1973, inflación y crisis del petróleo. Final de los años dorados."
    ],
    terminos: [["Convertibilidad", "posibilidad de cambiar dólares por oro, a 35 dólares la onza."], ["Bretton Woods", "sistema monetario de posguerra basado en el dólar."], ["Dólar fiduciario", "moneda que vale por confianza, no por su oro."]],
    error: "Aceptar la explicación de los especuladores. El problema de fondo era que el sistema ya no se sostenía."
  },
  "ga-2025-a-geografia": {
    pista: "No sumes barras. Busca, para cada color, qué país gana y con cuánto porcentaje.",
    pasos: [
      "Clasifica: gráfico de barras agrupadas por países, con un color por mineral: producción mundial de seis minerales en 2022. Fuente: Agencia Internacional de la Energía.",
      "Describe: China ronda el 70 % en tierras raras y grafito; Congo pasa del 70 % en cobalto; Indonesia, cerca de la mitad del níquel.",
      "Explica para qué sirven: baterías, imanes, cables y renovables. Pocos países controlan piezas clave.",
      "Interpreta: dependencia de Europa, China también en el refinado, y coste social y ambiental, como en las minas del Congo."
    ],
    terminos: [["Minerales críticos", "los necesarios para la economía y con suministro en riesgo."], ["Tierras raras", "grupo de 17 elementos usados en imanes y electrónica."], ["Extractivismo", "exportar materias primas sin transformarlas."]],
    error: "Confundir producción con reservas. El gráfico dice quién extrae hoy, no quién tiene más en el subsuelo."
  },
  "ga-2025-a-historia": {
    pista: "Al final hay una amenaza: nadie podrá elegir rey de otro linaje. ¿Qué linaje acaba de perder el trono?",
    pasos: [
      "Clasifica: relato breve sobre la unción de Pipino el Breve, atribuido a un monje de Saint-Denis, hacia 767.",
      "Analiza las tres legitimidades: elección de los francos, unción de los obispos y autoridad del papa.",
      "Contexto: Pipino depone al último merovingio en 751. Esteban II lo unge en 754 y busca ayuda contra los lombardos.",
      "Alcance: monarquía sagrada, alianza entre papas y francos y origen de los Estados Pontificios. Prepara la coronación de Carlomagno."
    ],
    terminos: [["Unción", "consagración con óleo santo."], ["Mayordomo de palacio", "cargo que gobernaba _de facto_ en nombre de los merovingios."], ["Patricio de los romanos", "título que el papa da a Pipino como protector."]],
    error: "Dar por seguras la autoría y la fecha. La mayoría lo acepta como auténtico, pero aún hay quien lo duda."
  },
  "ga-2025-a-arte": {
    pista: "Una mujer casi desnuda en un edificio islámico temprano. En lugar de extrañarte, piensa para qué servía la sala.",
    pasos: [
      "Identifica: pinturas de Qusayr Amra, Jordania, primera mitad del siglo VIII. Época omeya.",
      "Encuadra: pabellón de recreo y baño de un príncipe en el desierto. Hay también cazas, músicos y un zodiaco.",
      "Analiza: fresco con modelos griegos y bizantinos, cuerpos con volumen y contorno marcado.",
      "Valora: muestra un arte islámico que aún se está formando y que usa figuras en espacios privados. Patrimonio Mundial desde 1985."
    ],
    terminos: [["Castillo del desierto", "residencia omeya de campo, no una fortaleza."], ["Hammam", "baño, heredero de las termas."], ["Aniconismo", "evitar figuras, sobre todo en el espacio religioso."]],
    error: "Repetir que el islam prohíbe las imágenes. Se evitan en la mezquita; en el palacio fueron frecuentes."
  },
  "ga-2025-b-geografia": {
    pista: "Lee el pie: «Mapa geológico». No son climas ni suelos, sino rocas. Empieza por el negro: está en Etiopía, en el Rift y en Camerún.",
    pasos: [
      "Clasifica: mapa geológico de Gourou, con seis casillas sin rotular. Di que vas a deducirlas y por qué.",
      "Deduce la leyenda, que parece ir de lo más joven a lo más antiguo: negro, volcánico; blanco, cuaternario; cuadrícula, terciario; rayas verticales, secundario; horizontales, primario; puntos, zócalo precámbrico.",
      "Comprueba con lugares: blanco en el Chad y el centro del Congo; cuadrícula en el Kalahari; rayas verticales en Egipto y Libia; puntos en África occidental y oriental.",
      "Explica y cierra: escudo antiguo y rígido, cuencas rellenas y fractura del Rift. Une con los minerales del zócalo, el petróleo de las cuencas y los acuíferos del Sáhara."
    ],
    terminos: [["Zócalo o escudo", "rocas muy antiguas y rígidas, base del continente."], ["Cuenca sedimentaria", "zona hundida que se rellena de sedimentos."], ["Rift", "gran fractura por la que un continente empieza a separarse."], ["Traps", "coladas de basalto apiladas, como en Etiopía y Lesoto."]],
    error: "Comentarlo como mapa de suelos, con cambisoles o _terra rossa_. El suelo depende de la roca, pero también del clima: es otro mapa.",
    nota: "La correspondencia de las seis casillas es una deducción nuestra, por confirmar con el libro de Gourou."
  },
  "ga-2025-b-historia": {
    pista: "Hay muchos impuestos y se quiere dejar uno. Busca la frase que dice cuánto pagará cada vasallo.",
    pasos: [
      "Clasifica: real decreto de Fernando VI, 10 de octubre de 1749. Texto legal, impulsado por Ensenada.",
      "Analiza: sustituir las rentas provinciales de Castilla por una contribución según lo que cada uno tiene.",
      "Contexto: reformismo borbónico y ejemplo del catastro de Cataluña. Los intendentes dirigen la averiguación.",
      "Alcance: el impuesto no llegó a aplicarse por la oposición de los privilegiados, pero dejó el Catastro, una fuente excelente."
    ],
    terminos: [["Alcabala", "impuesto sobre las compraventas."], ["Millones", "impuesto sobre productos de consumo, como vino y aceite."], ["Intendente", "funcionario del rey al frente de una provincia."]],
    error: "Decir que se logró la igualdad ante el impuesto. Fue un proyecto, y solo para la Corona de Castilla."
  },
  "ga-2025-b-arte": {
    pista: "Tapa y a la vez descubre. Piensa cómo se hace una tela transparente con un bloque de mármol.",
    pasos: [
      "Identifica: _La Pudicia_, de Antonio Corradini, 1752. Capilla Sansevero de Nápoles.",
      "Encuadra: encargo del príncipe Raimondo di Sangro en memoria de su madre. Barroco tardío.",
      "Analiza: velo pegado al cuerpo como si estuviera mojado, contraste entre rostro y tela y lápida rota.",
      "Relaciona: paños mojados griegos y el Cristo velado de Sanmartino, 1753, en la misma capilla."
    ],
    terminos: [["Paños mojados", "tela que se ciñe y deja ver el cuerpo."], ["Virtuosismo", "demostración de dominio técnico."], ["Alegoría", "figura que encarna una idea, aquí el pudor."]],
    error: "Confundirla con el Cristo velado. Están en la misma capilla, pero son de autores distintos."
  },
  "ga-2024-a-geografia": {
    pista: "Fíjate en el círculo más grande y en el destino. ¿Qué tienen los países del golfo Pérsico que no tiene la India, y al revés?",
    pasos: [
      "Clasifica: mapa de flujos con círculos proporcionales, en miles de personas. Banco Mundial, 2011.",
      "Describe: India, 4 505; Pakistán, 1 702; Bangladés, 936; Filipinas, 906. También Egipto, Sri Lanka y Yemen.",
      "Explica: petróleo, poca población nacional y obras enormes, frente a paro y salarios bajos en origen.",
      "Interpreta: remesas, mayoría de hombres jóvenes y derechos muy limitados. Cierra con el Mundial de Catar y las protestas por las condiciones."
    ],
    terminos: [["Kafala", "sistema que ata el permiso de trabajo a un patrocinador."], ["Remesas", "dinero que los emigrantes envían a casa."], ["Efecto llamada y expulsión", "motivos del destino y del origen."]],
    error: "Suponer que todos emigran hacia Europa o América. Este es uno de los grandes corredores sur-sur."
  },
  "ga-2024-a-historia": {
    pista: "Hablan tres arzobispos alemanes y responde «el César» con un solo verbo. ¿Qué cargo se está estrenando?",
    pasos: [
      "Clasifica: relato de una ceremonia, la coronación de Carlos V en Aquisgrán, 23 de octubre de 1520.",
      "Analiza las promesas: defender la fe, gobernar con justicia, recuperar lo perdido y obedecer al papa.",
      "Contexto: elección imperial de 1519, dinero de los Fugger, rivalidad con Francisco I y Comunidades en Castilla.",
      "Alcance: ideal de imperio cristiano justo cuando Lutero lo rompe. En 1521, Dieta de Worms; en 1530, coronación por el papa en Bolonia."
    ],
    terminos: [["Rey de Romanos", "título del elegido antes de ser coronado por el papa."], ["Príncipe elector", "uno de los siete que elegían al emperador."], ["Universitas christiana", "idea de una cristiandad unida bajo papa y emperador."]],
    error: "Llamarlo coronación imperial definitiva. Esa llega diez años después, en Bolonia."
  },
  "ga-2024-a-arte": {
    pista: "Cuenta cuántas líneas necesitó el escultor para dibujar dos caras. Ahora busca dónde acaba una figura y empieza la otra.",
    pasos: [
      "Identifica: _El beso_, de Constantin Brancusi, 1907-1908. Hay varias versiones: dilo.",
      "Analiza: un solo bloque, simetría, ojos y bocas compartidos y brazos planos que abrazan. Talla directa.",
      "Relaciona: rechaza el modelado de Rodin, con quien trabajó un tiempo, y mira al arte arcaico y africano.",
      "Valora: busca la idea del beso, no un beso concreto. Abre paso a la escultura moderna."
    ],
    terminos: [["Talla directa", "trabajar la piedra sin modelo previo en barro."], ["Primitivismo", "interés de las vanguardias por el arte no occidental."], ["Síntesis", "reducir la forma a lo esencial."]],
    error: "Llamarlo abstracto. Es una figura muy simplificada, pero se reconoce."
  },
  "ga-2024-b-geografia": {
    pista: "La foto explica el mapa. Mira qué ha hecho el agua en la ladera y busca en el mapa dónde pasa más.",
    pasos: [
      "Clasifica: mapa de coropletas por zonas, con cuatro niveles de riesgo y zonas fuera del programa, y fotografía de un proceso erosivo.",
      "Localiza: riesgo muy alto en el sureste, el litoral mediterráneo, zonas de La Mancha y Canarias. El norte no está en el programa.",
      "Explica: aridez, lluvias violentas, pendiente y roca blanda, más sobreexplotación de acuíferos, incendios y abandono.",
      "Propón: cubierta vegetal, bancales, reforestación con especies propias y control del agua."
    ],
    terminos: [["Desertificación", "degradación del suelo en zonas secas por clima y acción humana."], ["Aridez", "rasgo natural del clima; no es lo mismo."], ["Cárcava", "zanja que abre el agua de lluvia."]],
    error: "Leer el amarillo claro como «sin riesgo». La leyenda dice que esas zonas no entran en el programa."
  },
  "ga-2024-b-historia": {
    pista: "El rey dice que concede «por nuestra libre voluntad». Mira quién aparece dos líneas después.",
    pasos: [
      "Clasifica: carta real de Juan sin Tierra, junio de 1215. Texto jurídico; el fragmento trata de la Iglesia.",
      "Analiza: reconoce la libertad de la Iglesia y de sus elecciones, confirmada por Inocencio III, y obliga a los herederos.",
      "Contexto: derrota en Bouvines (1214), impuestos y revuelta de los barones, que toman Londres.",
      "Alcance: anulada en semanas, se reedita después. Queda la idea de que el rey está sujeto a la ley."
    ],
    terminos: [["Barón", "gran vasallo directo del rey."], ["Libertades", "privilegios de un grupo, no derechos de todos."], ["Runnymede", "prado junto al Támesis donde se aceptó."]],
    error: "Llamarla primera constitución democrática. Protege sobre todo a barones, Iglesia y ciudades."
  },
  "ga-2024-b-arte": {
    pista: "No hay muros ni techo separados: la misma curva hace las dos cosas. ¿Qué material permite eso?",
    pasos: [
      "Identifica: iglesia de San Francisco de Asís, Pampulha, de Oscar Niemeyer, 1943.",
      "Analiza: bóvedas parabólicas de hormigón muy finas, campanario aparte y fachada trasera de azulejos de Portinari.",
      "Encuadra: Brasil de Vargas, encargo de Kubitschek en Belo Horizonte y huella de Le Corbusier.",
      "Valora: curva y tradición portuguesa del azulejo frente al ángulo recto. Prepara Brasilia. La Iglesia tardó años en consagrarla."
    ],
    terminos: [["Bóveda parabólica", "curva que reparte bien el peso y permite poco grosor."], ["Azulejaria", "revestimiento de azulejo de tradición portuguesa."], ["Integración de las artes", "arquitectura, pintura y jardín en un proyecto común."]],
    error: "Situarla en Brasilia. Es anterior en más de una década y está en Belo Horizonte."
  },
  "ga-2022-a-geografia": {
    pista: "Hay una curva dibujada sobre los colores. Mira qué une y por qué no pasa por Madrid ni por Varsovia.",
    pasos: [
      "Clasifica: coropletas por regiones, PIB por habitante en paridad de compra, Eurostat 2016, con ejes superpuestos.",
      "Describe: riqueza de Inglaterra al norte de Italia, y en Escandinavia. Por debajo del 75 %, el este y parte del sur.",
      "Explica: industria temprana, Rin, puertos y finanzas. Al este, medio siglo de economía planificada.",
      "Interpreta: las capitales destacan sobre su entorno. Cierra con los fondos de cohesión y los límites de la media regional."
    ],
    terminos: [["Banana azul", "eje urbano e industrial de Liverpool a Milán."], ["Paridad de poder adquisitivo", "corrige el PIB según los precios de cada país."], ["Fondos de cohesión", "ayudas para acercar las regiones más pobres."]],
    error: "Tomar el PIB por habitante como salario. Luxemburgo o Dublín salen inflados por empresas y trabajadores de fuera."
  },
  "ga-2022-a-historia": {
    pista: "Una ciudad habla como si fuera una persona que pide ayuda. ¿Qué se promete a quien vaya?",
    pasos: [
      "Clasifica: discurso de Urbano II en Clermont, 1095, contado años después por Roberto el Monje.",
      "Analiza: Jerusalén en el centro del mundo y cautiva; elogio de los francos; perdón de los pecados y gloria.",
      "Contexto: petición de ayuda de Alejo I en Piacenza, avance de los turcos selyúcidas, reforma gregoriana y violencia feudal, que la Iglesia intentaba frenar con la Tregua de Dios.",
      "Compara versiones: además de Roberto, cuentan el discurso Fulquerio de Chartres, Baudri de Dol y Guiberto de Nogent. No coinciden, y ninguno escribió al dictado.",
      "Alcance: toma de Jerusalén en 1099, cuatro Estados latinos, matanzas de judíos y musulmanes, y saqueo de Constantinopla en 1204, contra los mismos cristianos a los que se decía ayudar.",
      "Cierra con el debate: Runciman destacó la mezcla de fe y ambición y su final destructivo; Riley-Smith, la penitencia y lo caro que salía ir."
    ],
    terminos: [["Indulgencia", "perdón de la pena por los pecados."], ["Paz de Dios", "normas de la Iglesia para limitar la guerra entre cristianos."], ["Selyúcidas", "dinastía turca que dominaba Oriente Próximo."]],
    error: "Citarlo como palabras exactas del papa. Hay varias versiones, todas escritas después del éxito de la cruzada."
  },
  "ga-2022-a-arte": {
    pista: "Lee el cartel que lleva la mujer. ¿Lo ha escrito ella? ¿Y por qué está en francés?",
    pasos: [
      "Identifica: _Emigrante_, de Luis Seoane, 1967. Museo de Belas Artes da Coruña.",
      "Analiza: figura frontal, colores planos que no coinciden con el dibujo y línea negra gruesa. Recuerda al grabado y al cartel.",
      "Contexto: emigración gallega a Europa en los sesenta. Seoane, nacido en Buenos Aires, vivió el exilio.",
      "Interpreta: el cartel la nombra y dice que no sabe leer: dignidad y denuncia a la vez. Relaciónalo con Castelao."
    ],
    terminos: [["Color plano", "mancha uniforme, sin sombras."], ["Autonomía de color y línea", "rasgo de Seoane; no se ajustan entre sí."], ["Laboratorio de Formas", "proyecto de Seoane y Díaz Pardo, ligado a Sargadelos."]],
    error: "Quedarse en lo sentimental. Explica cómo la forma, casi de cartel, construye la denuncia."
  },
  "ga-2022-b-historia": {
    pista: "Se quejan de unos cobradores que vienen de otra ciudad. ¿Por qué una ciudad castellana hablaba por Galicia?",
    pasos: [
      "Clasifica: acta de la Junta del Reino de Galicia, 1621. La oferta se trató en A Coruña el 1 de octubre. Documento institucional.",
      "Analiza: piden recuperar el voto en Cortes, ofrecen cien mil ducados y alegan nobleza, frontera e impuestos.",
      "Contexto: Zamora votaba por Galicia. Apoyo del conde de Lemos y Hacienda real necesitada de dinero.",
      "Alcance: Felipe IV acepta en 1622 y la concesión suele fecharse en 1623. Explica una política de favores y pagos, y una élite que habla por todo el reino."
    ],
    terminos: [["Junta del Reino", "asamblea de las ciudades gallegas."], ["Sisa", "impuesto que se cobra sobre el consumo."], ["Procurador", "representante de una ciudad en las Cortes."]],
    error: "Leerlo como nacionalismo gallego moderno. Defiende privilegios de un reino dentro de la monarquía."
  },
  "ga-2022-b-geografia": {
    pista: "A un lado, un solo color hasta arriba; al otro, dos bosques distintos. Mira las letras S y N.",
    pasos: [
      "Clasifica: cliserie, perfil de vegetación de una montaña con dos vertientes.",
      "Describe: encinar en toda la ladera sur; al norte, encinar con quejigo abajo y pinsapar arriba, que pasa de los 1 500 m.",
      "Explica: más sol y sequedad al sur; sombra, humedad del Atlántico y nieblas al norte.",
      "Localiza: sierras de Cádiz y Málaga, como Grazalema. El pinsapo es una reliquia de climas más fríos y está amenazado."
    ],
    terminos: [["Pinsapo", "abeto propio de las sierras béticas occidentales."], ["Quejigo", "roble que pierde tarde la hoja, de zonas algo húmedas."], ["Endemismo", "especie que solo vive en un lugar."]],
    error: "Situarla en el Pirineo por ver abetos. Los acompaña el encinar, propio del clima mediterráneo."
  },
  "ga-2022-b-arte": {
    pista: "Podría ser una anciana cualquiera, pero algo la envuelve y la atrapa. ¿Pelo, hilos o las dos cosas?",
    pasos: [
      "Identifica: _Cloto_, de Camille Claudel, 1893. Yeso. Museo Rodin de París.",
      "Explica el tema: una de las tres Parcas, la que hila la vida, atrapada en su propio hilo.",
      "Analiza: cuerpo muy viejo, sin idealizar, postura inestable y masa de cabello que pesa más que ella.",
      "Relaciona: simbolismo y realismo extremo, cerca de Rodin y con voz propia. Recupera su nombre frente a la leyenda de alumna y amante."
    ],
    terminos: [["Parcas", "diosas romanas del destino; en Grecia, Moiras."], ["Simbolismo", "arte que sugiere ideas con figuras cargadas de sentido."], ["Yeso", "paso previo al mármol o bronce, aquí obra en sí misma."]],
    error: "Leerla solo como biografía de su sufrimiento. Primero, la escultura."
  },
  "ga-2021-a-geografia": {
    pista: "Superpón los dos mapas. Los estados más verdes, ¿caen en la selva, en la meseta o en la llanura?",
    pasos: [
      "Clasifica: coropletas de producción de soja por estado, 2017, y mapa físico.",
      "Describe: Mato Grosso, 28,6 millones de toneladas; Paraná, 18; Rio Grande do Sul, 14,8. Casi nada en la Amazonia y el nordeste seco.",
      "Explica: mesetas llanas aptas para máquinas, lluvia en verano, corrección de suelos ácidos del Cerrado y demanda de China.",
      "Interpreta: avance de la frontera agraria, deforestación, propiedad concentrada y exportación por puertos lejanos."
    ],
    terminos: [["Cerrado", "sabana de la meseta brasileña."], ["Agronegocio", "agricultura de gran escala para la exportación."], ["Frontera agraria", "límite entre cultivos y vegetación natural."]],
    error: "Decir que la soja crece sobre todo en la selva. Domina en el Cerrado y el sur; a la Amazonia la empuja desde el borde."
  },
  "ga-2021-a-historia": {
    pista: "Un mineral, dos bandos y un país que se dice neutral. ¿Quién compraba y para qué lo quería?",
    pasos: [
      "Clasifica: texto historiográfico de Emilio Grandío. Fuente secundaria; el fragmento completo está en el examen.",
      "Primera cuestión: España pasa de neutral a no beligerante en 1940, ayuda al Eje y vuelve a la neutralidad en 1943.",
      "Segunda cuestión: el wolframio endurece el acero de proyectiles y blindajes. Alemania lo necesita; los Aliados compran para quitárselo.",
      "Cierra: embargo de petróleo en 1944 y acuerdo para reducir las ventas. En Galicia, fiebre del mineral, contrabando, presos y guerrilla."
    ],
    terminos: [["Wolframio o tungsteno", "metal muy duro y resistente al calor."], ["No beligerancia", "apoyar a un bando sin entrar en guerra."], ["Compras preventivas", "comprar para que no compre el enemigo."]],
    error: "Repetir que Franco engañó a Hitler para no entrar en la guerra. Pesaron la debilidad de España y lo que pedía a cambio."
  },
  "ga-2021-a-arte": {
    pista: "Compara los huecos. En una casi no los hay, en otra se abren entre los cuerpos y en la tercera son la propia figura.",
    pasos: [
      "Identifica: A, _El profeta_, de Gargallo; B, Moscóforo, arte griego arcaico; C, _El rapto de Proserpina_, de Bernini.",
      "Analiza una por una: B, frontal y compacto; C, giro, dedos hundidos en la carne y varios puntos de vista; A, metal y vacío.",
      "Compara la finalidad: ofrenda religiosa, colección de un cardenal y obra autónoma de vanguardia.",
      "Compara el espacio: cerrado, invadido y convertido en materia. Añade el legado: el Buen Pastor, el Barroco y la escultura en hierro."
    ],
    terminos: [["Sonrisa arcaica", "gesto fijo de la escultura griega temprana."], ["Figura serpentinata", "cuerpo que gira en espiral."], ["Vacío activo", "hueco que forma parte de la figura."]],
    error: "Comentarlas en el orden A, B, C sin más. Ordénalas en el tiempo y la evolución se explica sola."
  },
  "ga-2021-b-geografia": {
    pista: "El color marrón del noroeste y el amarillo claro del este separan dos mundos. Piensa en la roca y en la lluvia a la vez.",
    pasos: [
      "Clasifica: mapa corocromático, de manchas de color, con tipos de suelo. Avisa de que usa nombres clásicos, no la clasificación internacional.",
      "Agrupa la leyenda: suelos húmedos del norte, como ránker y tierra parda; mediterráneos; y azonales de los ríos.",
      "Explica con dos factores: roca (silícea o calcárea) y clima. El relieve y la mano humana completan el cuadro.",
      "Relaciona con el uso: prado y bosque al norte, cereal, olivo y vid al sur y este, y erosión en el sureste."
    ],
    terminos: [["Ránker", "suelo delgado y ácido sobre roca silícea."], ["Rendzina", "suelo delgado sobre caliza."], ["Vertisol", "suelo arcilloso que se agrieta al secarse, como en el valle del Guadalquivir."]],
    error: "Leer los nombres uno a uno sin explicar nada. Un mapa de suelos se entiende cruzando roca y clima."
  },
  "ga-2021-b-historia": {
    pista: "«Los padres lo tienen todo y los pueblos nada: es la obra maestra de la razón». ¿Lo dice en serio?",
    pasos: [
      "Clasifica: texto literario, _Cándido_, de Voltaire, 1759. Es sátira: sirve para conocer ideas, no para describir las misiones.",
      "Contexto: reducciones guaraníes, Tratado de Madrid de 1750 y guerra guaranítica de 1754-1756.",
      "Analiza la ironía: jesuitas que combaten a los reyes en América y los confiesan en Europa.",
      "Implicaciones: economía propia y mano de obra protegida de encomenderos. Expulsión de Portugal en 1759 y de España en 1767."
    ],
    terminos: [["Reducción", "pueblo de indígenas dirigido por misioneros."], ["Regalismo", "defensa del poder del rey sobre la Iglesia."], ["Bandeirantes", "expediciones portuguesas que capturaban indígenas."]],
    error: "Tomar los datos por ciertos. Exagera a propósito; contrasta con lo que se sabe de las misiones."
  },
  "ga-2021-b-arte": {
    pista: "Mira por dónde se entra y hasta dónde puede llegar el fiel. La función de cada edificio está ahí.",
    pasos: [
      "Identifica: A, templo de Zeus en Olimpia; B, el Gesù de Roma; C, Ronchamp, de Le Corbusier.",
      "Analiza: A, columnas alrededor y sala estrecha para la estatua; B, nave única y cúpula; C, muros curvos y torres con luz.",
      "Compara el espacio: el templo se vive por fuera; el Gesù reúne a todos ante el altar; Ronchamp abre también un altar al exterior.",
      "Compara la aportación: orden dórico y proporción, modelo jesuita y libertad del hormigón."
    ],
    terminos: [["Períptero", "templo rodeado de columnas."], ["Cella o naos", "sala de la estatua del dios."], ["Planta de cajón", "nave única con capillas, propia de los jesuitas."]],
    error: "Imaginar a los griegos rezando dentro. El altar y los sacrificios estaban fuera."
  },
  "mc-2025-historia": {
    pista: "El autor resume una revolución y a la vez explica por qué va a fracasar. Busca cuándo cambian de bando los demás.",
    pasos: [
      "Clasifica: obra de análisis político de Marx, 1852. Es fuente primaria e interpretación, con una tesis clara.",
      "Analiza: de la reforma electoral a las barricadas; todos caben en el gobierno, pero cada uno entiende otra república.",
      "Contexto: Luis Felipe, crisis de 1846-1847, prohibición de los banquetes y febrero de 1848. Oleada de revoluciones en Europa.",
      "Alcance: Talleres Nacionales, junio de 1848, Luis Napoleón y golpe de diciembre de 1851. Sufragio masculino."
    ],
    terminos: [["Monarquía de Julio", "reinado de Luis Felipe, 1830-1848."], ["Aristocracia financiera", "banqueros y grandes prestamistas, según Marx."], ["Proletariado", "trabajadores que viven de un salario."]],
    error: "Repetir la lectura de Marx como si fuera el hecho. Distingue lo que pasó de cómo lo explica."
  },
  "mc-2025-geografia": {
    pista: "En el gráfico, Murcia llega a 100. ¿Cien de qué? Mira la unidad antes de comentar.",
    pasos: [
      "Identifica: desertificación. Mapa de riesgo y gráfico de barras por comunidades, en porcentaje de superficie.",
      "Localiza: manchas rojas en el sureste, sobre todo Murcia, Alicante y Almería. En el gráfico, el País Vasco apenas pasa del 5 %.",
      "Explica en Murcia: lluvia por debajo de 350 mm en gran parte, suelos blandos, acuíferos sobreexplotados y regadío intensivo.",
      "Propón: agricultura de conservación, agua regenerada, restaurar ramblas y ordenar el regadío. Cita la Estrategia Nacional contra la Desertificación."
    ],
    terminos: [["Desertificación", "pérdida de suelo productivo en zonas secas."], ["Índice de aridez", "lluvia dividida entre evapotranspiración potencial."], ["Sobreexplotación", "sacar más agua de la que entra."]],
    error: "Decir que toda Murcia es ya un desierto. El 100 % parece referirse a la superficie expuesta por su clima; el examen no da el título del indicador."
  },
  "mc-2025-arte": {
    pista: "La escena principal no está en el centro. Colócate mentalmente a la derecha del cuadro y vuelve a mirar.",
    pasos: [
      "Identifica: _El lavatorio_, de Tintoretto, 1548-1549. Museo del Prado. Pintado para San Marcuola, en Venecia.",
      "Explica el tema: Cristo lava los pies a Pedro antes de la Última Cena.",
      "Analiza: suelo en perspectiva, gran vacío central, perro y apóstoles dispersos. Se pensó para verse desde un lado.",
      "Relaciona: manierismo veneciano, color de Tiziano y fondo de arquitectura teatral. Llegó a la colección de Felipe IV."
    ],
    terminos: [["Manierismo", "estilo que rompe el equilibrio renacentista."], ["Punto de vista oblicuo", "el cuadro se compone para quien mira desde un costado."], ["Escenografía", "arquitectura usada como decorado."]],
    error: "Criticar la composición por desordenada. El desorden desaparece desde el lugar para el que se hizo."
  },
  "nc-2025-geografia": {
    pista: "Empieza por el ecuador: hace calor, el aire sube. Sigue ese aire y todo lo demás sale solo.",
    pasos: [
      "Identifica: esquema de la circulación general de la atmósfera, con presiones, vientos y células.",
      "Describe por franjas: bajas en el ecuador, altas hacia 30°, bajas hacia 60° y altas en los polos.",
      "Explica: calor desigual, ascenso y descenso del aire, y desvío por la rotación. Alisios, vientos del oeste y polares.",
      "Consecuencias: selvas en el ecuador, desiertos hacia 30° y lluvias en latitudes medias. Las franjas se mueven con las estaciones."
    ],
    terminos: [["Célula de Hadley", "aire que sube en el ecuador y baja hacia los 30°."], ["ZCIT", "zona donde se juntan los alisios."], ["Efecto Coriolis", "desvío del viento a la derecha en el norte y a la izquierda en el sur."]],
    error: "Tomar el esquema por un mapa del tiempo. Es un modelo medio: continentes y estaciones lo alteran."
  },
  "nc-2025-historia": {
    pista: "No hubo frente de guerra en Navarra. Entonces, ¿por qué hay tantos muertos en el sur?",
    pasos: [
      "Clasifica: mapa de coropletas por municipios, fusilados por mil habitantes. Fuente secundaria; publicación por confirmar.",
      "Describe: muchos municipios del norte sin fusilados; más del 15 por mil en la Ribera y la zona media.",
      "Explica: la Ribera tenía jornaleros, sindicatos y conflicto por los comunales. Allí la represión eliminó a la izquierda.",
      "Contexto: Mola en Pamplona, apoyo carlista y retaguardia desde el primer día. Cierra con memoria y exhumaciones."
    ],
    terminos: [["Retaguardia", "zona sin combates, controlada por un bando."], ["Saca", "salida de presos para matarlos sin juicio."], ["Corraliza", "antigua tierra comunal en manos privadas, origen de conflictos."]],
    error: "Comparar números totales. El mapa da proporciones: un pueblo pequeño puede salir muy oscuro con pocas víctimas."
  },
  "nc-2025-arte": {
    pista: "La segunda es la primera con algo añadido. ¿Qué ideas abre un cajón en un cuerpo?",
    pasos: [
      "Identifica: Venus de Milo, siglo II a. C., Louvre; y _Venus de Milo con cajones_, de Dalí, 1936.",
      "Analiza la griega: mármol, giro suave, paño que resbala y contraste entre piel y tela. Helenismo que mira al clasicismo.",
      "Analiza la de Dalí: copia en yeso con cajones y tiradores de piel. Surrealismo y lectura de Freud.",
      "Compara: ideal de belleza frente a deseo oculto; diosa única frente a objeto reproducido. Es homenaje y burla."
    ],
    terminos: [["_Contrapposto_", "peso en una pierna y cuerpo que compensa."], ["Objeto surrealista", "cosa corriente alterada para sorprender."], ["Subconsciente", "lo que la mente guarda sin saberlo, los «cajones»."]],
    error: "Dar por segura la postura de los brazos perdidos. Hay varias hipótesis."
  },
  "nc-2021-a-arte": {
    pista: "Busca en la planta el punto donde los dos edificios se tocan. Ahí está la historia del conjunto.",
    pasos: [
      "A. Catedrales Vieja y Nueva de Salamanca: siglos XII-XIII la primera, 1513-1733 la segunda.",
      "B. Vieja: tres naves, ábsides y cimborrio de la Torre del Gallo. Nueva: gran rectángulo, bóvedas estrelladas y cúpula barroca.",
      "Lee foto y planta juntas: la Nueva se come parte de la nave norte de la Vieja.",
      "C. El gótico dura hasta el XVIII y la Vieja se salva porque se necesitaba para el culto."
    ],
    terminos: [["Cimborrio", "torre sobre el crucero que da luz."], ["Bóveda estrellada", "nervios que dibujan una estrella."], ["Gótico tardío", "última etapa, ya en pleno siglo XVI."]],
    error: "Decir que la Nueva sustituyó a la Vieja. Conviven, y eso es lo excepcional.",
    nota: ["Ver el comentario completo de esta práctica", "guias/ejemplos.html"]
  },
  "nc-2021-a-historia": {
    pista: "Haz dos listas: lo que Navarra pierde y lo que conserva. Después mira quién recauda.",
    pasos: [
      "A. Ley de 16 de agosto de 1841, sancionada por Espartero como regente. Texto jurídico.",
      "B. Viene del Convenio de Vergara y de la ley de 1839. Navarra pasa de reino a provincia.",
      "Agrupa los artículos: ayuntamientos y quintas, comunes; Diputación, comunales e impuestos, propios.",
      "C. Base del régimen fiscal navarro hasta hoy. Explica el debate sobre si fue pacto o ley."
    ],
    terminos: [["Ley Paccionada", "nombre foral, que subraya el acuerdo."], ["Quintas", "reclutamiento de soldados por sorteo."], ["Cupo", "cantidad fija que se aporta, de hombres o de dinero."]],
    error: "Resumir artículo por artículo. El tribunal busca una idea que los ordene.",
    nota: ["Ver el comentario completo de esta práctica", "guias/ejemplos.html"]
  },
  "nc-2021-a-geografia": {
    pista: "Junio es el mes más lluvioso y julio el más frío. ¿En qué hemisferio pasa eso?",
    pasos: [
      "A y B. Gráfico combinado de doble eje: línea con marcadores para la temperatura y barras para la precipitación. Climograma con tabla: 15,7 °C de media, 13,2 °C de amplitud y 517 mm. Seis meses secos, de noviembre a abril.",
      "C. Hemisferio sur. En verano mandan las altas presiones; en invierno llegan los frentes del oeste.",
      "D. Mediterráneo, Csa. Puede ser el centro de Chile, el suroeste de Sudáfrica o el sur de Australia.",
      "E. Ríos con estiaje en verano, matorral de hoja dura, vid y fruta de contraestación."
    ],
    terminos: [["Csa", "templado, con verano seco y caluroso."], ["Mes seco", "cuando la lluvia, en mm, no llega al doble de la temperatura."], ["Esclerófila", "planta de hoja dura que aguanta la sequía."]],
    error: "Poner una ciudad concreta como segura. El documento no da para tanto.",
    nota: ["Ver el comentario completo de esta práctica", "guias/ejemplos.html"]
  },
  "nc-2021-b-arte": {
    pista: "El gesto es el mismo: un dedo en una herida. Mira cuánta gente hay y cómo está colocada en cada obra.",
    pasos: [
      "A. Caravaggio, hacia 1601-1602, Potsdam; y relieve del claustro de Silos, hacia 1100.",
      "B. Silos: apóstoles en filas, cabezas iguales, Cristo mayor que los demás. Importa la jerarquía, no el espacio.",
      "B. Caravaggio: cuatro medias figuras, luz lateral, frentes arrugadas y dedo dentro de la carne. Sin halo.",
      "C. Uno enseña a una comunidad de monjes; el otro busca que un espectador dude y crea. Cita la Contrarreforma."
    ],
    terminos: [["Perspectiva jerárquica", "el más importante es más grande."], ["Ley del marco", "las figuras se adaptan al espacio disponible."], ["Tenebrismo", "luz dirigida sobre fondo oscuro."]],
    error: "Decir que el relieve románico es peor porque no es realista. Responde a otro fin."
  },
  "nc-2021-b-historia": {
    pista: "Explica por qué se va diciendo tres veces por qué no se va. ¿Qué deja sin contar?",
    pasos: [
      "A. Discurso televisado de Adolfo Suárez, 29 de enero de 1981. Fuente primaria, de justificación.",
      "Analiza: niega cansancio o miedo, defiende su obra y teme que la democracia sea «un paréntesis».",
      "B. Contexto: crisis de la UCD, moción de censura del PSOE en 1980, paro, terrorismo y malestar militar.",
      "C. Alcance: menos de un mes después llega el 23-F. Valora su papel en la Transición, sin convertirlo en mito."
    ],
    terminos: [["UCD", "Unión de Centro Democrático, coalición y luego partido de Suárez."], ["Moción de censura", "votación para cambiar de presidente."], ["Consenso", "acuerdo entre partidos que marcó la Transición."]],
    error: "Afirmar que dimitió por presión de los militares como hecho probado. Es una hipótesis discutida."
  },
  "nc-2021-b-geografia": {
    pista: "Las manzanas tienen las esquinas cortadas. Con ese detalle ya sabes la ciudad.",
    pasos: [
      "A. Barcelona, imagen vertical. Se ven el Ensanche, la Diagonal, el casco antiguo, el puerto y las playas.",
      "B. Casco antiguo irregular; Ensanche en cuadrícula de Cerdà, 1859; barrios integrados después, como Gràcia; y frente marítimo olímpico.",
      "Explica el plan: calles anchas, chaflanes y patios verdes. La edificación acabó siendo mucho más densa de lo previsto.",
      "C. Vivienda cara, turismo, ruido y aire. Entre el mar y Collserola no cabe crecer: toca renovar, como en el 22@."
    ],
    terminos: [["Chaflán", "esquina cortada en diagonal."], ["Ensanche", "ampliación planificada del siglo XIX."], ["Superilla", "grupo de manzanas con menos coches."]],
    error: "Atribuir a Cerdà la ciudad que vemos. Trazó las calles; la especulación llenó los patios."
  },
  "vc-2025-acceso-historia": {
    pista: "Habla de libertad perdida y esclavitud, pero también llama rebeldes a los valencianos. ¿De qué lado está quien escribe?",
    pasos: [
      "Clasifica: relato histórico cercano a los hechos. El examen no cita la obra; propón autor solo como hipótesis.",
      "Analiza: se abolen los fueros, llegan regidores y corregidor, y se culpa a unos pocos ambiciosos y a los campesinos.",
      "Contexto: guerra de Sucesión, Almansa (25 de abril de 1707) y decreto de Felipe V de junio de 1707.",
      "Alcance: centralización borbónica, nuevos impuestos como el equivalente y pérdida del derecho civil propio."
    ],
    terminos: [["Nueva Planta", "decretos que adaptan la Corona de Aragón a las leyes de Castilla."], ["Maulets y botiflers", "partidarios del archiduque Carlos y de Felipe V."], ["Corregidor", "representante del rey al frente de una ciudad."]],
    error: "Llamarlo guerra de España contra Valencia. Hubo valencianos en los dos bandos."
  },
  "vc-2025-acceso-geografia": {
    pista: "Las dos líneas salen de 100. No es que fueran iguales: es el punto de partida.",
    pasos: [
      "Clasifica: gráfico de dos líneas con números índice, base 2000 = 100, hasta 2022. Fuente: INE, Atlas Nacional.",
      "Describe: la juventud baja sin parar hasta 82; el envejecimiento apenas cambia hasta 2010 y sube hasta casi 124.",
      "Explica: baja fecundidad y más años de vida. La inmigración frenó el envejecimiento entre 2002 y 2009; la crisis lo aceleró.",
      "Consecuencias: pensiones, sanidad, cuidados y pueblos sin niños. Añade políticas de conciliación y acogida."
    ],
    terminos: [["Número índice", "valor comparado con un año base que vale 100."], ["Tasa de dependencia", "inactivos por edad frente a quienes están en edad de trabajar."], ["Fecundidad", "hijos por mujer."]],
    error: "Leer 124 como 124 mayores por cada 100 jóvenes. Es un 24 % más que en 2000."
  },
  "vc-2025-acceso-arte": {
    pista: "Lleva una estera atada con una cuerda y no mira a nadie, solo la cruz. ¿Qué ha dejado atrás?",
    pasos: [
      "Identifica: _Magdalena penitente_, de Pedro de Mena, 1664. Museo Nacional de Escultura.",
      "Analiza: madera policromada, figura alargada, mano en el pecho y mirada fija. Contraste entre piel, pelo y estera.",
      "Contexto: encargo de los jesuitas de Madrid. Contrarreforma: conmover y dar ejemplo de arrepentimiento.",
      "Relaciona: aprende de Alonso Cano en Granada y conoce la imaginería castellana. Compárala con la de Donatello."
    ],
    terminos: [["Imaginería", "escultura religiosa, casi siempre en madera."], ["Policromía", "pintura que completa la talla."], ["Postizos", "ojos de cristal u otros añadidos para dar realismo."]],
    error: "Llamarla sensual sin explicar más. El cuerpo se cubre: lo que se muestra es la emoción."
  },
  "cn-2025-1": {
    pista: "El enunciado pide teorías, tipos de lava y consecuencias. Hazte tres columnas antes de escribir.",
    pasos: [
      "Origen: punto caliente, fractura unida al Atlas y bloques levantados. Hoy se combinan: pluma del manto y tectónica.",
      "Erupción: Tajogaite, La Palma, del 19 de septiembre al 13 de diciembre de 2021. Fisural, con fases estrombolianas y otras más explosivas por contacto con el agua.",
      "Lavas y consecuencias: lisas (pahoehoe) y rugosas (aa); delta de lava, casas y plataneras perdidas, gases y evacuados. Nadie murió por la lava.",
      "Didáctica en 1.º de ESO: un reto sobre vivir junto a un volcán, con maqueta, testimonios y apertura al pueblo. Prevé apoyo de lectura e idioma."
    ],
    terminos: [["Punto caliente", "zona fija del manto que genera volcanes."], ["Piroclasto", "fragmento que lanza el volcán, como la ceniza."], ["Fajana", "terreno ganado al mar por la lava."]],
    error: "Llamarlo Cumbre Vieja a secas. Es la dorsal donde está; el volcán nuevo es Tajogaite."
  },
  "cn-2025-2": {
    pista: "La pancarta dice qué quieren: dividir la provincia. ¿Quién gana y quién pierde si se divide?",
    pasos: [
      "Imagen: concentración ante el ayuntamiento de Las Palmas, con la pancarta «Queremos la división de provincia». Fotografía de época.",
      "Texto: Guimerá Peraza, jurista e historiador, 1989. Fuente secundaria, para comparar con la imagen.",
      "Contexto común: Santa Cruz, capital única desde 1833; cabildos en 1912; dos provincias en 1927; capital compartida en el Estatuto de 1982.",
      "Didáctica en 2.º de Bachillerato: comparar prensa de las dos islas, con tareas válidas para clase y a distancia. Cuida el turno de palabra."
    ],
    terminos: [["Pleito insular", "rivalidad entre Tenerife y Gran Canaria."], ["Cabildo", "gobierno propio de cada isla."], ["División provincial", "decreto de 1927, con Primo de Rivera."]],
    error: "Escribir desde una isla contra la otra. Explica los intereses de las dos élites."
  },
  "cn-2025-3": {
    pista: "Se mueve con el viento, y no por casualidad. Piensa en qué isla el viento no para.",
    pasos: [
      "Identifica: juguete del viento de César Manrique, en su fundación de Lanzarote.",
      "Obra: arquitectura unida a la lava, como Jameos del Agua; escultura móvil; pintura abstracta de texturas volcánicas.",
      "Interpreta: arte y naturaleza como una sola cosa, y defensa de la isla frente al turismo sin control.",
      "Didáctica en 3.º de ESO: diseñar un móvil con Tecnología y Plástica, unido a los ODS 11 y 13. Con piezas táctiles y audiodescripción."
    ],
    terminos: [["Arte cinético", "el que incorpora movimiento."], ["Jameo", "hueco que queda al hundirse el techo de un tubo volcánico."], ["Arte y naturaleza", "idea de Manrique de no separar obra y paisaje."]],
    error: "Hablar solo de escultura. El enunciado pide también arquitectura y pintura."
  },
  "cn-2025-4": {
    pista: "Es alta, cerrada y con muy pocos huecos. ¿Se defendía del mar o de la propia isla?",
    pasos: [
      "Imagen: Torre del Conde, San Sebastián de La Gomera, mediados del siglo XV. Muros encalados y esquinas de piedra roja.",
      "Analiza: planta casi cuadrada, muro grueso, saeteras. Gótico militar castellano, sencillo y funcional.",
      "Texto: Abreu Galindo narra el asedio de 1488, tras la muerte de Hernán Peraza. Hautacuperche cae ante la torre.",
      "Didáctica en 2.º de ESO: leer el asedio desde los dos bandos y dibujar un plano. Papeles repartidos para enganchar al alumnado absentista."
    ],
    terminos: [["Saetera", "hueco estrecho para disparar."], ["Señorío", "isla gobernada por una familia, no por el rey."], ["Torre del homenaje", "la principal de un castillo; aquí es la única."]],
    error: "Olvidar qué pasó después. La represión de los gomeros, con ejecuciones y esclavitud, cambia la lectura del texto."
  },
  "cn-2025-5": {
    pista: "Una barca pequeña junto a un barco grande. ¿Quién sube a vender y qué trae de vuelta?",
    pasos: [
      "Imagen: cambulloneros en el Puerto de Las Palmas, que comerciaban a bordo de los barcos.",
      "Texto: informe consular británico. Fuente útil, pero mira la isla como mercado.",
      "Contexto: caída del vino y la barrilla, auge de la cochinilla, puertos francos de 1852 y, después, plátano, tomate y carbón inglés.",
      "Didáctica en 4.º de ESO: programa de radio con voces del puerto. Guion escrito para quien no oye y papeles para quien aprende español."
    ],
    terminos: [["Puerto franco", "puerto con impuestos muy bajos al comercio."], ["Cochinilla", "insecto de la tunera que da un tinte rojo."], ["Barrilla", "planta que, quemada, servía para hacer jabón y vidrio."]],
    error: "Presentar el puerto franco como riqueza para todos. La dependencia británica y la emigración siguieron."
  },
  "cn-2025-6": {
    pista: "Fíjate en las dos R². Son bajas. ¿Se puede afirmar que más estrellas gastan más agua?",
    pasos: [
      "Mapa: desaladoras, depuradoras y comarcas de saneamiento en Tenerife. Se concentran en la costa turística.",
      "Gráficos: el consumo sube con las estrellas (R² = 0,19) y baja con la ocupación (R² = 0,35). La relación es débil.",
      "Explica: piscinas, jardines y consumo fijo que se reparte entre pocos clientes. Agentes: hoteles, Administración, vecinos y turistas.",
      "Alternativas y didáctica en 3.º de ESO: reutilizar agua, tarifas y límites. Salida a una depuradora como actividad complementaria."
    ],
    terminos: [["R²", "parte de la variación que explica la recta, de 0 a 1."], ["Pernoctación", "noche que pasa un viajero en un alojamiento."], ["Externalidad", "coste que pagan otros, como el vertido al mar."]],
    error: "Confundir correlación con causa. Son pocos hoteles y muy distintos."
  },
  "cn-2021-1": {
    pista: "Las siluetas de la roca tienen forma de pie. Y en el texto, quienes aconsejan a los jefes son dos mujeres.",
    pasos: [
      "Imagen: grabados podomorfos aborígenes; probablemente de Tindaya, en Fuerteventura. Señala que está por confirmar.",
      "Texto: Abreu Galindo, crónica de finales del XVI, escrita con mirada cristiana: «hablaban con el demonio».",
      "Relaciona: Tibiabin y Tamonante, con papel político y religioso. Lugares sagrados y culturas de origen norteafricano.",
      "Didáctica en 2.º de ESO: separar lo que se ve, lo que se cuenta y lo que se opina. Valorar el patrimonio de su entorno."
    ],
    terminos: [["Podomorfo", "grabado con forma de pie."], ["Mahos", "antiguos habitantes de Fuerteventura y Lanzarote."], ["Etnocentrismo", "juzgar otra cultura con los valores de la propia."]],
    error: "Llamar guanches a todos los aborígenes. En rigor, el nombre corresponde a Tenerife."
  },
  "cn-2021-2": {
    pista: "Dentro parece un bosque de palmeras; fuera, un templo romano. Entre una y otra hay tres siglos.",
    pasos: [
      "Imágenes: catedral de Santa Ana, Las Palmas. Interior gótico, empezado hacia 1500; fachada neoclásica, de finales del XVIII y del XIX.",
      "Iconografía: columnas que se abren en nervios como palmeras. Fuera, orden, arcos y torres simétricas.",
      "Iconología con el texto: arquitectura traída por maestros de fuera, con pocos medios, que afirma el nuevo poder tras la conquista.",
      "Didáctica en 3.º de ESO: ficha de detective que busca pistas de cada época. Con imágenes ampliadas y trabajo por parejas."
    ],
    terminos: [["Iconografía", "qué se representa; iconología: qué significa en su época."], ["Planta de salón", "naves de altura parecida."], ["Neoclasicismo", "vuelta a los modelos de Grecia y Roma."]],
    error: "Tratar el edificio como si tuviera un solo estilo. El enunciado une las dos imágenes por algo."
  },
  "cn-2021-3": {
    pista: "Mira el verde más oscuro: solo está en una ladera. ¿Qué le llega a esa cara y no a la otra?",
    pasos: [
      "Mapa y perfil: pisos de vegetación de Tenerife. Señala que la escala vertical está exagerada.",
      "Describe: tabaibal y cardonal en la costa, bosque termófilo, monteverde al norte, pinar y matorral de cumbre.",
      "Explica: altitud y alisio, que choca con el norte y forma el mar de nubes. El texto añade sequía, tiempo del sur y pendiente.",
      "Didáctica en 1.º de ESO: construir el perfil con materiales y pensar cómo prevenir incendios. Apoyos visuales y pasos cortos."
    ],
    terminos: [["Mar de nubes", "capa que forma el alisio en la ladera norte."], ["Monteverde", "laurisilva y fayal-brezal."], ["Pino canario", "rebrota tras el fuego."]],
    error: "Decir que todos los incendios grandes responden al tiempo del sur. El propio texto recuerda que los de 2007 no siguieron ese patrón."
  },
  "as-2025-historia": {
    pista: "¿A quién se dirige el orador y en qué acto? Fíjate en el final: se despide de unas familias.",
    pasos: [
      "Clasifica: discurso fúnebre oficial, transmitido por un historiador. No es una transcripción: Tucídides reconoce que recrea los discursos.",
      "Sitúa: Atenas, invierno de 431-430 a. C., tras el primer año de la guerra contra Esparta. Habla Pericles.",
      "Ordena las ideas: régimen propio, igualdad ante la ley, mérito, respeto a leyes escritas y no escritas, generosidad con los aliados y elogio de los caídos.",
      "Contrasta el ideal con la realidad: ciudadanos varones frente a mujeres, metecos y esclavos; y liga de Delos convertida en imperio."
    ],
    terminos: [["Isonomía", "igualdad de los ciudadanos ante la ley."], ["Epitafio", "discurso público en honor de los muertos en la guerra."], ["Meteco", "extranjero libre que residía en Atenas sin derechos políticos."]],
    error: "No ver que los dos primeros párrafos son dos traducciones del mismo pasaje. Si los comentas como ideas distintas, repites."
  },
  "as-2025-espacios": {
    pista: "La leyenda está en blanco. Empieza por el color que mejor reconoces: ¿qué lugares famosos van en rojo?",
    pasos: [
      "Clasifica: mapa temático de manchas del MITECO, con relieve y ríos de fondo. Di que falta la leyenda y que deduces las categorías.",
      "Explica la Ley 42/2007: parques, reservas naturales, áreas marinas protegidas, monumentos naturales y paisajes protegidos. Añade parques nacionales, Red Natura 2000 y reservas de la biosfera.",
      "Interpreta el reparto: montañas, humedales, litoral e islas. Las grandes llanuras agrícolas quedan casi vacías.",
      "Relaciona la foto con un parque natural de montaña: lago de origen glaciar, brañas, cabañas de teito y ganadería. La protección aquí incluye el uso humano."
    ],
    terminos: [["Parque nacional", "espacio de alto valor y poco alterado, declarado por ley de las Cortes."], ["Red Natura 2000", "red europea de zonas para conservar hábitats y aves."], ["Braña", "pasto de altura con cabañas para el ganado."]],
    error: "Llamar parque nacional al lago de la foto. En Asturias, solo lo es Picos de Europa."
  },
  "as-2025-arte": {
    pista: "Son dos cuadros pequeños sin historia que contar. ¿Qué queda como tema cuando no pasa nada?",
    pasos: [
      "Identifica: Velázquez, dos óleos de la Villa Medici, en Roma. Prado. Se suelen conocer como _La tarde_ y _El mediodía_.",
      "Plantea la fecha con cautela: se han situado en su primer viaje a Italia, hacia 1630, y también en el segundo, de 1649 a 1651.",
      "Analiza: pincelada suelta, luz cambiante, verdes y pardos, arquitectura clásica en uso y figuras apenas sugeridas.",
      "Valora: parecen tomados del natural, algo raro en la época. Por eso se han comparado con el impresionismo, sin que lo sean."
    ],
    terminos: [["Serliana", "conjunto de tres vanos, el central en arco."], ["Pintura del natural", "la hecha ante el motivo."], ["Pincelada suelta", "toque visible que no cierra las formas."]],
    error: "Llamarlos impresionistas. Puedes señalar el parecido, pero hay más de dos siglos de distancia."
  },
  "as-2025-plano": {
    pista: "Mira la leyenda del plano: hay residencia, comedores e iglesia, pero no industrias ni ayuntamiento. ¿Quién vivía aquí y cuándo?",
    pasos: [
      "Clasifica los dos documentos: plano de usos con tipos de casa y foto aérea oblicua. Úsalos juntos.",
      "Describe la forma: baja densidad, calles curvas, chalés dispersos entre zonas verdes y equipamientos comunes en el centro.",
      "Explica el origen: ciudad de vacaciones para trabajadores, de la Obra Sindical Educación y Descanso, en los años cincuenta.",
      "Sitúala en el paisaje: rasa costera y acantilados, aldeas, prados y una cantera al fondo. Debate su futuro: patrimonio, turismo y protección de la costa."
    ],
    terminos: [["Rasa", "antigua plataforma de abrasión marina, hoy levantada sobre el mar."], ["Ciudad jardín", "urbanización de baja densidad con mucho espacio verde."], ["Turismo social", "vacaciones organizadas para trabajadores."]],
    error: "Tratarla como una urbanización turística privada. La promovió el sindicato oficial del franquismo."
  },
  "as-2021-historia": {
    pista: "El autor numera tres culpas. Pregúntate cuál le duele más: la rebelión o que usen el evangelio.",
    pasos: [
      "Clasifica: panfleto religioso y político, fuente primaria. Martín Lutero, mayo de 1525.",
      "Sitúa: guerra de los campesinos alemanes (1524-1525) y sus Doce Artículos, que pedían menos cargas y elegir a los párrocos.",
      "Resume los tres pecados: romper la obediencia, rebelarse y saquear, y cubrirlo con el evangelio. Añade su idea clave: el bautismo libera el alma, no los bienes.",
      "Saca consecuencias: derrota y represión, ruptura con la línea radical de Müntzer y apoyo de los príncipes a la Reforma."
    ],
    terminos: [["Doce Artículos", "programa de demandas de los campesinos, de 1525."], ["Servidumbre", "dependencia personal del campesino respecto a su señor."], ["Anabaptistas", "grupos que rechazaban el bautismo infantil."]],
    error: "Presentar a Lutero como líder de la revuelta. Primero pidió paz a las dos partes y luego justificó la represión."
  },
  "as-2021-arquitectura": {
    pista: "Parece un castillo, pero son viviendas. ¿Para quién se hicieron tantas en una sola manzana?",
    pasos: [
      "Identifica: Finca Roja, Valencia, de Enrique Viedma, 1929-1933. Bloque de viviendas para trabajadores.",
      "Describe: manzana entera con gran patio interior, ladrillo rojo, miradores en ángulo y torreones en las esquinas.",
      "Relaciona: expresionismo de la Escuela de Ámsterdam y los Höfe de Viena; en España, la política de casas baratas.",
      "Valora: une ensanche burgués y vivienda social, con servicios en común. Explica qué aporta frente a la manzana densa y cerrada."
    ],
    terminos: [["Ensanche", "ampliación planificada de una ciudad en el siglo XIX o XX."], ["Casas baratas", "vivienda social con apoyo público, desde la ley de 1911."], ["Hof", "gran bloque de viviendas obreras con patio común."]],
    error: "Llamarla modernista por el ladrillo y las curvas. Es de los años treinta y mira a la arquitectura holandesa."
  },
  "as-2021-time": {
    pista: "Una revista de Estados Unidos dedica su portada a este hombre en 1925. ¿Qué guerra lo hizo noticia?",
    pasos: [
      "Clasifica: portada de prensa, fuente primaria visual. Time, 17 de agosto de 1925. El retratado es Abd el-Krim.",
      "Traza su camino: formado y empleado en Melilla, rompe con España y une a las cabilas del Rif. Vence en Annual en 1921 y crea la República del Rif.",
      "Sitúa la fecha: tras atacar la zona francesa, España y Francia preparan juntas el desembarco de Alhucemas, tres semanas después.",
      "Saca consecuencias: crisis de la Restauración y golpe de Primo de Rivera, militares africanistas, rendición en 1926 y símbolo anticolonial."
    ],
    terminos: [["Cabila", "tribu o agrupación de linajes del norte de África."], ["Protectorado", "territorio que conserva sus autoridades bajo control de otra potencia."], ["Expediente Picasso", "investigación sobre las responsabilidades de Annual."]],
    error: "Reducirlo a «rebelde» o a «héroe». Explica cómo lo veían España, Francia, la prensa internacional y los rifeños."
  },
  "as-2021-sepulcro": {
    pista: "La imagen sale girada en el examen. Ponla derecha y busca a la única figura que reza: es el difunto.",
    pasos: [
      "Identifica: sepulcro de Fernando de Valdés Salas, de Pompeo Leoni, contratado en 1576. Alabastro. Colegiata de Salas.",
      "Describe por pisos: basamento, arco de triunfo con el arzobispo arrodillado, virtudes en los nichos y coronamiento.",
      "Interpreta: arco romano y virtudes proclaman la victoria del creyente sobre la muerte y la herejía. Era inquisidor general.",
      "Relaciona con el taller de los Leoni y los grupos orantes de El Escorial: gusto italiano al servicio de la Contrarreforma."
    ],
    terminos: [["Orante", "estatua funeraria que representa al difunto rezando."], ["Virtudes teologales", "fe, esperanza y caridad."], ["Alabastro", "piedra blanda y translúcida, muy usada en sepulcros."]],
    error: "Describirlo como un sepulcro yacente. El difunto está arrodillado, un modelo distinto y más moderno."
  },
  "mc-2023-geografia": {
    pista: "La línea roja vale 1 en dos gráficos, pero en el primero está en 2. Comprueba la escala antes de comparar.",
    pasos: [
      "Clasifica: tres hidrogramas, gráficos de líneas con su tabla de datos.", "Explica el índice: K es el caudal del mes dividido entre el caudal medio anual. Por encima de 1, aguas altas.",
      "Luchena: 1,05 m³/s, picos en primavera y otoño y máximo en septiembre. Pluvial mediterráneo, vertiente mediterránea.",
      "Narcea: 15,3 m³/s y 28,81 l/s/km², máximo en invierno y verano suave. Pluvial oceánico, vertiente cantábrica.",
      "Tormes: máximos en diciembre y en abril, y casi seco en agosto. Pluvial con apoyo de la nieve de Gredos, vertiente atlántica. Cierra con usos y riesgos."
    ],
    terminos: [["Módulo", "caudal medio anual de un río, en m³/s."], ["Caudal relativo", "caudal medio dividido entre la superficie de la cuenca."], ["Estiaje", "nivel más bajo del río, sobre todo en verano."]],
    error: "Leer la línea roja como el módulo en los tres. En el gráfico del Luchena marca el 2, no el 1."
  },
  "mc-2023-historia": {
    pista: "Sigue la flecha roja por mar y la azul que baja de Madrid. ¿Dónde chocan?",
    pasos: [
      "Clasifica: mapa histórico de un libro de texto, fuente secundaria. Representa la revolución de septiembre de 1868.",
      "Narra: Topete, Prim y Serrano se sublevan en Cádiz; Prim recorre la costa y Serrano vence en Alcolea el 28 de septiembre. Isabel II sale hacia Francia.",
      "Explica las causas: crisis financiera de 1866, mala cosecha, desgaste de los moderados y Pacto de Ostende.",
      "Ordena las consecuencias: Constitución de 1869, Amadeo I, guerras de Cuba y carlista, Primera República y Restauración de 1874."
    ],
    terminos: [["Pronunciamiento", "sublevación militar que busca cambiar el gobierno."], ["Pacto de Ostende", "acuerdo de progresistas y demócratas contra Isabel II, en 1866."], ["Sexenio Democrático", "periodo de 1868 a 1874."]],
    error: "Confundirlo con la guerra civil de 1936 por las palabras «sublevados» y «gubernamentales»."
  },
  "mc-2023-arte": {
    pista: "Mira los cristales del suelo. ¿Por qué llevan pintado el paisaje?",
    pasos: [
      "Identifica: René Magritte, _La llave de los campos_, 1936. Museo Thyssen, Madrid.",
      "Describe: ventana de frente, cortinas simétricas, dibujo preciso, color plano y luz tranquila. Lo extraño está en la lógica, no en la técnica.",
      "Interpreta: el cristal se confundía con el paisaje que dejaba ver. Magritte pregunta si vemos las cosas o su imagen.",
      "Sitúa: surrealismo belga, figurativo y conceptual. Compáralo con _La condición humana_ y con el automatismo de Miró o Masson."
    ],
    terminos: [["Surrealismo", "movimiento que explora lo inconsciente y lo irracional, desde 1924."], ["Automatismo", "creación sin control consciente."], ["Llave de los campos", "expresión francesa para «libertad» o «vía libre»."]],
    error: "Buscar un símbolo fijo para cada objeto. Magritte rechazaba esas claves."
  },
  "cb-2026-a-historia": {
    pista: "Es un cuadro, no una foto. ¿Quién querría ver así un desembarco, y cuándo?",
    pasos: [
      "Clasifica: pintura de historia de José Moreno Carbonero, 1929. Imagen conmemorativa de un hecho del 8 de septiembre de 1925.",
      "Analiza: barcazas, buques, humo y la bandera, con las tropas en primer plano. Destaca el orden y el esfuerzo; apenas aparece el enemigo.",
      "Contextualiza: protectorado de 1912, Annual en 1921, dictadura de Primo de Rivera, ataque rifeño a la zona francesa y operación conjunta.",
      "Valora: útil para saber cómo se quiso recordar. Limitada para conocer las bajas, el uso de armas químicas en la guerra o la visión rifeña."
    ],
    terminos: [["Desembarco anfibio", "operación que coordina fuerzas de mar, tierra y aire."], ["Africanistas", "militares que hicieron carrera en Marruecos."], ["Pintura de historia", "género que representa hechos memorables."]],
    error: "Usarlo como si fuera un testimonio neutral. Se pintó cuatro años después y durante la dictadura vencedora."
  },
  "cb-2026-a-geografia": {
    pista: "Hay una N y una S sobre el dibujo. ¿Los árboles cambian a la misma altura en los dos lados?",
    pasos: [
      "Clasifica: cliserie o diagrama de vegetación, con altitud hasta 3 000 m y dos vertientes. Parece la cordillera Cantábrica.",
      "Describe los pisos: basal con roble al norte y encina al sur, montano con haya, rebollo y robledales, subalpino de landa y alpino de prados.",
      "Explica: la temperatura baja con la altura, el norte recibe humedad y sombra, y el sur es más seco y soleado.",
      "Compara: Pirineos, con pino negro en el piso subalpino; Sistema Central, con piorno; y Canarias, por el mar de nubes. Añade la acción humana."
    ],
    terminos: [["Cliserie", "sucesión de la vegetación según la altitud."], ["Umbría y solana", "ladera de sombra y ladera soleada."], ["Efecto foehn", "aire que descarga al subir y baja más seco y cálido."]],
    error: "Olvidar que es un esquema. En una montaña real, los pisos se interrumpen por el relieve, el suelo y el uso humano."
  },
  "cb-2026-a-arte": {
    pista: "En una mesa sobran cosas y en la otra casi no hay. ¿Qué dice esa diferencia?",
    pasos: [
      "Identifica: Zurbarán, _Bodegón con cacharros_, hacia 1650; Clara Peeters, bodegón de flores y copa dorada, 1611. Los dos, en el Prado.",
      "Zurbarán: cuatro piezas en fila, punto de vista frontal, luz lateral y fondo negro. Silencio, volumen y materia.",
      "Peeters: objetos caros, texturas y reflejos. En la copa dorada aparece su propio rostro reflejado.",
      "Compara: austeridad española y lujo de Amberes; el mismo interés por lo real. Añade el lugar de una mujer pintora en el siglo XVII."
    ],
    terminos: [["Bodegón", "pintura de alimentos, flores u objetos sin acción."], ["Tenebrismo", "contraste fuerte entre luz y sombra."], ["Autorretrato oculto", "imagen del artista escondida en un objeto."]],
    error: "Dar por seguro un significado religioso en el Zurbarán. Es una lectura posible, no un hecho."
  },
  "cb-2026-b-historia": {
    pista: "Las dos eran abogadas, diputadas y republicanas. ¿En qué punto exacto se separan?",
    pasos: [
      "Clasifica: dos discursos parlamentarios del 1 de octubre de 1931, en el debate de la Constitución. Kent, radical socialista; Campoamor, radical.",
      "Compara: Kent acepta la capacidad de la mujer, pero teme su voto para la República; Campoamor lo defiende como derecho, sin condiciones.",
      "Contextualiza: las mujeres podían ser elegidas, pero no votar. Se aprobó por 161 votos contra 121 y quedó en el artículo 36.",
      "Saca consecuencias: primer voto en elecciones generales en 1933, triunfo de la derecha por varias causas y final de ese derecho libre con la dictadura."
    ],
    terminos: [["Sufragio activo", "derecho a votar."], ["Sufragio pasivo", "derecho a ser elegido."], ["Oportunidad política", "argumento que mide el momento y no el derecho."]],
    error: "Culpar al voto femenino de la derrota de 1933. Influyeron la división de la izquierda, la abstención anarquista y la ley electoral."
  },
  "cb-2026-b-geografia": {
    pista: "El enunciado pide el tipo de meteorización. Fíjate en la forma: bolas, suelo verde o cantos sueltos.",
    pasos: [
      "Imagen 1: granito con diaclasas. El agua altera los bordes y deja bolos; la erosión los saca a la luz. Domina la meteorización química.",
      "Imagen 2: ladera lluviosa y templada, con suelo profundo y raíces. Se suman acción química y biológica, y el río y el uso ganadero dan forma al valle.",
      "Imagen 3: caliza en capas inclinadas, con escarpe y fragmentos al pie. Hay rotura física por cambios de temperatura y hielo, y también disolución.",
      "Explica siempre los tres factores: roca, clima y relieve. Cierra con ejemplos: La Pedriza, valles pasiegos y sierras calizas."
    ],
    terminos: [["Diaclasa", "grieta de la roca sin desplazamiento."], ["Gelifracción", "rotura de la roca por el agua que se hiela en sus grietas."], ["Derrubios", "fragmentos acumulados al pie de una pared."]],
    error: "Confundir meteorización con erosión. La primera altera la roca en su sitio; la segunda se lleva el material."
  },
  "cb-2026-b-arte": {
    pista: "Mira la torre: no es cuadrada. ¿Conoces otras iglesias de la época con torres así?",
    pasos: [
      "Identifica: colegiata de San Martín de Elines, en Valderredible, románico de comienzos del siglo XII.",
      "Analiza: una nave, crucero, ábside semicircular con arquerías ciegas y ventanas, torre cilíndrica y sillería.",
      "Contextualiza: repoblación, comunidades de canónigos, vida rural del alto Ebro y difusión del románico por el Camino.",
      "Relaciona con San Martín de Frómista por las torres cilíndricas, y con las colegiatas cántabras de Santillana, Cervatos y Castañeda."
    ],
    terminos: [["Colegiata", "iglesia con cabildo de canónigos, sin ser catedral."], ["Arquería ciega", "serie de arcos pegados al muro, sin abertura."], ["Canecillo", "pieza que sostiene la cornisa, a menudo esculpida."]],
    error: "Llamarla mozárabe. Pudo haber un edificio anterior, pero lo que muestran las fotos es románico."
  },
  "cb-2021-a-historia": {
    pista: "Busca qué desaparece y en qué lengua se juzgará desde ahora. ¿Qué guerra acaba de terminar?",
    pasos: [
      "Clasifica: texto jurídico, fuente primaria. Decreto de Nueva Planta de Cataluña, Felipe V, 1716. El examen lo toma de la Novísima Recopilación.",
      "Analiza: Capitán General con la Audiencia, castellano en las causas, regidores nombrados, cargos suprimidos y somatenes prohibidos.",
      "Contextualiza: guerra de Sucesión, toma de Barcelona en 1714 y decretos anteriores para Valencia, Aragón y Mallorca.",
      "Valora: fin de las instituciones propias, con el derecho civil catalán conservado en buena parte. Explica el modelo borbónico y su memoria política."
    ],
    terminos: [["Audiencia", "tribunal superior, que aquí también gobierna."], ["Corregidor", "delegado del rey en un territorio o ciudad."], ["Somatén", "grupo de vecinos armados que se reunía ante un peligro."]],
    error: "Decir que el decreto abolió todo el derecho catalán. Suprimió el público; el civil siguió vigente."
  },
  "cb-2021-a-geografia": {
    pista: "Tapa la leyenda y busca lo que ya conoces: Canarias tiene un color propio. ¿Por qué?",
    pasos: [
      "Clasifica: mapa temático de unidades del relieve, con la leyenda en blanco. Avisa de que tú pones los nombres.",
      "Asigna: zócalo paleozoico al oeste, cuencas terciarias en Duero, Tajo, Ebro y Guadalquivir, cordilleras alpinas al norte, este y sur, y volcanes en Canarias.",
      "Ordena la historia: orogenia hercínica, mares mesozoicos, orogenia alpina y relleno de cuencas en el Neógeno y el Cuaternario.",
      "Relaciona con el paisaje: penillanuras, sierras de bloques, páramos y campiñas, pliegues y relieve volcánico. Une roca, suelo y usos."
    ],
    terminos: [["Zócalo", "base antigua y rígida, de rocas paleozoicas."], ["Cuenca sedimentaria", "zona hundida que se rellena de materiales."], ["Orogenia alpina", "etapa que levantó Pirineos y Béticas en el Terciario."]],
    error: "Confundir este mapa con el de la España silícea, caliza y arcillosa. Se parecen, pero este explica la estructura y no solo la roca."
  },
  "cb-2021-a-arte": {
    pista: "No es una modelo que posa: está trabajando y nos mira. ¿Qué quiere demostrar?",
    pasos: [
      "Identifica: Sofonisba Anguissola, _Autorretrato ante el caballete_, hacia 1556. Łańcut, Polonia.",
      "Analiza: media figura, fondo oscuro, luz en el rostro y las manos, vestido sobrio y tacto de los materiales.",
      "Interpreta: el cuadro dentro del cuadro es una Virgen con el Niño. Recuerda a san Lucas, patrón de los pintores, y da dignidad al oficio.",
      "Contextualiza: Cremona, familia noble que le dio formación, elogio de Vasari y corte de Felipe II como dama de Isabel de Valois."
    ],
    terminos: [["Autorretrato", "imagen que el artista hace de sí mismo."], ["Manierismo", "arte del siglo XVI que sigue al clasicismo renacentista."], ["Dama de corte", "cargo de compañía de una reina, no de pintora oficial."]],
    error: "Presentarla como una excepción sin contexto. Explica qué le abrió puertas y qué límites tuvo."
  },
  "cb-2021-b-historia": {
    pista: "Todo el mundo recuerda una frase. Léela con la que viene justo antes y la que viene justo después.",
    pasos: [
      "Clasifica: discurso parlamentario de Manuel Azaña, 13 de octubre de 1931, en el debate de la cuestión religiosa.",
      "Ordena: la revolución política está hecha y quedan tres problemas: autonomías, propiedad y laicismo. El religioso es, para él, un problema del Estado.",
      "Explica la frase: no niega que haya católicos. Dice que la Iglesia ya no dirige la cultura ni el Estado.",
      "Saca consecuencias: artículo 26, dimisión de Alcalá-Zamora y Maura, Azaña presidente del Gobierno, ley de Congregaciones de 1933 y movilización católica."
    ],
    terminos: [["Laicismo", "separación entre el Estado y las confesiones religiosas."], ["Artículo 26", "norma constitucional sobre las confesiones y las órdenes religiosas."], ["Cuestión religiosa", "conflicto sobre el lugar de la Iglesia en la vida pública."]],
    error: "Citar «España ha dejado de ser católica» suelta, como un insulto o una estadística."
  },
  "cb-2021-b-geografia": {
    pista: "Compara julio en los dos gráficos. ¿En cuál se queda la lluvia muy por debajo de la línea roja?",
    pasos: [
      "Clasifica: dos climogramas con tabla. Gráfico combinado de doble eje: línea con marcadores para la temperatura y barras para la precipitación.", "Lee los datos: ciudad 1, 19 m, 18,1 °C y 490 mm; ciudad 2, 76 m, 14,3 °C y 737 mm. Amplitudes parecidas: 14,1 y 16 °C.",
      "Aplica la regla: un mes es seco si P es menor que 2T. La ciudad 1 tiene de mayo a septiembre secos; la 2, solo julio.",
      "Explica: anticiclón de las Azores en verano, borrascas atlánticas en invierno para la 1 y lluvias mediterráneas de primavera y otoño para la 2.",
      "Propón la localización con prudencia: costa suratlántica (Huelva) y noreste catalán (Girona). Añade vegetación, ríos y usos."
    ],
    terminos: [["Amplitud térmica", "diferencia entre el mes más cálido y el más frío."], ["Índice de Gaussen", "criterio que llama seco al mes con P menor que 2T."], ["Gota fría o DANA", "masa de aire frío en altura que puede causar lluvias intensas."]],
    error: "Llamar oceánico al segundo por ser más lluvioso. Tiene un mes seco y el verano pasa de 22 °C."
  },
  "cb-2021-b-arte": {
    pista: "Mira la planta de las tres capillas de la cabecera. ¿Qué forma tiene la curva por dentro?",
    pasos: [
      "Clasifica: sección longitudinal y planta. Identifica San Miguel de Escalada, León, consagrada en 913.",
      "Describe: tres naves sobre columnas, arcos de herradura, tres ábsides de herradura dentro de un muro recto, arquería que separa el presbiterio y pórtico lateral.",
      "Contextualiza: monjes llegados de Córdoba y repoblación del valle del Duero bajo los reyes de León.",
      "Discute el nombre: mozárabe, por el origen de los monjes, o de repoblación. Relaciónala con Santiago de Peñalba y San Cebrián de Mazote."
    ],
    terminos: [["Iconostasis", "separación entre el altar y los fieles."], ["Arco de herradura", "el que supera el medio punto."], ["Repoblación", "ocupación y organización de tierras por los reinos cristianos."]],
    error: "Deducir solo por el arco de herradura que es islámica. Ese arco ya se usaba en época visigoda."
  },
  "ar-2025-a1": {
    pista: "El texto manda: «transformad», «suprimid», «romped». ¿Qué escuela critica y qué escuela propone?",
    pasos: [
      "Clasifica: discurso de apertura de curso, fuente primaria, de tono persuasivo. Francisco Giner de los Ríos, Institución Libre de Enseñanza, 1880-1881.",
      "Ordena las ideas: la actividad es natural, hay que quitar barreras en el aula, trabajar en grupos pequeños e investigar. El maestro guía.",
      "Contextualiza: Restauración, circular de Orovio de 1875, expulsión de profesores y fundación de la Institución en 1876. Base krausista.",
      "Traza su huella: Museo Pedagógico, Junta para Ampliación de Estudios, Residencia de Estudiantes y reformas de la Segunda República."
    ],
    terminos: [["Krausismo", "corriente filosófica que defendía razón, tolerancia y educación integral."], ["Libertad de cátedra", "derecho del profesor a enseñar sin censura."], ["Coeducación", "enseñanza de chicos y chicas juntos."]],
    error: "Comentarlo solo como un texto de pedagogía. Es también una respuesta política al control de la enseñanza."
  },
  "ar-2025-a2": {
    pista: "Alguien alista soldados pobres y el autor sospecha de sus motivos. ¿Quién gana con ese cambio?",
    pasos: [
      "Clasifica: texto historiográfico antiguo. Salustio, _La guerra de Jugurta_, capítulo 86, escrito unos sesenta años después.",
      "Explica: Cayo Mario, cónsul en 107 a. C., admite voluntarios sin propiedades. El autor da dos razones: falta de gente y ambición.",
      "Contextualiza: ejército de propietarios en crisis, guerras largas, concentración de la tierra y reformas fallidas de los Gracos.",
      "Saca consecuencias: soldado de oficio, botín y tierras a cambio de lealtad al general, y camino a Sila, Pompeyo y César."
    ],
    terminos: [["Proletario", "ciudadano sin bienes, censado solo por su prole."], ["_Homo novus_", "el primero de su familia que llega al consulado."], ["Optimates y populares", "dos formas de hacer política en Roma, no dos partidos."]],
    error: "Hablar de una «reforma de Mario» repentina y completa. Fue un proceso, y varias de sus piezas son anteriores o posteriores."
  },
  "ar-2025-b1": {
    pista: "Aquí la leyenda sí está. Agrupa sus colores por edad: paleozoico, mesozoico, terciario y cuaternario.",
    pasos: [
      "Clasifica: mapa geomorfológico temático de la provincia de Teruel, con escala gráfica. Mezcla formas, rocas y edades.",
      "Localiza las unidades: sierras del Sistema Ibérico al oeste y sur, fosa de Calatayud-Teruel por el Jiloca y el Alfambra, Maestrazgo y tierras bajas hacia el Ebro.",
      "Explica el origen: zócalo paleozoico, calizas mesozoicas plegadas en la orogenia alpina, superficies de erosión y fosas abiertas después.",
      "Relaciona: karst en Albarracín y Gúdar, glacis y terrazas en los valles, laguna de Gallocanta cerca, y un poblamiento muy disperso y escaso."
    ],
    terminos: [["Glacis", "rampa suave al pie de una montaña."], ["Hogback", "cresta de estratos muy inclinados."], ["Fosa tectónica", "bloque hundido entre fallas."]],
    error: "Leer los colores uno a uno, como una lista. Agrúpalos en tres o cuatro unidades y explica por qué están ahí."
  },
  "ar-2025-b2": {
    pista: "Las dos fotos muestran agua que ha trabajado la roca, pero de forma distinta. En una la rompe y en otra la disuelve.",
    pasos: [
      "Imagen 1: paredes rojizas y verticales de las Rocas del Masmut. Son conglomerados: gravas cementadas de antiguos ríos.",
      "Imagen 2: hoyos circulares en un altiplano cultivado. Son dolinas de Pozondón, en la sierra de Albarracín.",
      "Explica: la 1, por grietas verticales, desplome y erosión del río; la 2, por disolución de la caliza o hundimiento de una cavidad.",
      "Añade vegetación y usos: pinar y carrasca en la primera; secano adaptado a los bordes en la segunda. Valora su interés geológico."
    ],
    terminos: [["Conglomerado", "roca sedimentaria de cantos redondeados unidos por cemento."], ["Dolina", "depresión cerrada de origen kárstico."], ["Diaclasa", "grieta sin desplazamiento."]],
    error: "Llamar caliza a las rocas rojizas de la primera foto. Los cantos sí pueden ser calizos, pero la roca es un conglomerado."
  },
  "ar-2025-c1": {
    pista: "Entorna los ojos: ¿ves un paisaje o manchas ordenadas? Las dos respuestas valen.",
    pasos: [
      "Identifica: Paul Cézanne, _La montaña Sainte-Victoire_, una de las últimas versiones, hacia 1902-1906.",
      "Analiza: pinceladas en planos, azules y ocres que crean el espacio sin perspectiva clásica, y montaña y cielo de la misma materia.",
      "Interpreta: no busca el instante, sino la estructura. Repitió el motivo muchas veces, desde puntos cercanos a Aix.",
      "Relaciona: viene del impresionismo y abre camino al cubismo de Picasso y Braque, y a la abstracción."
    ],
    terminos: [["Postimpresionismo", "nombre que reúne vías distintas tras el impresionismo."], ["Modulación", "uso del color, y no de la sombra, para dar volumen."], ["Serie", "conjunto de obras sobre un mismo motivo."]],
    error: "Quedarse en «pinta la naturaleza con cilindros, esferas y conos». Cita la idea, pero demuéstrala en el cuadro."
  },
  "ar-2025-c2": {
    pista: "Es una planta sin fachada. Busca el círculo central y el lado que termina en punta: ¿qué puede sostener cada uno?",
    pasos: [
      "Clasifica: planta de una torre. Identifica el Turning Torso, Malmö (Suecia), de Santiago Calatrava, inaugurado en 2005.",
      "Lee la planta: núcleo circular con ascensores y escaleras, viviendas alrededor y vértice unido a una estructura exterior de acero.",
      "Relaciona con el alzado: nueve bloques que giran hasta 90 grados. Nace de una escultura suya inspirada en el torso humano.",
      "Contextualiza: antiguo barrio portuario convertido en zona residencial. Debate icono, coste y arquitectura de autor."
    ],
    terminos: [["Núcleo", "eje resistente que reúne ascensores, escaleras e instalaciones."], ["Alzado", "dibujo vertical de un edificio."], ["Edificio icónico", "obra pensada para dar imagen a una ciudad."]],
    error: "Describir solo la torre famosa. El documento es una planta: explica primero lo que se ve en ella."
  },
  "cm-2025-historia": {
    pista: "Quien habla dice «nosotros» y se compara con los vecinos. ¿A qué ciudad quiere diferenciar de la suya?",
    pasos: [
      "Clasifica: discurso fúnebre de Pericles, recreado por Tucídides en el libro II. Atenas, invierno de 431-430 a. C.",
      "Explica las ideas: gobierno de la mayoría, igualdad ante la ley y mérito por encima del origen o la riqueza.",
      "Contextualiza: reformas de Solón, Clístenes y Efialtes, pago por los cargos, guerra del Peloponeso y peste del 430.",
      "Valora: es un ideal con fines políticos. Contrástalo con la exclusión de mujeres, metecos y esclavos."
    ],
    terminos: [["Demos", "conjunto de los ciudadanos."], ["Isonomía", "igualdad ante la ley."], ["Misthos", "pago por ejercer cargos o acudir a tribunales."]],
    error: "Igualar aquella democracia con la actual. Era directa, y solo para los ciudadanos varones.",
    nota: "El fragmento es equivalente: se sabe que cayó este discurso, pero no qué pasaje."
  },
  "cm-2025-geografia": {
    pista: "Hay un mapa y tres dibujos a la derecha. El examen te pide unirlos: ¿a cuál se parece más Madrid?",
    pasos: [
      "Clasifica: mapa temático de alquileres por edificios, 1905, con tres medias por ensanche y tres modelos teóricos de ciudad.",
      "Lee los datos: Ensanche Este, 84,40 pesetas al mes; Norte, 37,00; Sur, 16,26. El este cuesta cinco veces más que el sur.",
      "Explica: Plan Castro de 1860, eje burgués Recoletos-Castellana y barrio de Salamanca; industria, ferrocarril y obreros al sur.",
      "Compara con los modelos: el sectorial, de Hoyt, es el que mejor encaja; añade el concéntrico, de Burgess, y el de núcleos, de Harris y Ullman."
    ],
    terminos: [["Ensanche", "ampliación planificada fuera de la ciudad antigua."], ["Segregación residencial", "separación de grupos sociales en el espacio."], ["Renta del suelo", "valor que tiene una parcela según su localización."]],
    error: "Aplicar los modelos como leyes. Se pensaron para ciudades de Estados Unidos y después de 1905."
  },
  "cm-2025-arte": {
    pista: "Un médico mira el reloj y una monja ofrece una taza. ¿Quién ayuda más a la enferma, según el cuadro?",
    pasos: [
      "Identifica: Pablo Picasso, _Ciencia y caridad_, 1897. Lo pintó con 15 años. Museu Picasso, Barcelona.",
      "Analiza: composición en diagonal hacia la cama, luz desde un lado, tonos pardos y dibujo académico.",
      "Interpreta: la ciencia, a la izquierda; la caridad, a la derecha. Es realismo social, un tema de éxito en los concursos.",
      "Relaciona: formación con su padre, que posó como médico, mención en la Exposición Nacional de 1897 y ruptura posterior con la academia."
    ],
    terminos: [["Realismo social", "pintura de fin de siglo sobre pobreza, trabajo o enfermedad."], ["Exposición Nacional", "concurso oficial que consagraba a los artistas."], ["Academicismo", "arte ajustado a las normas de las academias."]],
    error: "Buscar rasgos cubistas. Aquí importa que domina la tradición antes de abandonarla."
  },
  "cm-2018-geografia": {
    pista: "Los puntos no son todos del mismo tamaño. ¿Qué ofrece el grande que no ofrecen los pequeños?",
    pasos: [
      "Identifica: modelo de los lugares centrales, de Walter Christaller, publicado en 1933 sobre el sur de Alemania.",
      "Describe: un centro mayor, seis medianos y muchos menores. Los hexágonos cubren todo el espacio sin huecos ni solapes.",
      "Explica: cada servicio tiene un umbral, la clientela mínima, y un alcance, la distancia que se está dispuesto a recorrer.",
      "Valora: supone una llanura uniforme y consumidores racionales. Sirve de comparación, no de retrato de la realidad."
    ],
    terminos: [["Umbral", "demanda mínima para que un servicio se mantenga."], ["Alcance", "distancia máxima que recorre la gente para usar un servicio."], ["Jerarquía urbana", "orden de las ciudades según las funciones que ofrecen."]],
    error: "Confundirlo con los anillos de Von Thünen, que explican los usos agrarios, o con los modelos de ciudad."
  },
  "cm-2018-historia": {
    pista: "El autor no se pregunta por qué Japón se industrializó, sino qué tenía ya antes de hacerlo.",
    pasos: [
      "Clasifica: texto historiográfico y, por tanto, fuente secundaria. Es de historia económica, de Paul Bairoch.",
      "Resume la tesis: el Japón de mediados del XIX no partía de cero, y por eso pudo adoptar la técnica europea.",
      "Contextualiza: final del sogunato Tokugawa, llegada de Perry en 1853 y Revolución Meiji desde 1868.",
      "Discute: junto a la base previa pesaron el Estado, la reforma agraria e impositiva y la apertura forzada al comercio."
    ],
    terminos: [["Sogunato", "gobierno militar del _shogun_, con el emperador apartado del poder."], ["Revolución Meiji", "restauración del poder imperial en 1868 y modernización del país."], ["_Zaibatsu_", "grandes grupos industriales y financieros familiares."]],
    error: "Contar la era Meiji sin comentar el argumento del autor, que se refiere a la situación anterior."
  },
  "cm-2018-arte": {
    pista: "Parece un gesto sin tema. Busca la cabeza, los brazos y la boca.",
    pasos: [
      "Identifica: _Grito n.º 7_, de Antonio Saura, 1959. Museo Reina Sofía. Informalismo español.",
      "Analiza: gama de blanco, negro y grises, brochazos rápidos, goteos y materia. La figura se deshace, pero no desaparece.",
      "Relaciona: Saura fundó El Paso en 1957 con Manolo Millares, Rafael Canogar y otros. Mira a Goya, a Velázquez y a la pintura de acción.",
      "Interpreta: el cuerpo que grita se ha leído como angustia existencial y como protesta en la España de Franco."
    ],
    terminos: [["Informalismo", "abstracción europea de posguerra basada en el gesto y la materia."], ["Pintura de acción", "la que deja ver el movimiento del artista al pintar."], ["El Paso", "grupo madrileño de renovación artística, 1957-1960."]],
    error: "Llamarla abstracta sin más. Conserva un motivo humano, y ahí está su fuerza."
  },
  "cm-2015-geografia": {
    pista: "Los cuatro números señalan lugares donde la Tierra se mueve. ¿Se abre, choca o se hunde?",
    pasos: [
      "Clasifica: mapa del relieve terrestre y submarino, por colores y sombreado. Localiza cada número antes de explicarlo.",
      "1 y 2, límites divergentes: el Rift africano separa un continente; la dorsal del Índico crea corteza oceánica.",
      "3, choque de continentes: la placa índica empuja a la euroasiática y levanta el Himalaya y el Tíbet.",
      "4, subducción: la placa pacífica se hunde bajo la filipina y forma fosas y arcos de islas volcánicas. Cierra con el riesgo sísmico."
    ],
    terminos: [["Dorsal", "cordillera submarina donde se forma corteza oceánica."], ["Subducción", "hundimiento de una placa bajo otra."], ["_Rift_", "fosa alargada donde la corteza se estira y se rompe."]],
    error: "Describir solo montañas y mares. La pregunta de fondo es qué ocurre entre las placas."
  },
  "cm-2015-historia": {
    pista: "El de uniforme pregunta qué se celebra. La respuesta le ofende. ¿Qué victoria no tenía el Ejército?",
    pasos: [
      "Clasifica: viñeta satírica de prensa, fuente primaria. _¡Cu-Cut!_, Barcelona, 23 de noviembre de 1905. Dibuja Joan Junceda.",
      "Explica el chiste: hay un «banquete de la victoria». «Ah, serán paisanos», responde el militar, porque los suyos solo tenían derrotas.",
      "Contextualiza: desastre de 1898, triunfo electoral de la Lliga Regionalista y malestar militar.",
      "Consecuencias: asalto a las redacciones de _¡Cu-Cut!_ y _La Veu de Catalunya_, Ley de Jurisdicciones de 1906 y Solidaridad Catalana."
    ],
    terminos: [["Ley de Jurisdicciones", "la de 1906, que pasó a los tribunales militares las ofensas al Ejército y a la patria."], ["Lliga Regionalista", "partido catalanista conservador, fundado en 1901."], ["Solidaridad Catalana", "coalición de partidos catalanes que ganó las elecciones de 1907."]],
    error: "Quedarse en la gracia del dibujo. Lo importante es lo que provocó."
  },
  "cm-2015-arte": {
    pista: "Compáralo con _El beso_ de Rodin. ¿Qué ha quitado el escultor?",
    pasos: [
      "Identifica: _El beso_, de Constantin Brancusi, 1907-1908. Existen varias versiones en piedra.",
      "Analiza: talla directa, un solo bloque, simetría y brazos planos que rodean el conjunto. Los dos perfiles forman un único ojo.",
      "Relaciona: rechaza el modelado de Rodin, en cuyo taller estuvo poco tiempo, y mira al arte arcaico, popular y africano.",
      "Valora: reduce la figura a lo esencial y abre el camino de la escultura abstracta del siglo XX."
    ],
    terminos: [["Talla directa", "trabajar la piedra sin copiar antes un modelo en barro o yeso."], ["Primitivismo", "interés moderno por artes ajenas a la tradición académica."], ["Bulto redondo", "escultura que puede verse desde todos los lados."]],
    error: "Decir que es tosca. La sencillez es buscada, no falta de oficio."
  },
  "ce-2021-a-historia": {
    pista: "Los apartados 2 y 6 parecen empujar en direcciones opuestas. ¿Cómo se concilian?",
    pasos: [
      "Clasifica: texto jurídico-político, fuente primaria, resolución de la Asamblea General de la ONU de 1960.",
      "Ordena el contenido: los considerandos explican por qué; los siete puntos dicen qué se declara. Lo central es la libre determinación.",
      "Contextualiza: 1960 es el año de África, con diecisiete independencias. Pesan Bandung, la guerra fría y la guerra de Argelia.",
      "Valora: no obligaba como un tratado, pero deslegitimó el colonialismo. El respeto a las fronteras heredadas evitó unas guerras y dejó otras abiertas."
    ],
    terminos: [["Libre determinación", "derecho de un pueblo a decidir su condición política."], ["Territorio no autónomo", "el que aún no se gobierna plenamente a sí mismo, según la Carta de la ONU."], ["Fideicomiso", "territorio administrado por otro Estado bajo control de la ONU."]],
    error: "Leer solo el derecho a la independencia y olvidar el punto 6, que protege la integridad de los Estados."
  },
  "ce-2021-b-historia": {
    pista: "Hay dos argumentos: uno viene de los santos y otro, de los sabios. ¿Quiénes son esos sabios?",
    pasos: [
      "Clasifica: texto jurídico y doctrinal, fuente primaria, del siglo XIII, promovido por Alfonso X.",
      "Analiza: dos justificaciones del poder, la religiosa (vicario de Dios) y la natural (la cabeza y el cuerpo).",
      "Contextualiza: recepción del derecho romano y de Aristóteles, y un rey que quiere legislar para todo el reino y aspira al Imperio.",
      "Valora: choca con los fueros y con la nobleza. Las Partidas no se aplican con fuerza hasta el Ordenamiento de Alcalá de 1348, como derecho supletorio."
    ],
    terminos: [["Vicario", "quien hace las veces de otro; aquí, de Dios en lo temporal."], ["Derecho común", "el formado sobre el derecho romano y el canónico."], ["Organicismo político", "idea de la sociedad como un cuerpo con funciones distintas."]],
    error: "Llamarlo absolutismo. El rey debe mantener justicia, y su poder real estaba muy limitado."
  },
  "ce-2021-a-geografia": {
    pista: "Las capas están casi horizontales y la roca se ha gastado de forma desigual. ¿Qué agente la disuelve?",
    pasos: [
      "Describe: torres de estratos horizontales, grietas, bloques caídos y matorral en los huecos con suelo.",
      "Explica: caliza jurásica formada en un mar y elevada en la orogenia alpina. El agua con dióxido de carbono la disuelve por las grietas; el hielo la rompe.",
      "Nombra las formas: callejones, lapiaces y dolinas. El suelo de arcilla queda en el fondo.",
      "Relaciona: poco suelo, agua que se infiltra, uso ganadero, acuífero para los pueblos y turismo.",
      "Cierra con el impacto y las medidas: senderos señalados, cupos en días punta y control del ganado. Es paraje natural."
    ],
    terminos: [["Karst", "relieve formado por la disolución de rocas solubles, sobre todo calizas."], ["Dolina", "depresión cerrada, de fondo arcilloso."], ["Gelifracción", "rotura de la roca por el agua que se hiela en sus grietas."]],
    error: "Decir que lo ha tallado el viento. El agua y el hielo hacen casi todo el trabajo."
  },
  "ce-2021-b-geografia": {
    pista: "Fíjate en los grupos de 15 a 34 años. ¿Por qué hay menos que niños y que padres?",
    pasos: [
      "Clasifica: pirámide de población, un doble histograma de barras horizontales, en cifras absolutas.",
      "Describe: base ancha para España, entrante entre 15 y 34 años, máximo entre 40 y 49 y cúspide estrecha.",
      "Explica: natalidad más alta que la media, salida de jóvenes a estudiar y trabajar, y presencia de militares y funcionarios. El máximo adulto es del _baby boom_.",
      "Compara con España: más joven y con menos mayores. Consecuencias: escuelas, empleo juvenil y densidad muy alta en unos 19 km²."
    ],
    terminos: [["Cohorte", "personas nacidas en un mismo periodo."], ["Razón de masculinidad", "hombres por cada cien mujeres."], ["Pirámide regresiva", "la que tiene la base más estrecha que el centro."]],
    error: "Leer las barras como porcentajes: el eje está en número de personas."
  },
  "ce-2021-arte": {
    pista: "Antes de elegir, piensa en cuál puedes hablar de forma, función y contexto sin repetirte.",
    pasos: [
      "Identifica las seis en dos minutos: arte taifa, Secesión vienesa, helenismo, hierro soldado de vanguardia, gótico y tenebrismo.",
      "Elige una por arte. Conviene que sean de épocas distintas para mostrar amplitud.",
      "Aplica el mismo orden a las tres: identificación, análisis formal, significado y función, contexto.",
      "Cierra con un hilo común. Por ejemplo, la luz: decoración que la filtra, superficie que la refleja o vela que construye la escena."
    ],
    terminos: [["Taifa", "cada reino surgido al romperse el califato de Córdoba."], ["Secesión", "grupo vienés que rompió con el arte oficial en 1897."], ["Tenebrismo", "contraste fuerte de luz y sombra."]],
    error: "Comentar las seis. Se piden tres, y el tiempo no da para más."
  },
  "ml-2021-a-historia": {
    pista: "Propone tres caminos y dice cuál es mejor y cuál más eficaz. No son el mismo.",
    pasos: [
      "Clasifica: memorial secreto, texto político y fuente primaria. El valido se dirige al rey.",
      "Analiza los tres caminos: mezclar a las élites, negociar con la fuerza a la vista y provocar un tumulto para imponer las leyes de Castilla.",
      "Contextualiza: monarquía compuesta, tregua acabada con los holandeses, guerra de los Treinta Años y una Castilla agotada.",
      "Relaciona con la Unión de Armas (1626) y con las rebeliones de Cataluña y Portugal en 1640. Compara con los decretos de Nueva Planta."
    ],
    terminos: [["Valido", "persona de confianza en quien el rey delega el gobierno."], ["Monarquía compuesta", "la que reúne territorios con leyes e instituciones propias."], ["Unión de Armas", "plan para que todos los reinos aportaran soldados."]],
    error: "Presentarlo como un programa aplicado. Era un consejo reservado, y lo que se intentó fue la Unión de Armas."
  },
  "ml-2021-b-historia": {
    pista: "Un color ocupa casi todo el mapa. ¿Qué pasó entre 1960 y 1962?",
    pasos: [
      "Clasifica: mapa histórico temático, por tramos de fecha de independencia. Fuente secundaria.",
      "Describe las oleadas: norte en los cincuenta, gran mayoría hacia 1960, colonias portuguesas en 1974-1975 y sur más tarde.",
      "Explica las causas: desgaste europeo tras 1945, nacionalismo africano, las dos superpotencias y la ONU.",
      "Distingue vías: pactada, como en Ghana, y con guerra, como en Argelia o Angola. Señala el Sáhara Occidental, pendiente.",
      "Cierra con las consecuencias: fronteras heredadas, Estados frágiles y neocolonialismo."
    ],
    terminos: [["Neocolonialismo", "dependencia económica o política tras la independencia formal."], ["Panafricanismo", "movimiento por la unidad de los pueblos africanos."], ["_Uti possidetis_", "respeto de los límites heredados de la colonia."]],
    error: "Tratar la descolonización como un regalo de las metrópolis."
  },
  "ml-2021-a-geografia": {
    pista: "Las regiones que más crecen no son las más ricas. ¿Dónde están?",
    pasos: [
      "Clasifica: mapa de coropletas para el crecimiento, con símbolos proporcionales para las ciudades.",
      "Describe: grandes metrópolis en el eje de Londres a Milán, y crecimiento fuerte en el este y en la periferia.",
      "Explica: los países recién incorporados partían de niveles bajos y recibían inversión y fondos. El centro crecía menos, pero concentraba el mando.",
      "Matiza: es la situación anterior a la crisis de 2008. Relaciona con la cohesión territorial y el modelo policéntrico."
    ],
    terminos: [["Jerarquía urbana", "orden de las ciudades por tamaño y funciones."], ["Convergencia", "reducción de la distancia entre regiones ricas y pobres."], ["Policentrismo", "reparto de funciones entre varias ciudades."]],
    error: "Confundir crecimiento con riqueza: el color mide una variación, no un nivel."
  },
  "ml-2021-b-geografia": {
    pista: "Hay un desierto junto al mar más grande del mundo. ¿Por qué no llueve allí?",
    pasos: [
      "Clasifica: mapa corocromático, de manchas de color, con los climas rotulados.",
      "Describe por conjuntos: selva y sabana en el norte y el centro, templados húmedos en el sureste, desierto costero al oeste y frío en los Andes y el sur.",
      "Explica los factores: latitud, altitud, barrera andina, anticiclón del Pacífico y corriente fría de Humboldt.",
      "Pasa a las consecuencias: poca población en la Amazonia, ciudades de altura en los Andes y agricultura en la Pampa.",
      "Añade impacto y medidas: deforestación, retroceso de glaciares y El Niño."
    ],
    terminos: [["Corriente de Humboldt", "corriente fría que recorre Perú y Chile."], ["Sombra de lluvia", "sequedad del lado de la montaña opuesto al viento húmedo."], ["El Niño", "calentamiento del Pacífico ecuatorial que altera las lluvias."]],
    error: "Recitar los climas uno por uno. Agrúpalas y busca la causa."
  },
  "ml-2021-a-arte": {
    pista: "El tema puede ser el mismo, pero entre las dos hay casi dos mil años. ¿Qué busca cada una?",
    pasos: [
      "Identifica: relieve griego del estilo severo y pintura del _Quattrocento_ florentino.",
      "Compara la forma: paños mojados y simetría frente a línea ondulante, poca profundidad y una figura que apenas pesa.",
      "Compara la función: probable uso religioso frente a un encargo privado y culto, cercano a los Médici.",
      "Interpreta: en Botticelli, el mito se ha leído como la belleza que eleva el alma, según el neoplatonismo. Avisa de que la lectura se discute.",
      "Concluye: el Renacimiento no copia lo antiguo, lo vuelve a usar."
    ],
    terminos: [["Estilo severo", "fase de la escultura griega entre el arcaísmo y el clasicismo."], ["Paños mojados", "tela pegada al cuerpo que deja ver la anatomía."], ["Neoplatonismo", "filosofía que une a Platón con el cristianismo."]],
    error: "Comentar una y después la otra sin compararlas."
  },
  "ml-2021-b-arte": {
    pista: "Una se proyectó primero como templo a la gloria del Ejército. ¿Cuál, y cómo se nota?",
    pasos: [
      "Identifica: templo neoclásico de época napoleónica y capilla del movimiento moderno.",
      "Compara la forma: orden corintio, simetría y sillería frente a muros curvos, hormigón y planta libre.",
      "Compara la luz: interior oscuro con cúpulas frente a huecos pequeños de vidrio de color repartidos por el muro.",
      "Interpreta la función: la Madeleine nace como monumento y acaba en iglesia; Ronchamp se piensa para el recogimiento y la peregrinación.",
      "Concluye con el cambio en Le Corbusier: del racionalismo de los años veinte a una arquitectura escultórica."
    ],
    terminos: [["Períptero", "templo rodeado de columnas."], ["Hormigón visto", "el que se deja sin revestir."], ["Neoclasicismo", "vuelta a las formas grecorromanas desde mediados del siglo XVIII."]],
    error: "Juzgar cuál es más bonita. Se pide comparar cómo resuelve cada una un mismo uso."
  },
  "ga-2019-a-historia": {
    pista: "La fecha está en las primeras palabras: se da con el nombre de dos personas.",
    pasos: [
      "Clasifica: inscripción latina en bronce, _tabula hospitalis_, fuente primaria. Se fecha por los cónsules del año 132, con Adriano.",
      "Explica el contenido: una comunidad indígena y un militar romano, con sus descendientes, se comprometen a hospitalidad mutua.",
      "Sitúa: Hispania Citerior, _conventus_ de Bracara; los coelernos vivían en castros del valle del Miño.",
      "Interpreta la romanización: lengua, derecho y soporte romanos para un vínculo que ya existía entre los pueblos indígenas.",
      "Concluye: integrarse no era dejar de ser coelerno, sino buscar un patrono."
    ],
    terminos: [["_Hospitium_", "pacto de amistad y protección mutua, que se hereda."], ["_Conventus_", "distrito judicial dentro de una provincia."], ["Cohorte", "unidad auxiliar de unos quinientos hombres."]],
    error: "Reducirlo a traducir. Lo importante es quién pacta con quién y para qué."
  },
  "ga-2019-a-geografia": {
    pista: "Mira qué símbolos se repiten donde hay más población china.",
    pasos: [
      "Clasifica: mapa de color por países, con símbolos de actividad. Avisa de que usa cifras absolutas, poco adecuadas para coropletas.",
      "Describe: focos en Sudáfrica, Nigeria, Argelia, Sudán y Angola; petróleo, minas y obras.",
      "Explica: China busca materias primas, mercados y apoyo diplomático; África, infraestructuras y crédito sin condiciones políticas.",
      "Valora las dos caras: carreteras, puertos y empleo frente a deuda, impacto ambiental y poca transferencia de técnica.",
      "Relaciona con la Nueva Ruta de la Seda y con el debate sobre el neocolonialismo."
    ],
    terminos: [["Nueva Ruta de la Seda", "plan chino de infraestructuras y comercio, anunciado en 2013."], ["Extractivismo", "economía basada en exportar recursos sin transformar."], ["Cooperación Sur-Sur", "la que se da entre países en desarrollo."]],
    error: "Presentar a China como salvadora o como nueva colonizadora sin dar datos de ambos lados."
  },
  "ga-2019-a-arte": {
    pista: "No tienen alas. ¿Cómo sabemos que son ángeles?",
    pasos: [
      "Identifica: tabla del políptico de Gante, de Hubert y Jan van Eyck, terminado en 1432. Primitivos flamencos.",
      "Analiza: óleo en veladuras, detalle de joyas y brocados, y rostros distintos según la nota que cantan.",
      "Sitúa la tabla en el conjunto: en el registro superior, junto a Dios, la Virgen, el Bautista y los ángeles músicos, sobre la _Adoración del Cordero místico_.",
      "Contextualiza: encargo de Joos Vijd y Elisabeth Borluut, burgueses de Gante, para su capilla.",
      "Valora: une devoción y observación del mundo real, y la técnica influirá en toda Europa."
    ],
    terminos: [["Políptico", "retablo de varias tablas articuladas."], ["Veladura", "capa transparente de óleo sobre otra ya seca."], ["Donante", "quien paga la obra y a veces aparece en ella."]],
    error: "Decir que Van Eyck inventó el óleo. Ya existía; él lo llevó a otro nivel."
  },
  "ga-2019-b-historia": {
    pista: "Empieza como guerra de religión en Bohemia. ¿Por qué acaba con la católica Francia al lado de los protestantes?",
    pasos: [
      "Clasifica el mapa y sitúa: Imperio dividido en centenares de territorios, los Habsburgo de Viena y Madrid, y Francia en medio.",
      "Ordena las fases: bohemia (1618), danesa, sueca y francesa (desde 1635). Hechos: Montaña Blanca, Lützen, Nördlingen y Rocroi.",
      "Responde a cada campo pedido: geopolítica, sociedad (hambre, peste y pérdida de población en el Imperio), religión y finanzas (deuda, quiebras de la Corona hispánica).",
      "Cierra con Westfalia: soberanía de los príncipes, independencia de las Provincias Unidas y nuevo equilibrio europeo."
    ],
    terminos: [["Paz de Westfalia", "tratados de 1648 que cerraron la guerra."], ["_Cuius regio, eius religio_", "el príncipe fija la religión de su territorio."], ["Defenestración de Praga", "inicio de la rebelión de Bohemia, en 1618."]],
    error: "Explicarla solo por la religión."
  },
  "ga-2019-b-geografia": {
    pista: "El agua está quieta. ¿Es natural ese nivel?",
    pasos: [
      "Describe: valle estrecho, meandro encajado, laderas de roca y vegetación desigual según la orientación.",
      "Explica: zócalo antiguo de granito y rocas metamórficas, levantado y fracturado en la orogenia alpina; el río se encajó en las fracturas.",
      "Usa el mapa: curvas muy juntas en las laderas y separadas arriba, en la superficie llana. Calcula un desnivel.",
      "Relaciona con lo humano: viñedo en bancales, monasterios, aldeas en la parte alta y embalses hidroeléctricos.",
      "Valora impacto y medidas: energía y turismo frente a valles inundados y bancales abandonados; apoyo a la viticultura de montaña."
    ],
    terminos: [["Meandro encajado", "curva de un río que ha quedado hundida en la roca."], ["Bancal", "terraza construida para cultivar una ladera; en gallego, _socalco_."], ["Zócalo", "base de rocas muy antiguas y rígidas."]],
    error: "Describir solo la foto y olvidar el mapa, que da las cifras."
  },
  "ga-2019-b-arte": {
    pista: "Se llama Torres Blancas, pero es una sola y es gris.",
    pasos: [
      "Identifica: edificio de viviendas de Sáenz de Oiza, promovido por Juan Huarte. Madrid, años sesenta.",
      "Analiza: estructura de muros y cilindros de hormigón armado visto, sin pilares; terrazas curvas y servicios en la corona.",
      "Relaciona: organicismo de Wright, el Le Corbusier tardío y el brutalismo. La imagen del árbol explica el conjunto.",
      "Contextualiza: desarrollismo, crecimiento de Madrid y promotores que apuestan por la arquitectura moderna.",
      "Valora: un modelo de vivienda en altura distinto del bloque repetido, aunque caro y para pocos."
    ],
    terminos: [["Organicismo", "arquitectura que busca la unidad y las formas de la naturaleza."], ["Brutalismo", "corriente que deja a la vista el hormigón."], ["Hormigón armado", "el que lleva dentro barras de acero."]],
    error: "Llamarlo racionalista por ser moderno."
  },
  "vc-2019-geografia": {
    pista: "La línea de España tiene una cima. Busca el año y piensa en lo que pasó después.",
    pasos: [
      "Clasifica: gráfico combinado. Líneas para la evolución por países y barras agrupadas, bajo cero, para la distancia de España a la OCDE y a la UE.",
      "Describe: Corea del Sur sube hasta superar el 4 %; Japón y Alemania, alrededor del 3 %; España pasa de cerca del 0,8 % a un máximo hacia 2010 y luego baja.",
      "Explica: crisis, recortes, empresas pequeñas y peso de sectores con poca investigación.",
      "Matiza: es un porcentaje del PIB, no una cantidad. Si el PIB cae, la tasa puede aguantar.",
      "Cierra con las consecuencias y las medidas: productividad, salida de investigadores y colaboración entre universidad y empresa."
    ],
    terminos: [["I+D", "investigación y desarrollo."], ["OCDE", "organización que reúne sobre todo a economías desarrolladas."], ["Productividad", "producción obtenida por hora o por trabajador."]],
    error: "Leer las barras de abajo como gasto negativo. Son una diferencia."
  },
  "vc-2019-historia": {
    pista: "No promete que todos sabrán lo mismo. ¿Qué promete entonces?",
    pasos: [
      "Clasifica: ensayo político y pedagógico, fuente primaria, de la Revolución francesa en su fase moderada.",
      "Resume la tesis: sin instrucción, la igualdad de derechos es papel mojado. El Estado debe evitar la desigualdad que crea dependencia.",
      "Relaciona con la Ilustración: razón, progreso y ciudadanía. Condorcet defendió también los derechos de las mujeres.",
      "Contextualiza: Constitución de 1791, plan de instrucción pública de 1792 y muerte del autor en prisión, en 1794.",
      "Proyecta: escuela pública, laica y gratuita del siglo XIX, y el debate actual entre igualdad de derechos y de oportunidades."
    ],
    terminos: [["Instrucción pública", "enseñanza a cargo del Estado."], ["Ciudadano activo", "el que podía votar según la Constitución de 1791."], ["Igualdad de oportunidades", "mismas condiciones de partida para todos."]],
    error: "Atribuirle la igualdad de resultados: acepta que unos sabrán más que otros."
  },
  "vc-2019-arte": {
    pista: "Las tres se identifican, pero solo una se comenta. Reparte bien el tiempo.",
    pasos: [
      "Identifica las tres en pocas líneas: estilo, cronología y función. Si dudas del autor, da el círculo y la época.",
      "Elige la que mejor domines y di por qué la eliges.",
      "Si es la iglesia: nave única, capillas entre contrafuertes y muros sobrios, propios del gótico de la Corona de Aragón.",
      "Si es Salzillo: madera policromada, gesto amable, paso del Barroco al rococó. Si es la _Piedad_: tabla de hacia 1500, entre lo flamenco y lo italiano.",
      "Cierra con el valor patrimonial y su uso en el aula."
    ],
    terminos: [["Gótico mediterráneo", "variante de naves anchas y muros macizos."], ["Policromía", "capa de color sobre la talla."], ["_Piedad_", "la Virgen con Cristo muerto en brazos."]],
    error: "Olvidar la identificación de las otras dos, que también puntúa."
  },
  "ga-2018-a-historia": {
    pista: "No pide volver sin más a la Constitución. ¿Qué quiere hacer con ella?",
    pasos: [
      "Clasifica: manifiesto político, fuente primaria. Lo dirige un militar a los españoles para justificar una sublevación.",
      "Analiza: culpa a los consejeros y no al rey, pide Cortes elegidas y admite reformar la Constitución de 1812.",
      "Contextualiza: Fernando VII anula la obra de Cádiz en mayo de 1814. Porlier, héroe de la guerra, se levanta en A Coruña en septiembre de 1815 y es ahorcado.",
      "Relaciona con la serie: Mina (1814), Lacy (1817) y Riego (1820), el único que triunfa.",
      "Valora: el pronunciamiento se convierte en la vía habitual del liberalismo ante un régimen sin cauces legales."
    ],
    terminos: [["Pronunciamiento", "rebelión de un grupo militar que espera el apoyo del resto para cambiar el Gobierno."], ["Sexenio absolutista", "periodo de 1814 a 1820."], ["Cortes extraordinarias", "las reunidas en Cádiz entre 1810 y 1813."]],
    error: "Confundirlo con el pronunciamiento de Riego, que es de 1820 y sí triunfó."
  },
  "ga-2018-a-geografia": {
    pista: "Fíjate en el color de los círculos antes que en su tamaño.",
    pasos: [
      "Clasifica: mapa de símbolos proporcionales por cuencas, en hectómetros cúbicos. El color separa saldo positivo y negativo.",
      "Describe: grandes excedentes en Galicia y el Norte, Ebro, Tajo y Duero; déficit en el Júcar, el Segura, el Sur, el Pirineo oriental y las islas.",
      "Explica: menos lluvia y más evaporación en el este, unidas a regadío, turismo y población.",
      "Impacto: acuíferos agotados, salinización y conflictos entre territorios. Cita el trasvase Tajo-Segura, en servicio desde 1979.",
      "Medidas: ahorro, modernizar regadíos, reutilizar, desalar y revisar la demanda. Matiza que «excedente» no significa agua sin uso: el río también la necesita."
    ],
    terminos: [["Balance hídrico", "diferencia entre los recursos y la demanda."], ["Caudal ecológico", "el mínimo que un río necesita para mantener su vida."], ["Estrés hídrico", "demanda cercana o superior a los recursos."]],
    error: "Concluir que basta con trasvasar. Es una opción, con costes y conflictos."
  },
  "ga-2018-a-arte": {
    pista: "Las tres escenas cuentan una sola historia. Ordénalas.",
    pasos: [
      "Identifica: portada románica del Camino de Santiago, en el brazo sur del crucero de San Isidoro de León, siglo XII.",
      "Analiza: arquivoltas, columnas y tímpano en tres partes. Descendimiento en el centro, Ascensión y Marías ante el sepulcro a los lados.",
      "Observa el estilo: figuras que se adaptan al marco, pliegues marcados y más volumen que en la puerta del Cordero. Se vincula al maestro Esteban.",
      "Interpreta: muerte, resurrección y ascensión, junto a la puerta por la que el peregrino buscaba el perdón.",
      "Contextualiza: patrocinio de la monarquía leonesa y llegada de formas de Toulouse y Santiago."
    ],
    terminos: [["Tímpano", "espacio entre el dintel y las arquivoltas de una portada."], ["Arquivolta", "cada arco de una portada abocinada."], ["Mocheta", "pieza saliente que sostiene el dintel."]],
    error: "Describir cada figura y no decir para qué servía una puerta así."
  },
  "ga-2018-b-historia": {
    pista: "¿Fue el partido la causa de la guerra o el lugar donde se vio lo que ya pasaba?",
    pasos: [
      "Clasifica: reportaje periodístico, fuente secundaria, escrito veintidós años después.",
      "Resume: unas elecciones ganadas por nacionalistas, dos hinchadas enfrentadas y un estadio que estalla.",
      "Contextualiza: muerte de Tito en 1980, crisis económica, ascenso de Milošević y elecciones libres de 1990.",
      "Sigue el hilo: independencia de Eslovenia y Croacia en 1991, guerra de Bosnia (1992-1995) con la matanza de Srebrenica, Dayton y Kosovo.",
      "Critica la fuente: un episodio simbólico atrae, pero no sustituye a las causas políticas y económicas."
    ],
    terminos: [["Limpieza étnica", "expulsión o muerte de un grupo para dominar un territorio."], ["Acuerdos de Dayton", "los que pusieron fin a la guerra de Bosnia en 1995."], ["Balcanización", "división de un Estado en otros enfrentados."]],
    error: "Explicar la guerra por odios eternos entre pueblos."
  },
  "ga-2018-b-geografia": {
    pista: "Sigue la línea con el dedo. Solo hay montañas altas en un extremo.",
    pasos: [
      "Clasifica el mapa y nombra el recorrido: del noroeste al sureste.",
      "Ordena las unidades: cordilleras de Alaska y el Yukón, Rocosas canadienses, Grandes Llanuras, Tierras Bajas centrales y Misisipi, sur de los Apalaches y llanura costera.",
      "Explica el origen: cordillera joven de borde activo al oeste, zócalo antiguo cubierto por sedimentos en el centro, montañas viejas y gastadas al este.",
      "Relaciona: petróleo y gas en las llanuras, trigo y maíz, y el Misisipi como eje de transporte.",
      "Cierra con los riesgos: terremotos al oeste, tornados en el centro y huracanes al sureste."
    ],
    terminos: [["Escudo", "zona de rocas muy antiguas y estables, como el canadiense."], ["Orogenia", "proceso de formación de montañas."], ["Llanura costera", "franja baja de sedimentos recientes junto al mar."]],
    error: "Recitar todo el relieve de Norteamérica. Solo cuenta lo que cruza la línea."
  },
  "ga-2018-b-arte": {
    pista: "Arriba hay un gran cilindro de piedra que parece a punto de caer.",
    pasos: [
      "Identifica: barroco de placas compostelano, de Simón Rodríguez, primera mitad del siglo XVIII.",
      "Analiza: granito, planchas recortadas y superpuestas, volúmenes gruesos y poca figura. Rematan unos rollos de piedra que parecen en equilibrio.",
      "Observa el engaño: es una fachada telón. Da paso a un patio, y la iglesia está al fondo.",
      "Contextualiza: Santiago en obras tras la fachada del Obradoiro, con rentas eclesiásticas abundantes.",
      "Compara con el barroco decorativo castellano de los Churriguera: aquí manda la geometría."
    ],
    terminos: [["Barroco de placas", "decoración con planchas de piedra geométricas."], ["Fachada telón", "la que no se corresponde con lo que hay detrás."], ["Hornacina", "hueco en el muro para una imagen."]],
    error: "Llamarlo churrigueresco. Comparte época, no lenguaje."
  },
  "ex-2018-1a-arte": {
    pista: "¿Para qué mover piedras tan grandes si las casas eran de barro y ramas?",
    pasos: [
      "Identifica: sepulcro megalítico de corredor con cámara circular, III milenio a. C.",
      "Analiza: ortostatos, corredor largo, cámara de falsa cúpula y túmulo que lo cubre todo. Recuerda los grabados de soles o discos.",
      "Interpreta: enterramiento colectivo, culto a los antepasados y marca del territorio.",
      "Contextualiza: Calcolítico del suroeste, con agricultura, ganadería y primeros metales. Relaciona con Antequera y Valencina.",
      "Valora qué dice de la sociedad: trabajo coordinado y, quizá, diferencias que empiezan."
    ],
    terminos: [["Ortostato", "losa vertical que forma la pared."], ["Falsa cúpula", "la que se cierra con hiladas que avanzan hacia el centro."], ["Túmulo", "montículo de tierra o piedra que cubre la tumba."]],
    error: "Llamar dolmen a cualquier piedra. Aquí hay corredor y cámara."
  },
  "ex-2018-1b-geografia": {
    pista: "Cuenta cuántas líneas salen de una sola ciudad.",
    pasos: [
      "Clasifica: mapa temático de redes. En rojo, servicios de alta velocidad; en gris, el resto de la larga distancia. Fecha: hacia 2016-2017, por los tramos que aparecen.",
      "Describe: red radial con centro en Madrid, buen servicio al este, noreste y sur. Extremadura aparece rotulada y sin ninguna línea: es lo que el mapa quiere denunciar.",
      "Explica: herencia del trazado del siglo XIX, decisión política desde la línea de Sevilla de 1992 y demanda entre grandes ciudades.",
      "Valora lo bueno: tiempo, menos emisiones que el avión y ciudades más conectadas. Y lo malo: coste alto, efecto túnel y abandono del tren convencional.",
      "Cierra con medidas: corredor mediterráneo y atlántico, mercancías y cercanías. Extremadura es buen ejemplo de déficit."
    ],
    terminos: [["Efecto túnel", "la línea atraviesa un territorio sin darle servicio."], ["Red radial", "la que converge en un centro."], ["Ancho ibérico", "distancia entre carriles mayor que la europea."]],
    error: "Dar el mapa por actual. Después se abrieron, entre otros, Castellón (2018), Granada (2019), Ourense (2021), Burgos, Murcia y Plasencia-Badajoz (2022) y Asturias (2023)."
  },
  "ex-2018-1c-arte": {
    pista: "Las figuras lo llenan casi todo y el paisaje queda atrás. ¿Qué consigue el pintor?",
    pasos: [
      "Identifica: Luis de Morales, «el Divino», activo en Badajoz. Manierismo español del siglo XVI.",
      "Analiza: figuras muy cercanas que llenan la tabla, fondo con ruinas y figuras pequeñas, cuerpos alargados y acabado liso, casi de esmalte.",
      "Rastrea influencias: detalle flamenco y difuminado que recuerda a Leonardo.",
      "Interpreta: imagen para rezar a solas, en la línea de la devoción personal del momento.",
      "Contextualiza: clientela religiosa extremeña, taller amplio y muchas repeticiones del mismo tema."
    ],
    terminos: [["Manierismo", "arte del siglo XVI que altera la proporción clásica."], ["_Sfumato_", "contornos difuminados."], ["Imagen de devoción", "obra pensada para la oración privada."]],
    error: "Leerla como tristeza del pintor. Responde a un uso religioso concreto."
  },
  "ex-2018-1d-historia": {
    pista: "Te sonará de otro texto famoso. ¿Qué dos palabras han añadido?",
    pasos: [
      "Clasifica: manifiesto político, fuente primaria, leído en una convención en Seneca Falls (Nueva York) en julio de 1848.",
      "Descubre el modelo: sigue la Declaración de Independencia de 1776, y añade «y mujeres».",
      "Analiza la estructura: principios, derecho a resistir y lista de agravios.",
      "Contextualiza: Elizabeth Cady Stanton y Lucretia Mott, movimiento contra la esclavitud y revoluciones de 1848.",
      "Proyecta: el voto femenino llegó a todo el país en 1920. Señala lo que falta: apenas habla de las mujeres negras y obreras."
    ],
    terminos: [["Sufragismo", "movimiento por el voto femenino."], ["Derechos inalienables", "los que no se pueden quitar ni ceder."], ["Abolicionismo", "movimiento contra la esclavitud."]],
    error: "Reducirla al voto. También reclama propiedad, educación y trabajo."
  },
  "ex-2018-2a-historia": {
    pista: "La línea divisoria está en el paralelo 17, pero la guerra pasa por otros países.",
    pasos: [
      "Clasifica: mapa histórico-militar, fuente secundaria. Lee la leyenda antes de empezar.",
      "Describe: dos Estados, zonas controladas por la guerrilla en el sur y la ruta Ho Chi Minh por Laos y Camboya.",
      "Contextualiza: derrota francesa en Dien Bien Phu, acuerdos de Ginebra de 1954 y doctrina del dominó.",
      "Ordena los hechos: Tonkín (1964), ofensiva del Tet (1968), acuerdos de París (1973) y caída de Saigón (1975).",
      "Concluye: descolonización y guerra fría a la vez, con enorme coste civil y un límite al poder de Estados Unidos."
    ],
    terminos: [["Contención", "política de Estados Unidos para frenar el comunismo."], ["Viet Cong", "nombre dado a la guerrilla comunista del sur."], ["Agente naranja", "defoliante químico usado por Estados Unidos."]],
    error: "Contarla solo desde Washington."
  },
  "ex-2018-2b-arte": {
    pista: "El hueco no es un defecto. ¿Qué deja ver?",
    pasos: [
      "Identifica: Henry Moore, 1938. Escultura moderna británica, entre la figuración y la abstracción.",
      "Analiza: piedra tallada directamente, formas redondas y continuas, y huecos que cuentan tanto como la masa.",
      "Relaciona: el _chacmool_ maya-tolteca, el surrealismo de Arp y las formas de la naturaleza, como huesos y guijarros.",
      "Interpreta: cuerpo y paisaje se confunden; las rodillas y el torso parecen colinas.",
      "Sitúa: después de 1945 el tema será escultura pública en muchas ciudades."
    ],
    terminos: [["Talla directa", "trabajar el material sin modelo previo."], ["Biomorfismo", "formas abstractas que recuerdan a seres vivos."], ["_Chacmool_", "escultura mesoamericana de una figura recostada."]],
    error: "Decir que es abstracta. La figura sigue ahí."
  },
  "ex-2018-2c-geografia": {
    pista: "Llueve el triple que en Madrid, pero dos meses son secos. ¿Dónde se juntan las dos cosas?",
    pasos: [
      "Clasifica: gráfico combinado de doble eje, línea con marcadores para la temperatura y barras para la precipitación, con su tabla.",
      "Calcula: amplitud de 18,1 °C, 1 689 mm y dos meses secos, julio y agosto, según Gaussen.",
      "Clasifica el clima: montaña con ritmo mediterráneo. La lluvia de invierno llega del Atlántico y el relieve la multiplica.",
      "Localiza con prudencia: sierras del Sistema Central occidental, como Gredos o Béjar.",
      "Consecuencias: robledal y pastos, gargantas con mucha agua, castaño, cerezo en bancales y ganadería.",
      "Impacto y medidas: incendios, despoblación y turismo de fin de semana; prevención, pastoreo y servicios comarcales."
    ],
    terminos: [["Lluvia orográfica", "la que se forma al subir el aire húmedo por una montaña."], ["Amplitud térmica", "diferencia entre el mes más cálido y el más frío."], ["Índice de Gaussen", "mes seco si P ≤ 2T."]],
    error: "Llamarlo oceánico por la cantidad de lluvia: el verano seco lo impide."
  },
  "mc-2018-geografia": {
    pista: "Uno habla de fábricas y el otro, de campos. ¿Dónde coinciden las dos cosas?",
    pasos: [
      "Avisa de que no hay leyenda y de que vas a deducirla. Identifica: mapa de símbolos y ejes industriales, y mapa corocromático de paisajes agrarios.",
      "Mapa 1: áreas desarrolladas (Madrid y Barcelona), en reconversión (Bilbao y el Cantábrico), ejes en expansión (Ebro y Mediterráneo) y focos aislados.",
      "Mapa 2: paisaje oceánico, de montaña, mediterráneo de interior y mediterráneo litoral.",
      "Compara: el litoral mediterráneo y el Ebro unen agricultura de exportación e industria; el interior queda peor en los dos.",
      "Concluye: el resultado es un desequilibrio entre centro, ejes e interior. Cita Murcia como agroindustria."
    ],
    terminos: [["Eje de desarrollo", "franja que concentra actividad a lo largo de una vía."], ["Reconversión industrial", "ajuste de sectores en crisis en los años ochenta."], ["Agroindustria", "la que transforma productos del campo."]],
    error: "Comentar un mapa y luego el otro. Se pide compararlos."
  },
  "mc-2018-historia": {
    pista: "Cada mapa responde a una guerra o a un acuerdo. Pon la fecha a cada cambio.",
    pasos: [
      "Clasifica: serie cartográfica, fuente secundaria. Di que el modo de elegir y colorear los mapas también comunica una postura.",
      "Ordena: mandato británico y plan de 1947; guerra de 1948-1949; Seis Días en 1967; paz con Egipto en 1979; Oslo en 1993-1995; Gaza desde 2007.",
      "Explica los nudos: refugiados, asentamientos, Jerusalén, seguridad y reconocimiento mutuo.",
      "Usa términos precisos: la ONU considera ocupados los territorios de 1967. Recoge los argumentos de las dos partes.",
      "Actualiza: el atentado de Hamás del 7 de octubre de 2023 y la guerra de Gaza cambiaron la situación. Remite al tema 69."
    ],
    terminos: [["Nakba", "«catástrofe», nombre palestino del éxodo de 1948."], ["Línea Verde", "límite del armisticio de 1949."], ["Áreas A, B y C", "reparto de Cisjordania fijado en los acuerdos de Oslo."]],
    error: "Tomar partido en lugar de explicar. El tribunal valora el rigor."
  },
  "mc-2018-arte": {
    pista: "En la segunda, fíjate en la ciudad tanto como en la gente.",
    pasos: [
      "Valdediós: final del reino de Asturias, con Alfonso III. Tres naves abovedadas, cabecera recta triple, pórtico real y tribuna.",
      "Influencias: tradición local, herencia visigoda y elementos andalusíes, como arcos de herradura, alfiz y celosías.",
      "Caillebotte: óleo expuesto con los impresionistas en 1877. Perspectiva muy marcada, encuadre que corta figuras y dibujo preciso.",
      "Contexto: el París de Haussmann, burguesía que pasea y gusto por la fotografía y la estampa japonesa.",
      "No hay que compararlas a la fuerza: trata cada una en su tiempo y cierra con lo que documentan de su sociedad."
    ],
    terminos: [["Alfiz", "marco rectangular que rodea un arco."], ["Tribuna", "espacio alto, aquí reservado al rey."], ["Bulevar", "avenida ancha y arbolada del París reformado."]],
    error: "Llamar prerrománico a Valdediós sin decir que es arte asturiano."
  },
  "as-2018-1-historia": {
    pista: "Distingue dos igualdades: la que está en la ley y la que el autor echa de menos.",
    pasos: [
      "Clasifica: manifiesto político y clandestino de 1796, en pleno Directorio. Lo escribe Maréchal para el grupo de Babeuf, que no aprobó todas sus frases.",
      "Resume: la Revolución ha proclamado la igualdad, pero sigue siendo una «ficción de la ley». Los Iguales exigen la igualdad real, también por la fuerza.",
      "Contextualiza: caída de Robespierre en 1794, fin del precio máximo, hambre de 1795, Constitución con voto censitario. La burguesía quiere cerrar la Revolución.",
      "Explica el plan: suprimir la propiedad privada de la tierra, almacén común y una dictadura provisional. La policía lo descubre en mayo de 1796; Babeuf es guillotinado en 1797.",
      "Cierra: Buonarroti publica su historia en 1828 e influye en Blanqui y en los socialistas. Debate: ¿último jacobinismo o primer comunismo?"
    ],
    terminos: [["Igualdad formal", "la que reconoce la ley."], ["Ley agraria", "reparto de tierras; los Iguales van más lejos y piden que sean comunes."], ["Directorio", "gobierno de Francia entre 1795 y 1799."]],
    error: "Llamarlo marxista: Marx nació en 1818."
  },
  "as-2018-2-geografia": {
    pista: "Mira qué edificios están más altos y cuáles se repiten. Nada es casual.",
    pasos: [
      "Clasifica: fotografía de un paisaje industrial y urbano en un valle de la cuenca minera del Caudal.",
      "Describe: viviendas pareadas con huerto o jardín, calles ordenadas, iglesia y edificios de servicios; detrás, laderas con bosque.",
      "Explica el origen: una empresa hullera necesita fijar mano de obra. El marqués de Comillas ofrece casa, escuela, hospital, economato y capilla.",
      "Interpreta: es paternalismo industrial. La vivienda premia al obrero modelo y el poblado refleja la jerarquía de la mina. También pretende frenar al sindicalismo.",
      "Cierra: auge del carbón hasta mediados del siglo XX, creación de Hunosa en 1967, cierres y despoblación. Hoy es patrimonio y recurso turístico. Compáralo con las colonias textiles catalanas."
    ],
    terminos: [["Paternalismo industrial", "la empresa organiza también la vida del trabajador."], ["Economato", "tienda de la empresa para sus obreros."], ["Reconversión", "cierre o cambio de un sector en crisis."]],
    error: "Describir solo un pueblo bonito de montaña."
  },
  "as-2018-4-arte": {
    pista: "Compara esta cara con la de Augusto. ¿Qué se ha dejado a la vista?",
    pasos: [
      "Identifica: retrato oficial romano, de bulto redondo y en mármol, de época flavia.",
      "Describe: cabeza ancha, calva, frente con surcos, ojos pequeños, boca apretada y cuello grueso. El busto lleva manto.",
      "Analiza: realismo moderado, con juego de luces en las arrugas. Recuerda la tradición republicana de las máscaras de los antepasados.",
      "Interpreta: tras el lujo de Nerón y la guerra civil del 69, el nuevo emperador se muestra como un soldado sobrio y cercano. La imagen es propaganda.",
      "Relaciona: retrato idealizado de Augusto de Prima Porta; trépano y peinados flavios; el Coliseo, obra de la misma dinastía."
    ],
    terminos: [["Flavios", "dinastía de Vespasiano, Tito y Domiciano, 69-96."], ["Verismo", "retrato que no oculta la edad ni los defectos."], ["Trépano", "taladro para abrir huecos en el mármol."]],
    error: "Creer que el realismo es falta de intención política."
  },
  "ib-2018-m-a-historia": {
    pista: "El tema no es la conquista, sino cómo se investiga.",
    pasos: [
      "Clasifica: texto historiográfico, fuente secundaria. Es la introducción a la edición de un documento medieval.",
      "Resume: para conocer la isla del siglo XIII hay que leer entre líneas documentos escritos con otro fin, sobre todo el _Llibre del Repartiment_.",
      "Contextualiza: Jaime I conquista Mallorca entre 1229 y 1231. Las tierras se reparten entre el rey y los magnates; muchos andalusíes acaban cautivos o huyen; llegan colonos catalanes. En 1230 la isla recibe su carta de población.",
      "Comenta la fuente: se conservan versiones en latín, árabe y catalán. Permite conocer alquerías, rafales, molinos y nombres de lugar andalusíes.",
      "Cierra con el método: toponimia, arqueología hidráulica y registros notariales. Debate: ¿continuidad o ruptura entre la isla andalusí y la feudal?"
    ],
    terminos: [["Repartiment", "reparto de tierras y casas entre los conquistadores."], ["Alquería", "pequeño núcleo rural andalusí."], ["Fuente indirecta", "la que informa de algo sin proponérselo."]],
    error: "Contar la conquista y no decir nada de las fuentes."
  },
  "ib-2018-m-a-geografia": {
    pista: "Sigue las flechas: casi todas van de verde a rojo. Busca las que no llegan a Europa ni a Norteamérica.",
    pasos: [
      "Clasifica: mapa temático a escala mundial. Combina color, para receptores y zonas de salida, y flechas para los flujos.",
      "Describe: reciben Norteamérica, Europa occidental, el Golfo, Japón, Australia, Argentina y Sudáfrica. Salen de México, Centroamérica, los Andes, el norte de África, el Indostán y el sudeste asiático.",
      "Explica: diferencias de renta, demanda de trabajo, demografía envejecida, guerras y redes familiares. España pasa de emigrar a recibir.",
      "Matiza: las flechas no dicen cuánta gente se mueve, y el mapa no distingue a los refugiados ni la migración interna.",
      "Cierra: efectos en origen (remesas, pérdida de jóvenes formados) y en destino (rejuvenecimiento, debate político). Usa teorías: factores de expulsión y atracción, sistema mundial, redes."
    ],
    terminos: [["Saldo migratorio", "entradas menos salidas."], ["Remesas", "dinero que los emigrantes envían a casa."], ["Fuga de cerebros", "salida de población con estudios."]],
    error: "Pensar que todos los migrantes van de los países más pobres a los más ricos."
  },
  "ib-2018-m-a-arte": {
    pista: "Arriba del todo hay un clavo con su sombra. ¿Qué pinta ahí?",
    pasos: [
      "Identifica: cubismo analítico, en los años en que Braque y Picasso trabajan casi a la par.",
      "Describe: un violín, una jarra y un papel con la esquina doblada, sobre una mesa. El violín se reconoce; la jarra se deshace en aristas.",
      "Analiza: planos pequeños que se funden, varios puntos de vista, poca profundidad y color reducido a ocres y grises para que mande la forma.",
      "Interpreta: el clavo está pintado con la ilusión tradicional. Braque pone juntas dos maneras de representar y avisa de que toda pintura es un artificio.",
      "Relaciona: Cézanne, _Las señoritas de Aviñón_, los paisajes de L’Estaque. Después llegan las letras y el papel pegado de 1912, ya en el cubismo sintético."
    ],
    terminos: [["Cubismo analítico", "descompone el objeto en planos, 1909-1912."], ["Simultaneidad", "varios puntos de vista en una sola imagen."], ["Trampantojo", "pintura que engaña al ojo."]],
    error: "Atribuirlo a Picasso sin dar razones."
  },
  "ib-2018-m-b-historia": {
    pista: "El autor no habla de culpas, sino de por qué no hubo paz.",
    pasos: [
      "Clasifica: texto historiográfico de 2005, en la introducción de una historia de Europa desde 1945.",
      "Resume: ni victoria clara, ni fronteras aceptadas, ni equilibrio. 1918 es una pausa.",
      "Explica: tratados de París, reparaciones, Estados nuevos con minorías, ausencia de Estados Unidos y aislamiento de Rusia.",
      "Desarrolla la idea de la violencia que continúa: guerra civil rusa, cuerpos francos, _squadristi_, guerra entre Grecia y Turquía, Guerra Civil española.",
      "Debate: la tesis de una segunda guerra de los Treinta Años. Contrasta con quienes recuerdan la mejora de 1924-1929 y ven en la crisis de 1929 el giro decisivo."
    ],
    terminos: [["Revisionismo", "aquí, querer cambiar las fronteras de los tratados."], ["Entreguerras", "período de 1918 a 1939."], ["Reparaciones", "pagos impuestos a los vencidos."]],
    error: "Decir que Versalles llevó por sí solo a la Segunda Guerra Mundial."
  },
  "ib-2018-m-b-geografia": {
    pista: "Busca un río que lleve agua todo el año. No lo encontrarás.",
    pasos: [
      "Clasifica: mapa temático hidrográfico a escala insular.",
      "Describe: cauces cortos que nacen sobre todo en la Serra de Tramuntana y van a las bahías de Palma y Alcúdia. El sureste casi no tiene. Hay humedales junto a la costa.",
      "Explica: clima mediterráneo con sequía en verano y lluvia fuerte en otoño; roca caliza que filtra el agua; cuencas pequeñas y con mucha pendiente en el norte.",
      "Añade lo que no se ve: los acuíferos abastecen a la isla. Su explotación causa entrada de agua del mar. Hay embalses, Cúber y Gorg Blau, y desaladoras.",
      "Cierra con los riesgos: crecida de Sant Llorenç en octubre de 2018, con trece muertos. S’Albufera es parque natural. El turismo sube la demanda justo cuando falta agua."
    ],
    terminos: [["Torrente", "cauce que solo lleva agua cuando llueve."], ["Karst", "relieve de roca caliza disuelta por el agua."], ["Intrusión marina", "entrada de agua salada en un acuífero."]],
    error: "Llamar ríos a los torrentes."
  },
  "ib-2018-m-b-arte": {
    pista: "Miguel Ángel eligió el momento de antes. ¿Cuál elige este?",
    pasos: [
      "Identifica: escultura barroca en mármol, encargo del cardenal Scipione Borghese a un artista de veinticinco años.",
      "Describe: el joven gira el torso, aprieta los labios y tensa la honda. A los pies, la armadura de Saúl y el arpa.",
      "Analiza: composición en diagonal y espiral, varios puntos de vista, contraste entre piel pulida y telas. El enemigo está en el espacio del espectador.",
      "Interpreta: es el instante de más tensión. El arte barroco quiere implicar a quien mira y conmover.",
      "Compara con los de Donatello, Verrocchio y Miguel Ángel: triunfo tranquilo, reposo atento y, aquí, acción. Ecos del _Gladiador Borghese_ y de Annibale Carracci."
    ],
    terminos: [["Escorzo", "parte del cuerpo vista en profundidad."], ["Instante pregnante", "el momento que resume toda la acción."], ["Teatralidad", "recurso barroco para implicar al espectador."]],
    error: "Describirlo de frente, como si solo tuviera una vista."
  },
  "ib-2018-e-a-historia": {
    pista: "Fíjate en la fecha: el zar ya ha caído, pero Lenin aún no ha llegado.",
    pasos: [
      "Clasifica: manifiesto político de un órgano obrero y militar, con mayoría de mencheviques y socialistas revolucionarios. Se dirige a los pueblos, no a los gobiernos.",
      "Resume: Rusia es libre, habrá Asamblea Constituyente, la guerra es de conquista y los obreros alemanes deben rebelarse también.",
      "Contextualiza: revolución de febrero de 1917, abdicación de Nicolás II y doble poder entre el Gobierno provisional y el Sóviet.",
      "Analiza el equilibrio: pide paz sin conquistas, pero promete defender la revolución con las armas. Es el «defensismo revolucionario».",
      "Cierra: Lenin lo rechaza en abril con sus _Tesis_. La guerra sigue, el Gobierno se desgasta y los bolcheviques toman el poder en octubre. La Constituyente se reúne en enero de 1918 y se disuelve al día siguiente."
    ],
    terminos: [["Sóviet", "consejo de delegados de obreros y soldados."], ["Doble poder", "Gobierno provisional y Sóviet a la vez."], ["Internacionalismo", "solidaridad de los obreros por encima de las naciones."]],
    error: "Atribuirlo a los bolcheviques."
  },
  "ib-2018-e-a-geografia": {
    pista: "Pon el dedo en la muralla en las dos fotos y mira qué ha crecido a su alrededor.",
    pasos: [
      "Clasifica: dos fotografías aéreas del mismo lugar y un gráfico de líneas. Permiten un análisis diacrónico.",
      "Describe 1956: Dalt Vila y la Marina, huertas en parcelas pequeñas y secano con casas dispersas.",
      "Describe 2008: ensanche en cuadrícula, ronda, polígonos, puertos deportivos y el dique que une es Botafoc con el nuevo muelle.",
      "Explica: turismo de masas desde los años sesenta, aeropuerto, construcción e inmigración. El gráfico lo confirma: Ibiza pasa de 92 722 habitantes en 2002 a 151 264 en 2017; Formentera, de 5846 a 13 249.",
      "Cierra: suelo agrario perdido, falta de agua, vivienda cara, temporalidad. La población residente no cuenta a quienes solo están en verano. Dalt Vila es patrimonio mundial desde 1999."
    ],
    terminos: [["Ensanche", "barrio planificado fuera del núcleo antiguo."], ["Presión humana", "suma de residentes y visitantes en un momento dado."], ["Estacionalidad", "concentración de la actividad en unos meses."]],
    error: "Describir cada foto por separado sin explicar el cambio."
  },
  "ib-2018-e-a-arte": {
    pista: "Mira las manos de las dos mujeres. Una presenta; la otra alimenta.",
    pasos: [
      "Identifica: talla románica del Pirineo catalán y tabla flamenca del siglo XV, pequeña, para la devoción privada.",
      "Analiza la primera: frontalidad, simetría, pliegues geométricos, ojos grandes y policromía. El Niño bendice como un adulto.",
      "Analiza la segunda: óleo, detalle, luz, pliegues quebrados y una hornacina fingida con relieves de la vida de María.",
      "Interpreta: de la _sedes sapientiae_, trono de la sabiduría, a la _Virgo lactans_, madre humana. Cambia la espiritualidad: franciscanos, _devotio moderna_, clientes burgueses.",
      "Compara materia, función, espacio y relación entre las figuras. Señala lo común: una mujer sentada en un trono que sigue siendo reina."
    ],
    terminos: [["_Sedes sapientiae_", "la Virgen como trono de Cristo."], ["_Devotio moderna_", "religiosidad íntima y personal del final de la Edad Media."], ["Grisalla", "pintura en grises que imita la piedra."]],
    error: "Decir que la talla románica es torpe. No busca el parecido."
  },
  "ib-2018-e-b-historia": {
    pista: "Subraya dos verbos que se oponen: rogar y forzar.",
    pasos: [
      "Clasifica: tratado político de 1513, dedicado a un Médici e impreso en 1532. Autor: exsecretario de la República de Florencia, apartado del poder.",
      "Resume: quien llega al poder por su virtud sufre al principio, pero dura. Innovar es peligroso. Hace falta fuerza propia.",
      "Explica los conceptos: virtud no es bondad, sino capacidad; fortuna es lo que no se controla. El ejemplo del profeta desarmado es Savonarola.",
      "Contextualiza: guerras de Italia desde 1494, ciudades divididas, Estados fuertes como Francia y España. César Borgia aparece en el capítulo siguiente.",
      "Cierra: separa la política de la moral y abre el pensamiento político moderno. Debate: ¿consejero de tiranos o republicano, como en los _Discursos_? Contrasta con Erasmo y con la idea de razón de Estado."
    ],
    terminos: [["Virtud", "en Maquiavelo, energía y habilidad para actuar."], ["Fortuna", "azar o circunstancias."], ["Principado nuevo", "Estado ganado, no heredado."]],
    error: "Citar «el fin justifica los medios»: no lo escribió así."
  },
  "ib-2018-e-b-geografia": {
    pista: "Una encuesta mide opiniones. Pregúntate qué dato pondrías al lado.",
    pasos: [
      "Clasifica: artículo de prensa de 2016 que resume una encuesta. Fuente secundaria sobre la percepción, no sobre el impacto.",
      "Resume: más de la mitad ve demasiados turistas; en Ibiza, casi dos de cada tres.",
      "Explica: modelo de sol y playa desde los sesenta, concentrado en verano y en la costa. Aporta empleo y renta, pero consume agua, energía y suelo.",
      "Aplica conceptos: capacidad de carga, ciclo de vida del destino de Butler, alquiler turístico y turismofobia.",
      "Cierra con medidas: impuesto de turismo sostenible de 2016, límites de plazas, menos estacionalidad. Critica la fuente: quién financia la encuesta y cómo se pregunta."
    ],
    terminos: [["Capacidad de carga", "máximo de visitantes que un lugar soporta sin dañarse."], ["Estacionalidad", "concentración de la actividad en unos meses."], ["Turismo sostenible", "el que cuida recursos, economía y vecinos."]],
    error: "Dar una opinión sobre los turistas en vez de analizar."
  },
  "ib-2018-e-b-arte": {
    pista: "Una se esconde en el bosque y el otro planta cara a la ciudad. Las dos salen de la misma idea.",
    pasos: [
      "Identifica: dos obras de madurez de Wright, máximo representante de la arquitectura orgánica.",
      "Analiza la casa: voladizos de hormigón, muros de piedra del lugar, ventanas en las esquinas y el arroyo por debajo. La roca asoma junto a la chimenea.",
      "Analiza el museo: rampa continua en espiral, luz cenital y volumen cerrado al exterior. Se baja mientras se ve la exposición.",
      "Compara: línea recta y curva, campo y ciudad, vida privada y pública. En común, espacio que fluye, hormigón y unidad entre forma y función.",
      "Relaciona: casas de la pradera, arquitectura japonesa, diferencias con Le Corbusier y Mies. Señala críticas: goteras y voladizos que cedieron en la casa; paredes curvas poco cómodas para colgar cuadros."
    ],
    terminos: [["Arquitectura orgánica", "la que nace del lugar y del uso."], ["Voladizo", "parte que sobresale sin apoyo en el extremo."], ["Planta libre", "interior sin muros de carga que lo dividan."]],
    error: "Meterlas sin matices en el racionalismo."
  },
  "ar-2018-a1-historia": {
    pista: "Presume de no tener jefe. ¿A qué partidos critica sin nombrarlos?",
    pasos: [
      "Clasifica: artículo de prensa en forma de preguntas y respuestas, fuente primaria. _El Noticiero_ era un diario católico: no es neutral.",
      "Analiza: unión de carlistas, mauristas y católicos sociales en torno a un programa y no a un caudillo.",
      "Contextualiza: crisis de la Restauración, partidos dinásticos rotos, Annual en 1921, conflictividad social y ejemplo del Partido Popular Italiano de Sturzo.",
      "Sigue el final: dividido ante la dictadura de Primo de Rivera, en 1923. Ossorio se opuso; otros colaboraron.",
      "Valora: antecedente de la democracia cristiana y de la derecha católica de los años treinta."
    ],
    terminos: [["Maurismo", "movimiento en torno a Antonio Maura."], ["Jaimismo", "carlismo fiel a don Jaime de Borbón."], ["Catolicismo social", "respuesta católica a la cuestión obrera, desde _Rerum novarum_."]],
    error: "Confundirlo con el Partido Popular actual o con la CEDA, que es de 1933."
  },
  "ar-2018-a2-historia": {
    pista: "El cuento da la razón a unos, pero el último párrafo da algo a los otros.",
    pasos: [
      "Clasifica: texto historiográfico latino, escrito casi quinientos años después de los hechos, en tiempos de Augusto.",
      "Resume: la plebe abandona Roma, Menenio cuenta la fábula del cuerpo y se crea una magistratura propia.",
      "Interpreta la fábula: defiende un orden en el que cada parte tiene su función. Es un argumento de los patricios.",
      "Contextualiza: conflicto de los órdenes, deudas, servicio militar y conquistas: tribunos, Doce Tablas, leyes Licinio-Sextias y Hortensia (287 a. C.).",
      "Critica la fuente: Livio busca ejemplos morales; los detalles son legendarios."
    ],
    terminos: [["Tribuno de la plebe", "magistrado inviolable con derecho de veto."], ["_Secessio_", "retirada de la plebe como forma de presión."], ["Apólogo", "cuento breve con enseñanza."]],
    error: "Tomar el relato como una crónica de lo que pasó."
  },
  "ar-2018-b1-geografia": {
    pista: "Busca dónde viven los ricos en el primero y en el último.",
    pasos: [
      "Clasifica: esquema teórico en cuatro fases, un modelo y no un plano real.",
      "Describe el cambio: ciudad compacta colonial, sectorial, polarizada y fragmentada.",
      "Explica: independencia y ferrocarril, industrialización y éxodo rural, y globalización con autopistas, centros comerciales y barrios cerrados.",
      "Pon ejemplos: São Paulo, Ciudad de México o Buenos Aires.",
      "Impacto y medidas: segregación, vivienda informal y horas de transporte; mejora de barrios, metro o teleférico, como en Medellín."
    ],
    terminos: [["Barrio cerrado", "urbanización vallada con acceso controlado."], ["Asentamiento informal", "barrio levantado sin plan ni título de propiedad."], ["Fragmentación", "mezcla de piezas ricas y pobres que no se comunican."]],
    error: "Aplicarlo a la ciudad europea. Es un modelo regional."
  },
  "ar-2018-b2-geografia": {
    pista: "Las líneas discontinuas dicen por dónde iba antes.",
    pasos: [
      "Clasifica: croquis geomorfológico con leyenda. Señala la orientación y que falta la escala.",
      "Describe: meandros muy cerrados, gravas en la orilla interior, escarpe al norte y cauces abandonados.",
      "Explica: el agua erosiona la orilla cóncava y deposita en la convexa; el lóbulo se estrecha hasta que una crecida lo corta.",
      "Relaciona: el escarpe es de yeso, y el galacho queda como laguna con bosque de ribera.",
      "Impacto y medidas: defensas que estrechan el río, avenidas y pérdida de humedales; dar espacio al río y conservar el galacho."
    ],
    terminos: [["Galacho", "nombre aragonés del meandro abandonado."], ["Orilla cóncava", "la exterior de la curva, donde el río erosiona."], ["Llanura de inundación", "terreno que el río ocupa en las crecidas."]],
    error: "Decir que el río se ha desbordado. Se ve un cambio de cauce, no una inundación."
  },
  "ar-2018-c1-arte": {
    pista: "Vasari critica a quien se deja llevar por la técnica. ¿Vale también para la torre?",
    pasos: [
      "Torre: Jean Nouvel con b720. Dos cilindros ovalados de hormigón, huecos repartidos con irregularidad y piel de vidrio con luz.",
      "Relaciona: la forma recuerda a Montserrat y a un géiser; el color dialoga con Gaudí y el _trencadís_.",
      "Contexto: Barcelona posolímpica, distrito 22@ y edificios icono.",
      "Texto: Vasari funda la historia del arte por biografías. Admira a Uccello, pero opone técnica y naturalidad.",
      "Une las dos partes con una idea: qué lugar ocupa el alarde técnico en el arte."
    ],
    terminos: [["Edificio icono", "el que se convierte en imagen de una ciudad."], ["Doble piel", "fachada con dos capas y una cámara entre ellas."], ["Perspectiva lineal", "sistema para representar la profundidad."]],
    error: "Olvidar el texto: vale tres de los diez puntos."
  },
  "ar-2018-c2-arte": {
    pista: "El cuadro nos coloca en un cuarto oscuro. ¿Por qué no nos deja entrar?",
    pasos: [
      "Pintura: Vermeer, Barroco holandés. Escena doméstica vista desde un umbral, luz lateral y suelo en perspectiva.",
      "Lee los indicios: laúd, carta, zapatillas, escoba y un cuadro con un barco, asociado entonces al amor.",
      "Contexto: burguesía de las Provincias Unidas y mercado libre de pinturas.",
      "Texto: Gropius en Dessau, 1926. La Bauhaus quiere unir arte, artesanía e industria en objetos útiles y baratos.",
      "Une ambos: el espacio cotidiano como asunto del arte, contemplado en el siglo XVII y proyectado en el XX."
    ],
    terminos: [["Pintura de género", "la que muestra escenas de la vida diaria."], ["Bauhaus", "escuela alemana de arte y diseño, 1919-1933."], ["Funcionalismo", "idea de que la forma depende del uso."]],
    error: "Quedarse en la anécdota de la carta."
  },
  "an-2018-1a-historia": {
    pista: "El texto dice que el trono imperial estaba en manos de una mujer. ¿Quién era y por qué importa?",
    pasos: [
      "Clasifica: anales de un monasterio del Rin, en latín, casi contemporáneos y favorables a Carlos.",
      "Resume los argumentos: el Imperio se considera vacante porque en Constantinopla gobierna Irene, Carlos domina las sedes de los césares y el pueblo cristiano lo pide.",
      "Contextualiza: conquista del reino lombardo (774) y de Sajonia, y un papa, León III, atacado en Roma en 799 y necesitado de protección.",
      "Explica las consecuencias: idea de un Imperio cristiano en Occidente, choque con Bizancio hasta el acuerdo de 812 y la duda de quién da la corona, el papa o Dios.",
      "Critica la fuente: presenta como humildad lo que fue una decisión política. Compárala con Eginardo, que dice que Carlos no la esperaba."
    ],
    terminos: [["Anales", "relato breve de los hechos, año por año."], ["Renovatio imperii", "la idea de restaurar el Imperio romano."], ["Missi dominici", "enviados del emperador que vigilaban a los condes."]],
    error: "Llamarlo Sacro Imperio Romano Germánico. Ese nace con Otón I, en 962."
  },
  "an-2018-1b-historia": {
    pista: "Ninguna línea llega a París. Esa es la clave.",
    pasos: [
      "Clasifica: mapa histórico de relaciones internacionales, fuente secundaria. Su título pone 1789-1887, pero lo que muestra empieza en la década de 1870.",
      "Lee las líneas por orden: Liga de los Tres Emperadores (1873), Doble Alianza (1879), Triple Alianza (1882) y Tratado de Reaseguro (1887).",
      "Explica el objetivo: aislar a Francia, que quería recuperar Alsacia y Lorena, y evitar una guerra en dos frentes.",
      "Señala el punto débil: Austria-Hungría y Rusia rivalizan en los Balcanes y no pueden ser aliadas mucho tiempo.",
      "Cierra: Guillermo II aparta a Bismarck en 1890 y no renueva con Rusia. Francia firma con ella (1892-1894) y nace otro bloque."
    ],
    terminos: [["Realpolitik", "política guiada por intereses y no por principios."], ["Reaseguro", "pacto secreto de neutralidad entre Alemania y Rusia."], ["Paz armada", "rivalidad entre bloques antes de 1914."]],
    error: "Dar por inevitable la guerra de 1914 desde 1873. El sistema de Bismarck buscaba evitarla."
  },
  "an-2018-2a-geografia": {
    pista: "Sigue el saliente más ancho. ¿Dónde está en cada fecha?",
    pasos: [
      "Clasifica: tres pirámides superpuestas por grupos quinquenales, en tanto por diez mil. La primera describe; las otras dos proyectan.",
      "Describe: en 2016 el saliente está entre los 35 y los 44 años; en 2031 sube quince años; en 2066 los lados son casi rectos y la cima, ancha y más femenina.",
      "Explica: la generación del _baby boom_, la caída de la natalidad desde 1976, la inmigración y una vida más larga.",
      "Impacto: más dependencia, presión sobre pensiones, sanidad y cuidados, y despoblación en el interior.",
      "Medidas: conciliación, empleo estable, vivienda, acogida de inmigrantes y servicios rurales. Recuerda que una proyección no es una predicción."
    ],
    terminos: [["Proyección", "cálculo de lo que ocurriría si se cumplen unas hipótesis."], ["Índice de envejecimiento", "mayores de 64 años por cada cien menores de 16."], ["Reemplazo generacional", "unos 2,1 hijos por mujer."]],
    error: "Tratar 2066 como un dato. Es una hipótesis, y la inmigración puede cambiarla."
  },
  "an-2018-2b-geografia": {
    pista: "Cuenta los meses secos antes de poner nombre al clima.",
    pasos: [
      "Lee los datos: 18,7 °C de media, 13,9 °C de amplitud y 196 mm. Máximo en octubre y noviembre, casi nada en julio y agosto.",
      "Aplica Gaussen: solo enero no llega a seco por poco o queda en el límite; compruébalo mes a mes con P menor o igual que 2T.",
      "Clasifica: mediterráneo seco, BSh en Köppen. Localiza en el sureste peninsular, en Almería.",
      "Explica: abrigo de las cordilleras Béticas, lejanía de las borrascas atlánticas, mar cálido y anticiclón en verano. Las lluvias de otoño pueden ser torrenciales.",
      "Relaciona: matorral de esparto y palmito, ramblas y poblamiento concentrado junto al agua. Hoy, invernaderos, turismo y acuíferos agotados. Medidas: desalar, reutilizar, frenar la erosión y ordenar el regadío."
    ],
    terminos: [["Índice de Gaussen", "un mes es seco si la lluvia en milímetros no supera el doble de la temperatura."], ["Rambla", "cauce seco que solo lleva agua tras lluvias fuertes."], ["Sombra de lluvias", "falta de precipitación al abrigo de una montaña."]],
    error: "Llamarlo desértico. Hay un desierto cercano, el de Tabernas, pero esta estación pasa por poco el umbral semiárido."
  },
  "an-2018-3a-arte": {
    pista: "Compara la postura de Cristo con la de la mujer de azul.",
    pasos: [
      "Identifica: óleo sobre tabla flamenco de Rogier van der Weyden, anterior a 1443, para la capilla de los ballesteros de Lovaina.",
      "Analiza la composición: friso de diez figuras en un espacio sin fondo, como un retablo esculpido. Los cuerpos de Cristo y de María repiten la misma curva.",
      "Observa la técnica: veladuras de óleo, lágrimas, brocados y telas de pliegues quebrados.",
      "Interpreta: María sufre con su hijo, idea propia de la _devotio moderna_. Las pequeñas ballestas recuerdan a quien pagó.",
      "Relaciona: menos paisaje y más emoción que Van Eyck. La compró María de Hungría y pasó a Felipe II."
    ],
    terminos: [["Veladura", "capa de pintura transparente sobre otra ya seca."], ["Compassio Mariae", "la participación de María en el dolor de Cristo."], ["Devotio moderna", "piedad íntima y personal de los siglos XIV y XV."]],
    error: "Decir que le falta perspectiva. El espacio estrecho es buscado."
  },
  "an-2018-3b-arte": {
    pista: "¿Qué parte del cuerpo ha agrandado el pintor? ¿Por qué esa?",
    pasos: [
      "Identifica: Rafael Zabaleta, de Quesada (Jaén). Figuración renovada de posguerra.",
      "Analiza: tres figuras de frente que llenan el cuadro, contornos gruesos, planos geométricos y luz dividida entre naranjas y verdes.",
      "Busca las fuentes: cubismo de Picasso, color expresionista y arte popular.",
      "Interpreta: las manos son el trabajo. Los personajes tienen la dignidad de un retrato oficial, sin folclore.",
      "Contextualiza: campo andaluz de los años cincuenta, poco antes del éxodo rural. Compáralo con Ortega Muñoz o Benjamín Palencia."
    ],
    terminos: [["Escuela de Vallecas", "grupo que renovó el paisaje castellano desde 1927."], ["Hieratismo", "rigidez solemne de la figura."], ["Neocubismo", "uso de planos cubistas sin deshacer la figura."]],
    error: "Presentarlo como pintura costumbrista. El tema es popular; el lenguaje, moderno."
  },
  "cb-2018-a1-historia": {
    pista: "El autor se queja de que los artesanos están «despreciados». ¿Qué tiene eso que ver con el dinero?",
    pasos: [
      "Resume: España recibe metales, pero salen al extranjero y los precios suben. Remedio: honrar los oficios y fabricar aquí.",
      "Identifica: Luis Ortiz, contador de Hacienda en Burgos. Su _Memorial_ se considera un antecedente del mercantilismo y del arbitrismo.",
      "Contextualiza: comienzo del reinado de Felipe II, bancarrota de 1557, guerra con Francia y llegada de plata americana.",
      "Explica la teoría: la riqueza se mide en metal, y se retiene con manufacturas propias y límites a la importación.",
      "Contrasta con la Escuela de Salamanca: Martín de Azpilcueta relacionó en 1556 la abundancia de dinero con la subida de precios."
    ],
    terminos: [["Arbitrista", "autor de propuestas a la Corona para remediar sus males."], ["Revolución de los precios", "subida sostenida a lo largo del siglo XVI."], ["Oficios mecánicos", "trabajos manuales, mal vistos por la nobleza."]],
    error: "Atribuirlo a un arbitrista del XVII. La fecha está en la primera línea."
  },
  "cb-2018-a2-geografia": {
    pista: "La altura cuenta cuánto se gasta. Los colores cuentan otra historia: en qué.",
    pasos: [
      "Clasifica: barras apiladas, en miles de millones de euros corrientes, con las ampliaciones marcadas.",
      "Lee los colores: dominan primero el mercado y las exportaciones, luego los pagos ligados a la producción y, desde 2005, los desligados y el desarrollo rural.",
      "Relaciona cada cambio con su reforma: MacSharry (1992), Agenda 2000, Fischler (2003) y la de 2013.",
      "Distingue: lo agrario es la actividad del campo; lo rural, todo el territorio, con sus servicios, industria y vecinos.",
      "Aplica a España: modernización y ayudas desde 1986, pero cuotas, menos explotaciones, regadío intensivo y pagos concentrados en las grandes. Medidas: ecorregímenes, relevo generacional y apoyo a la explotación familiar."
    ],
    terminos: [["Pago desacoplado", "ayuda que no depende de lo que se produce."], ["Segundo pilar", "la parte de la PAC para el desarrollo rural."], ["Precios corrientes", "los que no descuentan la inflación."]],
    error: "Concluir que el gasto no ha dejado de crecer. Son precios corrientes y hay más países."
  },
  "cb-2018-a3a-arte": {
    pista: "¿Dónde están las paredes? ¿Y qué sostiene el techo?",
    pasos: [
      "Identifica: Mies van der Rohe, casa de fin de semana para la doctora Edith Farnsworth, 1945-1951.",
      "Analiza: dos losas blancas, ocho pilares de acero y vidrio de suelo a techo. Un solo núcleo con baños y cocina ordena el interior.",
      "Interpreta: espacio universal y «menos es más». La casa enmarca el paisaje y apenas toca el suelo.",
      "Relaciona: Pabellón de Barcelona (1929), Bauhaus y Estilo Internacional. Compara con la Villa Saboya y la Casa de la Cascada.",
      "Valora: coste, calor, falta de intimidad e inundaciones del río Fox. La clienta y el arquitecto acabaron en los tribunales."
    ],
    terminos: [["Planta libre", "la que no depende de muros de carga."], ["Estilo Internacional", "arquitectura de volúmenes simples y sin adorno."], ["Muro cortina", "cierre ligero que no sostiene el edificio."]],
    error: "Elogiar la pureza y callar si se podía vivir en ella."
  },
  "cb-2018-a3b-arte": {
    pista: "¿Camina con decisión o le pesan los pies?",
    pasos: [
      "Identifica: bronce de Alberto Giacometti, 1960, de tamaño casi natural.",
      "Analiza: figura filiforme, pies enormes, zancada en compás y superficie que conserva las huellas de los dedos.",
      "Interpreta: fragilidad y soledad del ser humano después de la guerra, pero en marcha. Sartre lo leyó desde el existencialismo.",
      "Relaciona: etapa surrealista anterior, escultura etrusca, estatuaria egipcia y _El hombre que camina_ de Rodin.",
      "Compara con otra figura de posguerra, como las de Henry Moore o Germaine Richier."
    ],
    terminos: [["Existencialismo", "filosofía centrada en la libertad y la angustia del individuo."], ["Vaciado en bronce", "copia en metal a partir de un molde."], ["Filiforme", "delgado como un hilo."]],
    error: "Reducirlo a una rareza de estilo. Explica qué dice esa delgadez."
  },
  "cb-2018-b1-historia": {
    pista: "Una pregunta no trata del terremoto. Busca en el texto una ciudad que empiece por A.",
    pasos: [
      "Presenta al autor por el texto: médico ilustrado que compara noticias y se interesa por la salud y la población. Fue un cristiano nuevo exiliado.",
      "Explica las fuentes que usa: relaciones de sucesos, gacetas y diarios. Rápidas y muy leídas, pero exageran y se copian.",
      "Sitúa el debate: Voltaire ataca el optimismo de Leibniz, Rousseau le responde y Kant busca causas naturales. Pombal reconstruye la ciudad con un plan racional.",
      "Responde a la pregunta escondida: manifiesto de Abrantes, de Carlos María Isidro, 1 de octubre de 1833. Reclama el trono y abre la primera guerra carlista.",
      "Ordena las fuentes de población: registros parroquiales, vecindarios y catastros como el de Ensenada, y primeros censos, de Suecia (1749) a Floridablanca (1787)."
    ],
    terminos: [["Relación de sucesos", "impreso breve que narraba un hecho extraordinario."], ["Teodicea", "intento de explicar el mal en un mundo creado por Dios."], ["Censo", "recuento de todos los habitantes en una fecha."]],
    error: "Gastar el tiempo en las primeras preguntas. Son siete: mira cuánto vale cada una."
  },
  "cb-2018-b2-geografia": {
    pista: "El nombre viene de unas montañas de Estados Unidos.",
    pasos: [
      "Identifica: relieve apalachense, por los Apalaches. Crestas de roca dura y valles de roca blanda, paralelos y de altura parecida.",
      "Dibuja cuatro fases: plegamiento, arrasamiento, levantamiento y erosión diferencial.",
      "Localiza: Montes de Toledo, Villuercas, Sierra Morena y parte del macizo asturiano. Cuarcitas en las crestas y pizarras en los valles.",
      "Distingue estilos: jurásico, germánico, alpino y apalachense. Recorre las eras: orogenia hercínica, sedimentación, orogenia alpina, y glaciares y ríos.",
      "Cierra con Cantabria: la cordillera retiene la humedad del mar. Bosque caducifolio y prados al norte, y transición mediterránea en Liébana y Campoo. Añade impactos y medidas: incendios, erosión y repoblaciones; prevención y pastoreo."
    ],
    terminos: [["Erosión diferencial", "la que desgasta más las rocas blandas."], ["Penillanura", "superficie casi plana tras una larga erosión."], ["Cluse", "paso estrecho que un río abre en una cresta."]],
    error: "Confundirlo con el relieve jurásico, donde las formas siguen aún los pliegues."
  },
  "cb-2018-b3-arte": {
    pista: "Los retratos infantiles de la época posaban muy derechos. Esta niña, no.",
    pasos: [
      "Identifica: óleo de Mary Cassatt, estadounidense instalada en París, 1878.",
      "Analiza: punto de vista bajo, muebles cortados por el marco, suelo gris que sube y pincelada suelta. El azul lo invade todo.",
      "Interpreta: una infancia real, con cansancio y sin pose. Cassatt pinta el interior, el espacio al que tenía acceso una mujer burguesa.",
      "Nombra el estilo: impresionismo. Pincelada visible, luz y color por delante del dibujo, y escena cotidiana.",
      "Relaciona: Degas, que intervino en el fondo; las estampas japonesas, y Berthe Morisot."
    ],
    terminos: [["Japonismo", "influencia de la estampa japonesa en el arte europeo."], ["Encuadre", "la parte de la escena que se decide mostrar."], ["Alla prima", "pintura hecha sin esperar a que se seque la capa anterior."]],
    error: "Presentarla como discípula de Degas. Fueron colegas, y expuso con el grupo por derecho propio."
  },
  "ce-2018-1a-historia": {
    pista: "Dos palabras resumen el programa: una está en el cerebro y otra en el estómago.",
    pasos: [
      "Clasifica: texto político y social, fuente primaria, de un intelectual que habla a la opinión pública.",
      "Resume: la libertad escrita en la ley no basta. Sin instrucción y sin comida, el voto depende de quien da el pan.",
      "Contextualiza: desastre de 1898, Restauración, caciquismo y campo andaluz y castellano en la miseria.",
      "Explica el regeneracionismo: «escuela y despensa», política hidráulica y reparto de tierras. Cita _Oligarquía y caciquismo_.",
      "Valora: denuncia certera y herencia en la Institución Libre de Enseñanza y la reforma agraria de 1932. Señala también su idea discutida del «cirujano de hierro»."
    ],
    terminos: [["Regeneracionismo", "corriente que buscaba remedios a la crisis de España tras 1898."], ["Cacique", "quien controla los votos de una comarca con favores y presiones."], ["Bracero", "jornalero sin tierra propia."]],
    error: "Leerlo como un ataque a la democracia. Reprocha que sea solo de papel."
  },
  "ce-2018-1b-historia": {
    pista: "Propone tres caminos. ¿Cuál cree mejor y cuál más eficaz?",
    pasos: [
      "Clasifica: memorial secreto de un valido a su rey, fuente primaria de tipo político.",
      "Resume los tres caminos: matrimonios y cargos, negociar con un ejército cerca, o provocar un tumulto y ocupar.",
      "Contextualiza: monarquía compuesta de los Austrias, final de la tregua con Holanda (1621) y Castilla agotada.",
      "Sigue el hilo: Unión de Armas (1626), rebeliones de Cataluña y Portugal (1640) y caída de Olivares (1643).",
      "Relaciona y matiza: la uniformidad llegó con los decretos de Nueva Planta, un siglo después. Los historiadores discuten hasta dónde quiso llegar."
    ],
    terminos: [["Monarquía compuesta", "varios reinos con leyes propias y un mismo rey."], ["Valido", "hombre de confianza que gobierna en nombre del rey."], ["Fuero", "ley o privilegio propio de un territorio."]],
    error: "Decir que creó el Estado centralizado. Lo propuso y fracasó."
  },
  "ce-2018-2a-geografia": {
    pista: "Traza primero el ecuador y los dos trópicos. Te ordenan los climas.",
    pasos: [
      "Sitúa la costa: estrecho de Gibraltar, golfos de Guinea, Sirte y Adén, canal de Mozambique y cabos Blanco, Verde, Buena Esperanza, Agujas y Guardafui.",
      "Coloca el relieve: Atlas al noroeste, Ahaggar y Tibesti en el Sáhara, macizo Etíope, Rift con el Kilimanjaro, cuencas del Chad, Congo y Kalahari, y Drakensberg.",
      "Dibuja los ríos: Nilo, Níger, Congo, Zambeze, Orange y Senegal, y los lagos Victoria, Tanganica y Malaui.",
      "Explica la simetría de climas desde el ecuador: ecuatorial, tropical, seco y mediterráneo en los dos extremos.",
      "Relaciona con la vegetación y la fauna: selva, sabana, estepa, desierto y matorral. Impacto: desertificación, deforestación y caza furtiva. Medidas: áreas protegidas con la población local."
    ],
    terminos: [["Rift", "gran fractura por la que se separa la corteza."], ["Sahel", "franja semiárida al sur del Sáhara."], ["Zona de convergencia intertropical", "la de encuentro de los alisios, que reparte las lluvias."]],
    error: "Hacer una lista de nombres. Agrúpalos por unidades y explica por qué están ahí."
  },
  "ce-2018-2b-geografia": {
    pista: "La línea cruza varias veces el valor 1. ¿Qué significa pasar de ahí?",
    pasos: [
      "Clasifica: hidrograma de coeficientes de caudal. El 1 equivale al caudal medio anual, aquí 12,72 m³/s.",
      "Describe: máximos en octubre, junio y febrero; mínimos en julio, enero y abril.",
      "Explica: lluvias de otoño y primavera del Mediterráneo, y verano seco. La cabecera, en la sierra de Gúdar, y el karst suavizan el estiaje.",
      "Clasifica el régimen: pluvial mediterráneo, irregular de un año a otro y con crecidas súbitas.",
      "Relaciona: embalses de Arenós y Sichar, regadío de cítricos en la Plana e industria cerámica. Impacto: avenidas, acuíferos salinizados y contaminación. Medidas: no ocupar cauces, depurar y ajustar el riego."
    ],
    terminos: [["Coeficiente de caudal", "caudal de un mes dividido por el medio anual."], ["Estiaje", "nivel más bajo de un río."], ["Módulo", "caudal medio de un río en un año."]],
    error: "Leer los coeficientes como metros cúbicos. Para obtenerlos, multiplica por el módulo."
  },
  "ce-2018-3a-arte": {
    pista: "Estos muros no son altos y finos como los medievales. ¿Contra qué arma se hicieron?",
    pasos: [
      "Identifica: conjunto defensivo de Ceuta; las obras del siglo XVI se hicieron bajo dominio portugués.",
      "Analiza: muros gruesos y en talud, baluartes en los extremos y un foso navegable que une los dos mares.",
      "Explica la función: resistir la artillería y cubrir cada tramo con fuego cruzado.",
      "Contextualiza: Ceuta es portuguesa desde 1415, sigue unida a la Monarquía Hispánica en 1640 y resiste el largo sitio de Muley Ismaíl.",
      "Relaciona: fortificación italiana y ejemplos como Melilla, Ibiza o Cartagena. Cierra con su uso actual como espacio cultural."
    ],
    terminos: [["Baluarte", "saliente de la muralla desde el que se cubren los muros vecinos."], ["Talud", "inclinación del muro que desvía el impacto."], ["Traza italiana", "sistema de fortificación con baluartes en punta."]],
    error: "Describirlas como un castillo. Es ingeniería para la pólvora."
  },
  "ce-2018-3b-arte": {
    pista: "Mira los capiteles, piso por piso, y acuérdate del Coliseo.",
    pasos: [
      "Identifica: palacio urbano del Quattrocento, diseño de Alberti para Giovanni Rucellai.",
      "Analiza: tres pisos separados por entablamentos, pilastras de orden distinto en cada uno, almohadillado suave y ventanas geminadas.",
      "Observa la medida: una cuadrícula regular ordena toda la fachada. Las pilastras no sostienen, organizan.",
      "Interpreta: el banquero se presenta como hombre culto. En los frisos están sus emblemas y un guiño a los Médici.",
      "Compara: palacio Medici-Riccardi, más macizo. Relaciona con el tratado _De re aedificatoria_."
    ],
    terminos: [["Superposición de órdenes", "uno distinto en cada piso, como en el Coliseo."], ["Almohadillado", "sillares con las juntas marcadas."], ["Entablamento", "conjunto horizontal que descansa sobre las columnas o pilastras."]],
    error: "Decir que las pilastras sujetan el edificio."
  },
  "ce-2018-3c-arte": {
    pista: "Hay niños. En un altar del Estado romano eso era una novedad.",
    pasos: [
      "Identifica: friso sur del recinto del Ara Pacis, altar votado por el Senado en 13 a. C. y dedicado en 9 a. C.",
      "Analiza: mármol, relieve alto delante y muy bajo al fondo, pliegues variados y retratos idealizados.",
      "Reconoce: parientes de Augusto, con Agripa cubierto por el manto. No todas las identificaciones son seguras.",
      "Interpreta: paz, abundancia y dinastía. Los niños recuerdan las leyes de Augusto a favor del matrimonio y la natalidad.",
      "Compara con las Panateneas del Partenón: allí la ciudad es anónima; aquí son personas concretas."
    ],
    terminos: [["Relieve histórico", "el que narra un hecho real."], ["Pax Augusta", "el orden que Augusto decía haber traído."], ["Velado", "con la cabeza cubierta para un rito."]],
    error: "Quedarse en el parecido griego. El mensaje es romano y político."
  },
  "ce-2018-3d-arte": {
    pista: "¿Muere o reza? Bernini no quiere que lo tengas claro.",
    pasos: [
      "Identifica: Bernini, con más de setenta años, para la iglesia de San Francesco a Ripa, en Roma.",
      "Analiza: cuerpo tendido, cabeza hacia atrás, manos en el pecho y vientre, y pliegues agitados. Paño de mármol de color debajo.",
      "Observa la luz: entra por ventanas ocultas a los lados y toca la figura como en un teatro.",
      "Interpreta: agonía y unión mística a la vez. Es arte de la Contrarreforma, que quiere mover los afectos.",
      "Compara con el _Éxtasis de santa Teresa_: allí hay ángel, flecha y público; aquí, una mujer sola."
    ],
    terminos: [["Bel composto", "unión de arquitectura, escultura y pintura en una sola obra."], ["Contrarreforma", "reacción católica frente al protestantismo."], ["Éxtasis", "estado de unión con Dios que saca de los sentidos."]],
    error: "Confundirla con santa Teresa."
  },
  "ce-2018-3e-arte": {
    pista: "Dos mujeres se sientan en los escalones. Una tiene espada y la otra, un remo.",
    pasos: [
      "Identifica: Ingres, 1827, encargo para un techo del Louvre.",
      "Analiza: simetría, templo jónico, dibujo nítido y colores planos. Homero, en el vértice, recibe la corona de la Victoria.",
      "Reconoce: la _Ilíada_, con la espada, y la _Odisea_, con el remo; Fidias, Rafael, Dante, Poussin o Molière alrededor.",
      "Interpreta: un manifiesto. El arte progresa si respeta a los clásicos.",
      "Compara con Delacroix, que expone _La muerte de Sardanápalo_ el mismo invierno, y con _La escuela de Atenas_."
    ],
    terminos: [["Apoteosis", "elevación de un mortal a la categoría de dios."], ["Academicismo", "arte regido por las normas de la Academia."], ["Alegoría", "idea representada por una figura."]],
    error: "Hacer una lista de famosos. Explica por qué están esos y en ese orden."
  },
  "ml-2018-1a-historia": {
    pista: "Incendio, peste, cordón. ¿Con qué compara las ideas nuevas?",
    pasos: [
      "Clasifica: carta de un ministro, fuente primaria, de uso interno y no pensada para publicarse.",
      "Analiza el lenguaje: la Revolución es fuego y enfermedad. La respuesta es militar y sanitaria: aislar la frontera.",
      "Contextualiza: Floridablanca, ministro reformista de Carlos III, sigue con Carlos IV y cambia de rumbo desde 1789.",
      "Explica las medidas: censura, cierre de periódicos, Inquisición y control de extranjeros. Cae en febrero de 1792.",
      "Sigue el hilo: Aranda, Godoy, guerra de la Convención (1793-1795) y alianza con Francia en San Ildefonso (1796). Valora el fracaso: las ideas pasaron."
    ],
    terminos: [["Cordón sanitario", "tropas que cierran el paso para evitar un contagio."], ["Pacto de Familia", "alianza entre los Borbones de España y Francia."], ["Despotismo ilustrado", "reformas desde arriba, sin participación."]],
    error: "Presentarlo como un reaccionario de siempre. Su giro es lo interesante."
  },
  "ml-2018-1b-historia": {
    pista: "Busca los dos países que no tienen dueño europeo.",
    pasos: [
      "Clasifica: mapa político histórico. Di que muestra la situación de 1914, no la de 1885.",
      "Describe: eje británico de El Cairo a El Cabo, eje francés de oeste a este, Congo belga, y Portugal, Alemania, Italia y España con menos.",
      "Explica las causas: mercados y materias primas, prestigio, rivalidad y racismo disfrazado de misión.",
      "Aclara Berlín: no repartió el mapa. Fijó normas, como la ocupación efectiva, que aceleraron la carrera. No hubo ningún africano.",
      "Cierra: resistencias como Adua (1896) y el genocidio herero y nama; Fachoda y Marruecos; y fronteras que aún pesan."
    ],
    terminos: [["Ocupación efectiva", "presencia real exigida para reclamar un territorio."], ["Protectorado", "territorio con autoridad local sometida a una potencia."], ["Conferencia de Berlín", "reunión de 1884-1885 que reguló la expansión en África."]],
    error: "Decir que en Berlín se trazaron todas las fronteras."
  },
  "ml-2018-2a-geografia": {
    pista: "¿Por qué están ahí y no en el centro?",
    pasos: [
      "Clasifica: fotografía de paisaje urbano terciario. Localiza en el norte de Madrid, al final de la Castellana.",
      "Describe: rascacielos de unos 230 a 250 metros, aislados, con oficinas y hotel, y viviendas más bajas alrededor.",
      "Explica: recalificación de la antigua ciudad deportiva del Real Madrid, auge inmobiliario y buenos accesos por la M-30, el metro y Chamartín.",
      "Impacto: nueva imagen de la ciudad, empleo cualificado, más tráfico y consumo de energía, y suelo más caro.",
      "Medidas: transporte público, mezcla de usos, vivienda asequible y rehabilitación. Relaciónalo con la operación Madrid Nuevo Norte y con la ciudad global."
    ],
    terminos: [["CBD", "centro de negocios de una ciudad."], ["Recalificación", "cambio del uso permitido de un suelo."], ["Policentrismo", "varios centros en una misma área urbana."]],
    error: "Describir los edificios y olvidar la ciudad."
  },
  "ml-2018-2b-geografia": {
    pista: "Mira las fechas del eje. ¿Están a la misma distancia?",
    pasos: [
      "Clasifica: diagrama de barras con intervalos de tiempo desiguales. Los datos anteriores al siglo XVIII son estimaciones.",
      "Describe tres fases: población baja y con caídas hasta 1700, aumento desde el XVIII y gran salto entre 1900 y 2012.",
      "Explica con la transición demográfica: mortalidad que baja, tardía en España, natalidad que cae desde 1976 e inmigración desde los noventa.",
      "Relaciona las caídas: crisis del final de Roma, peste de 1348, y pestes y guerras del XVII.",
      "Cierra con el reparto: costa y Madrid llenas, interior vacío, envejecimiento. Medidas: servicios, empleo e integración."
    ],
    terminos: [["Régimen demográfico antiguo", "natalidad y mortalidad altas y crecimiento muy lento."], ["Mortalidad catastrófica", "la que se dispara por peste, hambre o guerra."], ["Saldo migratorio", "inmigrantes menos emigrantes."]],
    error: "Comparar la altura de las barras como si pasara el mismo tiempo entre ellas."
  },
  "ml-2018-3a-arte": {
    pista: "Sigue las dos manos levantadas: la de la mujer y la del bebé.",
    pasos: [
      "Identifica: óleo de Berthe Morisot, 1872. La mujer es su hermana Edma con su hija Blanche.",
      "Analiza: dos diagonales unen a madre e hija, y el velo se hace con toques de blanco, rosa y azul.",
      "Interpreta: ternura, pero también cansancio y distancia. Edma había dejado la pintura al casarse.",
      "Contextualiza: se expuso en la primera muestra impresionista, en 1874. Morisot fue la única mujer.",
      "Compara con Mary Cassatt y con Manet. Habla de los límites: ni desnudo ni cafés para una pintora burguesa."
    ],
    terminos: [["Esfera privada", "el ámbito doméstico que se asignaba a las mujeres."], ["Pincelada suelta", "la que se ve y no funde los colores."], ["Salón", "la exposición oficial de París."]],
    error: "Reducirla a una escena de amor materno."
  },
  "ml-2018-3b-arte": {
    pista: "Casi todo lo que conocemos de la escultura griega son copias. Esto, no.",
    pasos: [
      "Identifica: dos originales griegos en bronce del siglo V a. C., hallados en el mar de Riace en 1972.",
      "Analiza: contraposto, anatomía firme, barbas y rizos cincelados. Labios de cobre, dientes de plata y ojos de otros materiales.",
      "Explica la técnica: fundición hueca a la cera perdida, por partes y luego soldadas. Llevaban escudo y lanza.",
      "Sitúa: paso del estilo severo al clasicismo pleno. Se han propuesto Fidias o Policleto, sin acuerdo.",
      "Valora su importancia: muy pocos bronces se salvaron de la fundición. Compara con el _Doríforo_, que conocemos por copias."
    ],
    terminos: [["Contraposto", "reparto del peso en una pierna, que inclina caderas y hombros."], ["Cera perdida", "técnica en la que el metal ocupa el lugar de la cera."], ["Estilo severo", "el de transición entre lo arcaico y lo clásico."]],
    error: "Atribuirlos con seguridad a un escultor."
  },
  "ct-2018-1a-historia": {
    pista: "¿Para qué inventar un mundo que no existe? Piensa en qué critica cada autora del suyo.",
    pasos: [
      "Clasifica: artículo de divulgación en la prensa, publicado días después de la huelga feminista del 8 de marzo de 2018.",
      "Resume la tesis: existe una tradición de utopías escritas por mujeres, olvidada por el canon.",
      "Ordena los hitos: _querelle des femmes_ y Christine de Pizan; Olympe de Gouges y Mary Wollstonecraft; Seneca Falls (1848) y sufragismo; Beauvoir (1949), segunda ola y feminismos actuales.",
      "Explica la historiografía: de la historia social a la historia de las mujeres y al género como categoría de análisis, según Joan W. Scott (1986).",
      "Valora la influencia real: una utopía no cambia la ley, pero permite pensar lo que parecía natural como algo que puede cambiar."
    ],
    terminos: [["Ginotopía", "utopía de una sociedad de mujeres."], ["Distopía", "sociedad imaginada peor que la real."], ["Género", "significado social que se da a la diferencia entre los sexos."]],
    error: "Llamar feminista a Christine de Pizan sin matizar. El término es del siglo XIX."
  },
  "ct-2018-1b-arte": {
    pista: "Son dos escenas en una. Busca a la misma mujer de azul en las dos.",
    pasos: [
      "Identifica: miniatura parisina de principios del siglo XV, gótico internacional. El examen llevaba el manuscrito Harley 4431, el de la Reina.",
      "Describe: a la izquierda, Cristina en su estudio con tres damas coronadas; a la derecha, pone sillares con ayuda de una de ellas.",
      "Reconoce los atributos: espejo de la Razón, regla de la Rectitud y medida de la Justicia.",
      "Interpreta: escribir es construir. Los muros son los ejemplos de mujeres ilustres con los que responde a los autores misóginos.",
      "Contextualiza: Cristina vive de su escritura, dirige el taller y ofrece el libro a la reina Isabel de Baviera."
    ],
    terminos: [["Iconología", "interpretación del significado profundo de una imagen."], ["Atributo", "objeto que permite reconocer a un personaje."], ["Gótico internacional", "estilo cortesano y elegante en torno a 1400."]],
    error: "Describir la escena y no explicar la metáfora del edificio."
  },
  "ct-2018-2a-geografia": {
    pista: "Si el acero pesa tan poco en la economía, ¿por qué se empieza por él?",
    pasos: [
      "Clasifica: artículo económico con infografía. Separa los datos de la opinión.",
      "Explica el sistema: Bretton Woods (1944), GATT (1947) y OMC (1995). Reglas comunes para bajar aranceles.",
      "Describe el cambio: deslocalización, China en la OMC desde 2001 y como primera productora de acero, y pérdida de empleo industrial en las regiones antiguas.",
      "Relaciona con los bloques: Unión Europea, el acuerdo de América del Norte, Mercosur y Asia oriental. Doha se atascó por la agricultura.",
      "Impacto y medidas: represalias, precios más altos y emisiones del acero. Reglas multilaterales, reconversión y acero menos contaminante. Actualiza con lo ocurrido desde 2018."
    ],
    terminos: [["Arancel", "impuesto a los productos que se importan."], ["Dumping", "venta por debajo del coste para ganar mercado."], ["Ronda de Doha", "negociación comercial abierta en 2001 y nunca cerrada del todo."]],
    error: "Tomar partido por el libre comercio o el proteccionismo sin decir quién gana y quién pierde."
  },
  "ct-2018-2b-arte": {
    pista: "Te piden iconografía y no hay figuras. Esa es la dificultad: ¿qué dice entonces?",
    pasos: [
      "Identifica: expresionismo abstracto estadounidense, pintura de acción, 1948.",
      "Analiza la técnica: soporte en el suelo y pintura fluida que gotea y se lanza. El color se cruza en capas, sin fondo ni figura.",
      "Observa la composición: _all-over_, sin centro ni jerarquía. El ojo sigue el gesto.",
      "Interpreta: el tema es el acto de pintar. Suma el automatismo surrealista, Jung y la pintura de arena de los navajos.",
      "Contextualiza: Nueva York sustituye a París tras la guerra; Greenberg y Rosenberg lo defienden, y su difusión oficial en la Guerra Fría es objeto de debate."
    ],
    terminos: [["Dripping", "técnica de dejar gotear la pintura."], ["All-over", "superficie cubierta por igual, sin un centro."], ["Pintura de acción", "la que muestra el gesto del pintor."]],
    error: "Decir que no significa nada o que lo haría cualquiera."
  },
  "ga-2017-a1-historia": {
    pista: "No rompen las máquinas por ser nuevas. Busca en el texto qué pasa con el jornal.",
    pasos: [
      "Clasifica: noticia de prensa, casi contemporánea, en versión gallega. Es una mirada desde fuera y poco amable.",
      "Resume: el nuevo tipo de cigarro reduce el jornal a un tercio, y las trabajadoras destruyen tabaco, máquinas y papeles.",
      "Contextualiza: fábricas estatales de tabaco, trabajo manual femenino muy numeroso, bienio progresista recién terminado y crisis de subsistencias de 1857.",
      "Relaciona: ludismo inglés (1811-1816), Alcoy (1821) y la fábrica Bonaplata de Barcelona (1835).",
      "Valora: conciencia obrera temprana de mujeres con oficio y red de apoyo. Emilia Pardo Bazán las retrató en _La Tribuna_ (1883)."
    ],
    terminos: [["Ludismo", "protesta que destruye máquinas para defender el empleo o el salario."], ["Destajo", "pago por pieza hecha."], ["Estanco", "monopolio del Estado sobre un producto, como el tabaco."]],
    error: "Presentarlas como enemigas del progreso. Defienden su jornal."
  },
  "ga-2017-a2-historia": {
    pista: "Fíjate en qué autoridad invoca cada uno: la conciencia y la Escritura, o los antepasados y la Iglesia.",
    pasos: [
      "Clasifica: el texto de la copia es historiográfico y narrativo; los otros dos son discursos políticos y religiosos, fuentes primarias.",
      "Resume: reconocer los libros es fácil; retractarse, no. Lutero pide un día y después se niega. El emperador decide por la tradición.",
      "Contextualiza: 95 tesis (1517), bula _Exsurge Domine_ (1520) y excomunión (enero de 1521). Carlos, elegido en 1519, tiene 21 años y afronta a la vez las Comunidades de Castilla.",
      "Explica las consecuencias: Edicto de Worms, protección de Federico el Sabio en Wartburg, Biblia en alemán, protesta de Espira (1529), Confesión de Augsburgo (1530) y Mühlberg (1547).",
      "Cierra: Paz de Augsburgo (1555), _cuius regio, eius religio_. Fracasa la idea de una cristiandad unida bajo el emperador."
    ],
    terminos: [["Dieta", "asamblea de los príncipes, prelados y ciudades del Imperio."], ["Salvoconducto", "garantía de ir y volver sin ser detenido."], ["Edicto de Worms", "norma que declaró proscrito a Lutero y prohibió sus escritos."]],
    error: "Dar por segura la frase «Aquí estoy, no puedo hacer otra cosa». No consta en las primeras actas."
  },
  "ga-2017-b1-geografia": {
    pista: "La barra verde es la resta de las otras dos. ¿En qué año toca fondo?",
    pasos: [
      "Clasifica: barras agrupadas con dos flujos y un saldo. Avisa de que 2016 solo recoge el primer semestre.",
      "Describe: saldo de unos 310 000 en 2008, casi cero en 2009, negativo desde 2010, mínimo de unos −250 000 en 2013 y vuelta a positivo en 2016.",
      "Explica: fin del ciclo inmobiliario, paro por encima del 25 % en 2013 y recuperación posterior.",
      "Matiza quién se va: sobre todo extranjeros que retornan, también jóvenes españoles cualificados.",
      "Impacto: menos población joven y menos nacimientos. Medidas: retorno del talento, integración y empleo. Actualiza: desde entonces el saldo ha vuelto a ser muy alto."
    ],
    terminos: [["Saldo migratorio", "inmigrantes menos emigrantes."], ["Fuga de cerebros", "salida de personas con alta formación."], ["Flujo", "movimientos en un periodo; el total de residentes es otra cosa."]],
    error: "Hablar solo de jóvenes españoles que emigran."
  },
  "ga-2017-b2-geografia": {
    pista: "Potencial no quiere decir actual. ¿Qué habría si nadie hubiera tocado nada?",
    pasos: [
      "Clasifica: mapa corocromático de vegetación potencial. No muestra lo que hay hoy.",
      "Distingue regiones: eurosiberiana al norte, con roble y haya; mediterránea en el resto, con encina, alcornoque, quejigo y sabina. Pirineos con abeto y pino negro.",
      "Explica: lluvia y temperatura, suelo ácido o calizo y altitud. El alcornoque busca suelos silíceos y humedad; la sabina aguanta el frío seco.",
      "Señala los extremos: centro del valle del Ebro, estepario, y litoral cálido con algarrobo y palmito. Canarias, aparte, es la región macaronésica.",
      "Compara con lo real: roturación, pastoreo, incendios, eucalipto y pino. Medidas: repoblar con especies propias, prevenir incendios y conservar la dehesa."
    ],
    terminos: [["Vegetación climácica", "la que corresponde al clima y al suelo sin intervención humana."], ["Planta esclerófila", "la de hoja dura que resiste la sequía."], ["Dehesa", "monte aclarado para combinar árboles, pasto y cultivo."]],
    error: "Leerlo como si esos bosques existieran hoy."
  },
  "ga-2017-c1-arte": {
    pista: "Las figuras de abajo casi salen del panel. ¿Y las del fondo?",
    pasos: [
      "Identifica: panel de la tercera puerta del Baptisterio, obra de Ghiberti para el gremio de Calimala.",
      "Analiza: bronce dorado; figuras casi exentas delante y relieve muy bajo al fondo, para dar profundidad.",
      "Lee el relato: David corta la cabeza de Goliat, los israelitas persiguen a los filisteos y David vuelve a Jerusalén. Tres momentos en un espacio.",
      "Contextualiza: concurso de 1401, taller donde se forma Donatello y teoría de la perspectiva de Alberti.",
      "Compara con la segunda puerta, de marcos góticos. Miguel Ángel, según la tradición, dio a esta su nombre."
    ],
    terminos: [["Schiacciato", "relieve muy plano que sugiere profundidad."], ["Relato continuo", "varios momentos en una misma escena."], ["Dorado al fuego", "técnica que fija el oro con mercurio."]],
    error: "Situarlo en la puerta del concurso de 1401. Es la siguiente."
  },
  "ga-2017-c2-arte": {
    pista: "Azul, blanco y rojo, en 1989. ¿Qué se celebraba?",
    pasos: [
      "Identifica: minimalismo estadounidense, instalación con fluorescentes comerciales.",
      "Analiza: módulos industriales repetidos en vertical. La luz desborda el objeto y pinta la pared, el suelo y a quien mira.",
      "Interpreta: la bandera francesa en el segundo centenario de la Revolución, sin una sola figura.",
      "Contextualiza: años sesenta, reacción contra el gesto del expresionismo abstracto. Compañeros: Judd y Andre.",
      "Relaciona: _ready-made_ de Duchamp, Tatlin, a quien Flavin dedicó una serie, y las vidrieras góticas."
    ],
    terminos: [["Minimalismo", "arte de formas simples y repetidas, sin huella personal."], ["Instalación", "obra que ocupa y transforma un espacio."], ["Ready-made", "objeto corriente presentado como arte."]],
    error: "Preguntarse si es arte y no analizar la luz."
  },
  "ga-2016-a1-historia": {
    pista: "Cuenta cuántas peticiones concede y cuántas deja para más adelante.",
    pasos: [
      "Clasifica: cédula real, fuente primaria de tipo jurídico y político, dirigida a las autoridades del reino de Galicia.",
      "Resume: agradece la fidelidad, aplaza el voto en Cortes y la Casa de la Especiería, y concede armas y trigo.",
      "Contextualiza: guerra de las Comunidades. En diciembre de 1520, la nobleza y el clero gallegos se reúnen en Melide para mantener el orden y pedir favores.",
      "Explica el voto: Zamora hablaba por Galicia en las Cortes. No lo recuperó hasta 1623, a cambio de dinero.",
      "Relaciona: la Casa de la Especiería de A Coruña se creó en 1522 y se acabó tras vender Carlos I sus derechos sobre las Molucas, en 1529."
    ],
    terminos: [["Cédula real", "orden escrita del rey."], ["Voz y voto en Cortes", "derecho de una ciudad a enviar procuradores."], ["Especiería", "islas de las especias, las Molucas."]],
    error: "Decir que Galicia se unió a los comuneros. Su nobleza se mantuvo fiel al rey."
  },
  "ga-2016-a2-historia": {
    pista: "Mide la distancia de La Habana a Florida y entenderás el miedo.",
    pasos: [
      "Clasifica: mapa histórico-militar. Lee la leyenda: bases de cada potencia, bloqueo y flota.",
      "Contextualiza: revolución de 1959, embargo, bahía de Cochinos (1961), y misiles estadounidenses en Turquía e Italia.",
      "Cuenta los hechos: fotos de un avión U-2, bloqueo que Kennedy llama «cuarentena» y acuerdo del 28 de octubre.",
      "Explica el acuerdo: retirada soviética, promesa de no invadir Cuba y retirada discreta de los misiles de Turquía.",
      "Cierra: teléfono rojo y tratado de prohibición parcial de pruebas (1963). Empieza la distensión y crece el recelo chino."
    ],
    terminos: [["Disuasión nuclear", "evitar un ataque por miedo a la respuesta."], ["Teléfono rojo", "línea directa entre Washington y Moscú."], ["Coexistencia pacífica", "rivalidad sin guerra directa."]],
    error: "Olvidar los misiles de Turquía. Sin ellos, la decisión soviética no se entiende."
  },
  "ga-2016-b1-geografia": {
    pista: "Una línea se frena en 1973 y la otra se dispara después. No miden lo mismo.",
    pasos: [
      "Clasifica: gráfico de dos líneas con unidades distintas en un solo eje: millones de personas y miles de millones de euros. Los años no están igual de separados.",
      "Describe: 1 millón en 1955, 34,5 en 1973, bajada, 54 en 1989 y 99,8 en 2011. Los ingresos crecen sobre todo desde 1985.",
      "Explica: Plan de Estabilidad, vuelos chárter, vacaciones pagadas y sol y playa barato; crisis del petróleo, de 1990 y de 2008.",
      "Aclara: visitante incluye al excursionista que no duerme, y los ingresos están en dinero corriente.",
      "Impacto: divisas y empleo, pero estacionalidad, costa urbanizada y agua. Medidas: calidad, interior y cultura, límites en zonas saturadas y vivienda protegida del alquiler turístico. Actualiza con los datos recientes."
    ],
    terminos: [["Turista", "visitante que pasa al menos una noche."], ["Estacionalidad", "concentración en unos meses."], ["Capacidad de carga", "número de visitantes que un lugar soporta sin degradarse."]],
    error: "Dar los visitantes por turistas. Los turistas eran bastantes menos."
  },
  "ga-2016-b2-geografia": {
    pista: "La línea de puntos dibuja lo que hubo. ¿Qué lo rompió?",
    pasos: [
      "Clasifica: corte de unos 280 km. La escala vertical está muy exagerada.",
      "Recorre las unidades: bloque litoral, fosa de Tui, dorsal gallega, superficie de Chantada, fosas de Monforte, sierra Segundera y Meseta.",
      "Explica el origen: zócalo hercínico arrasado, que la orogenia alpina fractura en bloques. Los hundidos se rellenan de sedimentos.",
      "Nombra los tipos: _horst_ en las sierras, fosa en las depresiones, relieve de granito con berrocales y huellas glaciares en la Segundera.",
      "Relaciona: las fosas concentran agricultura, viñedo, ciudades y caminos. Impacto: canteras, embalses e incendios. Medidas: restaurar, ordenar el monte y proteger los valles."
    ],
    terminos: [["Horst", "bloque levantado entre fallas."], ["Fosa tectónica", "bloque hundido entre fallas."], ["Zócalo", "base de rocas antiguas y rígidas."]],
    error: "Creer que las pendientes son reales. La escala vertical está exagerada."
  },
  "ga-2016-c-arte": {
    pista: "Las dos son geometría. Una la adorna; la otra la deja sola.",
    pasos: [
      "Identifica las dos: Quattrocento florentino y Movimiento Moderno.",
      "Analiza Alberti: respeta la parte baja gótica, encaja todo en un cuadrado y une nave central y laterales con volutas.",
      "Analiza Gropius: cubos que se cruzan, cubierta plana, ventanas en franja y piezas pensadas para fabricarse en serie. Vivienda y taller.",
      "Compara: proporción y módulo en ambas; piel de mármol y mensaje religioso y familiar frente a función y ausencia de adorno.",
      "Sitúa las ideas: _De re aedificatoria_ y mecenazgo de Rucellai; la Bauhaus, de Weimar a Dessau, cerrada en 1933."
    ],
    terminos: [["Módulo", "medida que se repite y ordena un edificio."], ["Voluta", "adorno en espiral; aquí, pieza que une dos alturas."], ["Funcionalismo", "la forma nace del uso."]],
    error: "Hacer dos comentarios seguidos. Se pide comparar."
  },
  "an-2016-1a-historia": {
    pista: "Faltan dos meses para la guerra. ¿Contra quién se dirige y qué quiere evitar?",
    pasos: [
      "Clasifica: discurso parlamentario, fuente primaria. Es la presentación de un Gobierno y busca aplausos de su mayoría.",
      "Resume: ataque a los enemigos declarados y a los infiltrados en el Estado, y rechazo de la neutralidad frente al fascismo.",
      "Contextualiza: Frente Popular desde febrero de 1936, Azaña presidente de la República, violencia en la calle y conspiración militar dirigida por Mola.",
      "Analiza el tono: lenguaje de combate en un clima de polarización. La derecha lo citó como prueba de parcialidad; sus defensores, como aviso a quien preparaba un golpe.",
      "Cierra: Casares desoyó señales de la sublevación y dimitió el 18 de julio. Contrasta con los discursos de Gil-Robles y Calvo Sotelo."
    ],
    terminos: [["Frente Popular", "coalición electoral de izquierdas de 1936."], ["Polarización", "división de la sociedad en dos campos enfrentados."], ["Declaración ministerial", "discurso con el que un Gobierno presenta su programa."]],
    error: "Usarlo para repartir culpas de la guerra. Explica el contexto y las dos lecturas."
  },
  "an-2016-1b-historia": {
    pista: "Ninguna de las cuatro capitales es Roma. ¿Por qué?",
    pasos: [
      "Clasifica: mapa histórico político y administrativo, obra moderna.",
      "Describe: cuatro zonas, doce diócesis y cerca de cien provincias. Capitales cerca de la frontera: Nicomedia, Sirmio, Milán y Tréveris.",
      "Contextualiza: crisis del siglo III, con golpes militares, invasiones, inflación y peste.",
      "Explica las reformas: tetrarquía, separación de mando civil y militar, impuesto por personas y tierras, y edicto de precios de 301.",
      "Valora: el sistema de sucesión falla en 306, pero la división administrativa dura. Las diócesis dejan huella en la Iglesia. Hispania forma una diócesis."
    ],
    terminos: [["Tetrarquía", "gobierno de dos augustos y dos césares."], ["Diócesis", "conjunto de provincias dirigido por un vicario."], ["Dominado", "etapa en la que el emperador se presenta como señor."]],
    error: "Confundirlo con la división definitiva del Imperio, que es de 395."
  },
  "an-2016-2a-geografia": {
    pista: "Sigue los dos trópicos con el dedo. Casi todo el rojo está ahí.",
    pasos: [
      "Clasifica: mapa corocromático mundial de climas. Las letras BW, h y k son de Köppen.",
      "Localiza: Sáhara, Arabia, Thar, Kalahari, Australia, Sonora; fríos en Asia central, Gobi, Patagonia y la Gran Cuenca.",
      "Explica cuatro causas: altas presiones subtropicales, corrientes frías como la de Humboldt y Benguela, continentalidad y abrigo de montañas.",
      "Describe: lluvia escasa e irregular, gran amplitud diaria, ríos que no llegan al mar, y plantas y animales adaptados.",
      "Relaciona: oasis, nomadismo, petróleo, minería y energía solar. Impacto: desertificación y acuíferos fósiles agotados. Medidas: uso ahorrador del agua y restaurar los bordes."
    ],
    terminos: [["Anticiclón subtropical", "zona de aire que desciende y seca."], ["Endorreísmo", "ríos que no desembocan en el mar."], ["Desertificación", "degradación de tierras secas por el clima y el uso humano."]],
    error: "Llamar desertificación a los desiertos naturales."
  },
  "an-2016-2b-geografia": {
    pista: "Cruza los dos gráficos: ¿cuántas son las grandes y cuánta tierra tienen?",
    pasos: [
      "Clasifica: dos gráficos de barras agrupadas, en porcentaje. Arriba, la superficie; abajo, el número.",
      "Describe: en 2013, las explotaciones de 100 hectáreas o más son el 5,5 % y ocupan el 55,5 %; las de menos de 10 son el 66 % y ocupan el 8,7 %.",
      "Compara fechas: bajan las pequeñas, suben medianas y grandes en número, y el reparto de la tierra cambia poco.",
      "Explica: repartos de tierra de la «Reconquista», desamortizaciones, reforma agraria fallida, éxodo rural, mecanización y PAC. Minifundio al norte, latifundio al sur.",
      "Impacto: envejecimiento y abandono de fincas pequeñas. Medidas: concentración parcelaria, cooperativas, relevo generacional y ayudas mejor repartidas."
    ],
    terminos: [["SAU", "superficie agrícola utilizada."], ["Explotación", "unidad de gestión; no es lo mismo que la propiedad."], ["Concentración parcelaria", "unión de parcelas dispersas de un mismo dueño."]],
    error: "Igualar explotación grande y rica. Cien hectáreas de secano no valen lo que diez de invernadero."
  },
  "an-2016-3a-arte": {
    pista: "Hay escudos a los lados de la puerta. ¿Quién quería que lo recordaran?",
    pasos: [
      "Identifica: iglesia funeraria de Francisco de los Cobos, secretario de Carlos V. Trazas de Diego de Siloé y obra de Vandelvira.",
      "Analiza la fachada: arco de triunfo, columnas pareadas, relieve de la Transfiguración y contrafuertes en cilindro.",
      "Explica la planta: nave única unida a una rotonda con cúpula, según el modelo de la catedral de Granada y del Santo Sepulcro.",
      "Interpreta: triunfo sobre la muerte y fama del linaje, con figuras paganas al servicio de un mensaje cristiano.",
      "Contextualiza: Renacimiento andaluz, Úbeda y Baeza, patrimonio mundial desde 2003. Relaciona con la catedral de Jaén."
    ],
    terminos: [["Rotonda", "espacio circular cubierto con cúpula."], ["Programa iconográfico", "conjunto ordenado de imágenes con un mensaje."], ["Esviaje", "construcción en ángulo oblicuo, como la puerta de la sacristía."]],
    error: "Tratarla como una parroquia. Es, ante todo, una tumba."
  },
  "an-2016-3b-arte": {
    pista: "La hermandad que lo encargó enterraba a los pobres y a los ajusticiados.",
    pasos: [
      "Identifica: grupo de Pedro Roldán, retablo de Bernardo Simón de Pineda y policromía de Valdés Leal.",
      "Analiza: figuras de bulto delante y relieve al fondo, como un escenario. Madera policromada, diagonales y rostros distintos.",
      "Interpreta: enterrar a los muertos es una obra de misericordia, y es la que da sentido al conjunto.",
      "Relaciona el programa: jeroglíficos de Valdés Leal sobre la muerte y cuadros de Murillo sobre la caridad, ideados con Miguel Mañara.",
      "Contextualiza: Sevilla después de la peste de 1649. Recuerda a su hija Luisa Roldán, la Roldana, escultora de cámara."
    ],
    terminos: [["Retablo", "estructura decorada detrás del altar."], ["Estofado", "oro cubierto de color y rayado para imitar telas."], ["Postrimerías", "muerte, juicio, infierno y gloria."]],
    error: "Comentar el grupo suelto. Forma parte de un programa completo."
  },
  "as-2016-1-historia": {
    pista: "Subraya cada «con sujeción a» y «sin perjuicio de». Ahí está el problema.",
    pasos: [
      "Clasifica: carta diplomática, fuente primaria. Escribe el alto comisario británico en Egipto.",
      "Resume: apoyo a la independencia árabe, con excepciones ambiguas en la costa siria y donde Francia tenga intereses.",
      "Contextualiza: Primera Guerra Mundial, Imperio otomano aliado de Alemania y fracaso en Galípoli. Londres busca una rebelión, que empieza en junio de 1916.",
      "Contrasta con otras promesas: acuerdo Sykes-Picot (1916) y declaración Balfour (1917). No encajan entre sí.",
      "Cierra: mandatos de la Sociedad de Naciones, Faisal en Irak y Abdalá en Transjordania. El texto no nombra Palestina, y se discute todavía."
    ],
    terminos: [["Jerife", "descendiente de Mahoma; título del guardián de La Meca."], ["Mandato", "territorio que la Sociedad de Naciones confió a una potencia."], ["Sykes-Picot", "acuerdo secreto franco-británico para repartirse la zona."]],
    error: "Explicar todo el conflicto actual por esta carta."
  },
  "as-2016-2-geografia": {
    pista: "El color y los círculos dicen cosas distintas. Léelos por separado.",
    pasos: [
      "Clasifica: mapa mixto, de coropletas por cuencas y con sectores proporcionales.",
      "Describe: el Ebro consume la mayor parte, el regadío domina casi en todas y el uso urbano pesa más donde hay grandes ciudades.",
      "Explica: verano seco, cultivos de regadío y población en la costa. La refrigeración se liga a las centrales y devuelve casi toda el agua.",
      "Compara demanda y recursos: déficit en el Segura y el Júcar, y excedente en el norte.",
      "Impacto: caudales bajos, acuíferos salinizados y nitratos. Medidas: modernizar riegos, reutilizar, desalar, precios y Directiva Marco del Agua. Advierte que el dato es de 2001."
    ],
    terminos: [["Coropletas", "mapa que colorea cada zona según un valor relativo."], ["Uso consuntivo", "el que no devuelve el agua al medio."], ["Huella hídrica", "agua necesaria para producir un bien."]],
    error: "Culpar a las ciudades. El regadío es el gran consumidor."
  },
  "as-2016-3-arte": {
    pista: "¿Por qué tapan su cuerpo si acaban de ser creados?",
    pasos: [
      "Identifica: pintura mural románica castellana del siglo XII, trasladada a lienzo en 1947 y expuesta en el Prado.",
      "Analiza: contorno negro grueso, colores planos en bandas, cuerpos esquemáticos y ausencia de fondo.",
      "Lee el relato: creación de Adán y pecado original, seguidos, sin separación.",
      "Interpreta el conjunto: caída del hombre y redención, con Cristo en majestad en la bóveda. Enseña y ordena el espacio.",
      "Relaciona: talleres de Tahull y San Baudelio de Berlanga. Comenta el arranque: se hizo antes de que un pantano inundara la zona."
    ],
    terminos: [["Strappo", "técnica para arrancar la capa de pintura del muro."], ["Mandorla", "aureola en forma de almendra."], ["Horror vacui", "tendencia a no dejar espacios vacíos."]],
    error: "Llamar torpe al dibujo. Al pintor no le interesaba copiar la naturaleza."
  },
  "as-2016-4-historia": {
    pista: "No hay uniformes ni banderas. ¿Qué dice la ropa de quienes mandan?",
    pasos: [
      "Clasifica: retrato de grupo oficial, preparado para mostrar unidad.",
      "Identifica: órgano de gobierno presidido por el socialista Belarmino Tomás, con distintas fuerzas del Frente Popular y anarquistas.",
      "Contextualiza: Guerra Civil en el norte, aislado del resto de la zona republicana. Bilbao cae en junio de 1937 y Santander, en agosto.",
      "Explica «soberano»: el 24 de agosto de 1937 asume todos los poderes, sin permiso del Gobierno de Valencia, para resistir. Gijón cae el 21 de octubre.",
      "Critica la fuente: la pose esconde desacuerdos y no hay ninguna mujer. Relaciónala con octubre de 1934 y con el Consejo de Aragón."
    ],
    terminos: [["Frente del Norte", "zona republicana aislada del Cantábrico."], ["Consejo de Aragón", "gobierno de mayoría anarquista entre 1936 y 1937."], ["Retaguardia", "territorio lejos del combate que lo sostiene."]],
    error: "Hablar de independencia de Asturias. Fue una medida de guerra."
  },
  "ce-2016-3a-arte": {
    pista: "Acércate y son flores. Aléjate y es una persona. ¿Qué gana el cuadro con ese juego?",
    pasos: [
      "Identifica: manierismo de corte, milanés al servicio de los Habsburgo en Viena y Praga.",
      "Analiza: óleo, perfil sobre fondo oscuro, dibujo de botánico y decenas de especies reconocibles.",
      "Interpreta: alegoría de una estación. La serie halaga al emperador, que reina sobre la naturaleza y el tiempo.",
      "Contextualiza: gabinetes de curiosidades, coleccionismo y ciencia natural de finales del XVI.",
      "Relaciona: olvidado durante siglos, lo recuperan los surrealistas. Compara con las imágenes dobles de Dalí."
    ],
    terminos: [["Manierismo", "arte del siglo XVI que busca lo raro y lo elegante."], ["Alegoría", "idea representada por una figura."], ["Wunderkammer", "cámara donde se reunían objetos raros."]],
    error: "Tratarlo como un chiste o como un surrealista adelantado."
  },
  "ce-2016-3b-arte": {
    pista: "¿Cómo se conserva una puerta mil años? Alguien construyó otra muralla encima.",
    pasos: [
      "Identifica: arquitectura militar del califato de Córdoba, siglo X.",
      "Analiza: arco de herradura, alfiz, sillares colocados a soga y tizón, y torres que la flanquean.",
      "Contextualiza: Abderramán III ocupa Ceuta en 931 para frenar a los fatimíes; la muralla se completa con al-Hakam II.",
      "Explica la función: controlar el paso y mostrar el poder de Córdoba al otro lado del estrecho de Gibraltar.",
      "Relaciona: Medina Azahara y la mezquita de Córdoba. Las murallas portuguesas la taparon y las obras recientes la sacaron a la luz."
    ],
    terminos: [["Alfiz", "moldura rectangular que enmarca el arco."], ["Soga y tizón", "sillares colocados a lo largo y a lo ancho, alternados."], ["Califato", "Estado cuyo jefe es también autoridad religiosa."]],
    error: "Datarla en época nazarí o almohade por el arco de herradura."
  },
  "ce-2016-3c-arte": {
    pista: "Esto iba a ser una urbanización de lujo. Casi nadie compró una parcela.",
    pasos: [
      "Identifica: modernismo catalán. Encargo de Eusebi Güell, con Josep Maria Jujol en los revestimientos.",
      "Analiza: escalinata doble, fuentes, dragón o salamandra y sala de columnas dóricas inclinadas que sostiene la plaza.",
      "Observa la técnica: _trencadís_, cerámica rota, y formas que siguen el terreno en vez de allanarlo.",
      "Interpreta: ciudad jardín inglesa, símbolos catalanes y clásicos, y agua de lluvia recogida bajo la plaza.",
      "Cierra: fracaso inmobiliario, parque público desde los años veinte y patrimonio mundial en 1984. Hoy limita el número de visitas."
    ],
    terminos: [["Trencadís", "mosaico de trozos de cerámica."], ["Ciudad jardín", "barrio de baja densidad con mucho verde."], ["Obra total", "la que integra todas las artes."]],
    error: "Hablar solo de fantasía. Cada forma resuelve un problema."
  },
  "ml-2016-1-historia": {
    pista: "Lee la última frase. El rey deja una decisión en manos de Bismarck.",
    pasos: [
      "Clasifica: telegrama diplomático, fuente primaria. Lo redacta el consejero Abeken para Bismarck. Es la versión previa al recorte.",
      "Resume: el embajador francés exige una renuncia perpetua, el rey la rechaza y no vuelve a recibirlo.",
      "Contextualiza: trono español vacante desde 1868, candidatura de Leopoldo de Hohenzollern promovida por Prim y temor francés a quedar rodeado.",
      "Explica la maniobra: Bismarck acorta el texto y lo publica. Parece un insulto por ambas partes, y Francia declara la guerra el 19 de julio.",
      "Cierra: Sedán, caída del Segundo Imperio, Comuna de París e Imperio alemán proclamado en Versalles en enero de 1871. Alsacia y Lorena quedan como herida."
    ],
    terminos: [["Casus belli", "motivo que justifica una guerra."], ["Realpolitik", "política guiada por intereses y no por principios."], ["Confederación de Alemania del Norte", "unión dirigida por Prusia desde 1867."]],
    error: "Decir que Bismarck falsificó el telegrama. Lo recortó con intención."
  },
  "ml-2016-2-geografia": {
    pista: "Empieza por la primera letra: A, B, C, D, E. Lo demás son matices.",
    pasos: [
      "Clasifica: mapa corocromático mundial, con clases definidas por temperatura y lluvia.",
      "Lee el código: A tropical, B seco, C templado, D continental y E polar. La segunda letra indica la lluvia y la tercera, el calor.",
      "Describe la distribución: bandas simétricas desde el ecuador, rotas por océanos, montañas y corrientes. Casi no hay D en el hemisferio sur.",
      "Explica: latitud, circulación general, continentalidad, altitud y corrientes marinas.",
      "Valora: claro y comparable, pero de límites rígidos. Compara fechas para ver el avance de los climas cálidos. Impacto en cultivos y agua; medidas de adaptación."
    ],
    terminos: [["Circulación general atmosférica", "movimiento del aire que reparte el calor del planeta."], ["Isoyeta", "línea que une puntos con igual precipitación."], ["Continentalidad", "efecto de la lejanía del mar."]],
    error: "Recorrer el mapa país por país."
  },
  "ml-2016-3-arte": {
    pista: "Busca el frontón y las columnas. Están, pero son de acero.",
    pasos: [
      "Identifica: Behrens, asesor artístico de la AEG, con el ingeniero Karl Bernhard, 1908-1909.",
      "Analiza: armazón de acero, lateral de vidrio y soportes con articulación visible. El frontón lleva el logotipo.",
      "Señala la contradicción: las esquinas de hormigón parecen sostener y no sostienen.",
      "Interpreta: la industria merece arquitectura con dignidad. Behrens diseñó también lámparas y carteles: nace la imagen de empresa.",
      "Relaciona: Deutscher Werkbund (1907). En su estudio trabajaron Gropius, Mies y Le Corbusier. Compara con la fábrica Fagus."
    ],
    terminos: [["Deutscher Werkbund", "asociación de artistas e industriales alemanes."], ["Protorracionalismo", "arquitectura que anticipa el Movimiento Moderno."], ["Imagen corporativa", "diseño común a todo lo que hace una empresa."]],
    error: "Incluirla en la Bauhaus. Es diez años anterior."
  },
  "cb-2016-a-historia": {
    pista: "Son 29 países de Asia y África. ¿Qué tienen en común además de haber sido colonias?",
    pasos: [
      "Resume los objetivos: cooperación económica, fin del colonialismo, desarme nuclear y coexistencia pacífica.",
      "Nombra a los líderes: Sukarno, Nehru, Nasser y Zhou Enlai.",
      "Distingue posiciones: prooccidentales, comunistas y neutrales. La continuidad está en Belgrado (1961) y el Movimiento de Países No Alineados.",
      "Explica «Tercer Mundo»: lo acuña Alfred Sauvy en 1952 por analogía con el tercer estado. Rasgos: pasado colonial, dependencia, pobreza y crecimiento demográfico.",
      "Explica su final: desaparece el bloque soviético en 1991 y el grupo es ya muy desigual. Hoy se habla de Sur global, término también discutido."
    ],
    terminos: [["No alineamiento", "rechazo a integrarse en los bloques de la Guerra Fría."], ["Neocolonialismo", "dominio económico tras la independencia."], ["Sur global", "conjunto de países de menor renta o peso en el orden mundial."]],
    error: "Decir que allí se fundó el Movimiento de Países No Alineados. Se funda en 1961."
  },
  "cb-2016-b-geografia": {
    pista: "Un volcán de Indonesia dejó sin vino a los canónigos de Santander.",
    pasos: [
      "Define: los libros de tazmías anotaban los diezmos que pagaba cada vecino. Permiten calcular cosechas.",
      "Explica 1816: el Tambora, en abril de 1815, lanzó aerosoles que taparon el sol; coincidió con baja actividad solar, el mínimo de Dalton.",
      "Relaciona cultivos y clima: el maíz necesita calor y lluvia de verano; la vid de chacolí, sol para madurar. En la costa cantábrica están cerca de su límite.",
      "Explica la economía: agricultura de subsistencia, maíz desde el siglo XVII, y una mala cosecha significa hambre.",
      "Valora el método: fuentes indirectas para reconstruir el clima antes de los termómetros. Cuida el límite de 150 palabras."
    ],
    terminos: [["Proxy", "dato indirecto que permite conocer el clima pasado."], ["Diezmo", "décima parte de la cosecha que se pagaba a la Iglesia."], ["Pequeña Edad de Hielo", "periodo frío entre los siglos XIV y XIX."]],
    error: "Culpar solo al volcán. La pregunta pide dos causas."
  },
  "cb-2016-c1-arte": {
    pista: "Mira qué hacen sus uñas. Casi nadie había pintado algo tan pequeño.",
    pasos: [
      "Identifica: Georges de La Tour, pintor de Lorena, barroco, hacia 1638.",
      "Analiza: una vela como única luz, volúmenes simples, gama de rojos y marrones, silencio y espacio vacío.",
      "Interpreta: escena corriente o embarazo y penitencia. No hay acuerdo, y conviene decirlo.",
      "Contextualiza: guerra de los Treinta Años, peste y pobreza en Lorena. Contrarreforma y tenebrismo de raíz caravaggista.",
      "Valora: olvidado hasta el siglo XX, hoy gusta por su sencillez casi moderna. Compara con Caravaggio y con Honthorst."
    ],
    terminos: [["Tenebrismo", "contraste fuerte de luz y sombra."], ["Pintura de género", "escenas de la vida corriente."], ["Nocturno", "escena iluminada por una luz artificial."]],
    error: "Copiar datos de Caravaggio y no mirar lo que aquí cambia: calma y geometría."
  },
  "cb-2016-c2-arte": {
    pista: "Caminan hacia la muerte. ¿Lo hacen todos igual?",
    pasos: [
      "Identifica: grupo en bronce de Rodin, encargado por Calais en 1884 e inaugurado en 1895.",
      "Analiza: seis figuras exentas, sin centro, con gestos distintos. Superficies rugosas, manos y pies grandes.",
      "Relata el tema: en 1347, seis notables se ofrecen a Eduardo III para salvar la ciudad sitiada, según Froissart. Fueron perdonados.",
      "Interpreta: héroes humanos, con miedo y duda. Rodin quería el grupo a ras de suelo, y el Ayuntamiento lo puso en alto.",
      "Valora: rompe con el monumento de pedestal. Hay varias fundiciones. Compara con la escultura académica de su época."
    ],
    terminos: [["Exenta", "escultura que se puede rodear."], ["Cera perdida", "técnica en la que el metal ocupa el lugar de la cera."], ["Non finito", "aspecto inacabado buscado."]],
    error: "Decir que murieron. La reina Felipa intercedió por ellos."
  },
  "cb-2016-d-historia": {
    pista: "Es el rey visigodo que quiso unir la península con las armas.",
    pasos: [
      "Responde: la conquista visigoda de Cantabria. El rey es Leovigildo y el año, 574.",
      "Nombra el género: hagiografía. La vida de san Millán la escribe Braulio de Zaragoza hacia 640, más de sesenta años después.",
      "Critica la fuente: su fin es ejemplar. El castigo divino explica la derrota, pero deja ver un «senado» local.",
      "Contrasta: la crónica de Juan de Bíclaro, contemporánea, habla de la toma de Amaya.",
      "Contextualiza: campañas contra suevos, bizantinos y vascones, rebelión de Hermenegildo y conversión de Recaredo en 589."
    ],
    terminos: [["Hagiografía", "relato de la vida de un santo."], ["Regnum", "reino; aquí, el visigodo de Toledo."], ["Arrianismo", "doctrina que niega la igualdad del Hijo con el Padre."]],
    error: "Situarlo en las guerras cántabras de Augusto."
  },
  "cb-2016-e-historia": {
    pista: "Una de las respuestas está en otro bloque del mismo examen.",
    pasos: [
      "Empieza por las seguras. Bandung aparece en el bloque A, así que es un punto regalado.",
      "Ordena después las diez en el tiempo: dos antiguas, dos medievales, tres modernas y tres contemporáneas.",
      "Ayúdate de lo que rodea a cada hecho: Verdún reparte el Imperio de Carlomagno; la Mesta es de Alfonso X; Esquilache, de Carlos III.",
      "Precisa si puedes: Sedán, 2 de septiembre; la URSS, 8 de agosto, dos días después de Hiroshima.",
      "Escribe «a. C.» donde toca. Un año sin eso es un error."
    ],
    terminos: [["Mesta", "organización de los ganaderos trashumantes de Castilla."], ["Cuius regio, eius religio", "la religión del príncipe es la del territorio, principio de Augsburgo."], ["Terminus", "fecha límite para datar un hecho."]],
    error: "Dejar casillas en blanco. Un siglo razonado es mejor que nada, si las bases no penalizan."
  },
  "cb-2016-f-geografia": {
    pista: "El mes más cálido es julio. Con eso ya puedes tachar varias ciudades.",
    pasos: [
      "Lee: 1388 mm, 19,3 °C de media, 18 °C de amplitud, ningún mes seco y máximo de lluvia en junio y septiembre.",
      "Clasifica: Cfa. C, porque el mes más frío está entre 0 y 18 °C; f, sin estación seca; a, verano de más de 22 °C.",
      "Descarta por hemisferio: Melbourne, Buenos Aires, Sídney, Lima y Fiyi. Después, por calor constante, Singapur y Manila; por sequía, Las Vegas; por frío, Terranova.",
      "Decide entre las que quedan: Tokio y Orlando son Cfa. Los datos no coinciden del todo con ninguna, así que argumenta: Tokio encaja mejor por su verano caluroso y su invierno fresco.",
      "Aconseja: diciembre. Llueve casi lo mismo que en julio, pero hay 10 °C y no 28 °C con humedad. Añade el riesgo de tifones a final de verano."
    ],
    terminos: [["Clima subtropical húmedo", "el de las fachadas orientales de los continentes."], ["Monzón", "viento que cambia de sentido según la estación."], ["Bochorno", "calor con mucha humedad."]],
    error: "Responder solo con el nombre de la ciudad. Cuenta el razonamiento."
  },
  "cb-2016-g-arte": {
    pista: "Cuenta las frases que terminan en interrogación. Ahí está el nombre del método.",
    pasos: [
      "Nombra el método: interrogativo o dialógico, heredero de la mayéutica de Sócrates. El profesor no da la respuesta, la hace buscar.",
      "Explica en qué se basa: preguntas encadenadas que parten de lo que el alumno ya conoce, una puerta o una ventana, le piden razones y lo llevan de lo concreto a la idea general.",
      "Señala el momento clave del texto: el alumno descubre que hay varias soluciones válidas y que elegir entre ellas, con razones, es hacer arquitectura.",
      "Di qué exige al profesor: dominar la materia, preparar bien las preguntas, escuchar, dar tiempo, aceptar respuestas imprevistas y cuidar que participen todos.",
      "Cita métodos de Ciencias Sociales que beben de él: aprendizaje por descubrimiento e indagación, resolución de problemas, estudio de casos, debate y trabajo por proyectos. Pon un ejemplo de aula en una línea."
    ],
    terminos: [["Mayéutica", "método de Sócrates: ayudar con preguntas a que el otro llegue a la idea."], ["Aprendizaje por descubrimiento", "el alumno construye el conocimiento en lugar de recibirlo hecho; lo defendió Jerome Bruner."], ["Pregunta abierta", "la que admite varias respuestas razonadas."]],
    error: "Comentar la arquitectura de Le Corbusier. Aquí se pregunta cómo enseña, no cómo construye."
  },
  "cn-2016-1-geografia": {
    pista: "La salida no es el premio del final. Es donde se comprueba lo aprendido.",
    pasos: [
      "Sitúa: curso, criterio de evaluación y competencias del currículo canario. Una sola pregunta guía, como «¿por qué cambia tanto el paisaje en veinte kilómetros?».",
      "Reparte las seis sesiones: reto e ideas previas, relieve volcánico, clima y mar de nubes, pisos de vegetación, impacto humano y preparación de la salida.",
      "Diseña la salida: transecto de medianías a cumbre con cuaderno, mapa topográfico y toma de datos. Compara vertientes de barlovento y sotavento.",
      "Atiende a la diversidad: tareas en pasos cortos, tiempos marcados, papeles en el grupo y apoyos visuales para el alumno con TDAH.",
      "Evalúa con rúbrica un producto real: una cliserie comentada o una guía para las familias, y así las acercas al centro."
    ],
    terminos: [["Medianías", "franja de altitud media de las islas, tradicionalmente agrícola."], ["Laurisilva", "bosque húmedo de hoja perenne propio de la Macaronesia."], ["Transecto", "recorrido en línea para observar cambios."]],
    error: "Llenar páginas de legislación y no contar qué hace el alumno en cada sesión."
  },
  "cn-2016-2-geografia": {
    pista: "CLIL y RedECOS no están de adorno. Pide que los uses.",
    pasos: [
      "Elige un lugar real y justifica: La Laguna, Vegueta, La Orotava o Teguise. Relaciónalo con el espacio urbano de 3.º de ESO.",
      "Parte de los contenidos: emplazamiento, situación, plano, fases de crecimiento, funciones y problemas.",
      "Organiza antes, durante y después: plano con tareas, itinerario por parejas y puesta en común.",
      "Integra: fichas breves en inglés por CLIL; movilidad, residuos y agua por RedECOS; y otras materias, como Lengua o Plástica.",
      "Cierra con el proyecto: una audioguía o un mapa digital, con rúbrica, papeles para todos y conexión con la unidad siguiente."
    ],
    terminos: [["CLIL", "enseñanza de una materia en otro idioma."], ["Actividad complementaria", "la que se hace en horario lectivo fuera de lo habitual."], ["Aprendizaje significativo", "el que enlaza con lo que ya se sabe."]],
    error: "Proponer una excursión con guía y sin tareas."
  },
  "cn-2016-3-historia": {
    pista: "En el aula hay seis nacionalidades y el tema va de personas que llegan a unas islas.",
    pasos: [
      "Ordena el contenido: islas de señorío, como Lanzarote, Fuerteventura, La Gomera y El Hierro, y de realengo: Gran Canaria, La Palma y Tenerife, conquistadas entre 1478 y 1496.",
      "Explica la sociedad: repartimientos de tierra y agua, ingenios de azúcar, castellanos, portugueses, genoveses, moriscos y esclavos africanos.",
      "Trata con rigor a los aborígenes: muertes, esclavitud, bautismo, mestizaje y pervivencias. Usa fuentes de distinto punto de vista.",
      "Reparte seis sesiones con un producto en cada fase: mapa, ficha de un poblador, debate y visita a un museo, un ingenio o un casco fundacional.",
      "Atiende a la diversidad: glosario visual, parejas lingüísticas y textos adaptados. Conecta con las migraciones de hoy, sin señalar a nadie."
    ],
    terminos: [["Realengo", "territorio que depende directamente de la Corona."], ["Repartimiento", "entrega de tierras y aguas a los colonos."], ["Ingenio", "instalación para fabricar azúcar."]],
    error: "Contar solo la conquista militar. Se pide la sociedad que nace después."
  },
  "md-2016-1-historia": {
    pista: "¿Por qué castigar a una estatua? Fíjate en el orden en que le quitan las cosas.",
    pasos: [
      "Clasifica: crónica del siglo XV, fuente narrativa. Valera escribe después y es favorable a Isabel.",
      "Analiza el rito: cada noble quita el símbolo de su cargo. Corona, justicia y mando. Al final, el infante Alfonso es aclamado.",
      "Contextualiza: Enrique IV, Juana, a quien sus enemigos llaman la Beltraneja, el favor a Beltrán de la Cueva y nobles que quieren controlar la Corona.",
      "Explica la idea política: un rey puede ser depuesto si es tirano. Es un argumento antiguo al servicio de un bando.",
      "Cierra: guerra civil, muerte de Alfonso en 1468, Guisando e Isabel, reina en 1474. Critica los insultos: son propaganda."
    ],
    terminos: [["Cadahalso", "tablado para un acto solemne."], ["Tiranía", "gobierno injusto que justifica la resistencia."], ["Bando nobiliario", "alianza de linajes por el poder."]],
    error: "Tomar por hechos las acusaciones contra el rey."
  },
  "md-2016-2-geografia": {
    pista: "Primero el mapa de altura. Lo que pasa a 5500 metros explica lo de abajo.",
    pasos: [
      "Lee el de altura: las líneas unen puntos donde la presión de 500 hPa está a la misma altitud. Un mínimo cerrado es aire frío.",
      "Lee el de superficie: anticiclón de 1036 hPa en las Azores y borrasca de 985 hPa hacia el noreste. Isobaras juntas, viento fuerte.",
      "Explica: la corriente en chorro se ondula, y un embolsamiento frío puede quedar aislado. Encima de un mar cálido, el aire sube y descarga.",
      "Predice: viento del norte, frío y nieve en montaña; cierzo y tramontana; lluvia y temporal en el noreste y Baleares; más tranquilo al suroeste. En Canarias, alisio.",
      "Cierra con riesgos: inundaciones y mala mar. Medidas: avisos, cauces libres y planes de emergencia. Recuerda que estos dos mapas son de días distintos."
    ],
    terminos: [["DANA", "depresión aislada en niveles altos."], ["Corriente en chorro", "viento muy rápido en altura que separa masas de aire."], ["Vaguada", "ondulación de aire frío hacia el sur."]],
    error: "Llamar gota fría a cualquier tormenta fuerte."
  },
  "md-2016-3-arte": {
    pista: "No busques un desnudo. Busca un movimiento.",
    pasos: [
      "Identifica: Duchamp, 1912, entre el cubismo y el futurismo.",
      "Analiza: planos ocres y marrones, figura repetida en diagonal, líneas de movimiento y título escrito en el lienzo.",
      "Busca las fuentes: cronofotografía de Marey y Muybridge, y cine.",
      "Cuenta la recepción: los cubistas le pidieron retirarlo del Salón de los Independientes, y en el Armory Show de Nueva York (1913) fue un escándalo.",
      "Relaciona: después deja la pintura «de la retina» y llega al _ready-made_. Compara con Balla y con el _Desnudo_ clásico."
    ],
    terminos: [["Cronofotografía", "serie de fotos que descompone un movimiento."], ["Simultaneidad", "varios momentos en una misma imagen."], ["Armory Show", "exposición que llevó la vanguardia a Estados Unidos."]],
    error: "Llamarlo dadaísta. Dadá nace en 1916."
  },
  "vc-2016-1-geografia": {
    pista: "Cuenta las carreteras y los pueblos que rodean lo verde.",
    pasos: [
      "Clasifica: mapa topográfico y temático. Localiza al sur de Valencia, entre el Turia y el Júcar.",
      "Explica la formación: restinga que cierra un antiguo golfo y laguna que se rellena con sedimentos de ríos y barrancos.",
      "Describe los ambientes: dunas y pinar de la Devesa, laguna, marjal de arroz y monte. Aves acuáticas y pesca tradicional.",
      "Relaciona usos: arrozal que inunda y desagua por golas, que ha ido ganando terreno a la laguna; puerto, autovías, industria y turismo.",
      "Impacto: aguas eutrofizadas, falta de caudal, urbanización y barrancos que arrastran riadas, como en octubre de 2024. Medidas: caudal ecológico, depuración, filtros verdes y ordenar el suelo inundable. Parque natural desde 1986."
    ],
    terminos: [["Albufera", "laguna costera separada del mar por una barra de arena."], ["Gola", "canal que comunica la laguna con el mar."], ["Eutrofización", "exceso de nutrientes que agota el oxígeno del agua."]],
    error: "Describir un paraíso natural. Es un paisaje muy trabajado por el ser humano."
  },
  "vc-2016-2-historia": {
    pista: "Compara el artículo 2 y el 3. ¿Quién juzga cada delito?",
    pasos: [
      "Clasifica: texto legal, fuente primaria. Ley aprobada por las Cortes y sancionada por el rey.",
      "Analiza: castiga las ofensas a la nación, a sus símbolos y al Ejército. Las del Ejército pasan a tribunales militares.",
      "Contextualiza: derrota de 1898, militares ofendidos, auge del catalanismo y asalto a la revista satírica _¡Cu-Cut!_ en noviembre de 1905.",
      "Explica las consecuencias: Gobierno Moret, cesión del poder civil y Solidaritat Catalana, que arrasa en 1907.",
      "Sigue el hilo: Semana Trágica, Juntas de Defensa y golpe de Primo de Rivera. La República la derogó en abril de 1931."
    ],
    terminos: [["Militarismo", "influencia del Ejército en la política."], ["Fuero militar", "jurisdicción propia para los militares."], ["Restauración", "régimen de 1874 a 1923, basado en el turno de partidos."]],
    error: "Dedicar el comentario a acertar el nombre. El enunciado dice que no interesa."
  },
  "vc-2016-3a-arte": {
    pista: "El dueño había sido embajador en Roma. ¿Qué quiso traerse?",
    pasos: [
      "Identifica: patio renacentista del palacio de Jerónimo Vich, embajador de Fernando el Católico ante el papa.",
      "Analiza: columnas y arcos de mármol de Carrara, capiteles corintios, arco central mayor y ventanas de tres huecos.",
      "Explica el origen: piezas labradas en Génova y enviadas por mar. De los primeros ejemplos del Renacimiento «a la romana» en España.",
      "Interpreta: gusto italiano como signo de rango. El patio es la fachada que ve la visita.",
      "Cierra: el palacio se derribó en 1859. Las piezas se repartieron y el patio se volvió a montar en el museo."
    ],
    terminos: [["Serliana", "vano triple con arco central y dinteles a los lados."], ["Anastilosis", "reconstrucción con las piezas originales."], ["Mecenas", "quien protege y paga a los artistas."]],
    error: "Describirlo como claustro. Es el patio de una casa noble."
  },
  "vc-2016-3b-arte": {
    pista: "El coro no está en el suelo. Hay que subir a él.",
    pasos: [
      "Identifica: gótico final de la Corona de Aragón, arciprestal de Morella, siglo XV.",
      "Analiza: escalera de caracol que abraza un pilar y relieves en banda ascendente, con figuras pequeñas y policromía.",
      "Lee el tema: escenas sagradas que se siguen al subir. La forma marca el orden de lectura.",
      "Explica lo raro: coro en alto en el centro de la nave, sobre una bóveda muy plana, para no cerrar la vista del altar.",
      "Contextualiza: ciudad rica por la lana, vendida a Italia, y disputas del Cisma de Occidente, con Benedicto XIII y san Vicente Ferrer en Morella en 1414."
    ],
    terminos: [["Coro", "lugar donde el clero canta y reza."], ["Arciprestal", "iglesia principal de una zona."], ["Policromía", "pintura que cubre una escultura."]],
    error: "Comentar solo la arquitectura. Cae como escultura."
  },
  "vc-2016-3c-arte": {
    pista: "Alguien sale por la puerta del fondo. Y en el suelo hay un tizón.",
    pasos: [
      "Identifica: Velázquez, hacia 1632, tras su primer viaje a Italia.",
      "Cuenta el tema: la familia de Tomás le manda una mujer para que deje los hábitos. Él la ahuyenta con un tizón, y dos ángeles le ciñen el cíngulo de castidad.",
      "Analiza: composición en triángulo, perspectiva marcada por la puerta y la chimenea, y luz clara, ya sin tenebrismo.",
      "Observa: rostros reales, libros y tintero en primer término, y ternura en vez de drama.",
      "Compara: _La fragua de Vulcano_ y _La túnica de José_ por el espacio. Contextualiza con el encargo religioso para los dominicos de Orihuela."
    ],
    terminos: [["Cíngulo", "cordón que simboliza la castidad."], ["Naturaleza muerta", "conjunto de objetos sin figuras."], ["Atmósfera", "sensación de aire entre las figuras."]],
    error: "Fijarse solo en los ángeles. La historia se entiende por la mujer y el tizón."
  },
  "pv-2016-1-historia": {
    pista: "El primero aconseja en secreto. El segundo ordena en público. ¿Qué ha cambiado en 83 años?",
    pasos: [
      "Clasifica los dos: memorial político reservado y decreto real. Cambian el autor, el destinatario y la fuerza legal.",
      "Encuentra el hilo común: extender las leyes de Castilla a los demás reinos.",
      "Marca la diferencia: Olivares propone caminos y fracasa en 1640; Felipe V aplica el «derecho de conquista» tras Almansa.",
      "Contextualiza: monarquía compuesta de los Austrias, guerra de Sucesión y modelo borbónico francés.",
      "Matiza: Aragón recuperó su derecho civil en 1711; Mallorca (1715) y Cataluña (1716) tuvieron decretos propios; Navarra y las provincias vascas conservaron sus fueros por su lealtad."
    ],
    terminos: [["Derecho de conquista", "el que alega el vencedor para imponer sus leyes."], ["Nueva Planta", "decretos de Felipe V que reorganizaron la Corona de Aragón."], ["Pactismo", "idea de que el rey gobierna por acuerdo con el reino."]],
    error: "Comentarlos por separado. La nota está en la comparación."
  },
  "pv-2016-2-geografia": {
    pista: "Son cuatro pisos. Empieza por abajo, donde está el roble.",
    pasos: [
      "Rotula de abajo arriba: piso colino, con roble, castaño y prados, hasta unos 500-600 m; montano, con haya y roble albar, hasta unos 1500-1600.",
      "Sigue: subalpino, con enebro, brezo y arándano, y pinar natural solo en algunos puntos; y alpino, con pasto y roca, desde unos 2200.",
      "Explica: la temperatura baja unos 0,6 °C cada cien metros, llueve más y la nieve acorta el verano.",
      "Compara vertientes: la norte, húmeda; la sur, con rebollo y encina. En los Pirineos el subalpino lleva pino negro.",
      "Relaciona usos: caseríos abajo y pastos de verano arriba. Impacto: eucalipto y pino de Monterrey, incendios y calentamiento, que empuja los pisos hacia arriba. Medidas: bosque propio, ganadería extensiva y espacios protegidos."
    ],
    terminos: [["Cliserie", "sucesión de la vegetación según la altitud."], ["Gradiente térmico", "descenso de la temperatura con la altura."], ["Solana y umbría", "ladera soleada y ladera en sombra."]],
    error: "Poner pino negro en el Cantábrico. Es de los Pirineos."
  },
  "pv-2016-3-arte": {
    pista: "Son las puertas de un retablo. Falta algo en el centro.",
    pasos: [
      "Identifica: Hugo van der Goes, pintor flamenco de Gante, óleo sobre tabla.",
      "Describe: por un lado, la Trinidad y el clérigo Edward Bonkil con ángeles que tocan el órgano; por el otro, Jacobo III de Escocia con san Andrés y Margarita de Dinamarca con un santo guerrero.",
      "Analiza: detalle minucioso, volumen escultórico y expresión contenida. Los rostros reales pudo añadirlos otra mano.",
      "Interpreta: devoción, linaje y memoria. Escudos y música muestran quién paga y para qué capilla.",
      "Contextualiza: comercio entre Flandes y Escocia. Compara con el _Tríptico Portinari_, del mismo pintor, y con Van Eyck."
    ],
    terminos: [["Trono de gracia", "Dios Padre que muestra al Hijo muerto."], ["Donante", "quien encarga la obra y aparece en ella."], ["Grisalla", "pintura en grises que imita la escultura."]],
    error: "Suponer que está completo. Probablemente se perdió la parte central."
  },
  "cl-2015-1-historia": {
    pista: "Busca Serbia en los tres. ¿De qué Estado forma parte cada vez?",
    pasos: [
      "Clasifica: tres mapas políticos de fechas distintas. El asunto es el cambio de fronteras en los Balcanes.",
      "Explica el primero: imperio multinacional en retroceso. Congreso de Berlín (1878) y guerras balcánicas (1912-1913).",
      "Explica el segundo: el reino de 1918 y la federación de Tito, con seis repúblicas, dos provincias autónomas y un equilibrio delicado.",
      "Explica el tercero: guerras de 1991 a 1999, unión de Serbia y Montenegro, separada en 2006. Kosovo se declara independiente en 2008, sin reconocimiento de todos.",
      "Compara: imperio, federación y Estados nacionales. Ninguna frontera coincide con los pueblos que viven dentro."
    ],
    terminos: [["Cuestión de Oriente", "disputa por la herencia del Imperio otomano."], ["Balcanización", "división de un Estado en otros enfrentados."], ["Millet", "comunidad religiosa con autonomía en el Imperio otomano."]],
    error: "Comentar cada mapa por separado, sin decir qué cambia."
  },
  "cl-2015-2-historia": {
    pista: "Una de las partes tiene nombre romano y la otra, nombres de aquí.",
    pasos: [
      "Clasifica: texto jurídico y epigráfico en bronce, fuente primaria. La fecha sale de los cónsules: año 1 d. C.",
      "Explica el contenido: una comunidad de los ástures elige patrono a Cayo Asinio Galo; él los recibe como clientes. El pacto se hereda.",
      "Contextualiza: veinte años después de las guerras cántabras y con minas de oro cerca. Roma ordena el noroeste.",
      "Relaciona: _hospitium_ y clientela unen una costumbre indígena con una institución romana. Es romanización pactada.",
      "Valora: muestra nombres, comunidades y convento jurídico. El «convento de Ara Augusta» que cita aún se discute."
    ],
    terminos: [["Patronato", "protección de un poderoso a cambio de lealtad."], ["Convento jurídico", "división para administrar justicia."], ["Epigrafía", "estudio de las inscripciones."]],
    error: "Hablar de igualdad entre las partes. Es un pacto desigual."
  },
  "cl-2015-3-geografia": {
    pista: "Los cuatro tienen árboles. ¿En cuáles los ha puesto o colocado alguien?",
    pasos: [
      "Ordena por grado de intervención: pinar, muchas veces repoblado; dehesa, bosque aclarado; bosque de ladera y huerto de limoneros.",
      "Compara el medio: suelo arenoso y frío del interior; litoral sin heladas; montaña húmeda; penillanura silícea.",
      "Compara lo humano: resina y madera, regadío y exportación, pasto y leña en la montaña, ganadería extensiva y gran propiedad.",
      "Sitúa los cuatro: el pinar, en la Tierra de Pinares; el limonero, en la huerta mediterránea; el bosque, en la cordillera Cantábrica, y la dehesa, en el oeste peninsular.",
      "Impacto y medidas: incendios y abandono, falta de agua, abandono de los pueblos de montaña y seca de la encina. Gestión forestal, riego eficiente, turismo medido y relevo generacional."
    ],
    terminos: [["Agrosistema", "ecosistema transformado para producir alimentos."], ["Abancalamiento", "terrazas para cultivar en pendiente."], ["Extensivo", "con poca inversión por hectárea."]],
    error: "Describir plantas. Se piden los factores que explican el paisaje."
  },
  "cl-2015-4-geografia": {
    pista: "Uno da totales por país y otro, un índice. No se comparan igual.",
    pasos: [
      "Clasifica: dos mapas de coropletas y una imagen elaborada con satélites.",
      "Describe: Estados Unidos y China lideran las emisiones; luz en Europa, Norteamérica, Japón e India; IDH bajo en el África subsahariana.",
      "Busca lo que coincide: más desarrollo, más energía y más luz. Y las excepciones: la India emite mucho por población, y Australia tiene IDH muy alto y poca luz.",
      "Critica los datos: las emisiones totales esconden las de cada persona y las importadas. El IDH es una media nacional.",
      "Impacto y medidas: calentamiento, noche perdida y desigualdad. Acuerdos climáticos, eficiencia, renovables y financiación para los países pobres."
    ],
    terminos: [["IDH", "índice con esperanza de vida, educación y renta."], ["Huella de carbono", "gases emitidos por una persona, producto o país."], ["Justicia climática", "reparto justo de los costes del cambio climático."]],
    error: "Culpar a los países por el total sin mirar su población."
  },
  "cl-2015-5-arte": {
    pista: "En el cuadro, busca al pintor. En la villa, busca la puerta principal.",
    pasos: [
      "Goya: retrato de grupo en Arenas de San Pedro. Don Luis, apartado de la corte por su matrimonio desigual, juega a las cartas.",
      "Analiza: la peinadora y la esposa en el centro, luz de vela, criados y nobles juntos y autorretrato que recuerda a Velázquez.",
      "Palladio: planta centralizada, cuatro pórticos iguales, sala circular con cúpula y proporciones exactas.",
      "Interpreta la villa: mirador en una colina y templo aplicado a una casa. Humanismo veneciano y lectura de Vitruvio.",
      "Cierra: Goya prepara _La familia de Carlos IV_; Palladio llega a Inglaterra y a Estados Unidos con el palladianismo."
    ],
    terminos: [["Planta centralizada", "la que se organiza alrededor de un punto."], ["Pórtico", "espacio con columnas ante una entrada."], ["Matrimonio morganático", "unión con alguien de rango inferior, sin derechos plenos."]],
    error: "Buscar una relación forzada entre las dos. Son comentarios distintos."
  },
  "cl-2015-6-arte": {
    pista: "Todos miran a Roma. ¿Qué toma prestado cada uno?",
    pasos: [
      "Encuentra el tema común: la imagen del poder y su herencia imperial romana.",
      "Tetrarcas: cuatro figuras iguales, abrazo y espada. Importa el cargo, no el rostro.",
      "Carlomagno: jinete con globo, eco de Marco Aurelio. Legitima el Imperio renovado.",
      "Carlos V: vence a la Furia, idea tomada de Virgilio. La armadura se quita y queda el héroe desnudo.",
      "Napoleón: cuerpo de dios clásico para un general vivo. No le gustó. Compara los medios: pórfido, bronce y mármol; concordia, caballo, virtud y divinidad."
    ],
    terminos: [["Iconología", "interpretación del significado profundo de una imagen."], ["Pórfido", "piedra rojiza reservada a los emperadores."], ["Concordia", "unión entre gobernantes."]],
    error: "Describir cuatro estatuas y no contestar a «relacione»."
  },
  "vc-2015-1-geografia": {
    pista: "Mira dónde acaban los puntos rojos y empiezan los azules.",
    pasos: [
      "Clasifica: mapa temático de jerarquía urbana, con símbolos de color y tamaño.",
      "Describe: eje litoral casi continuo, dos áreas fuertes en Valencia y en Alicante-Elche, y ciudades medias industriales en el interior sur.",
      "Explica: llanura costera, regadío, puertos, autopista y ferrocarril, industria del calzado, textil y cerámica, y turismo.",
      "Señala el desequilibrio: comarcas de interior con pueblos muy pequeños y envejecidos.",
      "Impacto y medidas: litoral urbanizado, riesgo de inundación y despoblación. Corredor mediterráneo, transporte comarcal, servicios en cabeceras y suelo protegido."
    ],
    terminos: [["Jerarquía urbana", "orden de las ciudades según su tamaño y funciones."], ["Ciudad media", "la que enlaza su comarca con las grandes ciudades."], ["Conurbación", "unión física de ciudades que crecen."]],
    error: "Hablar solo del tamaño. Cuentan las funciones y el área de influencia."
  },
  "vc-2015-2-historia": {
    pista: "Es un nacionalista checo que defiende un imperio. ¿Qué teme más?",
    pasos: [
      "Clasifica: carta política pública. Palacký, historiador checo, rechaza la invitación al Parlamento de Fráncfort.",
      "Resume: Rusia amenaza, los pueblos pequeños solos no resisten y Austria los protege, siempre que los trate por igual.",
      "Contextualiza: revoluciones de 1848, dudas sobre incluir Austria en Alemania y Congreso Eslavo de Praga.",
      "Explica la postura: austroeslavismo, un federalismo de naciones dentro del Imperio. No pide un Estado checo.",
      "Sigue el hilo: compromiso de 1867, que solo favorece a los húngaros, y desaparición del Imperio en 1918. Con lo que vino después, la frase se relee con interés."
    ],
    terminos: [["Austroeslavismo", "idea de unir a los eslavos dentro de una Austria federal."], ["Pequeña Alemania", "unificación alemana sin Austria."], ["Paneslavismo", "movimiento que busca la unión de los eslavos, a menudo bajo Rusia."]],
    error: "Suponer que todo nacionalismo pide la independencia."
  },
  "vc-2015-3a-arte": {
    pista: "En los mosaicos hay uvas. ¿Son de Baco o de Cristo?",
    pasos: [
      "Identifica: mausoleo de una hija de Constantino, hacia 340-350. Arte paleocristiano.",
      "Analiza: planta circular, doce pares de columnas, cúpula sobre tambor con ventanas y deambulatorio con bóveda de mosaico.",
      "Observa la luz: centro claro y anillo en penumbra.",
      "Interpreta: la vendimia es un tema pagano que se lee como eucaristía. Un mundo que cambia sin romper.",
      "Relaciona: mausoleos romanos y Panteón; después, baptisterios, San Vital y la Rotonda del Santo Sepulcro."
    ],
    terminos: [["Deambulatorio", "pasillo que rodea el espacio central."], ["Tambor", "cuerpo que eleva la cúpula."], ["Sincretismo", "mezcla de creencias o símbolos."]],
    error: "Llamarla basílica. La planta es central."
  },
  "vc-2015-3b-arte": {
    pista: "Agáchate. Lo mejor está debajo del duque.",
    pasos: [
      "Identifica: escultura gótica borgoñona. Lo empieza Jean de Marville, lo sigue Sluter y lo acaba su sobrino Werve.",
      "Analiza: yacente policromado, losa negra y unas cuarenta figuras de alabastro bajo arcos, cada una distinta.",
      "Observa: mantos pesados, rostros tapados y gestos de dolor contenido. Volumen muy real.",
      "Interpreta: el cortejo fúnebre queda para siempre. La cartuja de Champmol era el panteón de la dinastía.",
      "Relaciona: _Pozo de Moisés_, tumba de Philippe Pot y sepulcros castellanos, como los de Miraflores. Anticipa a los flamencos."
    ],
    terminos: [["Plorante", "figura que llora en un sepulcro."], ["Yacente", "estatua tumbada del difunto."], ["Alabastro", "piedra blanda y translúcida."]],
    error: "Fijarse solo en el yacente, muy restaurado tras la Revolución."
  },
  "vc-2015-3c-arte": {
    pista: "El Niño no mira al frente ni bendice sin más. Se acerca a su madre.",
    pasos: [
      "Identifica: frontal de altar, temple sobre tabla, románico catalán hacia 1200.",
      "Lee las escenas: Anunciación y Visitación, Nacimiento, Reyes y Presentación en el templo. María, en el centro.",
      "Analiza: fondos planos de color, contorno negro, pliegues que ya dan volumen y gestos más humanos.",
      "Interpreta: el frontal hace visible el altar y sustituye a piezas de orfebrería. Auge del culto a María.",
      "Relaciona: influencia bizantina hacia 1200. Compara con el frontal de la Seu d’Urgell, más rígido."
    ],
    terminos: [["Frontal o antipendio", "tabla que cubre la parte delantera del altar."], ["Temple", "pintura con huevo como aglutinante."], ["Kyriotissa", "Virgen como trono de Dios."]],
    error: "Describir «rigidez románica» sin ver que aquí empieza a romperse."
  },
  "ex-2015-h-historia": {
    pista: "¿Qué es el «sable» que dice que gobernaba en lugar del cetro?",
    pasos: [
      "Clasifica: discurso parlamentario de un político moderado, fuente primaria y de parte.",
      "Resume: ataque a Espartero como dictador ateo y partidista, y propuesta de adelantar la mayoría de edad.",
      "Contextualiza: regencia de Espartero (1840-1843), bombardeo de Barcelona, pronunciamiento de Narváez y Prim, y fallo de los progresistas.",
      "Explica el recurso: la ley pedía catorce años; Isabel jura en noviembre de 1843, con trece. La historia se usa como «agüero».",
      "Cierra: década moderada, Constitución de 1845 y evolución de Donoso hacia el pensamiento autoritario del discurso de 1849."
    ],
    terminos: [["Regencia", "gobierno en nombre de un rey menor."], ["Moderados", "liberales conservadores, partidarios de reforzar a la Corona."], ["Ayacuchos", "militares cercanos a Espartero."]],
    error: "Creer a la letra el retrato de Espartero. Lo hace su adversario."
  },
  "ex-2015-g-geografia": {
    pista: "Las calles son rectas, las casas se parecen y hay agua cerca. Alguien lo planeó.",
    pasos: [
      "Describe: plano regular, casas bajas, silos, carretera, parcelas geométricas de regadío y llanura.",
      "Explica lo físico: vega del Guadiana, suelo aluvial, clima mediterráneo continental con verano seco y largo.",
      "Explica lo humano: Instituto Nacional de Colonización, Plan Badajoz (1952), pantanos de Cíjara y Orellana, y colonos con lote y casa.",
      "Tipología: agricultura de regadío del interior. Maíz, arroz, tomate para industria y frutales, junto a cooperativas.",
      "Valora: exportación, ayudas de la PAC e industria del tomate; frente a precios bajos, dependencia del agua, envejecimiento y nitratos. Medidas: riego por goteo, transformación local, relevo generacional y buen uso de los fondos europeos."
    ],
    terminos: [["Pueblo de colonización", "núcleo creado por el Estado para poblar nuevos regadíos."], ["Lote", "tierra que recibía cada colono."], ["Agroindustria", "industria que transforma productos del campo."]],
    error: "Alabar o condenar el Plan Badajoz sin más. Mejoró el riego y tocó poco la gran propiedad."
  },
  "ex-2015-a-arte": {
    pista: "Cuenta las figuras y mira lo juntas que están. No hay paisaje donde descansar.",
    pasos: [
      "Identifica: Luis de Morales, el Divino, activo en Badajoz. Tabla de retablo sobre el Entierro de Cristo.",
      "Analiza: figuras en primer plano, espacio estrecho, colores fríos con algún acento, cuerpos alargados y piel casi de esmalte.",
      "Busca las fuentes: detalle flamenco, difuminado leonardesco y manierismo italiano a través de grabados.",
      "Interpreta: piedad íntima de la Contrarreforma, pensada para conmover. Clientela de obispos y conventos, como Juan de Ribera.",
      "Valora: es de los pocos retablos suyos que siguen en su iglesia. Compara con su _Piedad_ y con El Greco."
    ],
    terminos: [["Sfumato", "paso suave de la luz a la sombra."], ["Devoción privada", "oración personal ante una imagen."], ["Manierismo", "arte del siglo XVI que alarga y tensa las formas."]],
    error: "Hablar solo de las Vírgenes con Niño. El detalle es de otro tema."
  },
  "ri-2015-1a-geografia": {
    pista: "Los estratos de la cima forman una cuna. Esa cima fue el fondo de un pliegue.",
    pasos: [
      "Describe: cima en forma de barco, estratos que se hunden hacia el centro, paredes calizas y laderas blandas con bosque.",
      "Explica: sinclinal colgado. La erosión vacía los anticlinales vecinos, y lo que era fondo queda arriba. Relieve invertido y modelado glaciar.",
      "Calcula los índices: humedad, 100 × 144,97 / 1345,40 = 10,8; aridez, 100 × 723,24 / 1345,40 = 53,8.",
      "Clasifica letra a letra. D, semiárido: el índice hídrico, 10,8 − 0,6 × 53,8, da −21,5, y ese tipo va de −20 a −40. w: exceso moderado en verano, con un índice de humedad entre 10 y 20. A’, megatérmico: la evapotranspiración pasa de 1140 mm. a’: el verano reúne solo el 22 %, menos del 48 %.",
      "Remata: DwA’a’. Esos datos son de un lugar tropical y no de la foto. Impacto y medidas en la montaña: abandono de pastos, turismo y protección del Parque Natural de los Valles Occidentales."
    ],
    terminos: [["Sinclinal colgado", "fondo de pliegue que queda en alto por la erosión."], ["Evapotranspiración potencial", "agua que se perdería si no faltara."], ["Índice hídrico", "relación entre exceso y falta de agua."]],
    error: "Asignar el clima de la tabla al Pirineo sin mirar los números."
  },
  "ri-2015-1b-geografia": {
    pista: "Lo más joven está arriba en la cuenca y lo más viejo, arriba en la sierra.",
    pasos: [
      "Ordena en el tiempo: zócalo hercínico, mares del Mesozoico, orogenia alpina, relleno de la cuenca en el Mioceno y ríos del Cuaternario.",
      "Describe las formas: dos bloques levantados y, entre ellos, una fosa hundida con su río; cuestas al pie de la sierra; campiña, y páramo. Encaja con la sierra de Guadarrama y la cuenca de Madrid.",
      "Explica: rocas duras arriba y blandas debajo dan relieve en mesas. La caliza protege.",
      "Resuelve B₄rA’a’: índice hídrico entre 80 y 100, muy húmedo; sin falta de agua; calor todo el año; verano con menos del 48 % de la eficacia térmica. Es un clima ecuatorial o tropical lluvioso.",
      "Relaciona usos: pastos en la sierra, prados y huerta en la vega de la fosa, cereal en páramo y campiña. Impacto: yeseras, erosión y acuíferos. Medidas: restaurar canteras y conservar suelos."
    ],
    terminos: [["Cobertera", "capas de sedimentos sobre el zócalo."], ["Evaporitas", "rocas formadas al secarse agua salada, como el yeso."], ["Páramo", "superficie alta y llana coronada por caliza."]],
    error: "Leer cada letra sin decir dónde se da ese clima."
  },
  "ri-2015-2a-historia": {
    pista: "¿Por qué se cambian los apellidos? No es un detalle.",
    pasos: [
      "Clasifica: obra de la escuela de Aristóteles, del siglo IV a. C., casi dos siglos después de los hechos. El papiro se conoció en 1890.",
      "Resume: diez tribus en vez de cuatro, treinta tritías de tres zonas, demos y Consejo de quinientos.",
      "Explica el fin: romper las redes de las grandes familias. Cada tribu junta gente de la ciudad, la costa y el interior.",
      "Contextualiza: caída de los tiranos en 510, rivalidad con Iságoras y apoyo de Esparta a este. Antes, Solón; después, Efialtes y Pericles.",
      "Valora: se habla de isonomía, igualdad ante la ley, antes que de democracia. Mujeres, metecos y esclavos quedan fuera."
    ],
    terminos: [["Demo", "aldea o barrio, base de la ciudadanía."], ["Tritía", "tercio de una tribu."], ["Isonomía", "igualdad ante la ley."]],
    error: "Atribuirle el ostracismo como dato seguro de este texto. Aquí no aparece."
  },
  "ri-2015-2b-historia": {
    pista: "¿Quién pacta con quién? El soberano no está en la lista.",
    pasos: [
      "Clasifica: tratado de filosofía política, publicado en Londres en 1651.",
      "Resume: los súbditos pactan entre sí; el soberano no promete nada y no puede incumplir. Los pactos sin espada son palabras.",
      "Contextualiza: guerra civil inglesa, ejecución de Carlos I en 1649 y exilio del autor en París.",
      "Explica la novedad: el poder absoluto no viene de Dios, sino de los hombres, por miedo a la guerra de todos contra todos. Sirve también para una asamblea.",
      "Compara: Bodino y Bossuet antes y después; Locke, para quien el gobierno sí puede perder el poder, y Rousseau."
    ],
    terminos: [["Contrato social", "acuerdo imaginado que funda el Estado."], ["Estado de naturaleza", "situación sin gobierno."], ["Soberanía", "poder supremo sobre un territorio."]],
    error: "Meterlo entre los defensores del derecho divino."
  },
  "ri-2015-3a-arte": {
    pista: "En la primera, piensa desde dentro hacia fuera. En la segunda, busca una nariz.",
    pasos: [
      "Scharoun: arquitectura orgánica. La sala manda y el exterior es su consecuencia. Público en terrazas alrededor de la orquesta.",
      "Contextualiza: Berlín occidental, junto al Muro, levantado en 1961. Imagen de una sociedad abierta.",
      "Schwitters: dadaísmo de Hannover. Óleo y objetos encontrados sobre lienzo, con un perfil reconocible.",
      "Interpreta: restos de una sociedad rota tras la guerra. «Merz» sale de un trozo de la palabra Kommerz.",
      "Relaciona: Häring y Aalto; Picasso, Duchamp y el arte pobre. Ambas dan valor a lo irregular."
    ],
    terminos: [["Arquitectura orgánica", "la que adapta la forma a la vida y al lugar."], ["Ensamblaje", "obra hecha con objetos unidos."], ["Merz", "nombre que Schwitters dio a su arte."]],
    error: "Llamar cubista al segundo porque lleva cosas pegadas."
  },
  "ri-2015-3b-arte": {
    pista: "La primera se pensó para cambiar piezas. Nunca se cambió ninguna.",
    pasos: [
      "Kurokawa: metabolismo japonés. Dos torres de hormigón y 140 cápsulas prefabricadas y atornilladas, para vivir una persona.",
      "Explica la idea: la ciudad como ser vivo que renueva sus células. Cuenta el final: demolición en 2022 y cápsulas llevadas a museos.",
      "Arp: dadaísta y surrealista. Formas biomorfas, sin base fija, que cada uno puede colocar.",
      "Interpreta: naturaleza sin copia, azar y tacto. Quería dejarla en el bosque, como una piedra más.",
      "Relaciona: Archigram y la vivienda mínima; Miró, Moore y Brancusi. Lo vivo inspira a los dos por caminos opuestos."
    ],
    terminos: [["Metabolismo", "grupo japonés que pensaba la ciudad como organismo."], ["Biomorfismo", "formas que recuerdan a seres vivos."], ["Prefabricación", "construcción por piezas hechas en fábrica."]],
    error: "Comentar solo una. La opción incluye las dos."
  },
  "md-2015-1-historia": {
    pista: "¿Quién firma el texto? Una institución habla bien de sí misma.",
    pasos: [
      "Clasifica: texto divulgativo e institucional, reciente, de fuente interesada.",
      "Resume: base constitucional, cambio en las misiones de la ONU y lista de intervenciones.",
      "Contextualiza: final de la Guerra Fría, ingreso en la OTAN (1982) y referéndum de 1986, y primera misión en Angola en 1988-1989.",
      "Explica la función política: normalizar el Ejército tras la dictadura y dar peso internacional. Fin del servicio militar en 2001.",
      "Matiza: bajas, debate sobre Irak (2003) y autorización de las Cortes desde la Ley Orgánica 5/2005. Actualiza con el Líbano y el Báltico."
    ],
    terminos: [["Cascos azules", "fuerzas de los Estados bajo mando de la ONU."], ["Injerencia humanitaria", "intervención en un Estado para proteger a su población."], ["OTAN", "alianza militar occidental fundada en 1949."]],
    error: "Repetir la lista de misiones. Hay que explicar el cambio."
  },
  "md-2015-2-geografia": {
    pista: "El autor discute con otro geógrafo muy famoso, aunque aquí no lo nombre.",
    pasos: [
      "Clasifica: texto teórico, de debate académico.",
      "Resume: la geografía no es un caso aparte. Debe explicar con leyes, como las demás ciencias.",
      "Identifica la polémica: contra Hartshorne y la geografía regional, que estudia lo único de cada lugar.",
      "Contextualiza: positivismo lógico, auge de la estadística y de los ordenadores. Vienen Bunge, Haggett y Christaller recuperado.",
      "Valora: ganó rigor y perdió a las personas. Respuesta desde la geografía humanista y la crítica, con Tuan y el Harvey de 1973."
    ],
    terminos: [["Excepcionalismo", "idea de que una ciencia tiene un método propio y distinto."], ["Nomotético", "que busca leyes generales."], ["Idiográfico", "que estudia lo singular."]],
    error: "Presentar el debate como cerrado. Los dos enfoques siguen vivos."
  },
  "md-2015-3-arte": {
    pista: "El cielo recuerda a otro pintor que vivió allí tres siglos antes.",
    pasos: [
      "Identifica: Ignacio Zuloaga, óleo de hacia 1911-1920.",
      "Analiza: vista alta, caserío apretado, pincelada gruesa, ocres y grises, y nubes que aplastan la ciudad.",
      "Relaciona con El Greco: Zuloaga lo coleccionó y ayudó a recuperarlo. Es un homenaje a su _Vista de Toledo_.",
      "Contextualiza: generación del 98, Castilla como alma de España y éxito del pintor en París y Nueva York.",
      "Matiza: la «España negra» gustó fuera y molestó dentro. Contrasta con la luz de Sorolla."
    ],
    terminos: [["España negra", "visión sombría y tradicional del país."], ["Regeneracionismo", "corriente que buscaba remedios a la crisis tras 1898."], ["Veduta", "vista de una ciudad."]],
    error: "Atribuirlo a El Greco. La pincelada y las casas son de otra época."
  },
  "mc-2015-1-geografia": {
    pista: "Mira qué pasa con la temperatura cuando llega la lluvia: baja.",
    pasos: [
      "Lee: 705 mm, 25 °C de media, máximo de 33,8 °C en junio, antes de las lluvias, y amplitud de 19,7 °C.",
      "Describe la lluvia: tres cuartas partes entre julio y septiembre; ocho meses secos según Gaussen.",
      "Clasifica: Cwa, por el mes más frío de 14,1 °C y el invierno seco. Con el umbral de aridez de Köppen actual queda en BSh, estepa cálida; dilo si lo sabes.",
      "Explica: monzón de verano del Índico y viento seco de tierra en invierno. Lejanía del mar y barrera del Himalaya.",
      "Sitúa y relaciona: norte de la India; bosque caduco en la estación seca, monte bajo y espinos. Trigo en invierno y arroz con riego. Impacto: olas de calor, humo y acuíferos agotados. Medidas: cosechar agua, cambiar cultivos y controlar emisiones."
    ],
    terminos: [["Monzón", "viento que cambia de sentido según la estación."], ["Bosque monzónico", "el que pierde la hoja en la estación seca."], ["Amplitud térmica", "diferencia entre el mes más cálido y el más frío."]],
    error: "Confundirlo con un clima tropical de sabana. El invierno es fresco."
  },
  "mc-2015-2-historia": {
    pista: "Haz dos columnas: cosas del Estado y cosas de la fe.",
    pasos: [
      "Clasifica: ensayo político en forma de carta, escrito en latín en Holanda y publicado en 1689.",
      "Resume: el Estado protege vida, libertad y bienes; la fe no se impone por la fuerza; las Iglesias son asociaciones libres.",
      "Contextualiza: guerras de religión, revocación del Edicto de Nantes en 1685 y Revolución Gloriosa de 1688.",
      "Señala los límites: excluye a los ateos y a quien obedezca a un príncipe extranjero, en alusión a los católicos.",
      "Explica su huella: Ley de Tolerancia inglesa, Voltaire, Declaración de Virginia y primera enmienda de Estados Unidos. Relaciona con sus _Dos tratados_."
    ],
    terminos: [["Tolerancia", "aceptar la existencia de otras creencias."], ["Intereses civiles", "vida, libertad, salud y bienes."], ["Secularización", "separación progresiva de religión y vida pública."]],
    error: "Citarlo como defensor de la libertad religiosa para todos."
  },
  "mc-2015-3a-arte": {
    pista: "Mira los dedos de ella y los pies. Ya no son del todo humanos.",
    pasos: [
      "Identifica: Bernini, con poco más de veinte años, para el cardenal Scipione Borghese.",
      "Cuenta el mito: Ovidio. Dafne huye de Apolo y pide ayuda a su padre, que la convierte en laurel.",
      "Analiza: diagonal, cuerpos en el aire, mármol que imita piel, pelo, corteza y hojas. El instante de más tensión.",
      "Interpreta: un tema pagano con aviso moral en la base: quien persigue el placer acaba con hojas en la mano.",
      "Influencias: Apolo de Belvedere, Giambologna y el clasicismo de los Carracci. Compara con _El rapto de Proserpina_ y con Canova."
    ],
    terminos: [["Metamorfosis", "cambio de una forma en otra."], ["Punto de vista único", "lugar desde el que la obra se entiende mejor."], ["Bozzetto", "boceto en barro."]],
    error: "Hablar de amor correspondido. Es una huida."
  },
  "mc-2015-3b-arte": {
    pista: "No todo se pintó a la vez. ¿Qué está encima de qué?",
    pasos: [
      "Identifica: abrigos al aire libre del Monte Arabí, sin autor ni título. Arte levantino y arte esquemático.",
      "Describe: toros, caballos, ciervos, un ave zancuda y signos en rojo, con repintes.",
      "Distingue los estilos: levantino, naturalista y narrativo; esquemático, reducido a signos, de gentes ya productoras.",
      "Fecha con prudencia: entre los últimos cazadores y el Neolítico o Calcolítico. La cronología del levantino se discute.",
      "Contextualiza: patrimonio mundial desde 1998 con el arte rupestre del arco mediterráneo. Compara con Altamira, en cueva y más antiguo."
    ],
    terminos: [["Abrigo", "hueco poco profundo en la roca."], ["Calco", "copia del dibujo sobre papel o plástico."], ["Superposición", "pintura colocada encima de otra anterior."]],
    error: "Meterlo en el Paleolítico junto a Altamira."
  },
  "an-2014-1a-historia": {
    pista: "Una de las tres no tiene ejército. ¿Cuál y por qué?",
    pasos: [
      "Clasifica: mapa histórico administrativo, obra moderna.",
      "Describe: antes, Citerior y Ulterior (197 a. C.); con Augusto, tres provincias con capital en Tarraco, Corduba y Emerita Augusta.",
      "Explica el criterio: Bética, pacificada y rica, queda para el Senado; las otras dos, con legiones, para el emperador.",
      "Contextualiza: fin de las guerras cántabras en 19 a. C., fundación de colonias, vías y conventos jurídicos.",
      "Cierra: ciudadanía latina con Vespasiano y nuevas divisiones con Diocleciano, a finales del siglo III."
    ],
    terminos: [["Provincia senatorial", "la que gobierna un procónsul nombrado por el Senado."], ["Legado", "representante del emperador."], ["Municipio", "ciudad con estatuto romano."]],
    error: "Decir que son las antecesoras directas de regiones o países actuales."
  },
  "an-2014-1b-historia": {
    pista: "Cinco años después cae Toledo. Busca dónde está.",
    pasos: [
      "Clasifica: mapa político histórico. Da la fecha y mira el antes y el después.",
      "Describe: Alfonso VI reúne León, Castilla y Galicia; Sancho Ramírez, Aragón y Pamplona; condados catalanes; y taifas como Sevilla, Badajoz, Toledo, Zaragoza o Valencia.",
      "Explica: fin del califato en 1031, reinos rivales y ricos que compran la paz con parias.",
      "Relaciona: el oro financia reinos, iglesias y a Cluny. El Cid sirve a la taifa de Zaragoza por estos años.",
      "Cierra: toma de Toledo en 1085, llegada de los almorávides y derrota cristiana en Sagrajas en 1086."
    ],
    terminos: [["Taifa", "reino surgido al romperse el califato de Córdoba."], ["Parias", "tributo pagado a cambio de paz o protección."], ["Almorávides", "movimiento religioso y militar del norte de África."]],
    error: "Explicarlo como dos bloques enfrentados por la religión."
  },
  "an-2014-2a-geografia": {
    pista: "Llueve poco, pero el agua es la que ha tallado todo esto.",
    pasos: [
      "Describe: lomas sin vegetación, cárcavas, ramblas secas y matas sueltas.",
      "Explica el relieve: margas y areniscas de un antiguo mar, levantadas; lluvias raras y violentas que excavan. Es un mal país o _badlands_.",
      "Explica el clima: menos de 250 mm, sombra de las sierras Béticas y evaporación muy alta.",
      "Relaciona: poblamiento escaso y junto a los pozos, esparto, rodajes de los años sesenta, energía solar y olivar de regadío nuevo.",
      "Impacto: acuífero sobreexplotado, motos y visitas. Medidas: paraje natural desde 1989, control del riego y turismo guiado."
    ],
    terminos: [["Cárcava", "surco profundo abierto por el agua."], ["Escorrentía", "agua que corre por la superficie."], ["Desertificación", "degradación de tierras secas por el clima y el uso humano."]],
    error: "Buscar dunas. La mayoría de los desiertos son de roca y tierra."
  },
  "an-2014-2b-geografia": {
    pista: "El agua está en un hueco. ¿Quién lo cavó y qué lo cierra?",
    pasos: [
      "Describe: lago redondeado, praderas, matorral, hayas sueltas y montañas calizas.",
      "Explica el origen: cubeta excavada por un glaciar del Cuaternario y cerrada por una morrena. Alrededor, relieve kárstico.",
      "Explica el clima y la vegetación: oceánico de montaña, lluvia y nieve; piso montano y subalpino con pastos hechos por el ganado.",
      "Relaciona usos: majadas, pastores y queso Gamonéu; santuario de Covadonga y turismo.",
      "Impacto: coches, pisoteo y abandono del pastoreo. Medidas: autobuses en temporada, apoyo a los pastores y parque nacional, declarado en 1918 como el primero de España."
    ],
    terminos: [["Morrena", "materiales que arrastra y deja un glaciar."], ["Majada", "lugar de verano de pastores y rebaños."], ["Karst", "relieve formado al disolverse la caliza."]],
    error: "Llamarlo naturaleza virgen. Los prados son obra del pastoreo."
  },
  "an-2014-3a-arte": {
    pista: "La planta no es una nave larga. Entras y ya estás bajo la cúpula.",
    pasos: [
      "Identifica: iglesia del noviciado jesuita de Sevilla, barroco pleno.",
      "Analiza: planta de cruz griega casi circular, cúpula enorme, columnas salomónicas y fachada de ladrillo y piedra.",
      "Observa el interior: pintura, retablos de Duque Cornejo y espejos en una sola obra total.",
      "Interpreta: exaltación de la Compañía y del rey santo de Francia, en una Sevilla con comercio de Indias.",
      "Relaciona: Sant’Agnese de Roma y el _Transparente_ de Toledo. Expulsados los jesuitas en 1767, cambió de uso muchas veces."
    ],
    terminos: [["Columna salomónica", "la de fuste retorcido."], ["Cruz griega", "planta con los cuatro brazos iguales."], ["Noviciado", "casa donde se forman los futuros religiosos."]],
    error: "Confundirlo con el Hospital de los Venerables o con El Salvador."
  },
  "an-2014-3b-arte": {
    pista: "En este edificio se leen tres siglos. Empieza por la puerta.",
    pasos: [
      "Identifica: iglesia medieval levantada tras la conquista de Úbeda en 1234, con añadidos hasta el siglo XVI.",
      "Analiza la portada sur: arcos abocinados, arco conopial, relieves y decoración menuda, de hacia 1511.",
      "Distingue fases: restos del siglo XIII, naves góticas, y torre y capillas renacentistas.",
      "Explica: la plaza era también concejo y mercado. La galería servía para actos públicos.",
      "Relaciona: estilo hispanoflamenco de los Reyes Católicos y El Salvador de Vandelvira, a pocos minutos. Conjunto patrimonio mundial desde 2003."
    ],
    terminos: [["Arco conopial", "el que acaba en punta con doble curva."], ["Arquivolta", "cada arco de una portada abocinada."], ["Hispanoflamenco", "gótico final con influencia del norte de Europa."]],
    error: "Fecharlo entero en un solo siglo."
  },
  "ar-2014-a1-historia": {
    pista: "Los tres adjetivos no son sinónimos. Cada uno responde a una razón.",
    pasos: [
      "Clasifica: tratado teológico y jurídico en latín, escrito en Guatemala.",
      "Resume: el único modo de llevar la fe es la persuasión pacífica. La guerra no da derecho a dominar.",
      "Contextualiza: encomienda, sermón de Montesinos (1511), bula _Sublimis Deus_ (1537) y ensayo de la Verapaz.",
      "Sigue el hilo: Leyes Nuevas de 1542 y debate de Valladolid con Sepúlveda (1550-1551). Vitoria razona por otra vía.",
      "Valora: defensa radical de los indios, pero propuso llevar esclavos africanos y luego se arrepintió. Su denuncia alimentó la leyenda negra."
    ],
    terminos: [["Encomienda", "reparto de indios a un español que cobra su tributo."], ["Guerra justa", "la que cumple condiciones morales y legales."], ["Requerimiento", "texto que se leía a los indios antes de atacar."]],
    error: "Juzgarlo como un defensor moderno de los derechos humanos."
  },
  "ar-2014-a2-historia": {
    pista: "¿Por qué dejan los restos justo en la puerta de la Diputación?",
    pasos: [
      "Clasifica: relación de un auto de fe, fuente primaria, que en el examen llega citada en el estudio de un medievalista.",
      "Resume: castigo público y calculado, con diferencias según la confesión.",
      "Contextualiza: Fernando el Católico implanta la nueva Inquisición en Aragón en 1484, y las instituciones protestan por los fueros.",
      "Explica el efecto: el asesinato en la Seo en septiembre de 1485 vuelve a la opinión contra los conversos y hunde la resistencia.",
      "Relaciona: tribunal con jurisdicción sobre todos los reinos, familias conversas como los Santángel y expulsión de los judíos en 1492."
    ],
    terminos: [["Converso", "judío convertido al cristianismo, o su descendiente."], ["Fuero", "ley o privilegio propio de un territorio."], ["Relajar al brazo secular", "entregar al reo a la justicia civil para su ejecución."]],
    error: "Confundir la Inquisición medieval con la que crean los Reyes Católicos."
  },
  "ar-2014-b1-geografia": {
    pista: "Para los cálculos solo necesitas un número: 23° 26’.",
    pasos: [
      "Comenta el relieve: apalachense, crestas de cuarcita y valles de pizarra. Pliegues arrasados, levantados y erosionados de nuevo.",
      "Localiza: Montes de Toledo y Villuercas. Vegetación mediterránea; colmenas, corcho y repoblaciones. Impacto: incendios; medidas: gestión del monte.",
      "Primer cálculo: altura = 90° − latitud + declinación. El 22 de diciembre la declinación es −23° 26’. 90° − 40° 24’ − 23° 26’ = 26° 10’.",
      "Segundo cálculo: en el equinoccio la declinación es 0°. Latitud = 90° − 67° 14’ = 22° 46’ sur, casi en el trópico de Capricornio.",
      "Dibuja la Tierra con los rayos: el dibujo demuestra que entiendes la fórmula."
    ],
    terminos: [["Declinación solar", "latitud en la que el Sol cae a plomo ese día."], ["Solsticio", "día en que el Sol alcanza su máxima distancia al ecuador."], ["Erosión diferencial", "la que desgasta más las rocas blandas."]],
    error: "Restar grados y minutos como si fueran decimales. Un grado tiene 60 minutos."
  },
  "ar-2014-b2-geografia": {
    pista: "Las columnas son casi todas de seis lados. Ocurre también con el barro al secarse.",
    pasos: [
      "Comenta: domo de lava viscosa que se enfría despacio, se contrae y se parte en prismas. El mar ha dejado el corte a la vista.",
      "Contextualiza: La Gomera, isla sin erupciones desde hace unos dos millones de años y muy erosionada. Compara con la Calzada del Gigante. Protección como monumento natural.",
      "Primer cálculo: en Gough es verano. 90° − 40° + 23° 26’ = 73° 26’, con el Sol al norte.",
      "Segundo cálculo: en Madrid, mínimo el 22 de diciembre, 90° − 40° 24’ − 23° 26’ = 26° 10’; máximo el 21 de junio, 90° − 40° 24’ + 23° 26’ = 73° 02’.",
      "Saca la conclusión: el ángulo explica las estaciones, no la distancia al Sol."
    ],
    terminos: [["Disyunción columnar", "rotura en prismas de una lava al enfriarse."], ["Domo", "masa de lava viscosa que se acumula en la boca."], ["Cenit", "punto del cielo justo encima de la cabeza."]],
    error: "Poner a Gough en invierno por usar el calendario del norte."
  },
  "ar-2014-c1-arte": {
    pista: "Arriba, la novia. Abajo, los solteros. No hay camino entre las dos partes.",
    pasos: [
      "Identifica: Duchamp, Nueva York, dejada «definitivamente inacabada» en 1923.",
      "Analiza los materiales: óleo, barniz, lámina y alambre de plomo, y polvo sobre dos vidrios. Se rompió en un traslado y aceptó las grietas.",
      "Interpreta: máquina del deseo que no se cumple. Las notas de la _Caja verde_ forman parte de la obra.",
      "Relaciona: dadá, _ready-made_, Picabia y Roussel. Influye en el arte conceptual.",
      "Enumera: _Desnudo bajando una escalera_, _Fuente_, _L.H.O.O.Q._ y _Étant donnés_."
    ],
    terminos: [["Arte conceptual", "el que da más valor a la idea que al objeto."], ["Azar", "lo no buscado, aceptado como parte de la obra."], ["Ready-made", "objeto corriente presentado como arte."]],
    error: "Dar una explicación única. Di que hay varias lecturas."
  },
  "ar-2014-c2-arte": {
    pista: "Se llama en plural y es una. Se llama blanca y es gris.",
    pasos: [
      "Identifica: Sáenz de Oiza, promovida por el constructor Juan Huarte. Estaba prevista otra torre, y el mármol blanco no se usó.",
      "Analiza la planta: círculos y curvas que se agrupan alrededor de los núcleos; terrazas como hojas y servicios en la copa.",
      "Explica la técnica: hormigón armado visto, en el que muros y losas trabajan juntos, sin pilares al uso.",
      "Interpreta: ciudad jardín en vertical. Une a Le Corbusier con el organicismo de Wright.",
      "Enumera: santuario de Arantzazu, Banco de Bilbao en Madrid y viviendas de la M-30. Contextualiza en el desarrollismo."
    ],
    terminos: [["Organicismo", "arquitectura inspirada en formas naturales."], ["Brutalismo", "la que deja el hormigón a la vista."], ["Desarrollismo", "crecimiento económico rápido de los años sesenta."]],
    error: "Describir la torre y no leer la planta, que es lo que se ve."
  },
  "ga-2014-a1-historia": {
    pista: "El mismo texto cayó cuatro años después en Cantabria, sin el nombre del autor.",
    pasos: [
      "Clasifica: memorial a la Corona, fuente primaria económica. El autor se presenta como contador de Castilla y vecino de Burgos.",
      "Resume: el dinero sale porque se compra fuera. Pide honrar los oficios, fabricar aquí y bajar los precios.",
      "Contextualiza: bancarrota de 1557, guerras con Francia, plata de América y desprecio de los hidalgos por el trabajo manual.",
      "Relaciona: antecedente del mercantilismo; la Escuela de Salamanca ya enlaza dinero y precios.",
      "Valora: diagnóstico acertado y poco escuchado. Sigue hasta los arbitristas del XVII, como Cellorigo o Moncada."
    ],
    terminos: [["Arbitrista", "autor de propuestas a la Corona para remediar sus males."], ["Mercantilismo", "doctrina que mide la riqueza en metal y protege lo propio."], ["Hidalgo", "noble de rango bajo, exento de impuestos directos."]],
    error: "Hacer un comentario de historia general del siglo XVI. Explica el texto."
  },
  "ga-2014-a2-historia": {
    pista: "¿Dónde se juntan las líneas? Compara con las minas de carbón.",
    pasos: [
      "Clasifica: mapa de redes. La clave es comparar las dos fechas.",
      "Describe: hacia 1840 solo hay red en Gran Bretaña, Bélgica y puntos de Francia y Alemania; en 1880 cubre casi toda Europa, más rala al sur y al este.",
      "Explica: carbón, hierro, capital, llanura y apoyo del Estado. Primera línea de viajeros con locomotora entre Liverpool y Mánchester, en 1830.",
      "Consecuencias: mercado nacional, siderurgia, banca, ciudades, emigración, horarios comunes y uso militar.",
      "Aplica a España: Barcelona-Mataró (1848), Ley de 1855, trazado radial y ancho distinto."
    ],
    terminos: [["Red radial", "la que converge en un centro."], ["Efecto de arrastre", "demanda que un sector crea en otros."], ["Segunda revolución industrial", "la del acero, la electricidad y el petróleo."]],
    error: "Limitarse a decir que hay más vías."
  },
  "ga-2014-b1-geografia": {
    pista: "Hay dos picos de muerte en el siglo XX. Ponles nombre.",
    pasos: [
      "Clasifica: gráfico de dos líneas, en tanto por mil. El hueco entre ellas es el crecimiento natural.",
      "Marca las fases: régimen antiguo hasta 1900, transición hasta 1975 y régimen moderno después.",
      "Explica los picos: cólera en el XIX, gripe de 1918, guerra y posguerra. Y la natalidad: auge de 1956 a 1965 y caída desde 1976.",
      "Compara: transición tardía y rápida frente a Francia o Gran Bretaña. Diferencias entre regiones.",
      "Impacto y medidas: envejecimiento, pensiones y despoblación; conciliación, empleo, vivienda e inmigración. Actualiza: desde 2015 mueren más de los que nacen."
    ],
    terminos: [["Crecimiento natural", "nacimientos menos defunciones."], ["Transición demográfica", "paso de tasas altas a tasas bajas."], ["Mortalidad catastrófica", "la que se dispara por peste, hambre o guerra."]],
    error: "Llamar «explosión demográfica» a todo el siglo XX."
  },
  "ga-2014-b2-geografia": {
    pista: "Primero separa lo que sube de lo que baja. Después, por dónde pasa el agua.",
    pasos: [
      "Identifica: relieve jurásico o plegado, por los montes del Jura.",
      "Nombra las formas directas: _mont_, sobre el anticlinal, y _val_, sobre el sinclinal.",
      "Nombra las que abre la erosión: _ruz_ en la ladera, _cluse_ que corta el pliegue y comba en la cresta. Si avanza, relieve invertido.",
      "Explica: capas de distinta dureza, plegadas en la orogenia alpina, y ríos que buscan salida.",
      "Localiza en España: Cordillera Cantábrica oriental, Prepirineo e Ibérica. Relaciona: valles poblados, cluses con carreteras y embalses. Impacto: canteras y presas; medidas: estudios previos y restauración."
    ],
    terminos: [["Anticlinal", "pliegue hacia arriba."], ["Cluse", "paso estrecho que un río abre en un pliegue."], ["Comba", "valle excavado en lo alto de un anticlinal."]],
    error: "Confundirlo con el apalachense, que ya fue arrasado y renovado."
  },
  "ga-2014-c-arte": {
    pista: "Las dos suben girando. Una mira al pasado y la otra, al futuro.",
    pasos: [
      "Identifica las dos: constructivismo ruso y arte romano de finales de los Antoninos.",
      "Analiza la torre: hierro y vidrio, eje inclinado, 400 metros previstos y salas que girarían a distinto ritmo. No se construyó.",
      "Analiza la columna: banda con las guerras contra germanos y sármatas, relieve más hondo que en la de Trajano y emperador de frente.",
      "Compara: espiral, altura y propaganda en ambas. Allí manda un emperador; aquí, una idea colectiva. Piedra que narra frente a máquina que funciona.",
      "Contextualiza: Revolución rusa y Tercera Internacional (1919); crisis en la frontera del Danubio."
    ],
    terminos: [["Constructivismo", "vanguardia rusa que une arte, técnica y utilidad."], ["Tercera Internacional", "unión de partidos comunistas creada en 1919."], ["Relato continuo", "escenas seguidas en una misma banda."]],
    error: "Describirlas por separado. El enunciado empieza por «compare»."
  },
  "md-2014-1-historia": {
    pista: "¿A quién se dedica? Una historia por encargo no es inocente.",
    pasos: [
      "Clasifica: crónica oficial en latín, fuente narrativa. El autor es arzobispo de Toledo y participó en Las Navas de Tolosa.",
      "Resume: la escritura vence al olvido, cita de autoridades y plan de la obra.",
      "Analiza la intención: continuidad de los godos a Fernando III y primacía de Toledo sobre las demás sedes.",
      "Contextualiza: unión de Castilla y León en 1230, conquista de Córdoba (1236) y Escuela de Traductores.",
      "Valora: base de la _Estoria de España_ de Alfonso X. Escribió también una historia de los árabes, algo poco común."
    ],
    terminos: [["Neogoticismo", "idea de que los reinos cristianos heredan a los visigodos."], ["Primado", "arzobispo con preeminencia sobre los demás."], ["Crónica", "relato histórico ordenado en el tiempo."]],
    error: "Usarlo como fuente segura sobre los primeros pobladores. Habla de su propio siglo."
  },
  "md-2014-2-geografia": {
    pista: "Busca la zona donde la tierra se ve como siempre. Por ahí pasa el contacto.",
    pasos: [
      "Clasifica: mapa del mundo en proyección cilíndrica transversa. El cilindro toca la Tierra en un meridiano, no en el ecuador.",
      "Describe: bien América en torno a 90° oeste; muy deformado lo que se aleja. Los demás meridianos se curvan.",
      "Explica: conserva los ángulos, no las superficies. Es conforme.",
      "Aplica: es la base del sistema UTM, que gira el cilindro en 60 husos de 6° para quedarse solo con la parte buena. España peninsular usa los husos 29, 30 y 31.",
      "Compara: Mercator normal para navegar, Peters para superficies, Robinson para mapas generales. Toda elección tiene un coste."
    ],
    terminos: [["Proyección conforme", "la que conserva los ángulos."], ["UTM", "sistema de coordenadas en husos de seis grados."], ["Anamorfosis", "deformación de las superficies en un mapa."]],
    error: "Decir que está mal hecho. Sirve para otra cosa."
  },
  "md-2014-3-arte": {
    pista: "Las piernas se cruzan. Nadie se sostiene así mucho tiempo.",
    pasos: [
      "Identifica: Alonso Berruguete, para el monasterio de La Mejorada de Olmedo. Madera policromada.",
      "Analiza: figura alargada, piernas cruzadas, equilibrio inestable, manto dorado y rostro dolorido.",
      "Busca las fuentes: estancia en Italia, _Laocoonte_, Donatello y Miguel Ángel, y la expresión castellana.",
      "Interpreta: la emoción importa más que la belleza correcta. El oro separa lo divino de la carne herida.",
      "Relaciona: retablo de San Benito y sillería de Toledo. Compara con Juan de Juni y, después, con Gregorio Fernández."
    ],
    terminos: [["Ecce Homo", "Cristo presentado al pueblo por Pilato."], ["Estofado", "oro cubierto de color y rayado para imitar telas."], ["Serpentinata", "figura que gira sobre sí misma."]],
    error: "Reprocharle errores de anatomía. Son buscados."
  },
  "ib-2026-m-a-historia": {
    pista: "La fecha lo dice casi todo: tres semanas antes, los embajadores se habían ido de Madrid.",
    pasos: [
      "Clasifica: artículo de opinión en el periódico de Falange, propaganda. Con esa firma, Franco escribió contra la masonería y el comunismo.",
      "Resume: la ONU no puede juzgar a España y sus miembros no son demócratas.",
      "Contextualiza: condena de Potsdam (1945), resolución 39 de diciembre de 1946, retirada de embajadores, frontera francesa cerrada y manifestación en la plaza de Oriente.",
      "Analiza la estrategia: cambiar de tema, señalar al bloque soviético y presentarse como víctima. Encaja con la Guerra Fría que empieza.",
      "Cierra: Ley de Sucesión de 1947, ayuda argentina, pactos con Estados Unidos y concordato en 1953, y entrada en la ONU en 1955."
    ],
    terminos: [["Autarquía", "política de producirlo todo sin depender del exterior."], ["Aislamiento", "situación internacional del régimen entre 1945 y 1950."], ["Democracia orgánica", "nombre con el que el régimen se definía."]],
    error: "Contestar a la opinión del autor. Se pide explicarla."
  },
  "ib-2026-m-a-geografia": {
    pista: "La mancha verde más grande sigue una cordillera. La naranja está casi toda en el mar.",
    pasos: [
      "Clasifica: mapa temático corocromático de figuras de protección.",
      "Localiza: Serra de Tramuntana, paraje natural; Cabrera, parque nacional marítimo-terrestre; s’Albufera, Llevant y Mondragó en Mallorca; s’Albufera des Grau en Menorca, y ses Salines entre Ibiza y Formentera.",
      "Explica lo físico: relieve calizo, humedales litorales, endemismos por insularidad y praderas de posidonia.",
      "Explica lo humano: turismo desde los años sesenta, movimiento ecologista por sa Dragonera y Ley de Espacios Naturales de 1991.",
      "Impacto y medidas: visitantes, coches, fondeo y agua. Cupos, vigilancia marina, ecotasa y acuerdos con los dueños. Recuerda que el mapa no muestra todo el suelo protegido."
    ],
    terminos: [["Parque nacional", "máxima figura de protección estatal."], ["Endemismo", "especie que solo vive en un lugar."], ["Posidonia", "planta marina que forma praderas y protege las playas."]],
    error: "Creer que lo que no está pintado carece de protección."
  },
  "ib-2026-m-a-arte": {
    pista: "No se expuso nada dentro. Entonces, ¿para qué servía?",
    pasos: [
      "Identifica: Mies, con Lilly Reich. El original se desmontó en 1930; este es una reconstrucción.",
      "Analiza: podio, ocho pilares cromados en cruz, muros sueltos de mármol, travertino y ónice, vidrio, agua y techo que vuela.",
      "Explica el espacio: fluye, sin habitaciones cerradas. El muro separa y no sostiene.",
      "Interpreta: imagen de la nueva Alemania de Weimar, abierta y moderna, que recibe a los reyes. La silla Barcelona se hizo para ellos.",
      "Relaciona: neoplasticismo, Wright, casa Tugendhat y Farnsworth. Plantea el debate: ¿vale igual una reconstrucción?"
    ],
    terminos: [["Planta libre", "la que no depende de muros de carga."], ["Pilar cruciforme", "el de sección en cruz."], ["Neoplasticismo", "movimiento holandés de planos y colores puros."]],
    error: "Atribuírselo a Mies solo o fechar el edificio actual en 1929."
  },
  "ib-2026-m-b-historia": {
    pista: "¿Cómo puede un marxista celebrar una revolución contra el libro de Marx?",
    pasos: [
      "Clasifica: artículo de prensa socialista de Turín, escrito semanas después de octubre. El autor tiene 26 años.",
      "Resume: Rusia no ha esperado a tener capitalismo. La voluntad organizada puede adelantar la historia.",
      "Contextualiza: Italia en guerra, derrota de Caporetto, censura y motines en Turín en agosto. Noticias incompletas desde Rusia.",
      "Explica el debate: mencheviques y socialistas ortodoxos defendían etapas obligatorias; Lenin, no. Gramsci critica un Marx leído como ley natural.",
      "Sigue el hilo: _L’Ordine Nuovo_, Partido Comunista de Italia (1921), cárcel y hegemonía en los _Cuadernos_. Señala lo que no podía prever: la dictadura."
    ],
    terminos: [["Materialismo histórico", "explicación de la historia por las relaciones de producción."], ["Maximalista", "partidario del programa completo; aquí, los bolcheviques."], ["Hegemonía", "dirección cultural y moral de una clase sobre la sociedad."]],
    error: "Decir que Gramsci rompe con Marx. Discute una lectura de Marx."
  },
  "ib-2026-m-b-geografia": {
    pista: "Cuidado con el verde: aquí no significa que vaya bien.",
    pasos: [
      "Clasifica: mapa de coropletas por municipios, con seis intervalos. El verde es pérdida y el rojo, ganancia.",
      "Describe: crecen Madrid y su corona, el litoral mediterráneo y las islas; pierden el noroeste, Castilla y León, Extremadura, Teruel y el interior andaluz.",
      "Explica: empleo, inmigración extranjera, vivienda más barata en las coronas y saldo natural negativo en el campo.",
      "Matiza: un pueblo de cincuenta vecinos cambia mucho de color con cinco personas. Hay islas rojas en el interior: capitales y pueblos cercanos.",
      "Impacto y medidas: escuelas y consultorios cerrados frente a vivienda y transporte saturados. Servicios comarcales, fibra, vivienda en el campo y planes metropolitanos."
    ],
    terminos: [["Coropletas", "mapa que colorea cada zona según un valor relativo."], ["Periurbanización", "crecimiento de los municipios que rodean la ciudad."], ["Saldo vegetativo", "nacimientos menos defunciones."]],
    error: "Hablar de «España vacía» sin ver las ciudades medias y las coronas."
  },
  "ib-2026-m-b-arte": {
    pista: "Te mira a ti y no a las cuerdas. ¿Quién mira a quién?",
    pasos: [
      "Identifica: Artemisia Gentileschi, etapa de Florencia, protegida por los Médici.",
      "Analiza: media figura muy cercana, luz lateral, fondo oscuro, azul intenso y manos precisas.",
      "Interpreta: se retrata con disfraz de gitana o música, quizá como en una fiesta de la corte. Una artista que enseña su oficio y su cara.",
      "Contextualiza: caravaggismo, juicio de 1612 contra Agostino Tassi y entrada en la Academia del Dibujo en 1616, la primera mujer.",
      "Relaciona: _Judit decapitando a Holofernes_ y _Alegoría de la Pintura_. No reduzcas su obra a la violación que sufrió."
    ],
    terminos: [["Caravaggismo", "influencia del naturalismo y la luz de Caravaggio."], ["Autorretrato alegórico", "aquel en que el artista se muestra como otro personaje."], ["Naturalismo", "representación fiel de la realidad."]],
    error: "Explicar todo el cuadro por su biografía."
  },
  "ib-2026-e-a-historia": {
    pista: "La última línea parece un trámite. Es la llave de todo.",
    pasos: [
      "Clasifica: ley, fuente primaria, aprobada por las Cortes franquistas y por referéndum.",
      "Resume: soberanía popular, dos cámaras elegidas y vía para una reforma constitucional. No nombra a los partidos.",
      "Explica la maniobra: es la octava Ley Fundamental y permite cambiar las otras siete desde dentro. Torcuato Fernández-Miranda la diseña; Suárez la defiende.",
      "Contextualiza: muerte de Franco, dimisión de Arias, huelgas y oposición unida, que pidió abstención. Sí del 94 % de los votantes, con participación del 77 %.",
      "Cierra: legalización del PCE, elecciones del 15 de junio de 1977 y Constitución de 1978. Discute si hubo reforma, ruptura o ruptura pactada."
    ],
    terminos: [["Ley Fundamental", "cada una de las que regían el Estado franquista."], ["Procuradores", "miembros de las Cortes franquistas."], ["Ruptura pactada", "cambio de régimen acordado con la oposición."]],
    error: "Confundirla con la Constitución o pensar que convocaba Cortes constituyentes de forma expresa."
  },
  "ib-2026-e-a-geografia": {
    pista: "«En tránsito» significa que no duermen en la isla. ¿Cuánto dejan?",
    pasos: [
      "Clasifica: gráfico de línea con su tabla, valores absolutos anuales.",
      "Describe: de 69 066 en 2006 a 395 235 en 2019; cero en 2020; máximo de 579 485 en 2024 y ligera bajada en 2025.",
      "Explica: barcos más grandes, nuevo dique del puerto, moda del Mediterráneo, pandemia y recuperación.",
      "Relaciona con el modelo: monocultivo turístico, temporada corta, ocio nocturno, vivienda carísima y trabajadores sin casa.",
      "Impacto y medidas: calles llenas unas horas, emisiones en puerto, residuos y agua. Tope de barcos al día, conexión eléctrica en muelle, tasa y diversificar la economía."
    ],
    terminos: [["Turista de tránsito", "visitante que no pernocta."], ["Monocultivo turístico", "dependencia de una sola actividad."], ["Capacidad de carga", "número de visitantes que un lugar soporta sin degradarse."]],
    error: "Leer el cero de 2020 como una crisis económica corriente."
  },
  "ib-2026-e-a-arte": {
    pista: "La luz no entra por la ventana. ¿De dónde viene?",
    pasos: [
      "Identifica: Caravaggio, óleo sobre lienzo. Su primer gran encargo público.",
      "Cuenta el tema: Jesús llama a un recaudador de impuestos. El examen ya daba el título y el autor, así que ve pronto al análisis.",
      "Analiza: luz diagonal que sigue el gesto de Cristo, muro desnudo, ropa del siglo XVI y figuras que casi salen del cuadro.",
      "Interpreta: la gracia entra en una taberna. La mano repite la de Adán en la Sixtina. Se discute quién es Mateo: el barbudo o el joven que cuenta monedas.",
      "Relaciona: Contrarreforma y arte cercano al pueblo; _El martirio de san Mateo_, enfrente; Ribera, Velázquez y La Tour."
    ],
    terminos: [["Tenebrismo", "contraste fuerte de luz y sombra."], ["Naturalismo", "representación fiel de la realidad."], ["Contrarreforma", "reacción católica frente al protestantismo."]],
    error: "Perder tiempo en identificarla cuando el título está escrito."
  },
  "ib-2026-e-b-historia": {
    pista: "Pactan el reparto en abril y la isla cae en agosto. ¿Qué buscaba cada uno?",
    pasos: [
      "Clasifica: fuente secundaria que analiza una primaria. Distingue los dos niveles: 1235 y el historiador moderno.",
      "Resume el pacto: inversión, riesgo y reparto. La fe va en la primera cláusula; la sal, en la última.",
      "Contextualiza: Jaime I conquista Mallorca en 1229 y cede Ibiza a quien la tome. La toma es el 8 de agosto de 1235.",
      "Explica el valor de la isla: puerto, control del mar y salinas. Señorío de la Iglesia de Tarragona.",
      "Destaca la crítica de fuentes: el autor detecta una interpolación. Es lo mejor del texto, y conviene decirlo."
    ],
    terminos: [["Feudatario", "quien tiene un bien a cambio de fidelidad a un señor."], ["Interpolación", "añadido posterior en un documento."], ["Carta de franquicias", "privilegios concedidos a los nuevos pobladores."]],
    error: "Hablar solo de Jaime I. Aquí actúan señores con su permiso."
  },
  "ib-2026-e-b-geografia": {
    pista: "Llueve en enero y es verano. ¿En qué hemisferio estás?",
    pasos: [
      "Lee: 22,8 °C de media, 1266 mm, amplitud de unos 6 °C, lluvias de noviembre a marzo y sequía de mayo a septiembre.",
      "Clasifica: tropical con estación seca, Aw. La fuente escribe As; como el seco es el invierno austral, corresponde Aw. Hemisferio sur.",
      "Explica: la zona de convergencia intertropical baja en verano; el resto del año manda el anticiclón.",
      "Describe el paisaje: sabana con acacias, baobabs, hierba alta y bosques galería; suelos rojos lavados.",
      "Relaciona con la foto: agricultura de lluvia, leña, casa ligera y trabajo de mujeres y niños. Impacto: deforestación, guerra civil y ciclón Idai (2019). Medidas: parque que da empleo, cocinas mejoradas y alertas."
    ],
    terminos: [["Sabana", "hierbas altas con árboles dispersos."], ["Bosque galería", "bosque que sigue el curso de un río."], ["Agricultura de roza", "la que quema el monte para cultivar unos años."]],
    error: "Copiar la etiqueta «As» del gráfico sin comprobarla."
  },
  "ib-2026-e-b-arte": {
    pista: "Mira la esquina. Todo el edificio gira a su alrededor.",
    pasos: [
      "Identifica: modernismo catalán en Mallorca. Hoy es un centro cultural, CaixaForum Palma.",
      "Analiza: planta en esquina, mirador poligonal, piedra tallada con flores y animales, cerámica y hierro.",
      "Explica la estructura: muros más ligeros, grandes huecos y servicios modernos para la época.",
      "Contextualiza: primeros hoteles de lujo de la isla, viajeros ricos y arranque del turismo.",
      "Relaciona: Palau de la Música y Hospital de Sant Pau; en Palma, Can Casasayas y Gaudí en la catedral. La reforma de los años noventa recuperó la fachada."
    ],
    terminos: [["Modernismo", "estilo de hacia 1900 con formas naturales y artes aplicadas."], ["Mirador", "balcón cerrado con cristales."], ["Artes aplicadas", "las que decoran objetos y edificios."]],
    error: "Atribuirlo a Gaudí, que trabajaba en Palma por esos años."
  },
  "ib-2024-e-a-historia": {
    pista: "Lee el artículo 24 y piensa por qué hizo falta escribirlo.",
    pasos: [
      "Clasifica: texto legal de la Corona, primera legislación general para las Indias, del 27 de diciembre de 1512.",
      "Resume en dos columnas: protección, como descanso, trato y embarazo; y sumisión, como traslado, evangelización y minas.",
      "Contextualiza: hundimiento de la población de La Española, sermón de Montesinos en 1511 y junta de teólogos en Burgos. Fernando gobierna en nombre de Juana.",
      "Explica: legaliza la encomienda, y la suaviza. El indio es libre, pero tiene que trabajar.",
      "Valora: apenas se cumplió. Sigue con el Requerimiento (1513), las Leyes Nuevas (1542) y el debate de Valladolid."
    ],
    terminos: [["Encomienda", "reparto de indios a un español que cobra su trabajo o tributo."], ["Cacique", "jefe indígena."], ["Aculturación", "cambio de una cultura por contacto o imposición."]],
    error: "Presentarlas como unos derechos humanos adelantados o como puro engaño."
  },
  "ib-2024-e-a-geografia": {
    pista: "Busca dónde está el bulto de cada una. ¿Y por qué una tiene más personas mayores?",
    pasos: [
      "Clasifica: tres pirámides en porcentajes, que permiten comparar grupos de tamaño distinto.",
      "Describe: la española, regresiva, con el máximo hacia los 40-49; la no comunitaria, muy concentrada entre 30 y 44; la comunitaria, entre 35 y 49 y con más jubilados.",
      "Explica: inmigración laboral para turismo, construcción y cuidados; y europeos que trabajan o se retiran en las islas.",
      "Concluye: rejuvenece, sostiene empleo y nacimientos, y cambia la escuela. También tensiona vivienda, servicios y lengua.",
      "Medidas: vivienda asequible, aulas de acogida, homologación de títulos y lucha contra la temporalidad. Advierte de que los porcentajes no dicen cuántas personas hay."
    ],
    terminos: [["Pirámide regresiva", "la de base estrecha y cima ancha."], ["Migración laboral", "la que busca trabajo."], ["Tasa de dependencia", "relación entre personas en edad no activa y activa."]],
    error: "Comparar tamaños. Cada gráfica suma cien."
  },
  "ib-2024-e-a-arte": {
    pista: "En las dos hay una cola de gente. ¿En cuál oyes el ruido?",
    pasos: [
      "Identifica las dos: Quattrocento florentino en tondo y Barroco flamenco en lienzo enorme.",
      "Analiza la primera: temple, colores claros, dibujo limpio, multitud ordenada y símbolos como el pavo real, de la vida eterna.",
      "Analiza la segunda: óleo, diagonal, antorchas, cuerpos forzudos y telas brillantes. Rubens la amplió en Madrid y se retrató a caballo.",
      "Compara: calma y detalle frente a movimiento y masa; devoción doméstica, quizá de los Médici, frente a un encargo político del Ayuntamiento de Amberes para la tregua de 1609.",
      "Concluye: el mismo relato permite hablar de riqueza, comercio y paz. Relaciona con Gentile da Fabriano y Botticelli, y con Tiziano."
    ],
    terminos: [["Tondo", "pintura o relieve circular."], ["Composición diagonal", "la que ordena la escena en oblicuo para dar movimiento."], ["Epifanía", "manifestación de Cristo a los Magos."]],
    error: "Hacer dos fichas seguidas sin cruzarlas."
  },
  "ib-2024-e-b-historia": {
    pista: "«A los cristianos y a todos». No dice que el cristianismo sea la religión del Imperio.",
    pasos: [
      "Clasifica: documento oficial transmitido por un autor cristiano. En rigor es una carta a los gobernadores, posterior a la reunión de Milán.",
      "Resume: libertad de culto para todos y devolución de bienes a las iglesias como comunidad.",
      "Contextualiza: gran persecución de Diocleciano desde 303, edicto de Galerio de 311 y victoria de Constantino en el Puente Milvio en 312.",
      "Explica el motivo: tener a todos los dioses a favor y ganar unidad. La Iglesia obtiene personalidad jurídica.",
      "Cierra: concilio de Nicea (325) y Edicto de Tesalónica (380), que sí impone una fe. Critica a Lactancio: es parte."
    ],
    terminos: [["Augusto", "título del emperador principal en la tetrarquía."], ["Fisco", "tesoro del emperador."], ["Edicto de Tesalónica", "norma de 380 que hace oficial el cristianismo niceno."]],
    error: "Decir que hizo oficial el cristianismo. Eso llega en 380."
  },
  "ib-2024-e-b-geografia": {
    pista: "Busca la forma de los campos de 1956 en las calles de 2022.",
    pasos: [
      "Clasifica: dos ortofotos del mismo lugar. Permiten medir el cambio de uso del suelo.",
      "Describe 1956: pueblo junto al muelle, parcelas de secano, playa libre y agua clara con praderas.",
      "Describe 2022: manzanas continuas, hoteles en la orilla, puerto deportivo y diques, y algún resto agrícola.",
      "Explica: Plan de Estabilidad, aeropuerto internacional, turismo británico barato e inmigración peninsular. De pescadores y payeses a servicios.",
      "Impacto y medidas: playa y posidonia dañadas, suelo sellado, agua escasa, empleo de temporada y vivienda cara. Reconvertir hoteles viejos, saneamiento, límite al alquiler turístico y protección de la bahía."
    ],
    terminos: [["Ortofoto", "foto aérea corregida para poder medir en ella."], ["Balearización", "urbanización turística masiva de la costa."], ["Payés", "campesino de las islas."]],
    error: "Decir solo que hay más casas. Explica qué actividad las ha traído."
  },
  "ib-2024-e-b-arte": {
    pista: "Son casi del mismo año. En una el hierro se esconde; en la otra se convierte en planta.",
    pasos: [
      "Identifica las dos: Escuela de Chicago y _art nouveau_ belga.",
      "Analiza Wainwright: esqueleto de acero, base, cuerpo de oficinas iguales y remate decorado. La vertical manda.",
      "Analiza Tassel: casa entre medianeras, mirador de vidrio, patio de luz, hierro visto en tallos y mosaicos que siguen la curva.",
      "Compara: suelo caro y ascensor frente a burguesía culta; repetición frente a pieza única. Ambos usan metal y decoran con motivos vegetales.",
      "Relaciona: «la forma sigue a la función», Wright y el rascacielos; Gaudí, Guimard y Van de Velde."
    ],
    terminos: [["Esqueleto metálico", "armazón que sostiene el edificio y libera los muros."], ["Art nouveau", "estilo de hacia 1900 inspirado en la naturaleza."], ["Medianera", "muro común entre dos casas."]],
    error: "Presentar a Sullivan como enemigo del ornamento. Lo usó mucho."
  },
  "ib-2024-n-a-historia": {
    pista: "A unos les promete un «hogar nacional». A los otros los nombra por lo que no son.",
    pasos: [
      "Contexto: guerra estancada, Estados Unidos recién entrado y Rusia en revolución. Londres busca apoyos y asegurar el canal de Suez. El sionismo existe desde Herzl (1897).",
      "Entente: promesa a Husayn (1915), Sykes-Picot (1916) y esta carta. Compromisos difíciles de encajar.",
      "Reparto: San Remo y Sèvres (1920). Mandato británico en Palestina, Transjordania e Irak; francés en Siria y Líbano.",
      "Consecuencias: inmigración judía, sobre todo en los años treinta, revuelta árabe de 1936, plan de la ONU de 1947 y Estado de Israel en 1948.",
      "Evolución: guerras de 1948, 1956, 1967 y 1973, refugiados, Camp David, intifadas, Oslo, Gaza y Cisjordania, y el 7 de octubre de 2023 y la guerra posterior. Usa fechas y distingue Gobiernos de pueblos."
    ],
    terminos: [["Sionismo", "movimiento por un Estado judío."], ["Nakba", "«catástrofe»: expulsión y huida de palestinos en 1948."], ["Mandato", "territorio que la Sociedad de Naciones confió a una potencia."]],
    error: "Decir que prometía un Estado. Dice «hogar nacional», a propósito."
  },
  "ib-2024-n-a-geografia": {
    pista: "Las capas están casi planas y, sin embargo, están a más de mil metros.",
    pasos: [
      "Describe: calizas en capas horizontales, torres, callejones y grietas, con matorral en los huecos.",
      "Explica: sedimentos marinos del Jurásico, levantados sin apenas plegarse en la orogenia alpina. Fracturas y agua hacen el modelado kárstico.",
      "Explica el papel del clima: lluvia que disuelve y hielo que rompe. Mediterráneo de montaña, con más lluvia que la vega de Antequera.",
      "Relaciona con la economía: pastoreo antiguo, cantería, paraje natural y turismo de naturaleza y astronomía. Antequera, cruce de caminos y nudo logístico.",
      "Impacto y medidas: pisoteo y coches; senderos señalizados, autobús y centro de visitantes. Patrimonio mundial en 2016 junto a los dólmenes."
    ],
    terminos: [["Karst", "relieve formado al disolverse la caliza."], ["Lapiaz", "surcos que el agua abre en la roca."], ["Gelifracción", "rotura de la roca por el hielo."]],
    error: "Llamarlo granito o berrocal. Las capas lo delatan."
  },
  "ib-2024-n-a-arte": {
    pista: "El agua, el vestido y la barca están hechos con el mismo gesto.",
    pasos: [
      "Identifica: Berthe Morisot, impresionismo, 1879. Escena en el Bosque de Bolonia, en París.",
      "Contextualiza: Tercera República, ocio burgués y pintura al aire libre. Expuso en siete de las ocho muestras del grupo.",
      "Analiza: pinceladas en zigzag, poca línea, colores fríos con toques amarillos, encuadre muy cercano y horizonte fuera.",
      "Interpreta: tiempo libre respetable para dos mujeres. No cuenta una historia: recoge un momento.",
      "Relaciona: Manet, Monet y Renoir. Habla de los límites sociales que marcaban sus temas y de su recuperación por la crítica."
    ],
    terminos: [["Plein air", "pintura hecha al aire libre."], ["Encuadre", "la parte de la escena que se decide mostrar."], ["Pincelada suelta", "la que se ve y no funde los colores."]],
    error: "Llamarla discípula de Manet y quedarse ahí."
  },
  "ib-2024-n-b-historia": {
    pista: "Tiene 17 años y le dice que no al hombre más poderoso de Europa.",
    pasos: [
      "Contexto: Felipe es regente. Paz de Crépy con Francia en 1544 y guerra próxima contra los príncipes protestantes. Carlos pide más dinero.",
      "Impuestos: alcabala, casi siempre encabezada; servicios de Cortes, que pagan los pecheros; tercias, cruzada, subsidio y el quinto de la plata. Nobles y clero, exentos de los servicios.",
      "Hacienda y banca: préstamos o asientos con los Fugger y los Welser, después genoveses, a cambio de rentas futuras y juros.",
      "Consecuencias: Castilla paga las guerras, suben los precios, se hunden manufacturas y crece la deuda. Suspensiones de pagos en 1557, 1575 y 1596.",
      "Valora la fuente: cruda y privada, con datos de primera mano; también es una negociación entre padre e hijo."
    ],
    terminos: [["Pechero", "quien paga impuestos directos."], ["Asiento", "contrato de préstamo con un banquero."], ["Juro", "título de deuda que da una renta."]],
    error: "Creer que la plata de América pagaba todo."
  },
  "ib-2024-n-b-geografia": {
    pista: "Seis preguntas. La primera se contesta con una palabra; las otras cinco la explican.",
    pasos: [
      "Proceso: gentrificación. Barrio popular y degradado, rehabilitación pública, compra por inversores y vecinos nuevos con más renta.",
      "Políticas: planes de reforma, ayudas y colaboración con promotores. El Ayuntamiento prepara el terreno y el mercado cobra la subida.",
      "Turismo: del sol y playa al fin de semana cultural y a los hoteles con encanto. El casco antiguo se vuelve producto.",
      "Patrimonio: se arreglan fachadas y conventos, y ese valor sube los alquileres. Lo que se protege es la piedra, no la gente.",
      "Vecinos: expulsión de inquilinos mayores, pérdida de tiendas y redes. El movimiento pasa de reivindicar mejoras a dividirse y renacer contra la vivienda turística. Medidas: vivienda pública, límite a los pisos turísticos y locales protegidos."
    ],
    terminos: [["Gentrificación", "sustitución de vecinos humildes por otros con más dinero."], ["Financiarización", "trato de la vivienda como inversión financiera."], ["Turistificación", "cambio de un barrio para servir a los visitantes."]],
    error: "Presentarla como un efecto natural del mercado. El autor señala decisiones políticas."
  },
  "ib-2024-n-b-arte": {
    pista: "La curva de la planta baja no es un capricho. Mide el giro de un coche.",
    pasos: [
      "Identifica: racionalismo o Movimiento Moderno, casa de fin de semana cerca de París.",
      "Aplica los cinco puntos: pilares, planta libre, fachada libre, ventana corrida y terraza jardín. Señálalos en los planos.",
      "Analiza el recorrido: entrada en coche, rampa que cruza la casa y termina en la cubierta. «Paseo arquitectónico».",
      "Relaciona los modelos: barcos, coches, proporciones clásicas y purismo. Compara con Mies y Gropius.",
      "Cuenta la vida real: goteras, frío, abandono en la guerra y rescate. Patrimonio mundial desde 2016."
    ],
    terminos: [["Pilotis", "pilares que levantan el edificio del suelo."], ["Máquina de habitar", "idea de casa pensada para funcionar."], ["Purismo", "movimiento que busca formas simples y universales."]],
    error: "Recitar los cinco puntos sin localizarlos en el dibujo."
  },
  "ib-2023-a-historia": {
    pista: "Coloca primero cada isla en su bando. Una de ellas no cambió hasta febrero de 1939.",
    pasos: [
      "Sitúa: en julio de 1936 Mallorca e Ibiza quedan con los sublevados y Menorca con la República. Bayo recupera Ibiza en agosto, fracasa en Mallorca y se retira en septiembre.",
      "Clasifica el texto elegido: el 1 y el 3 son estudios de historiadores; el 2, una obra de 1940 que justifica a los vencedores.",
      "Explica lo internacional: Comité de No Intervención, aviones italianos en Mallorca, temor británico y francés por la ruta de Gibraltar y Argel, acuerdo anglo-italiano de 1937.",
      "Baja a la isla: bombardeos sobre Barcelona y Valencia desde Mallorca, represión del «conde Rossi», hambre y aislamiento en Menorca.",
      "Cierra: rendición de Menorca en febrero de 1939 con mediación del crucero británico Devonshire, que evacuó a cientos de republicanos."
    ],
    terminos: [["Comité de No Intervención", "grupo de países que prometió no ayudar a ningún bando."], ["Aviación Legionaria", "fuerza aérea italiana que combatió con Franco."], ["Expedición de Bayo", "desembarco republicano en Mallorca de agosto de 1936."]],
    error: "Hablar de «las Baleares» como si las cuatro islas hubieran vivido la misma guerra."
  },
  "ib-2023-a-arte": {
    pista: "Más de la mitad del cuadro es cielo. ¿Qué parte de la ciudad recibe el sol?",
    pasos: [
      "Parte de lo dado: autor, título, fecha y medidas ya están en el examen. No los repitas, úsalos.",
      "Analiza la técnica: empastes con arena en los tejados, puntos de luz en las barcas y posible uso de cámara oscura.",
      "Lee la composición: cuatro franjas horizontales, nube oscura arriba, primer término en sombra y sol sobre la Nieuwe Kerk.",
      "Interpreta: orgullo de ciudad. En esa iglesia está enterrado Guillermo de Orange. Vermeer mueve algún edificio para ordenar la vista.",
      "Contextualiza: Siglo de Oro holandés, clientela burguesa y paisaje como género propio. Compáralo con Ruisdael; Proust lo hizo famoso en su novela."
    ],
    terminos: [["Veduta", "vista de una ciudad."], ["Cámara oscura", "caja que proyecta la imagen exterior en una superficie."], ["Empaste", "capa gruesa de pintura."]],
    error: "Tratarlo como una fotografía fiel de Delft."
  },
  "ib-2023-a-geografia": {
    pista: "El gráfico no habla de edificios, sino de quién vive en ellos.",
    pasos: [
      "Nombra el fenómeno: gentrificación o elitización de un barrio histórico.",
      "Lee el gráfico: titulados superiores, del 4 % a principios de los ochenta al 40 % en 2016. El salto llega después de 2001.",
      "Explica: suelo barato y céntrico, reforma pública (Rambla del Raval, MACBA, 1995), universidades, turismo e inversión. Entran jóvenes titulados y también inmigrantes.",
      "Describe los efectos: sube el alquiler, se van vecinos mayores y pobres, cambia el comercio y se pierden redes; también mejoran viviendas y calles.",
      "Propón: vivienda social en el barrio, límite a pisos turísticos, ayudas al comercio de siempre, protección ante desahucios y participación vecinal."
    ],
    terminos: [["Gentrificación", "sustitución de los vecinos de un barrio por otros con más renta."], ["Turistificación", "transformación de un barrio para el visitante."], ["Rent gap", "diferencia entre la renta que da un suelo y la que podría dar."]],
    error: "Confundirla con la rehabilitación. Rehabilitar no obliga a expulsar."
  },
  "ib-2023-b-historia": {
    pista: "Cuidado: el fragmento cuenta la tesis que las autoras van a criticar, no la suya.",
    pasos: [
      "Identifica: comparación de imperios, tesis de la divergencia y peso de las instituciones. Es historiografía económica reciente.",
      "Contextualiza: monarquía compuesta de los Austrias, consejos, virreyes, venta de cargos y «se obedece, pero no se cumple». Mucho se negociaba.",
      "Matiza con los Borbones: intendencias, comercio libre de 1778 y más impuestos, que provocan protestas criollas como la de Túpac Amaru (1780) o los comuneros de Nueva Granada (1781).",
      "Compara el siglo XIX: crisis de 1808, constitución de 1812 a los dos lados, guerras civiles, pronunciamientos y caudillos, desamortización y deuda. En España, monarquía; en América, repúblicas.",
      "Concluye: hay paralelismo en la difícil construcción del Estado liberal, sin igualar los casos. Cuba y Puerto Rico siguen siendo españolas hasta 1898."
    ],
    terminos: [["Situado", "dinero que una caja real enviaba a otra para pagar la defensa."], ["Monarquía compuesta", "la que une reinos con leyes propias."], ["Criollo", "descendiente de españoles nacido en América."]],
    error: "Atribuir a las autoras la idea de que España era simplemente absolutista."
  },
  "ib-2023-b-geografia": {
    pista: "Un mar casi cerrado tarda unos cien años en renovar su agua.",
    pasos: [
      "Explica el papel del océano: absorbe cerca del 90 % del exceso de calor y una cuarta parte del CO₂, y reparte calor con las corrientes.",
      "Caracteriza el Mediterráneo: semicerrado, evapora más de lo que recibe, entra agua por Gibraltar y tiene masas de agua a distinta profundidad.",
      "Describe los impactos: olas de calor marinas, subida del nivel, acidificación, lluvias torrenciales y especies tropicales que entran por Suez.",
      "Baja al mar Balear: mortandad de posidonia y gorgonias, playas en retroceso, medusas, pesca y turismo de verano afectados.",
      "Propón y distingue: mitigar es reducir emisiones (renovables, transporte, edificios) y conservar la posidonia, que fija carbono; adaptarse es retirar edificios de la costa y ahorrar agua."
    ],
    terminos: [["Mitigación", "reducción de las causas del cambio climático."], ["Adaptación", "ajuste a sus efectos."], ["Carbono azul", "el que almacenan los ecosistemas marinos."]],
    error: "Mezclar mitigación y adaptación. La pregunta pide la primera."
  },
  "ib-2023-b-arte": {
    pista: "Mira el flequillo. En Roma el peinado identificaba al emperador.",
    pasos: [
      "Elige según lo que puedas decir: en A, el tipo militar; en B, el bronce; en C, la propaganda.",
      "Comenta la técnica: mármol tallado con puntero y trépano, o bronce fundido a la cera perdida con ojos incrustados.",
      "Explica la iconografía: la coraza presenta al mando del ejército; el flequillo «en pinza» es de Augusto; su juventud es ideal, no real.",
      "Relaciona con la función: retratos oficiales que se copian y envían a las provincias, presentes en foros y santuarios del culto imperial.",
      "Escribe la romanización: Metelo conquista Mallorca y Menorca en 123 a. C. y funda Palma y Pollentia; Ebusus, púnica, es ciudad aliada y recibe el rango de municipio con los Flavios. Calzadas, teatro de Pollentia, latín y salazones."
    ],
    terminos: [["Thoracata", "estatua vestida con coraza."], ["Culto imperial", "honores religiosos al emperador."], ["Romanización", "adopción, con intercambio, de la cultura romana."]],
    error: "Contar la romanización de Ibiza como la de Mallorca. Ibiza era púnica y aliada."
  },
  "ib-2022-m-a-historia": {
    pista: "¿Qué pruebas da el autor de que fueran piratas? ¿A quién le conviene que lo fueran?",
    pasos: [
      "Clasifica: fuente narrativa, resumen escrito en el siglo II, casi trescientos años después de los hechos.",
      "Resume: motivo, ataque de los honderos y victoria romana.",
      "Critica: el bárbaro salvaje justifica la guerra. Contrasta con Estrabón, que culpa de la piratería a unos pocos.",
      "Contextualiza: Roma domina ya Hispania y el sur de la Galia y quiere una ruta segura. Los honderos habían servido a Cartago; los «túmulos» parecen los talayots.",
      "Explica las consecuencias: triunfo y sobrenombre de Baleárico en 121 a. C., fundación de Palma y Pollentia con unos tres mil colonos de Hispania."
    ],
    terminos: [["Hondero", "soldado que lanza piedras con honda."], ["Cultura talayótica", "la de las torres de piedra de Mallorca y Menorca en la Edad del Hierro."], ["Epítome", "resumen de una obra extensa."]],
    error: "Dar por probada la piratería porque la afirma Floro."
  },
  "ib-2022-m-a-geografia": {
    pista: "La población crece más cuando las dos curvas están más lejos, no cuando nacen más niños.",
    pasos: [
      "Clasifica: gráfico lineal teórico. No tiene cifras ni fechas.",
      "Describe las fases: antes de «a», tasas altas; de «a» a «b», baja la mortalidad; en «b», la mayor diferencia; de «b» a «c», baja la natalidad; tras «c», tasas bajas.",
      "Explica: alimentos, higiene y medicina bajan la mortalidad; ciudad, escuela, trabajo de las mujeres y anticonceptivos bajan la natalidad.",
      "Aplica: Inglaterra empieza en el siglo XVIII; España, hacia 1900, y en 1975 cae la fecundidad; en África la segunda fase aún sigue.",
      "Critica: se basa en Europa y olvida las migraciones y las crisis. Añade la segunda transición y el envejecimiento, con sus medidas."
    ],
    terminos: [["Transición demográfica", "paso de tasas altas a tasas bajas."], ["Crecimiento natural", "nacimientos menos defunciones."], ["Segunda transición", "etapa de fecundidad muy baja y nuevas formas de familia."]],
    error: "Leer la curva de crecimiento como si fuera el número de habitantes."
  },
  "ib-2022-m-a-arte": {
    pista: "Tiene pilares para dejar pasar el suelo y colores solo por dentro de los balcones.",
    pasos: [
      "Identifica: vivienda colectiva moderna. Si dudas entre Marsella y Berlín, di el modelo y razona la duda.",
      "Analiza: hormigón visto, pilares en la base, fachada en retícula, balcones que dan sombra y viviendas en dúplex encajadas.",
      "Explica la idea: el Modulor fija las medidas; calle interior, tiendas, guardería y terraza común en el proyecto original.",
      "Contextualiza: falta de viviendas tras la guerra, Carta de Atenas y ciudad de bloques entre zonas verdes.",
      "Valora: origen del brutalismo e imitada en todo el mundo, muchas veces sin sus servicios. En Marsella es Patrimonio Mundial desde 2016."
    ],
    terminos: [["Pilotis", "pilares que levantan el edificio del suelo."], ["Modulor", "sistema de medidas basado en el cuerpo humano."], ["Brutalismo", "arquitectura que deja a la vista el hormigón."]],
    error: "Culpar a este edificio de todos los polígonos de viviendas."
  },
  "ib-2022-m-b-historia": {
    pista: "El día de publicación tampoco es casual: el 20 de noviembre se recordaba la muerte de José Antonio.",
    pasos: [
      "Clasifica: artículo de prensa del partido único, doctrinal. La autora dirige la Sección Femenina de 1934 a 1977.",
      "Resume: la mujer sirve callada, en casa, y forma a la siguiente generación.",
      "Señala la paradoja: predica el hogar una mujer soltera, con cargo político y presencia pública.",
      "Contextualiza: Fuero del Trabajo de 1938, que «libera» a la casada del taller; Servicio Social obligatorio; fin del divorcio, de la coeducación y del voto con valor político.",
      "Valora: control, pero también escuelas, cátedras ambulantes y folclore. Contrasta con Clara Campoamor o Mujeres Libres."
    ],
    terminos: [["Sección Femenina", "rama de mujeres de la Falange."], ["Servicio Social", "prestación obligatoria de las mujeres para obtener títulos o empleo."], ["Nacionalcatolicismo", "unión de Iglesia y Estado bajo el franquismo."]],
    error: "Quedarse en la indignación. Hay que explicar para qué servía ese discurso."
  },
  "ib-2022-m-b-geografia": {
    pista: "Mira en qué meses la curva toca el suelo.",
    pasos: [
      "Lee: unos 25 °C en enero y febrero y 13 °C en julio; amplitud de unos 12 °C. Lluvia cercana a 590 mm, con más de 100 mm en junio y julio.",
      "Sitúa: el mínimo de temperatura en julio indica hemisferio sur.",
      "Clasifica: verano seco y cálido, invierno suave y lluvioso. Csa de Köppen, mediterráneo. Cuenta los meses secos con Gaussen.",
      "Explica: en verano manda el anticiclón subtropical; en invierno llegan las borrascas del oeste. Zonas posibles: Perth, El Cabo o Chile central.",
      "Relaciona: bosque y matorral de hoja dura, _mallee_ en Australia, _fynbos_ en Sudáfrica. Impacto: incendios, viña y regadío, agua escasa. Medidas: desalación, ahorro y quemas controladas."
    ],
    terminos: [["Csa", "templado de verano seco y cálido."], ["Esclerófila", "planta de hoja dura que resiste la sequía."], ["Anticiclón subtropical", "zona de altas presiones de los 30° de latitud."]],
    error: "Decir que llueve en verano porque las barras altas están en junio y julio."
  },
  "ib-2022-m-b-arte": {
    pista: "Durante siglos se atribuyó a un pintor de cámara. ¿Por qué costó tanto decir quién lo hizo?",
    pasos: [
      "Identifica: retrato de corte. Se atribuyó a Alonso Sánchez Coello; hoy se da a Anguissola.",
      "Analiza: tres cuartos, de pie, vestido negro con mangas doradas, columna, fondo oscuro y luz en la cara y las manos.",
      "Interpreta: la columna es firmeza; la miniatura del rey, lealtad y alianza. La seriedad es parte del cargo.",
      "Contextualiza: Paz de Cateau-Cambrésis (1559) y boda con la princesa francesa. Sofonisba llega como dama y maestra de pintura de la reina.",
      "Relaciona: Antonio Moro y Sánchez Coello. No firmó como pintora de cámara ni cobró como tal: eso explica las atribuciones."
    ],
    terminos: [["Retrato de aparato", "el que muestra el rango del personaje."], ["Miniatura", "retrato muy pequeño que se lleva encima."], ["Dama de la reina", "cargo de confianza en la casa real."]],
    error: "Hablar de ella solo como excepción y no analizar el cuadro."
  },
  "ib-2022-e-a-arte": {
    pista: "Compara el sitio del verdugo y el de la víctima. Ha cambiado el lado del cuadro, no la historia.",
    pasos: [
      "Identifica las dos: óleo de 1814, pintado seis años después de los hechos; óleo sobre contrachapado de 1951, en plena guerra.",
      "Compara la composición: dos grupos enfrentados y un vacío en medio. En Goya, víctimas a la izquierda; en Picasso, a la derecha.",
      "Analiza a los personajes: verdugos sin rostro en ambos. En Goya la luz sale de un farol; Picasso convierte a los soldados en máquinas.",
      "Contextualiza: levantamiento contra los franceses; guerra de Corea y militancia comunista de Picasso.",
      "Concluye: de la escena concreta a la denuncia universal. Cita el eslabón: Manet, _La ejecución de Maximiliano_, y el propio _Guernica_."
    ],
    terminos: [["Pintura de historia", "la que narra hechos públicos."], ["Romanticismo", "movimiento de emoción y libertad frente a la norma."], ["Cita visual", "referencia de un artista a la obra de otro."]],
    error: "Comentar primero una y después la otra sin compararlas."
  },
  "ib-2022-e-a-historia": {
    pista: "Hay dos fechas que importan: la de la muralla y la de quien la describe.",
    pasos: [
      "Clasifica: libro de viajes ilustrado, escrito por un noble austriaco. Es fuente secundaria para el siglo XVI y primaria para el XIX.",
      "Resume: quién la hizo, por qué, cómo se pagó y cómo es la puerta.",
      "Explica el siglo XVI: ataques turcos y berberiscos (Mahón en 1535, Ciudadela en 1558), artillería y baluartes. Calvi empieza en 1555; Fratín amplía con Felipe II.",
      "Explica el siglo XIX: murallas inútiles, derribos en Barcelona o Palma y miedo a la revolución: el puente se rehízo en 1867, un año antes de «la Gloriosa».",
      "Comenta el grabado: mirada romántica, rebaño y ruina. Cierra con Dalt Vila, Patrimonio Mundial desde 1999."
    ],
    terminos: [["Baluarte", "saliente en ángulo de una muralla para cruzar el fuego."], ["Traza italiana", "sistema de fortificación baja y con baluartes contra la artillería."], ["Berberisco", "corsario del norte de África."]],
    error: "Comentar solo la muralla y olvidar quién escribe y cuándo."
  },
  "ib-2022-e-a-geografia": {
    pista: "Las flechas van casi todas en el mismo sentido. ¿Qué mapa parecido recuerdas?",
    pasos: [
      "Clasifica: mapa de flujos cualitativo. No da cantidades: es una limitación.",
      "Describe: salen de América del Norte, Europa occidental, Japón, Corea y Australia; llegan a China, India, África occidental, México, Brasil y Europa del Este.",
      "Explica: consumo rápido, reciclaje caro y normas estrictas en origen; mano de obra barata y poco control en destino. Se envían como «segunda mano».",
      "Analiza los impactos: plomo, mercurio y humos, trabajo infantil, suelos y agua dañados; también empleo y metales recuperados. Agbogbloshie, en Ghana, fue el caso más conocido.",
      "Matiza y propón: China prohibió esa importación en 2018 y los flujos han cambiado. Convenio de Basilea, responsabilidad del fabricante, derecho a reparar y control en puertos."
    ],
    terminos: [["RAEE", "residuos de aparatos eléctricos y electrónicos."], ["Convenio de Basilea", "acuerdo de 1989 sobre el movimiento de residuos peligrosos."], ["Obsolescencia programada", "vida corta prevista en el diseño."]],
    error: "Presentar el mapa como actual sin decir que China cerró la puerta."
  },
  "ib-2022-e-b-arte": {
    pista: "Uno acaba de vencer y el otro todavía no. ¿Dónde está el enemigo en cada caso?",
    pasos: [
      "Identifica: mármol barroco y bronce del Quattrocento. Las dos piezas narran el mismo pasaje bíblico.",
      "Compara el momento: Verrocchio enseña el resultado, con la cabeza de Goliat; Bernini, el instante del tiro.",
      "Compara la forma: contraposto sereno y perfil limpio frente a torsión, diagonal y ceño apretado. El Goliat de Bernini está en el espacio del espectador.",
      "Explica al cliente: los Médici y la Florencia republicana, que se ve como David; el cardenal Scipione Borghese, en la Roma papal.",
      "Cierra con la serie: Donatello, Verrocchio, Miguel Ángel y Bernini. Sirve para contar dos siglos de escultura."
    ],
    terminos: [["Contraposto", "peso del cuerpo sobre una pierna, con leve giro."], ["Bel composto", "unión barroca de las artes en un efecto."], ["Punto de vista único", "posición desde la que la obra se entiende mejor."]],
    error: "Empezar por la descripción de uno y dejar la comparación para la última línea."
  },
  "ib-2022-e-b-historia": {
    pista: "Está preso, vencido y con tiempo. ¿Para quién habla?",
    pasos: [
      "Clasifica: testimonio autobiográfico recogido en el destierro. Fuente primaria muy interesada.",
      "Resume: batallas, código, ascenso personal, soberanía del pueblo y mérito.",
      "Comprueba: el Código Civil (1804), los liceos, el Banco de Francia y la carrera por méritos son ciertos.",
      "Contradice: golpe de Brumario, censura, policía, plebiscitos dirigidos, nobleza nueva, trono para sus hermanos y esclavitud restablecida en 1802.",
      "Contextualiza: Waterloo (1815), Restauración y Congreso de Viena. De aquí sale la leyenda napoleónica, que ayuda a Luis Napoleón en 1848."
    ],
    terminos: [["Bonapartismo", "poder personal fuerte apoyado en plebiscitos."], ["Plebiscito", "consulta directa al pueblo."], ["Meritocracia", "acceso a los cargos por mérito."]],
    error: "Aceptar que el Imperio «fue una especie de república»."
  },
  "ib-2022-e-b-geografia": {
    pista: "En 2019 pasa algo en la tabla de Ibiza que no había pasado nunca.",
    pasos: [
      "Clasifica: series anuales con tabla, barras y líneas. Unidad: hectómetro cúbico.",
      "Describe Ibiza: el total sube de 14,9 a 18,8 en 2019. La subterránea baja de 11,0 a 6,6 en 2020 y la desalinizada pasa de 3,9 a 9,8; la supera desde 2019.",
      "Describe Formentera: todo es desalinizado, en torno a 0,5-0,7, y pierde menos agua.",
      "Explica: turismo, población, acuíferos salinizados, desaladora de Santa Eulalia y conexión de plantas. En 2020 cae el consumo por la pandemia.",
      "Impacto y medidas: energía y salmuera, acuíferos agotados. Arreglar fugas, que rondan el 30 % en Ibiza; reutilizar agua depurada, tarifa por tramos y límite de plazas. El uso agrario no aparece."
    ],
    terminos: [["Intrusión marina", "entrada de agua salada en un acuífero."], ["Desalinización", "obtención de agua dulce del mar."], ["Agua no registrada", "la suministrada que no llega a medirse, por fugas u otras causas."]],
    error: "Tomar toda el agua «no contabilizada» como fuga."
  },
  "ib-2021-m-a-historia": {
    pista: "Fíjate en los porcentajes: la pregunta de las consecuencias vale más que ninguna.",
    pasos: [
      "Fracción radical: la de Joanot Colom, bonetero, que desplaza a Joan Crespí, muerto en prisión en 1521.",
      "Espontaneidad: no. Había deuda pública, impuestos sobre el consumo y tensión entre campo y ciudad desde las revueltas de 1391 y 1450; Valencia dio el ejemplo.",
      "Revuelta o revolución: pide sustituir a los señores y suprimir los censos, más que corregir abusos. Le falta un proyecto estable y no discute al rey. Defiende una respuesta y admite la otra.",
      "Consecuencias: rendición de Palma en marzo de 1523, ejecuciones, multas a las villas e indemnizaciones. Campesinos endeudados venden tierras; se concentra la propiedad en la nobleza y crece el jornalero.",
      "Historiografía: condena de los cronistas, relectura liberal y romántica del siglo XIX (Quadrado) y enfoque social del XX (Duran, Josep Juan Vidal). Compárala con las Comunidades."
    ],
    terminos: [["Menestral", "artesano de un oficio."], ["Mascarat", "nombre dado a los contrarios a la Germanía."], ["Censal", "préstamo que se cobra como renta anual sobre una tierra."]],
    error: "Contar la Germanía de Valencia y olvidar la de Mallorca."
  },
  "ib-2021-m-a-arte": {
    pista: "El enunciado dice «el artista». Comprueba quién firma en la espada.",
    pasos: [
      "Forma: triángulo de brazos que se cierran en la cabeza, fondo negro, luz lateral, dorado y rojo, sangre a chorro.",
      "Tema: libro de Judit. La criada es joven y participa, a diferencia de la versión de Caravaggio.",
      "Atribuye: caravaggismo, etapa florentina. Hay otra versión anterior en Nápoles, con vestido azul.",
      "Iconología: virtud que vence al tirano. La lectura biográfica, por la violación y el juicio de 1612, es posible, pero no la única; el cuadro se hizo para los Médici.",
      "Trascendencia: Ribera y el Nápoles español, Utrecht (Honthorst), Georges de La Tour, Velázquez joven y Rembrandt."
    ],
    terminos: [["Tenebrismo", "contraste fuerte de luz y sombra."], ["Iconología", "interpretación del significado profundo de la imagen."], ["Caravaggista", "pintor que sigue el modelo de Caravaggio."]],
    error: "Reducir el cuadro a una venganza personal."
  },
  "ib-2021-m-a-geografia": {
    pista: "El mapa muestra leyes, no costumbres. ¿Qué cambia eso?",
    pasos: [
      "Clasifica: mapa temático de coropletas por países, cualitativo, con dos escalas opuestas: azul, protección; rojo, castigo. Los iconos añaden matrimonio, adopción y censura.",
      "Define: geografía de los derechos. El Estado, y no la cultura sola, dibuja el límite.",
      "Describe: protección en Europa, América y Oceanía, y en Sudáfrica; castigo en África, Oriente Próximo y sur de Asia. En 2020, 69 Estados penalizaban, dos de ellos solo _de facto_, y en 11 podía haber pena de muerte: seis con certeza y cinco sin ella.",
      "Explica: herencia de leyes coloniales británicas, interpretación religiosa y tipo de régimen; al otro lado, movimientos sociales y tribunales.",
      "Pena de muerte: normas basadas en una lectura estricta de la _sharia_. Irán, Código Penal Islámico de 2013; Brunéi, código de 2013 aplicado desde 2019, con moratoria; Arabia Saudí, sin código escrito, por decisión judicial. Cierra con los Principios de Yogyakarta y avisa de que el mapa ha cambiado desde 2020."
    ],
    terminos: [["Despenalizar", "dejar de castigar por ley."], ["_De facto_", "de hecho, aunque la ley no lo diga."], ["Coropletas", "mapa que colorea cada zona según un dato."]],
    error: "Usar el mapa de 2020 como si fuera de hoy o culpar a una religión en bloque."
  },
  "ib-2021-m-b-historia": {
    pista: "El texto matiza a otro historiador. Di primero en qué están de acuerdo.",
    pasos: [
      "Régimen: rasgos fascistas hasta 1942-1945 (partido único, sindicato vertical, culto al jefe), con peso decisivo del Ejército y la Iglesia. Cita el debate: Linz, autoritarismo; otros, fascismo o dictadura fascistizada.",
      "Mercado negro: tasa por debajo del coste, el productor oculta la cosecha, el estraperlista la vende al doble o al triple. Fiscalía de Tasas desde 1940: multa al pequeño y protege al grande.",
      "Tranvías: suben más que en Madrid; boicot desde el 1 de marzo y huelga el 12. Se retira la subida y caen el gobernador y el alcalde. Primera gran protesta tras la guerra.",
      "Política económica: autarquía, INI (1941), Servicio Nacional del Trigo. La renta no recupera el nivel de 1935 hasta entrados los años cincuenta. El lema queda en propaganda.",
      "Cierra: cambio de gobierno en 1951, fin de la cartilla en 1952 y ayuda de Estados Unidos en 1953."
    ],
    terminos: [["Estraperlo", "venta ilegal de productos racionados."], ["Autarquía", "política de producirlo todo sin depender del exterior."], ["Cartilla de racionamiento", "cupo de alimentos por persona, vigente de 1939 a 1952."]],
    error: "Achacar toda el hambre a la guerra o a la sequía, como hacía el régimen."
  },
  "ib-2021-m-b-geografia": {
    pista: "Los colores son meses. Compáralos con la estación seca de cada lado del ecuador.",
    pasos: [
      "Describe: franja al norte del ecuador, de Senegal a Etiopía, que arde de noviembre a febrero; otra al sur, de Angola a Mozambique y Madagascar, de mayo a octubre.",
      "Justifica: arde la sabana en su estación seca, que se alterna según la zona de convergencia intertropical. No arde el desierto, sin combustible, ni la selva del Congo, siempre húmeda.",
      "Efectos negativos: emisiones, erosión, pérdida de árboles y fauna, humo y riesgo para las casas.",
      "Efectos positivos: rebrota el pasto, abona con ceniza, limpia para sembrar, controla garrapatas y matorral, y quema poco si se hace pronto. Es parte del ecosistema de sabana.",
      "Gestión comunitaria: los vecinos deciden cuándo, dónde y cómo se quema, con quemas tempranas, cortafuegos, normas locales y formación. Funciona si conservan derechos sobre la tierra."
    ],
    terminos: [["Quema temprana", "la que se hace al empezar la estación seca, con poca intensidad."], ["Zona de convergencia intertropical", "franja de lluvias que se mueve con el sol."], ["Roza y quema", "cultivo de unos años en un terreno quemado."]],
    error: "Tratar el fuego solo como catástrofe."
  },
  "ib-2021-m-b-arte": {
    pista: "La ciudad del fondo no es imaginaria del todo. Tiene bahía y murallas.",
    pasos: [
      "Forma: óleo y temple sobre tabla, detalle minucioso, armadura con reflejos, paisaje continuo y luz natural.",
      "Tema: san Jorge salva a la princesa. En el suelo, restos de las víctimas; al fondo, una ciudad inspirada en Palma.",
      "Atribuye: estilo hispano-flamenco. Niçard, pintor de Niza, trae la influencia de Van Eyck, quizá por un modelo perdido.",
      "Iconología: encargo de la cofradía de caballeros de San Jorge. El santo es patrón de la Corona de Aragón y modelo de la nobleza, en años de revueltas y de miedo al turco.",
      "Evolución insular: italogótico (Joan Loert, retablo de Santa Quiteria), gótico internacional (Francesc Comes, Gabriel Móger) e hispano-flamenco (Niçard, Pere Terrencs, Alonso de Sedano)."
    ],
    terminos: [["Hispano-flamenco", "pintura gótica del siglo XV influida por Flandes."], ["Retablo", "conjunto de tablas o esculturas detrás del altar."], ["Predela", "banco inferior de un retablo."]],
    error: "Llamarla renacentista por el paisaje."
  },
  "ib-2021-e-a-historia": {
    pista: "Teléfono, telégrafo, estaciones y puentes. No dice nada del palacio.",
    pasos: [
      "Clasifica: carta política e instrucción militar, fuente primaria. Lenin está escondido en Finlandia desde julio.",
      "Resume: ahora o nunca. Cita a Marx como manual y da una lista de objetivos.",
      "Contextualiza: jornadas de julio, golpe fallido de Kornílov en agosto, mayoría bolchevique en los sóviets de Petrogrado y Moscú y guerra perdida.",
      "Explica el desacuerdo: Zinóviev y Kámenev se oponen. El Comité Central decide la insurrección dos días después; Trotski la organiza con el Comité Militar Revolucionario.",
      "Cierra: 25 de octubre (7 de noviembre), decretos de paz y tierra, disolución de la Asamblea Constituyente y guerra civil. Debate: ¿revolución popular o golpe de un partido?"
    ],
    terminos: [["Sóviet", "consejo de obreros, soldados o campesinos."], ["Tesis de Abril", "programa de Lenin contra el gobierno provisional."], ["Calendario juliano", "el que usaba Rusia, trece días por detrás del nuestro."]],
    error: "Fechar el texto en noviembre o decir que Lenin ya estaba al mando en la capital."
  },
  "ib-2021-e-a-geografia": {
    pista: "Busca la línea que separa lo verde claro de lo verde oscuro: es un muro.",
    pasos: [
      "Describe: fondo de valle con bancales de piedra seca, naranjos y huerta, casas dispersas y pinar en las laderas.",
      "Explica lo físico: relieve calizo, clima mediterráneo seco y una fuente que da agua todo el año, algo raro en la isla.",
      "Explica lo humano: acequias y albercas de origen andalusí, turnos de riego y pequeña propiedad. Policultivo de regadío junto al secano.",
      "Señala los problemas: abandono desde el turismo de los años sesenta, muros caídos, pinar sin limpiar, fuente con menos caudal y chalés.",
      "Propón: ayudas de la PAC a la pequeña explotación, custodia del territorio, venta directa y producto ecológico, senderismo ordenado y uso de agua depurada en otros campos. La piedra seca es Patrimonio Inmaterial de la Unesco desde 2018."
    ],
    terminos: [["Bancal", "terreno llano sostenido por un muro en una ladera."], ["Piedra seca", "técnica de construcción sin argamasa."], ["Custodia del territorio", "acuerdo para conservar una finca privada."]],
    error: "Describir un paisaje natural. Casi todo lo que se ve está hecho a mano."
  },
  "ib-2021-e-a-arte": {
    pista: "Son Jesús y doce discípulos. Entonces sobra uno, y te mira.",
    pasos: [
      "Parte de lo dado: título, autor, fecha, medidas y paradero desconocido. No hace falta deducirlos.",
      "Analiza: diagonal del mástil, mitad iluminada y mitad en sombra, pincelada suelta en la espuma. Unos luchan con la vela; otros despiertan a Cristo.",
      "Interpreta: miedo frente a fe. El hombre que se sujeta el gorro y mira fuera se considera un autorretrato.",
      "Contextualiza: primeros años en Ámsterdam, 27 años de edad. República protestante y marinera; cuadros bíblicos para casas y no para iglesias.",
      "Relaciona: es su única marina conocida. Compárala con _La lección de anatomía del doctor Tulp_ (1632) y cuenta el robo de 1990, del que no se ha recuperado nada."
    ],
    terminos: [["Claroscuro", "modelado con luz y sombra."], ["Marina", "pintura de tema marítimo."], ["Diagonal barroca", "línea inclinada que da movimiento."]],
    error: "Dedicar medio comentario al robo."
  },
  "ib-2021-e-b-historia": {
    pista: "El plan va de las bodas a los soldados. ¿Por qué se guarda en secreto?",
    pasos: [
      "Clasifica: informe reservado de un valido a su rey, de 19 años. Fuente primaria, conocida por copias.",
      "Resume: unificar las leyes según Castilla por matrimonio y cargos, por negociación con fuerza detrás o provocando un tumulto.",
      "Explica el problema: monarquía compuesta. Castilla paga casi todo y está agotada; los demás reinos tienen cortes y fueros.",
      "Sigue el hilo: Unión de Armas (1626), rechazo de las Cortes catalanas, guerra con Francia desde 1635, _Corpus de Sang_ y sublevación de Portugal en 1640; caída de Olivares en 1643.",
      "Valora: Elliott destaca que quería también repartir cargos entre todos los reinos. Relaciónalo con los Decretos de Nueva Planta (1707-1716)."
    ],
    terminos: [["Valido", "persona de confianza en quien el rey delega el gobierno."], ["Unión de Armas", "ejército común de 140 000 hombres pagado por todos los reinos."], ["Fuero", "ley o privilegio propio de un territorio."]],
    error: "Presentar a Olivares como nacionalista español del siglo XIX."
  },
  "ib-2021-e-b-geografia": {
    pista: "La llanura está a 750 metros. Casi ninguna capital europea está tan alta.",
    pasos: [
      "Lee el corte: Picos de Europa (2648 m), páramos y campiñas a 750-850 m, bloque de Ávila y Gredos (2592 m), y caída brusca a la fosa del Tiétar.",
      "Cuenta la evolución: zócalo paleozoico arrasado, sedimentos marinos, orogenia alpina que pliega el norte y rompe el sur en bloques, y cuenca rellena en el Terciario y vaciada después por el Duero.",
      "Nombra las formas: páramo calizo, cuesta, campiña arcillosa, raña, _horst_ y fosa.",
      "Explica el clima: las montañas cierran el paso al mar. Inviernos largos, heladas tardías, 400-500 mm, inversión térmica y sombra de lluvia.",
      "Relaciona la economía: cereal de secano, ribera regada con viña y remolacha, ganadería en la montaña, despoblación. Impacto: nitratos y erosión. Medidas: regadío eficiente, rotación, turismo y servicios comarcales."
    ],
    terminos: [["Cuenca sedimentaria", "zona hundida que se rellena de materiales."], ["_Horst_", "bloque levantado entre fallas."], ["Raña", "manto de cantos al pie de una sierra."]],
    error: "Describir el dibujo sin fijarse en que la escala vertical está exagerada."
  },
  "ib-2021-e-b-arte": {
    pista: "Recorre la planta con el dedo: no vuelves por donde has venido.",
    pasos: [
      "Identifica: racionalismo mediterráneo. El título y el autor ya se dan.",
      "Analiza: hormigón blanco, módulos cúbicos, lucernarios en cuarto de cilindro que dan luz sin sol directo, patios y torre octogonal para la biblioteca y el auditorio.",
      "Explica la planta: salas en torno a un patio con olivo; recorrido circular y vistas a la ciudad.",
      "Contextualiza: Sert, del GATCPAC, exiliado en Estados Unidos y decano en Harvard, vuelve por su amigo Miró. Se abre en 1975, meses antes de morir Franco.",
      "Relaciona: taller de Miró en Palma (1956), Fundación Maeght (1964) y pabellón de la República de 1937. En Ibiza, Can Pep Simó."
    ],
    terminos: [["Lucernario", "abertura en el techo para dar luz."], ["GATCPAC", "grupo catalán de arquitectos modernos, desde 1930."], ["Módulo", "unidad que se repite en un edificio."]],
    error: "Hablar de Miró y olvidar que se pide el edificio."
  },
  "ib-2021-n-a-historia": {
    pista: "El número de la espalda no es un dorsal: son votos.",
    pasos: [
      "Identifica al personaje: Amadeo I, elegido por las Cortes con 191 votos en noviembre de 1870. Lleva la maleta de viaje y el trono tiene un cartel de «Se alquila».",
      "Lee los símbolos: el fardo reúne los problemas que deja, con banderas y partidos; la de la estrella recuerda a Cuba. Los políticos dudan y la República espera tras la cortina, con gorro frigio.",
      "Cuenta el proceso: revolución de 1868, Constitución de 1869, asesinato de Prim, división de progresistas en Sagasta y Ruiz Zorrilla.",
      "Suma los conflictos: guerra de Cuba, guerra carlista de 1872, alfonsinos, republicanos y conflicto de los artilleros, que precipita la salida.",
      "Cierra: abdica el 11 de febrero de 1873 y las Cortes proclaman la Primera República. Comenta la fuerza de la prensa satírica, como _La Flaca_."
    ],
    terminos: [["Gorro frigio", "símbolo de la libertad y la república."], ["Sexenio Democrático", "etapa de 1868 a 1874."], ["Alfonsino", "partidario del futuro Alfonso XII."]],
    error: "Confundirlo con la salida de Isabel II o de Alfonso XIII."
  },
  "ib-2021-n-a-geografia": {
    pista: "Las barras vacías de la segunda son las de 2018. Las flechas dicen cuánta gente falta.",
    pasos: [
      "Lee: edad por grupos de cinco años y población absoluta. En rojo, mayores de 65 (18,1 % y 30,9 %) y razón de dependencia (27,5 y 55,7 por cada 100).",
      "Describe 2018: forma de bulbo, base estrecha, máximo en 40-44 años por el _baby boom_ y la inmigración.",
      "Describe 2050: cima ancha con más mujeres, centro vacío. Sin inmigrantes, la población activa se hunde.",
      "Explica: fecundidad cercana a 1,2 hijos, esperanza de vida muy alta y llegada de extranjeros jóvenes.",
      "Consecuencias y medidas: pensiones, sanidad, cuidados y despoblación. Conciliación y vivienda, integración, vida laboral más larga y productividad. Una proyección no es una predicción."
    ],
    terminos: [["Razón de dependencia", "personas mayores por cada 100 en edad de trabajar."], ["Fecundidad", "número medio de hijos por mujer."], ["Proyección", "cálculo de futuro según unas hipótesis."]],
    error: "Decir que la inmigración arregla por sí sola el envejecimiento."
  },
  "ib-2021-n-a-arte": {
    pista: "El suelo te dice dónde podías entrar. Hay tres zonas.",
    pasos: [
      "Identifica: arte paleocristiano balear, con lazos con el norte de África y Oriente.",
      "Describe el edificio: planta rectangular pequeña, presbiterio con altar y pila bautismal cercana.",
      "Lee el mosaico: tapiz geométrico en la nave, dos leones ante una palmera en el paso y vid con aves y dos pavos junto al altar.",
      "Interpreta: la vid es la Eucaristía; el pavo, la inmortalidad; los leones guardan el espacio sagrado.",
      "Contextualiza: isla vándala y después bizantina (534). Relaciona con las basílicas de Son Bou, el Cap des Port y la Illa del Rei, y con los mosaicos de Túnez."
    ],
    terminos: [["_Opus tessellatum_", "mosaico de piezas pequeñas y cuadradas."], ["Presbiterio", "zona del altar, reservada al clero."], ["Baptisterio", "lugar donde se bautiza."]],
    error: "Llamarlo romano o románico. Está entre los dos."
  },
  "ib-2021-n-b-historia": {
    pista: "El notario no escribe desde Menorca. ¿Dónde está y por qué?",
    pasos: [
      "Clasifica: acta notarial, fuente primaria, redactada por cautivos en Constantinopla. Quiere dejar constancia de que se defendieron bien.",
      "Resume: poca gente, siete días de artillería, incendio de la munición, salida fallida y saqueo.",
      "Contextualiza: Solimán aliado de Francia contra los Habsburgo; armada de Piali Bajá. Barbarroja había saqueado Mahón en 1535.",
      "Explica las consecuencias: villa arrasada, unos 3400 cautivos llevados a Constantinopla, rescates durante años y torres y murallas nuevas.",
      "Relaciona: política mediterránea de Felipe II, Djerba (1560), Malta (1565) y Lepanto (1571). Ciudadela recuerda la fecha cada 9 de julio, «s’Any de sa Desgràcia»."
    ],
    terminos: [["Universidad", "aquí, el gobierno municipal."], ["Jurado", "miembro del gobierno de una villa."], ["Galeota", "galera pequeña y rápida."]],
    error: "Leer «Universidad» como centro de estudios."
  },
  "ib-2021-n-b-geografia": {
    pista: "El enunciado dice «consumo». Lee la letra pequeña y las unidades: MW.",
    pasos: [
      "Corrige con tacto: el mapa muestra potencia instalada en MW, no consumo ni producción. Es de 2012.",
      "Describe: Alemania (31 308) y España (22 796) destacan; siguen Reino Unido, Italia y Francia. Poca en el este y en Suiza.",
      "Explica: viento de costa atlántica y mar del Norte, primas públicas, industria propia (Siemens, Gamesa, Vestas) y objetivo europeo para 2020.",
      "Matiza: en relación con la población o el consumo, Dinamarca va por delante. Desde 2012, España frenó con el fin de las primas y crecieron los parques marinos.",
      "Impacto y medidas: paisaje, aves y reparto en el territorio frente a menos CO₂ y menos dependencia. En Menorca, el parque de es Milà (2004) y la condición de Reserva de la Biosfera."
    ],
    terminos: [["Potencia instalada", "máximo que puede producir una central."], ["Factor de capacidad", "relación entre lo producido y ese máximo."], ["Repotenciación", "cambio de molinos viejos por otros mayores."]],
    error: "Dar los datos como actuales o como consumo."
  },
  "ib-2021-n-b-arte": {
    pista: "Compara las tres caras: grita, duda y mira fijo.",
    pasos: [
      "Identifica: Caravaggio, primer cuadro de acción violenta, para el banquero Ottavio Costa.",
      "Analiza: tres figuras en un plano, fondo negro, cortina roja y luz lateral. El instante elegido es el del corte.",
      "Interpreta: Judit salva a su pueblo. Belleza y repulsión en su gesto; la criada vieja subraya la juventud.",
      "Contextualiza: Roma de la Contrarreforma, heroína usada como imagen de la Iglesia que vence a la herejía.",
      "Compara con la versión de Artemisia Gentileschi: allí la criada ayuda y hay más fuerza. Cita el cuadro hallado en Toulouse en 2014, de atribución discutida."
    ],
    terminos: [["Tenebrismo", "contraste fuerte de luz y sombra."], ["Naturalismo", "representación fiel de la realidad."], ["Libro deuterocanónico", "el que católicos y ortodoxos aceptan y los protestantes no."]],
    error: "Confundirla con Salomé. Judit empuña la espada."
  },
  "ib-2019-m-a-arte": {
    pista: "¿Hay de verdad un árbol detrás del lienzo?",
    pasos: [
      "Identifica: surrealismo belga, figurativo y de factura lisa.",
      "Describe: habitación con cortinas, ventana y caballete; el lienzo encaja con el paisaje y solo lo delatan el borde y las patas.",
      "Interpreta: vemos el mundo como una imagen que está a la vez dentro y fuera de nosotros. El propio pintor lo explicó así.",
      "Relaciona: _La traición de las imágenes_ (1929), De Chirico y la pintura como ventana de Alberti, que aquí se vuelve trampa.",
      "Distingue dentro del movimiento: el automatismo de Miró y Masson frente a la imagen precisa de Dalí y Magritte. Añade su huella en el arte conceptual y la publicidad."
    ],
    terminos: [["Trampantojo", "pintura que engaña al ojo."], ["Surrealismo", "movimiento que explora el sueño y lo irracional, desde 1924."], ["Metapintura", "pintura que trata de la propia pintura."]],
    error: "Explicarlo como un sueño. Es una reflexión sobre la imagen."
  },
  "ib-2019-m-a-geografia": {
    pista: "Los desiertos no son lo más rojo. ¿Por qué?",
    pasos: [
      "Clasifica: mapa temático mundial de vulnerabilidad, cualitativo. Indica riesgo, no terreno ya perdido.",
      "Describe: orlas de los desiertos, Sahel, este y sur de África, interior de Asia, oeste de Estados Unidos, nordeste de Brasil, Australia y sur de Europa.",
      "Explica las causas: clima seco y sequías; sobrepastoreo, tala, riego que saliniza y presión de la población.",
      "Explica las consecuencias: menos suelo fértil, polvo, hambre, migraciones y conflictos por agua y pasto.",
      "Discute las dificultades: pobreza, propiedad de la tierra, efectos lentos y falta de fondos. Medidas: Convención de 1994, Gran Muralla Verde, terrazas, riego eficiente. España: sureste peninsular."
    ],
    terminos: [["Desertificación", "degradación de tierras secas por el clima y el uso humano."], ["Desertización", "formación natural de un desierto."], ["Salinización", "acumulación de sales en el suelo."]],
    error: "Usar desertificación y desierto como sinónimos."
  },
  "ib-2019-m-a-historia": {
    pista: "«Virtud» no significa aquí ser bueno.",
    pasos: [
      "Contextualiza: Italia de las cinco potencias tras la Paz de Lodi (1454), y guerras desde 1494; al otro lado, Luis XI, los Tudor y los Reyes Católicos.",
      "Explica la _virtù_: cálculo, disimulo, oportunidad y uso de la religión. Maquiavelo le dedica el capítulo XXI de _El príncipe_ (1513).",
      "Da pruebas: sentencia de Guadalupe (1486), Granada (1492), Inquisición, Nápoles (1504), Navarra (1512), matrimonios de sus hijos y ejército del Gran Capitán.",
      "Sigue la evolución: monarquía autoritaria con consejos y corregidores; Carlos V y la idea de imperio universal; Felipe II, burocracia y corte fija; Olivares y la uniformidad; Nueva Planta y absolutismo borbónico.",
      "Matiza: unión de coronas, no de reinos. Aragón conserva cortes y fueros; el pactismo frena al rey."
    ],
    terminos: [["_Virtù_", "capacidad del gobernante para dominar los hechos."], ["Monarquía autoritaria", "la que refuerza al rey frente a nobles y ciudades."], ["Mesianismo", "creencia en un salvador enviado por Dios."]],
    error: "Decir que los Reyes Católicos crearon un Estado unificado."
  },
  "ib-2019-m-b-geografia": {
    pista: "Un dique para el agua, pero también la arena.",
    pasos: [
      "Describe: a la izquierda, playa y primera línea de hoteles; a la derecha, puerto deportivo ampliado y diques nuevos.",
      "Explica la dinámica: oleaje y deriva litoral mueven la arena; el dique la retiene a un lado y la quita al otro. La posidonia frena el oleaje, y fondear o dragar la daña.",
      "Explica lo humano: _boom_ turístico desde los años sesenta, urbanización sobre dunas y humedal del Prat, paseo y puerto.",
      "Valora los impactos: regeneración artificial de arena, contaminación, suelo impermeable e inundaciones; también empleo y rentas.",
      "Propón: no más puertos, boyas ecológicas, conservar restos de posidonia en la playa, reforma de hoteles con menos plazas y Ley de Costas. Cita la subida del mar."
    ],
    terminos: [["Deriva litoral", "transporte de arena paralelo a la costa."], ["Primera línea", "franja construida junto al mar."], ["Regeneración de playas", "aporte artificial de arena."]],
    error: "Limitarse a decir que hay más edificios."
  },
  "ib-2019-m-b-arte": {
    pista: "La planta y la fachada no se llevan bien en edad: hay más de tres siglos entre las dos.",
    pasos: [
      "Lee la planta: gótico levantino, tres naves, girola con capillas entre contrafuertes, claustro y torre lateral. Señala la capilla de los Vélez y la de Junterones.",
      "Lee el alzado: dos cuerpos, columnas corintias, calle central cóncava y cascarón de remate. Entrantes y salientes que mueven la luz.",
      "Explica: se rehace tras los daños de las riadas del Segura. Es un retablo de piedra para la plaza.",
      "Clasifica: barroco español del siglo XVIII con sabor rococó. Compárala con Borromini, el Obradoiro de Santiago y el Transparente de Toledo.",
      "Contextualiza: Murcia próspera por la seda y el cardenal Belluga; plaza proyectada para verla de frente. Edificio de muchas épocas."
    ],
    terminos: [["Girola", "pasillo que rodea el altar mayor."], ["Fachada retablo", "la que se organiza como un retablo."], ["Imafronte", "nombre de la fachada principal, muy usado en Murcia."]],
    error: "Datar todo el templo por la fachada."
  },
  "ib-2019-m-b-historia": {
    pista: "El libro se escribe entre 1989 y 1991. Piensa en qué estaba cayendo entonces.",
    pasos: [
      "Contextualiza: Europa arruinada, Carta del Atlántico, ONU, Unión Soviética y Estados Unidos contra los viejos imperios. India (1947), Dien Bien Phu (1954), Bandung (1955), África en 1960.",
      "Explica las ideas: imperialismo según Hobson (1902) y Lenin (1916), derecho a decidir de Wilson, marxismo de la Komintern, Fanon y la negritud; teoría de la dependencia.",
      "Analiza la tesis: el lenguaje cambia según la época; el nacionalismo no es siempre de izquierda ni de derecha.",
      "Sitúa la historiografía: modernistas (Gellner, Anderson, Hobsbawm) frente a quienes ven raíces étnicas antiguas (Anthony Smith). Añade los estudios poscoloniales: Said y Spivak.",
      "Valora: marxista británico que mira con recelo el nacionalismo. Yugoslavia y el integrismo le dieron actualidad."
    ],
    terminos: [["Komintern", "Internacional Comunista, de 1919 a 1943."], ["Tradición inventada", "la que parece antigua y se crea hace poco."], ["Neocolonialismo", "dominio económico sobre países ya independientes."]],
    error: "Contar la descolonización por países y olvidar la tesis del texto."
  },
  "ib-2019-e-a-geografia": {
    pista: "Une los dos: cuando menos llueve es cuando más agua se saca del subsuelo.",
    pasos: [
      "Lee el climograma: máximo de lluvia en octubre, mínimo en julio, verano por encima de 25 °C. Cuenta los meses secos con Gaussen.",
      "Clasifica: mediterráneo seco; con el umbral de aridez de Köppen puede dar estepa (BS). Di qué criterio usas.",
      "Lee el mapa: verde, baja; amarillo, moderada; rojo, alta. El rojo coincide con el llano de la ciudad, Sant Antoni y calizas permeables.",
      "Relaciona: poca recarga, sin ríos permanentes y turismo de verano: sobreexplotación e intrusión marina.",
      "Impacto y medidas: nitratos, fosas sépticas y sal. Desaladoras, depuración con nuevo uso, perímetros de protección, aljibes y tope de plazas."
    ],
    terminos: [["Acuífero", "roca que guarda agua y la deja pasar."], ["Intrusión marina", "entrada de agua salada en un acuífero."], ["Karst", "relieve de disolución en caliza, muy permeable."]],
    error: "Comentar los dos por separado cuando se pide compararlos."
  },
  "ib-2019-e-a-arte": {
    pista: "Ninguno de los dos pinta lo que se ve, sino lo que se siente.",
    pasos: [
      "Identifica: Pinturas negras, pasadas de la pared de la Quinta del Sordo a lienzo; y _Die Brücke_, etapa de Berlín.",
      "Compara la forma: paleta reducida, deformación, espacio sin fondo y pincelada violenta. Goya usa negro y ocre; Kirchner, verde y amarillo ácido y figuras en punta.",
      "Compara el tema: el tiempo, el poder o la vejez frente a la ciudad, la moda y la prostitución.",
      "Explica la influencia: subjetividad, fealdad expresiva y crítica. Llega a través de los grabados y del gusto del siglo XIX; suma a Van Gogh, Munch y la escultura africana.",
      "Contextualiza: España absolutista tras el Trienio; Alemania urbana en vísperas de 1914. Los nazis llamaron «degenerado» a Kirchner en 1937."
    ],
    terminos: [["Expresionismo", "corriente que deforma la realidad para mostrar emociones."], ["Pinturas negras", "catorce murales de Goya, de 1819-1823."], ["Arte degenerado", "nombre nazi para las vanguardias."]],
    error: "Hablar de influencia como copia directa."
  },
  "ib-2019-e-a-historia": {
    pista: "El mapa es del siglo XVI y el cuadro representa un acto de 1680. ¿Qué une los dos?",
    pasos: [
      "Clasifica: mapa histórico escolar, fuente secundaria; pintura encargada para dejar memoria del acto, fuente primaria.",
      "Lee el mapa: católicos en el sur y Polonia, luteranos en el norte, calvinistas en Suiza, Escocia y Países Bajos, anglicanos, ortodoxos y musulmanes en los Balcanes.",
      "Lee el cuadro: Carlos II, la reina y su madre en el balcón; inquisidores, reos con sambenito y público. Teatro del poder.",
      "Explica el nexo: Reforma, Trento, _cuius regio, eius religio_ y unidad de fe como política de la monarquía. En España los reos eran sobre todo judeoconversos.",
      "Matiza: el auto no era la ejecución, que se hacía fuera. En 1680 la monarquía está en crisis. La Inquisición se suprime de forma definitiva en 1834."
    ],
    terminos: [["Auto de fe", "lectura pública de sentencias de la Inquisición."], ["Sambenito", "prenda que marcaba al penitenciado."], ["Contrarreforma", "reacción católica desde Trento."]],
    error: "Decir que en la plaza se está quemando a la gente."
  },
  "ib-2019-e-b-geografia": {
    pista: "La tabla acaba en 2010 y la noticia es de 2019. ¿Qué pasó en medio?",
    pasos: [
      "Lee la tabla: industria, entre 38 000 y 49 000, con máximo en 2007; construcción, de 70 000 a 81 000 en 2007 y 52 000 en 2010.",
      "Explica: burbuja inmobiliaria y turismo, y crisis de 2008. La construcción cae mucho más. Industria pequeña: alimentos, calzado de Inca, muebles y cemento.",
      "Analiza la noticia: reconversión, hidrógeno verde hecho con renovables, dinero público y privado. Distingue promesa y resultado: la planta se retrasó varios años.",
      "Relaciona: monocultivo turístico, insularidad energética y Ley balear de cambio climático de 2019.",
      "Valora: pocos empleos frente a los perdidos, agua y suelo para placas; a favor, menos CO₂. Medidas: formación, compra pública y diversificación."
    ],
    terminos: [["Reindustrialización", "vuelta de la industria a una zona que la perdió."], ["Hidrógeno verde", "el que se obtiene con electricidad renovable."], ["Reconversión", "cambio de una industria en crisis."]],
    error: "Dar por hecho lo que la noticia solo anuncia."
  },
  "ib-2019-e-b-arte": {
    pista: "En la romana son dos retratos vestidos de dioses. En la otra, dos dioses sin nombre propio.",
    pasos: [
      "Identifica: escultura romana de época antonina y neoclasicismo italiano, las dos en mármol.",
      "Compara la forma: cuerpos de tipo griego (el Ares Borghese y la Venus de Capua) con cabezas retrato; en la segunda, superficies pulidas y un solo contorno que une a los dos.",
      "Compara el mensaje: concordia del matrimonio imperial y del Imperio; paz que calma a la guerra, tras Napoleón.",
      "Explica la influencia: Winckelmann, Herculano (1738) y Pompeya (1748), el Grand Tour y las colecciones de Roma. Copiar lo antiguo es aprender.",
      "Relaciona: Canova, _Eros y Psique_; Thorvaldsen; en España, José Álvarez Cubero, _La defensa de Zaragoza_."
    ],
    terminos: [["Neoclasicismo", "vuelta a los modelos grecorromanos desde mediados del siglo XVIII."], ["Retrato idealizado", "el que mejora los rasgos del modelo."], ["Contraposto", "peso del cuerpo sobre una pierna."]],
    error: "Llamar griega a la primera."
  },
  "ib-2019-e-b-historia": {
    pista: "El uniforme es alemán. Mira ahora el dibujo de la bandera.",
    pasos: [
      "Identifica: La Nueve, en la Francia Libre; y la División Azul, enviada por Franco contra la Unión Soviética.",
      "Resume los datos: unos 150 españoles en la compañía del capitán Dronne, con Amado Granell; unos 45 000 divisionarios de 1941 a 1943, con unos 5000 muertos.",
      "Contextualiza: exilio de 1939, campos franceses y norte de África; al otro lado, Serrano Suñer, «Rusia es culpable» y entrevista de Hendaya.",
      "Compara los motivos: antifascismo y vuelta a España frente a anticomunismo, aventura, paga o limpiar el pasado familiar.",
      "Cierra con la memoria: unos fueron olvidados en Francia y España hasta hace poco; los otros, silenciados o ensalzados según el momento. Añade a los republicanos de Mauthausen."
    ],
    terminos: [["No beligerancia", "posición española de 1940 a 1943, favorable al Eje."], ["Francia Libre", "fuerzas de De Gaulle contra la ocupación."], ["Divisionario", "miembro de la División Azul."]],
    error: "Tomar a los de la foto por soldados alemanes sin fijarse en la bandera."
  },
  "ib-2019-n-a-arte": {
    pista: "La roca no es plana. ¿Qué hizo el pintor con los bultos?",
    pasos: [
      "Identifica: arte parietal paleolítico, escuela francocantábrica.",
      "Analiza la técnica: contorno grabado y en negro de carbón, rojo de óxido de hierro, raspado y uso del relieve natural para dar volumen.",
      "Describe: bisontes parados, tumbados y revolcándose, una cierva y signos. No hay escena ni suelo.",
      "Discute el sentido: magia de caza (Breuil), parejas de símbolos (Leroi-Gourhan) o chamanismo (Lewis-Williams). Nada es seguro.",
      "Cuenta el hallazgo: Sautuola y su hija María en 1879, acusado de fraude; Cartailhac rectifica en 1902. Conservación: réplica de 2001 y visitas muy limitadas. Patrimonio Mundial desde 1985."
    ],
    terminos: [["Arte parietal", "el hecho en las paredes de una cueva."], ["Polícromo", "de varios colores."], ["Magdaleniense", "última gran cultura del Paleolítico superior."]],
    error: "Dar una sola interpretación como verdadera."
  },
  "ib-2019-n-a-geografia": {
    pista: "En uno faltan unas barras. Esa ausencia es la clave de la comparación.",
    pasos: [
      "Clasifica: gráficos combinados de barras y líneas, con la misma unidad y distinta escala. Avisa de ello.",
      "Describe Ibiza: total de unos 15 a más de 19, con desalinizada en aumento.",
      "Describe Menorca: solo agua subterránea, unos 12-13, con máximo hacia 2006 y descenso después.",
      "Explica: más presión turística y menos lluvia en Ibiza; Menorca, Reserva de la Biosfera desde 1993, llueve algo más y crece menos. La desaladora de Ciudadela tardó años en funcionar.",
      "Interpreta: la distancia entre suministro y consumo son pérdidas. Impacto: nitratos y sal. Medidas: arreglar redes, bajar extracciones, reutilizar el agua depurada y ajustar la demanda de verano."
    ],
    terminos: [["Recurso hídrico", "agua disponible para usarse."], ["Desaladora", "planta que quita la sal al agua del mar."], ["Estacionalidad", "concentración de la demanda en unos meses."]],
    error: "Comparar las alturas de las barras sin mirar la escala."
  },
  "ib-2019-n-a-historia": {
    pista: "El tratado casi no se aplicó, pero el mapa sigue dando titulares.",
    pasos: [
      "Clasifica: mapa histórico de varias fechas, del reparto de 1920 a las independencias. Ve más allá de su título.",
      "Localiza: mandatos franceses en Siria y Líbano; británicos en Palestina, Transjordania e Irak; Arabia, unificada en 1932; Armenia y zonas de influencia en Anatolia.",
      "Contextualiza: promesas cruzadas en guerra: cartas a Husein, Sykes-Picot (1916) y Declaración Balfour (1917).",
      "Explica: Mustafá Kemal rechaza Sèvres; guerra con Grecia y Lausana (1923), que olvida a kurdos y armenios. Fin del califato en 1924.",
      "Proyecta: petróleo, partición de Palestina en 1947 y guerra de 1948, Suez, Kurdistán y Siria. No atribuyas todos los conflictos solo a las fronteras."
    ],
    terminos: [["Mandato", "territorio confiado por la Sociedad de Naciones a una potencia."], ["Declaración Balfour", "apoyo británico a un hogar nacional judío en Palestina."], ["Acuerdo Sykes-Picot", "reparto secreto entre británicos y franceses."]],
    error: "Dar Sèvres por vigente. Lo sustituyó Lausana."
  },
  "ib-2019-n-b-arte": {
    pista: "Cuenta las naves. Después busca dónde están los contrafuertes.",
    pasos: [
      "Identifica: gótico meridional o catalán, levantado desde 1300 sobre la mezquita mayor, por orden de Alfonso III.",
      "Lee la planta: nave única de cinco tramos con bóveda de crucería, cabecera poligonal y capillas entre contrafuertes.",
      "Explica: la anchura se logra con contrafuertes interiores. Hay poca luz y mucho muro; es un espacio para predicar.",
      "Cuenta los cambios: daños del ataque turco de 1558, hundimiento parcial en 1626, capilla barroca de las Ánimas y fachada neoclásica de 1813.",
      "Relaciona: Santa Catalina y Santa María del Mar en Barcelona, Gerona y la catedral de Palma. Compárala con el gótico francés de tres naves y girola."
    ],
    terminos: [["Contrafuerte", "refuerzo del muro que recibe el empuje de la bóveda."], ["Nave única", "iglesia sin divisiones a lo ancho."], ["Crucería", "bóveda con nervios que se cruzan."]],
    error: "Llamar girola a las capillas de la cabecera."
  },
  "ib-2019-n-b-geografia": {
    pista: "Mira los números de abajo: 1000, 2000, 4000, 8000. No van de igual en igual.",
    pasos: [
      "Clasifica: gráfico de burbujas con cuatro variables: renta, esperanza de vida, población (tamaño) y región (color, perdido en la fotocopia).",
      "Lee la escala: horizontal logarítmica y en paridad de poder de compra. Cada salto dobla la renta.",
      "Describe: nube que sube de izquierda a derecha. Abajo, África subsahariana y Afganistán; en medio, India, Indonesia y China; arriba, Japón y Europa.",
      "Explica: comida, agua y vacunas alargan mucho la vida con poco dinero; después cada año cuesta más. Casos aparte: Sudáfrica por el sida; Cuba o Vietnam, con más años de los esperados.",
      "Critica: son medias y esconden desigualdad interna. Usa los cuatro niveles de Rosling y no «desarrollados y en desarrollo». Medidas: sanidad básica, escuela de niñas y ayuda bien dirigida."
    ],
    terminos: [["Paridad de poder adquisitivo", "ajuste por el coste de la vida."], ["Escala logarítmica", "la que crece multiplicando."], ["Correlación", "relación entre dos variables, que no prueba causa."]],
    error: "Decir que el dinero causa por sí solo una vida más larga."
  },
  "ib-2019-n-b-historia": {
    pista: "¿Quiénes son «ellos», los que solo escribieron la libertad en la «Gaceta»?",
    pasos: [
      "Clasifica: ensayo político, fuente primaria. Costa es jurista, notario y regeneracionista aragonés.",
      "Resume: los derechos en el papel no valen sin escuela y sin pan. El hambre compra el voto.",
      "Contextualiza: desastre de 1898, Restauración, caciquismo y voto universal masculino desde 1890, falseado en el campo.",
      "Relaciona su obra: _Oligarquía y caciquismo_ (1901), política hidráulica, colectivismo agrario y «escuela y despensa». Cámara Agrícola del Alto Aragón y Unión Nacional.",
      "Valora: crítica certera al liberalismo del siglo XIX; su «cirujano de hierro» lo citó Primo de Rivera, y su reforma agraria, la Segunda República."
    ],
    terminos: [["Regeneracionismo", "movimiento que quería modernizar España a finales del siglo XIX."], ["Cacique", "persona que controla el voto y los favores de un lugar."], ["Política hidráulica", "plan de embalses y riegos a cargo del Estado."]],
    error: "Leerlo como un ataque a la libertad. Pide que sea real."
  },
  "ct-2021-1-arte": {
    pista: "El dinero de la viña está en el altar. Une las tres cuestiones con ese hilo.",
    pasos: [
      "Cuestión 1: tras la sentencia de Guadalupe (1486), el _mas_ se transmite entero a un heredero. La enfiteusis da el dominio útil a cambio de un censo; el payés rico subarrienda y se enriquece.",
      "Cuestión 2: viña y aguardiente para exportar, _rabassa morta_, roturaciones, riego, paz tras 1714, más población y puertos abiertos a América desde 1765-1778.",
      "Cuestión 3: retablos de madera dorada, columnas salomónicas, santos protectores (Roque, Isidro, Rosario), talleres familiares como los Sunyer o los Pujol y encargo de cofradías.",
      "La sesión: visita con una ficha por papeles (quién lo paga, quién lo hace, qué cuenta, cómo se conserva). Grupos de cuatro de pueblos distintos y puesta en común en puzle.",
      "Atiende y evalúa: audio y poco texto para la dislexia; investigación en el archivo para altas capacidades. Producto: visita guiada para las familias, con rúbrica y diana de coevaluación."
    ],
    terminos: [["Enfiteusis", "cesión larga del uso de una tierra a cambio de un censo."], ["_Rabassa morta_", "contrato que dura lo que viven las cepas."], ["Zona escolar rural", "agrupación de escuelas pequeñas que comparten profesorado."]],
    error: "Escribir una programación entera. Se pide una sola sesión bien contada."
  },
  "ct-2021-2-historia": {
    pista: "Pasa de la bruja del cuento a la mujer procesada: ese es el aprendizaje.",
    pasos: [
      "Cuestión 1: leyenda negra es la imagen hostil y repetida de España desde el siglo XVI, que mezcla hechos y propaganda; _fake news_ es la noticia falsa difundida a propósito. Ejemplos: el _Malleus maleficarum_, los grabados de De Bry y los rumores de peste.",
      "Cuestión 2: escala pequeña con preguntas grandes, cruce de fuentes y crítica. Archivo parroquial y notarial, procesos señoriales, toponimia, memoria oral y edificios.",
      "Cuestión 3: a favor, cercanía, motivación y trabajo de historiador; en contra, localismo, anécdota y pocas fuentes accesibles.",
      "La sesión: «Juicio al juicio». Cada equipo recibe una fuente de un proceso de 1618-1622 y busca de qué se acusa, quién acusa y qué pasaba ese año (malas cosechas, granizo). En Cataluña ahorcaron más los tribunales locales que la Inquisición.",
      "Para el grupo difícil: roles claros, tarea corta y visible, y éxito pronto. Evalúa con una tabla de fiabilidad de fuentes y un cartel para la playa que corrija la leyenda."
    ],
    terminos: [["Microhistoria", "estudio de un caso pequeño para entender una época."], ["Bandolerismo", "violencia de cuadrillas ligadas a menudo a bandos nobiliarios."], ["Toponimia", "estudio de los nombres de lugar."]],
    error: "Quedarse en lo pintoresco y convertir la clase en una fiesta de brujas."
  },
  "ct-2021-3-historia": {
    pista: "Compara siempre lo mismo en cada epidemia: por dónde llegó, a quién mató más y a quién se culpó.",
    pasos: [
      "Cuestión 1: pandemia es una enfermedad que se extiende por muchos países. No indica gravedad. Distínguela de epidemia y endemia.",
      "Cuestión 2: peste de Justiniano (541), peste negra (1348), viruela en América (siglo XVI), cólera (siglo XIX), gripe de 1918, sida y covid. Rutas comerciales, ciudades y guerra; culpables inventados, salarios al alza, leyes sanitarias.",
      "Cuestión 3: parón de oferta y demanda, turismo cerrado, brecha digital y cuidados sobre las mujeres. Respuestas: ERTE, ingreso mínimo vital, fondos Next Generation y compra común de vacunas.",
      "La sesión: línea del tiempo mural con imágenes. Cada grupo base mezcla lenguas; tarjetas con pictogramas y traducción; cada alumno añade un caso de su país de origen.",
      "Evalúa: ficha de cambios y continuidades, y pregunta de salida. Cuida lo emocional: hubo duelos. No obligues a contar lo vivido."
    ],
    terminos: [["ERTE", "suspensión temporal de empleo con ayuda pública."], ["Brecha digital", "desigualdad en el acceso y uso de la tecnología."], ["Aula de acogida", "apoyo para aprender la lengua de la escuela."]],
    error: "Contar solo la historia de Europa en un aula con cinco nacionalidades."
  },
  "ct-2021-4-historia": {
    pista: "Pregunta primero quién no votaba. Ahí empieza la comparación.",
    pasos: [
      "Cuestión 1: gobierno del pueblo. En Atenas, directa: asamblea, consejo de los Quinientos, sorteo y pago por cargos; fuera, mujeres, esclavos y metecos. Hoy, representativa, con sufragio universal, constitución y derechos.",
      "Cuestión 2: monarquía, tiranía y oligarquía entre los griegos; dictadura, teocracia y totalitarismo en el mundo actual. Cita a Aristóteles.",
      "Cuestión 3: a favor, consulta rápida, transparencia y participación local (Decidim Barcelona); en contra, brecha digital, manipulación, secreto del voto y prisa.",
      "La sesión: asamblea en clase. Se reparte por sorteo quién vota; el resto protesta. Después, tabla de parecidos y diferencias y votación de una norma real.",
      "Apoya al alumno con TEA con guion visual y papel previsible; a la alumna, con el ostracismo como caso. Evalúa la tabla y el argumento, no la opinión."
    ],
    terminos: [["Meteco", "extranjero libre que vivía en Atenas."], ["Ostracismo", "destierro de diez años votado por la asamblea."], ["Sorteo", "forma ateniense de repartir la mayoría de los cargos."]],
    error: "Presentar Atenas como modelo perfecto o como un engaño."
  },
  "ct-2021-5-arte": {
    pista: "La salida ya está cerrada. A ti te piden lo que pasa antes, en el aula.",
    pasos: [
      "Cuestión 1: arquitectura del siglo XI hecha por maestros de tradición del norte de Italia. Puig i Cadafalch la llamó primer Románico.",
      "Cuestión 2: canteros itinerantes, el abad Oliba y los condes. Piedra pequeña, arquillos y bandas lombardas, bóveda de cañón y torres altas: Sant Vicenç de Cardona, Santa Maria de Ripoll y Sant Climent de Taüll (1123).",
      "Cuestión 3: ábside de Sant Climent: Cristo en mandorla, alfa y omega, tetramorfos y Lázaro. Dios juez y luz del mundo. Se ve en el MNAC; en la iglesia, una proyección. Explica por qué se arrancó en 1919-1923.",
      "La sesión: con fotos y planos, los equipos aprenden a reconocer cinco rasgos y escriben tres preguntas para llevar al valle. Maqueta de un arco con bloques.",
      "Para el TDAH, turnos cortos y material que se toca; para altas capacidades, el debate sobre dónde deben estar las pinturas. Evalúa el cuaderno de campo que se completará en la salida."
    ],
    terminos: [["Mandorla", "marco en forma de almendra que rodea a Cristo."], ["Tetramorfos", "símbolos de los cuatro evangelistas."], ["_Strappo_", "técnica para arrancar una pintura mural."]],
    error: "Contar la excursión en lugar de la clase que la prepara."
  },
  "ct-2021-6-historia": {
    pista: "Trabaja con datos y con leyes: es más difícil discutirlos que una consigna.",
    pasos: [
      "Cuestión 1: mismos derechos, deberes y oportunidades. En la escuela: LOE con la LOMLOE (2020), coeducación, planes de igualdad y lenguaje. Distingue igualdad y equidad.",
      "Cuestión 2: Olympe de Gouges (1791), Seneca Falls (1848), voto en Nueva Zelanda (1893) y España (1931), Convención de la ONU (1979), leyes españolas de 2004 y 2007 y movilización del 8 de marzo.",
      "Cuestión 3: presencia equilibrada, entre el 40 y el 60 %. Listas electorales, consejos de administración, brecha salarial y cuidados. Paridad no es lo mismo que igualdad.",
      "La sesión: cada equipo analiza un gráfico del INE y busca el derecho que falta; contraste con un anuncio o una canción. Normas de debate pactadas al empezar.",
      "Evalúa: infografía con fuente citada y un compromiso concreto del grupo. Si aparece un caso real, protocolo del centro y no debate en clase."
    ],
    terminos: [["Coeducación", "educación conjunta que evita estereotipos."], ["Brecha salarial", "diferencia media de salario entre hombres y mujeres."], ["Sufragismo", "movimiento por el voto de las mujeres."]],
    error: "Señalar a los alumnos varones en lugar de trabajar los estereotipos."
  },
  "ct-2024-a-historia": {
    pista: "Cada cuestión pide «brevemente». Guarda tiempo para la sesión.",
    pasos: [
      "Cuestión 1: máquinas que aprenden de datos. Compárala con la mecanización y la informática: productividad, empleos que cambian, sesgos, noticias falsas, energía. Reglamento europeo de 2024.",
      "Cuestión 2: Ucrania: independencia de 1991, Maidán y Crimea (2014), invasión de 2022, sanciones, gas y OTAN. Árabe-israelí: 1947-1948, 1967, Oslo (1993), Gaza desde el 7 de octubre de 2023. Expón los hechos y las posturas con equilibrio.",
      "Cuestión 3: menos Estado y mercado libre (Hayek, Milei); mercado con regulación e inversión pública; impuestos, sanidad y servicios (socialdemocracia). Añade decrecimiento y los ODS. Señala ventajas y críticas de cada una.",
      "La sesión: minicumbre. Cada equipo representa una postura con dos datos reales; quien escucha rellena una tabla y vota qué argumento estaba mejor probado.",
      "Atiende y evalúa: guion visual y papel fijo para el alumno con TEA, glosario con imágenes para los recién llegados. Rúbrica de argumentación y pregunta de salida."
    ],
    terminos: [["Multipolaridad", "reparto del poder mundial entre varias potencias."], ["Sesgo algorítmico", "error que perjudica a un grupo por los datos usados."], ["Socialdemocracia", "economía de mercado con impuestos y servicios públicos amplios."]],
    error: "Dar tu opinión sobre los conflictos en vez de enseñar a contrastar fuentes."
  },
  "ct-2024-b-geografia": {
    pista: "Compara los dos trazos del mapa: uno es el camino de Vasco da Gama.",
    pasos: [
      "Cuestión 1: ruta de la seda y especias; Vasco da Gama (1498), Manila y las compañías holandesa e inglesa; Suez (1869), vapor y contenedor (1956). De la pimienta y la porcelana a los microchips.",
      "Cuestión 2: guerra de Yemen desde 2014, hutíes apoyados por Irán, ataques a barcos desde noviembre de 2023 por la guerra de Gaza. Desvío por El Cabo: unos diez días más, fletes y seguros más caros.",
      "Cuestión 3: robo en el mar sin permiso de un Estado; el corsario sí lo tiene. Caribe y Berbería; abolición del corso en 1856; Somalia desde 2008, pesca ilegal y Estado roto, operación Atalanta.",
      "La sesión: cada equipo sigue un producto de casa y mide las dos rutas con hilo sobre el globo: días, coste y emisiones. Las familias de Ghana y Marruecos aportan puertos conocidos.",
      "Evalúa: mapa anotado y mensaje breve para la red internacional. Tarea por pasos para el TDAH; ruta del Ártico como reto para altas capacidades."
    ],
    terminos: [["Flete", "precio del transporte por mar."], ["Patente de corso", "permiso de un Estado para atacar barcos enemigos."], ["Estrecho estratégico", "paso angosto por el que circula mucho comercio."]],
    error: "Hacer del pirata un personaje simpático y olvidar por qué aparece."
  },
  "cn-2018-1-geografia": {
    pista: "No uses las tres redes. Elige una y que se note en todas las sesiones.",
    pasos: [
      "Sitúa: criterio de 1.º de ESO del currículo canario, competencias y pregunta guía: «¿por qué mi pueblo no tiene el mismo tiempo que el sur?».",
      "Elige red: GLOBE permite medir temperatura y lluvia cada día y comparar con otros países. El huerto da suelo y agua.",
      "Secuencia: del patio al planeta. Datos propios, climograma, perfil de la isla, mapamundi de relieve y zonas bioclimáticas.",
      "La salida: recorrido corto por un barranco con cultivos abandonados y urbanización. Medir, dibujar un corte y entrevistar a un agricultor, que acerca a las familias.",
      "Atiende y evalúa: papel de responsable de la estación para el alumno absentista, vocabulario ilustrado para el INTARSE y rúbrica del boletín del tiempo del centro."
    ],
    terminos: [["INTARSE", "alumnado de integración tardía en el sistema educativo español."], ["ECOPHE", "alumnado con especiales condiciones personales o historia escolar."], ["Zona rururbana", "espacio donde se mezclan campo y ciudad."]],
    error: "Hacer una lista de proyectos del centro sin usar ninguno."
  },
  "cn-2018-2-historia": {
    pista: "Un grupo con ocho nacionalidades sabe mucho de llegar a un sitio donde ya vive alguien.",
    pasos: [
      "Sitúa el contenido: población de origen bereber desde los primeros siglos de la era; conquista señorial (1402, Béthencourt) y realenga (Gran Canaria, 1483; La Palma, 1493; Tenerife, 1496).",
      "Sesiones 1 y 2: quiénes eran; cerámica, momias, grano y organización en bandos y menceyatos. Fuentes arqueológicas frente a crónicas.",
      "Sesiones 3 y 4: por qué llegan; conquista, enfermedades, esclavitud, reparto de tierras y agua, azúcar. Ensayo de América.",
      "Sesiones 5 y 6: visita al casco y exposición a dos voces, con cartelas en español e inglés. Cada equipo, una sala.",
      "Atiende: apoyo visual, subtítulos y lugar cerca para el alumno con discapacidad auditiva; tutoría entre iguales. Evalúa cartela, explicación oral y uso de dos fuentes opuestas."
    ],
    terminos: [["AICLE", "aprendizaje de una materia en lengua extranjera."], ["Mencey", "jefe de un territorio aborigen de Tenerife."], ["Conquista realenga", "la dirigida por la Corona."]],
    error: "Hablar de «guanches» en todas las islas: el nombre corresponde a Tenerife."
  },
  "cn-2018-3-geografia": {
    pista: "Cincuenta años antes de 2018 es 1968. Ya tienes el principio de la historia.",
    pasos: [
      "Reto: «¿Cómo era este barrio cuando abrió el instituto?». Contenidos de 4.º: desarrollismo, turismo, emigración, Transición, autonomía y globalización.",
      "Fases: lanzamiento con una foto antigua, formación de equipos entre los tres grupos, preguntas, investigación, borrador, crítica, producto y presentación.",
      "Fuentes: archivo del centro, fotos aéreas de GRAFCAN, censos, prensa y entrevistas a antiguos alumnos y abuelos.",
      "Producto: mapa digital con audios, fotos y textos en español e inglés, y panel con códigos QR en la fiesta. Un trabajo que se pueda hacer con un móvil y en horario escolar.",
      "Atiende y evalúa: calendario visible, papeles elegidos, audio en vez de texto y pareja lingüística. Rúbrica por fases, diario de equipo y coevaluación. El producto público ayuda contra el absentismo."
    ],
    terminos: [["Aprendizaje basado en proyectos", "el que parte de un reto y acaba en un producto real."], ["Historia oral", "la que usa entrevistas como fuente."], ["Codocencia", "dos docentes que trabajan juntos en un grupo."]],
    error: "Dejar el producto para la última semana."
  },
  "pv-2025-geografia": {
    pista: "Ningún río llena esa hondonada. ¿Quién la excavó?",
    pasos: [
      "Clasifica: fotografía panorámica de un paisaje transformado, en los montes de Triano.",
      "Describe: lagunas encajadas, taludes escalonados, prados, un pueblo y, al fondo, las montañas.",
      "Explica el origen: minas de hierro a cielo abierto en la segunda mitad del siglo XIX. El mineral, pobre en fósforo, servía para el convertidor Bessemer y salía hacia Gran Bretaña. Al parar las bombas, los huecos se llenaron de agua.",
      "Relaciona: inmigración, barracones, huelga de 1890, Altos Hornos y ría de Bilbao. Aquí nace parte del movimiento obrero vasco.",
      "Cierra: cierre de las minas en el siglo XX, parque de esculturas de Meatzaldea Goikoa y uso de ocio. Plantea si es un paisaje restaurado o solo cubierto de verde."
    ],
    terminos: [["Cielo abierto", "extracción desde la superficie, sin galerías."], ["Paisaje cultural", "el que resulta del trabajo humano sobre el medio."], ["Convertidor Bessemer", "horno que hace acero barato a partir de arrabio."]],
    error: "Explicarlas como lagunas glaciares."
  },
  "pv-2025-arte": {
    pista: "El nombre del lugar significa, según la leyenda, «¿tú en el espino?». Mira las torres.",
    pasos: [
      "Identifica: arquitectura religiosa española de posguerra. Proyecto ganador de Sáenz de Oiza y Laorga en 1950.",
      "Describe: tres torres de piedra labrada en punta de diamante, fachada lisa y hundida, friso con catorce apóstoles y una Piedad en lo alto.",
      "Analiza: volúmenes claros, texturas ásperas, hormigón y piedra. Una basílica tradicional con lenguaje moderno.",
      "Interpreta: es una obra colectiva. Oteiza vacía las figuras; Chillida hace las puertas de hierro; Lucio Muñoz, el ábside; Basterretxea, la cripta.",
      "Cuenta la polémica: la Iglesia paró las esculturas en 1955 y los apóstoles esperaron en la cuneta hasta 1969. Relaciona con Ronchamp y con el Concilio Vaticano II."
    ],
    terminos: [["Punta de diamante", "sillar tallado en forma de pirámide."], ["Integración de las artes", "arquitectura, escultura y pintura pensadas juntas."], ["Escuela vasca", "grupo de artistas en torno a Oteiza en los años sesenta."]],
    error: "Atribuirlo solo al arquitecto, o solo a Oteiza."
  },
  "pv-2025-historia": {
    pista: "Los aliados venían a liberar la ciudad. Lo que pasó después explica por qué se escribió la novela.",
    pasos: [
      "Clasifica: texto literario, de novela histórica. No es una fuente de la época; sirve para ver cómo se recuerda el pasado.",
      "Localiza: San Sebastián, río Urumea, verano de 1813. Dentro, guarnición francesa; fuera, británicos y portugueses.",
      "Contextualiza: final de la guerra de la Independencia. Derrota de José I en Vitoria en junio; Wellington necesita la plaza antes de entrar en Francia.",
      "Explica el desenlace: asalto del 31 de agosto de 1813. Los propios aliados saquean e incendian la ciudad. Queda en pie poco más que una calle, hoy 31 de Agosto.",
      "Cierra: reconstrucción neoclásica, memoria local y debate sobre quién dio la orden. Valora lo que aporta la ficción, la vida de los vecinos, y sus límites."
    ],
    terminos: [["Brecha", "abertura en la muralla hecha por la artillería."], ["Glacis o escarpe", "pendientes que protegen una fortaleza."], ["Novela histórica", "ficción situada en un pasado documentado."]],
    error: "Tratar la novela como si fuera un testimonio de 1813."
  },
  "ri-2025-historia": {
    pista: "Fíjate en la fórmula que cierra cada punto: nadie la escribiría en un sermón.",
    pasos: [
      "Clasifica: decreto dogmático, fuente primaria de carácter religioso y jurídico. Lo aprueba una asamblea de obispos presidida por tres legados del papa.",
      "Resume: el preámbulo dice que hay errores nuevos; el primer canon afirma que Adán perdió la gracia; el segundo, que esa culpa pasa a todos sus descendientes.",
      "Identifica al rival: Lutero cree que el pecado original corrompe del todo al ser humano y que solo salva la fe. Otros lo rebajaban a un mal ejemplo. Trento busca un punto medio: el bautismo lo borra, y la voluntad queda débil, pero libre.",
      "Contextualiza: convocatoria de Paulo III, apertura en diciembre de 1545, presión de Carlos V para pacificar Alemania y guerra de Esmalcalda en 1546.",
      "Cierra: tres etapas hasta 1563; siete sacramentos, seminarios, obispos residentes, catecismo. Discute los nombres: ¿Contrarreforma o Reforma católica? Jedin propuso usar los dos."
    ],
    terminos: [["Anatema", "condena que aparta de la Iglesia."], ["Canon", "cada norma breve de un concilio."], ["Legado", "enviado que representa al papa."]],
    error: "Explicar solo la doctrina y olvidar a Lutero, que es a quien se responde."
  },
  "ri-2025-geografia": {
    pista: "Los dos dibujos cuentan el mismo dato. Pregúntate qué mide la superficie en cada uno.",
    pasos: [
      "Clasifica: arriba, mapa de coropletas por condados; debajo, cartograma o anamorfosis, que cambia el tamaño de cada lugar según su población.",
      "Lee el color: rojo, victoria republicana; azul, demócrata. Cuanto más intenso, mayor porcentaje.",
      "Compara: el primero parece casi todo rojo porque el interior es extenso y está poco poblado. En el segundo crecen Nueva York, Los Ángeles, Chicago o Miami, y los colores se equilibran.",
      "Explica: el voto sigue la división entre ciudad y campo, con matices de renta, estudios, origen y religión. Señala los suburbios y los estados decisivos.",
      "Relaciona: el presidente se elige por votos electorales, 538 en total, y casi todos los estados los dan enteros al ganador. En 2024 Trump ganó 312 a 226, con una diferencia de punto y medio en votos."
    ],
    terminos: [["Cartograma", "mapa deformado en proporción a un dato."], ["Condado", "división administrativa menor que el estado."], ["Colegio Electoral", "los 538 compromisarios que eligen al presidente."]],
    error: "Decir que el mapa de abajo está mal hecho, o deducir del de arriba una victoria aplastante."
  },
  "ri-2025-arte": {
    pista: "El tema es idéntico. Mira qué hace cada uno con la luz y con la línea.",
    pasos: [
      "Identifica: Rubens, recién llegado de Italia, en el Amberes católico; Gauguin, en Pont-Aven, Bretaña.",
      "Analiza el primero: cuerpo atlético, luz lateral, fondo oscuro, diagonal de los brazos y mirada al cielo. Ecos de Miguel Ángel, Tiziano y Caravaggio.",
      "Analiza el segundo: colores planos sin sombra, contorno oscuro, cruz cortada por el marco y campesinas que rezan. Es el cloisonismo, que recuerda a los esmaltes y vidrieras.",
      "Interpreta: Rubens busca conmover al fiel, como pide Trento. Gauguin pinta la visión de unas mujeres; se inspira en una talla de la capilla de Trémalo.",
      "Compara: ilusión de volumen frente a superficie; un encargo devoto frente a una búsqueda personal. De aquí salen el simbolismo, los nabis y el fauvismo."
    ],
    terminos: [["Cloisonismo", "pintura de colores planos cercados por una línea oscura."], ["Sintetismo", "simplificar forma y color para expresar una idea."], ["Primitivismo", "buscar modelos fuera de la tradición académica."]],
    error: "Hacer dos comentarios seguidos sin compararlos."
  },
  "ce-2025-historia-1": {
    pista: "Son dos autores. Busca en qué se contradicen: uno nombra una ciudad y el otro dice que se calló sobre lo demás.",
    pasos: [
      "Clasifica: dos fuentes historiográficas favorables a Roma. Polibio escribe en griego en el siglo II a. C.; Livio, en latín, en época de Augusto.",
      "Resume: Asdrúbal, yerno de Amílcar y fundador de Cartagena, acepta no cruzar el Ebro en armas. Livio añade la libertad de Sagunto.",
      "Explica las causas: tras perder la primera guerra púnica (241 a. C.), Cartago se rehace con la plata y los soldados de Hispania. Roma teme a los galos y quiere ganar tiempo.",
      "Plantea el debate: Sagunto está al sur del Ebro. ¿Tenía Roma un acuerdo aparte? ¿Inventó Livio la cláusula para culpar a Aníbal? Algunos historiadores han llegado a proponer otro río, como el Júcar.",
      "Cierra: Aníbal toma Sagunto en 219 a. C.; segunda guerra púnica (218-201 a. C.); desembarco en Ampurias y comienzo de la conquista romana."
    ],
    terminos: [["Bárcidas", "familia de Amílcar, Asdrúbal y Aníbal."], ["_Casus belli_", "hecho que justifica una guerra."], ["Analística", "historia romana contada año a año."]],
    error: "Dar la versión de Livio por segura sin contrastarla con la de Polibio."
  },
  "ce-2025-historia-2": {
    pista: "El autor es un obispo galo que nunca estuvo allí. ¿A quién presenta como víctima?",
    pasos: [
      "Clasifica: texto narrativo de un obispo católico del reino franco, contemporáneo de los hechos. Ingunda era una princesa franca.",
      "Resume: conversión de Hermenegildo, ruptura con su padre, alianza con Bizancio, soborno de Leovigildo y derrota.",
      "Contextualiza: Leovigildo (568-586) unifica el territorio y refuerza la corona. Asocia a sus hijos al trono en 573. El sur está en parte en manos bizantinas desde 552.",
      "Matiza: fue un conflicto político además de religioso. Juan de Bíclaro, católico y godo, lo llama tirano, es decir, usurpador. Hermenegildo se rebeló en 579 y cayó en 584; murió en 585.",
      "Cierra: Recaredo se convierte al catolicismo y el III Concilio de Toledo (589) lo hace oficial. El silencio sobre Hermenegildo duró siglos, hasta su canonización en 1585, con Felipe II."
    ],
    terminos: [["Arrianismo", "doctrina cristiana que niega que el Hijo sea igual al Padre."], ["Tirano", "en la época, el que se alza contra el rey legítimo."], ["Sueldo", "moneda de oro; en latín, _solidus_."]],
    error: "Contarlo solo como la historia de un mártir."
  },
  "ce-2025-arte-1": {
    pista: "La fuente es un sarcófago antiguo. Y cuidado: la mujer desnuda no es la menos noble.",
    pasos: [
      "Identifica: óleo sobre lienzo del joven Tiziano, aún cerca de Giorgione. Encargo ligado a la boda del veneciano Niccolò Aurelio con Laura Bagarotto, en 1514.",
      "Describe: dos mujeres de rostro parecido, Cupido en el centro, sarcófago con relieves y paisaje partido: fortaleza a la izquierda, lago e iglesia a la derecha.",
      "Analiza: el color construye la forma; luz cálida, pincelada suelta, formato apaisado y equilibrio entre vestido y desnudo, rojo y blanco.",
      "Interpreta: el título es posterior. Panofsky vio las dos Venus del neoplatonismo: la celeste, desnuda, y la terrenal, vestida. Otros leen un cuadro de bodas en el que Venus aconseja a la novia.",
      "Relaciona: _Concierto campestre_, la _Venus dormida_ y la posterior _Venus de Urbino_. Influye en Rubens y Velázquez."
    ],
    terminos: [["Neoplatonismo", "filosofía que ve en la belleza un camino hacia lo divino."], ["Tonalismo", "unificar el cuadro con una luz y un color dominantes."], ["Colorido", "en Venecia, construir con el color antes que con el dibujo."]],
    error: "Llamar «amor profano» a la figura desnuda porque va desnuda."
  },
  "ce-2025-arte-2": {
    pista: "No busques a quién representa. Busca qué le hace el aire.",
    pasos: [
      "Identifica: escultura futurista. Boccioni la modeló en yeso en 1913; los bronces se fundieron después de su muerte, en 1916.",
      "Describe: figura que avanza, sin brazos y con la cara borrada, sobre dos bloques que la frenan.",
      "Analiza: planos curvos, huecos y aristas que prolongan el músculo en el espacio; superficie pulida que refleja la luz. Está hecha para rodearla.",
      "Interpreta: representa la continuidad del movimiento, no un instante. Es el hombre nuevo de la máquina y la velocidad que pedían Marinetti y sus manifiestos.",
      "Relaciona: cubismo, Rodin, cronofotografía de Marey y, pese a su desprecio por los museos, la _Victoria de Samotracia_. Señala el lado nacionalista y belicista del futurismo. Aparece en la moneda italiana de 20 céntimos."
    ],
    terminos: [["Líneas de fuerza", "las que prolongan un cuerpo en movimiento."], ["Compenetración", "fusión de la figura con el espacio que la rodea."], ["Cronofotografía", "serie de fotos de un movimiento."]],
    error: "Decir que es cubista sin más. El cubismo descompone; aquí importa la velocidad."
  },
  "ce-2025-geografia-1": {
    pista: "Dos letras en los extremos, S y N, explican casi todo.",
    pasos: [
      "Clasifica: cliserie, perfil con los pisos de vegetación de dos vertientes.",
      "Describe: en la solana, encinar hasta la cumbre; en la umbría, encinar con quejigo abajo y pinsapar arriba.",
      "Explica: la orientación cambia la luz y la humedad. Las nubes del Atlántico chocan con la primera gran sierra y dejan más de 2 000 mm al año, lo que sorprende en el sur.",
      "Añade el suelo: caliza, con karst; el agua se filtra, y en la solana la sequía se nota más.",
      "Cierra: el pinsapo es un abeto relicto de épocas frías. Lo protegen el parque natural de Grazalema y, en Málaga, el parque nacional de la Sierra de las Nieves. Amenazas: fuego, calentamiento y hongos."
    ],
    terminos: [["Solana y umbría", "la ladera con más sol y la que queda en sombra."], ["Relicto", "resto de una vegetación antes más extendida."], ["Lluvia orográfica", "la que cae cuando el relieve obliga al aire a subir."]],
    error: "Explicarla solo por la altitud. Las dos laderas tienen la misma."
  },
  "ce-2025-geografia-2": {
    pista: "Hay dos ingredientes: aire muy frío que ya estaba y una borrasca templada que llega desde Canarias.",
    pasos: [
      "Clasifica: mapa de análisis en superficie, con isobaras cada 4 hPa y frentes. Fecha: 8 de enero de 2021.",
      "Describe: anticiclón al noroeste, borrasca profunda al suroeste de la península, frentes que entran por el sur.",
      "Explica: el anticiclón había traído aire ártico. La borrasca empuja aire húmedo y templado, que sube por encima del frío: nieva a cotas muy bajas.",
      "Deduce el tiempo: lluvia fuerte en el sur y nieve en el centro y el este. En Madrid se acumuló cerca de medio metro. Después, el anticiclón dejó la ola de frío, con mínimas de −25 °C en zonas de Teruel y Guadalajara.",
      "Cierra: el mapa de superficie no basta; pide el de 500 hPa. Comenta los efectos en transporte, agricultura y arbolado, y los avisos de AEMET. Un episodio aislado no niega el calentamiento."
    ],
    terminos: [["Isobara", "línea que une puntos con la misma presión."], ["Frente cálido", "límite en el que el aire templado sube sobre el frío."], ["Borrasca con nombre", "la que puede causar daños; los servicios europeos la bautizan."]],
    error: "Atribuir toda la nieve a la borrasca y olvidar el aire frío previo."
  },
  "ml-2025-a-arte": {
    pista: "El gesto casi no cambia. Lo que cambia es para qué sirve el animal.",
    pasos: [
      "Sitúa las tres: Grecia arcaica, Roma paleocristiana y Sevilla barroca.",
      "_Moscóforo_: ofrenda en la Acrópolis. Un hombre lleva un ternero al sacrificio en honor de Atenea. Rigidez, sonrisa arcaica y piernas unidas al animal en una equis.",
      "Catacumba: el pastor salva a la oveja. Se toma la figura pagana del que lleva un cordero y se le da el sentido del Evangelio de Juan y de la parábola de la oveja perdida. Dibujo rápido y simbólico.",
      "Murillo: Jesús es un niño y ya no carga con el animal, sino que lo acompaña. Devoción cercana, luz suave y piedad de la Contrarreforma.",
      "Concluye con el hilo: de ofrecer el animal a cuidarlo; del rito, al símbolo, y de él, al sentimiento. Separa iconografía, que describe, e iconología, que interpreta. Cita a Panofsky."
    ],
    terminos: [["Crióforo", "figura que lleva un carnero a hombros."], ["Iconografía", "identifica temas y símbolos."], ["Iconología", "explica qué significaban en su época."]],
    error: "Llamar «buen pastor» al _Moscóforo_: lleva un ternero al sacrificio."
  },
  "ml-2025-b-arte": {
    pista: "No te dan el hilo conductor: tienes que ponerlo tú. Mira quién protagoniza las tres.",
    pasos: [
      "Propón un hilo: lo femenino como fuerza, sea fertilidad, triunfo o madre. Otro posible: la relación de la escultura con el espacio.",
      "Venus de Laussel: relieve en un bloque de un abrigo de la Dordoña, con restos de ocre y un cuerno con trece marcas. Su sentido se discute: fertilidad, rito o calendario.",
      "Victoria: Niké que se posa en la proa de un barco. Paño mojado, viento y giro. Exvoto helenístico en un santuario de Samotracia.",
      "_Maman_: araña de nueve metros con huevos de mármol. Bourgeois recuerda a su madre, tejedora: protege y a la vez asusta. Arte ligado a la biografía.",
      "Compara: del relieve al bulto y al espacio que se atraviesa; de una función ritual a una íntima; de autor desconocido a mujer artista reconocida tarde. Evita leer la prehistoria con ideas de hoy."
    ],
    terminos: [["Paño mojado", "tela tallada que se pega al cuerpo."], ["Exvoto", "ofrenda por un favor recibido."], ["Arte confesional", "el que nace de la experiencia íntima del artista."]],
    error: "Forzar una evolución directa de una obra a la siguiente."
  },
  "ml-2025-a-historia": {
    pista: "Mira la fecha y cuenta los reinos. Después pregúntate cuántos quedarán en treinta años.",
    pasos: [
      "Clasifica: mapa histórico político, fuente secundaria. Localiza el norte cristiano y el sur dividido.",
      "Explica el origen: guerra civil o fitna desde 1009 y fin del califato en 1031. Las familias locales se quedan con el poder.",
      "Agrupa: taifas andalusíes, como Sevilla, Zaragoza, Toledo o Badajoz; bereberes, como Granada; y eslavas, como Denia o Almería.",
      "Comenta la evolución: las grandes absorben a las pequeñas. Pagan parias a los cristianos, lo que las debilita. Hay gran vida cultural: poesía, ciencia, la Aljafería.",
      "Cierra: Alfonso VI toma Toledo en 1085; los reyes de taifas llaman a los almorávides, que vencen en Sagrajas (1086) y las someten. Habrá otras taifas en los siglos XII y XIII. Debate: crisis política no significa decadencia."
    ],
    terminos: [["Taifa", "en árabe, bando o grupo; cada reino salido del califato."], ["Parias", "tributo pagado a un rey a cambio de paz."], ["Fitna", "guerra civil entre musulmanes."]],
    error: "Describir las fronteras como fijas."
  },
  "ml-2025-b-historia": {
    pista: "El autor critica a España, pero lo que de verdad le preocupa es qué hacer al día siguiente.",
    pasos: [
      "Clasifica: discurso político ante el congreso que debe dar una constitución a Venezuela. Autor: militar y político criollo.",
      "Resume: América no aprendió a gobernarse; un pueblo ignorante es fácil de dominar; la salida es una república con soberanía popular y división de poderes.",
      "Contextualiza: crisis de 1808, juntas de 1810, fracaso de las dos primeras repúblicas, _Carta de Jamaica_ (1815) y guerra aún abierta. Ese año vence en Boyacá.",
      "Relaciona ideas: Montesquieu, Rousseau, Estados Unidos y Gran Bretaña. Propone también senado hereditario y un poder moral: su república es prudente y elitista.",
      "Cierra: Gran Colombia (1819-1831), Carabobo (1821), Ayacucho (1824) y fragmentación. Debate: ¿revolución o guerra civil entre americanos? La esclavitud no se abolió en Venezuela hasta 1854."
    ],
    terminos: [["Criollo", "descendiente de españoles nacido en América."], ["Tiranía activa", "para Bolívar, la parte del poder que los americanos ni siquiera ejercían."], ["Soberanía popular", "el poder reside en el pueblo."]],
    error: "Presentarlo como un demócrata actual. Limita el voto y teme la anarquía."
  },
  "ml-2025-a-geografia": {
    pista: "Los tocones y el suelo negro no son de un incendio casual.",
    pasos: [
      "Clasifica: fotografía a ras de suelo de un paisaje agrario. Primer plano quemado, bosque al fondo.",
      "Describe: tocones, ramas secas, ceniza, humo y ninguna cerca ni máquina.",
      "Explica el sistema: se corta el bosque en la estación seca, se quema, y la ceniza abona. Se siembra con palo cavador. A los dos o tres años baja el rendimiento y se abre otro claro; el suelo descansa muchos años.",
      "Localiza: zonas tropicales de África, la Amazonia y el sudeste asiático. Cultivos de mandioca, mijo, ñame o arroz de montaña, sobre todo para el consumo propio.",
      "Valora: con poca población y barbecho largo, el bosque se recupera. Si el barbecho se acorta, hay erosión y pérdida de selva. No confundas esta práctica con la quema masiva para pastos, soja o palma."
    ],
    terminos: [["Roza", "corte y quema de la vegetación para cultivar."], ["Barbecho", "tiempo en que la tierra descansa."], ["Lateritización", "endurecimiento del suelo tropical al perder el bosque."]],
    error: "Culpar a esta agricultura de toda la deforestación."
  },
  "ml-2025-b-geografia": {
    pista: "Separa tres plazos: lo que ya pasa, lo que pasará en este siglo y lo que tardará milenios.",
    pasos: [
      "Clasifica: artículo de divulgación en una revista municipal. Usa datos de la ONU y de una organización científica.",
      "Resume: el mar sube sin remedio, pero cuánto y cuándo depende de las emisiones. La costa catalana ya lo nota.",
      "Explica las causas: el agua se dilata al calentarse y se funden los glaciares y los mantos de Groenlandia y la Antártida. El hielo que ya flota apenas cuenta.",
      "Actualiza y mide: el texto habla de 3 mm al año; hoy el ritmo supera los 4. El litoral sufre además por los embalses, que retienen arena, por los puertos y por las casas levantadas sobre las dunas. El delta del Ebro también se hunde.",
      "Propón: reducir emisiones y adaptarse. Compara diques, aporte de arena y retirada planificada. Menciona la Ley de Costas, el Acuerdo de París y a quién le toca pagar."
    ],
    terminos: [["Dilatación térmica", "aumento de volumen del agua al calentarse."], ["Subsidencia", "hundimiento del terreno."], ["Adaptación", "cambios para vivir con un riesgo que ya no se evita."]],
    error: "Mezclar los metros de dentro de dos mil años con lo previsto para 2100."
  },
  "ri-2023-historia": {
    pista: "Lo normal era culpar a los que se iban. ¿A quién señala él?",
    pasos: [
      "Clasifica: discurso institucional por radio y televisión, fuente primaria. El autor es dramaturgo, disidente y presidente desde hacía tres días.",
      "Resume: la herencia del régimen no es solo económica, sino moral. La responsabilidad es común.",
      "Contextualiza: Primavera de Praga aplastada (1968), «normalización», Carta 77, Gorbachov, caída del Muro y manifestación del 17 de noviembre de 1989.",
      "Relaciona: su ensayo _El poder de los sin poder_ (1978) y el «vivir en la verdad». Compara con Polonia, Hungría y la violencia de Rumanía.",
      "Cierra: elecciones de 1990, reformas de mercado, separación pacífica de checos y eslovacos en 1993 y entrada en la OTAN (1999) y la Unión Europea (2004)."
    ],
    terminos: [["Revolución de Terciopelo", "fin pacífico del régimen comunista checoslovaco en 1989."], ["Carta 77", "manifiesto de disidentes por los derechos humanos."], ["Normalización", "endurecimiento político tras la invasión de 1968."]],
    error: "Resumirlo como un ataque a los comunistas."
  },
  "ri-2023-geografia": {
    pista: "Los dientes de la línea apuntan hacia el bloque que se ha movido por encima.",
    pasos: [
      "Clasifica: mapa geológico. El color indica la edad y el tipo de roca; los signos, fallas, pliegues y buzamientos. Fuente: IGME.",
      "Distingue: rocas mesozoicas al sur, plegadas; conglomerados, areniscas, arcillas y yesos del Cenozoico al norte; terrazas y llanura de inundación recientes.",
      "Explica el origen: cuenca de Cameros llena de sedimentos del Jurásico y Cretácico; la compresión alpina la levanta y la empuja unos 25 kilómetros hacia el norte.",
      "Sigue la evolución: la sierra se erosiona y rellena la depresión, cerrada al mar hasta que el Ebro sale al Mediterráneo; después, terrazas y glacis.",
      "Relaciona y propón: viñedo en terrazas y glacis, huerta en la vega, ganado y despoblación en la sierra, huellas de dinosaurio y aguas termales de Arnedillo. Riesgos: inundación y ladera. Medidas: respetar la llanura de inundación y proteger el geoparque y sus yacimientos."
    ],
    terminos: [["Cabalgamiento", "falla de compresión en la que un bloque monta sobre otro."], ["Buzamiento", "inclinación de un estrato."], ["Glacis", "rampa suave al pie de una sierra."]],
    error: "Leer los colores como si fueran alturas."
  },
  "ri-2023-arte": {
    pista: "Mira los tacones: llevan los adornos de papel que se ponen a un asado.",
    pasos: [
      "Identifica: objeto surrealista. Artista suiza nacida en Alemania, de 23 años, cercana a Giacometti, Man Ray y Breton.",
      "Describe: zapatos blancos atados boca arriba, bandeja de plata y papel de cocina. Objetos comunes, sin función.",
      "Interpreta: el calzado se vuelve pollo; el cuerpo femenino, comida servida y atada. Infancia, deseo y crítica al papel de la mujer.",
      "Relaciona: _Desayuno con piel_, del mismo año; el _ready-made_ de Duchamp, con la diferencia de que aquí se busca un sentido; el fetichismo en Dalí.",
      "Contextualiza: exposición de objetos surrealistas de 1936. Tras años de crisis vuelve en los sesenta y rechaza que la clasifiquen como arte femenino. Influye en el arte feminista y el pop."
    ],
    terminos: [["Objeto surrealista", "unión inesperada de cosas comunes."], ["_Ready-made_", "objeto fabricado que se presenta como arte."], ["Fetichismo", "atracción o valor simbólico puesto en un objeto."]],
    error: "Describirlo como una broma y no analizar los materiales."
  },
  "an-2004-1-arte": {
    pista: "No busques parecidos: los cuatro tienen casi la misma cara.",
    pasos: [
      "Identifica: escultura tardorromana en pórfido, piedra reservada al emperador. Vino de Constantinopla tras el saqueo de 1204.",
      "Analiza: cuerpos cúbicos, proporción corta, frontalidad, ojos grandes y pliegues como rayas.",
      "Interpreta: importa el cargo y no la persona. El abrazo es la concordia; la mano en la espada, la fuerza.",
      "Contextualiza: crisis del siglo III y reforma de Diocleciano en 293, con dos augustos y dos césares.",
      "Relaciona: del retrato realista romano al gusto simbólico; arco de Constantino, coloso de Constantino y arte bizantino."
    ],
    terminos: [["Tetrarquía", "gobierno de cuatro emperadores."], ["Pórfido", "piedra roja muy dura, símbolo imperial."], ["Antigüedad tardía", "etapa entre el mundo clásico y el medieval."]],
    error: "Llamarla torpe. Es un cambio de lenguaje, no de habilidad."
  },
  "an-2004-2-arte": {
    pista: "Dibuja dos triángulos opuestos y verás aparecer una estrella.",
    pasos: [
      "Identifica: Barroco romano, capilla de la universidad papal, al fondo de un patio anterior de Giacomo della Porta.",
      "Analiza la planta: dos triángulos equiláteros que forman una estrella de seis puntas, con ábsides semicirculares y puntas cortadas. Muros que avanzan y se retiran.",
      "Explica el espacio: la cúpula sigue la misma planta y la lleva hasta la linterna sin tambor visible dentro; fuera, remate en espiral.",
      "Interpreta: Salomón, sabiduría y Trinidad; abejas de los Barberini. Son lecturas, no certezas.",
      "Compara: Sant’Andrea al Quirinale de Bernini, oval y rica en mármoles; aquí, blanco y geometría. Influencia en Guarini y Centroeuropa."
    ],
    terminos: [["Planta centralizada", "la que se organiza alrededor de un punto."], ["Linterna", "cuerpo con ventanas sobre la cúpula."], ["Entablamento", "parte horizontal que apoya en las columnas."]],
    error: "Confundirla con San Carlo alle Quattro Fontane, del mismo autor."
  },
  "an-2004-3-arte": {
    pista: "El cuadro era más grande. Lo que falta también cuenta.",
    pasos: [
      "Identifica: Manet, etapa española. Es el trozo de una _Escena de corrida_ del Salón de 1864, que él mismo cortó tras las burlas.",
      "Analiza: escorzo diagonal, fondo liso, negros intensos, rosa del capote y luz frontal que aplana.",
      "Señala la modernidad: ni historia ni moral. La muerte se pinta fría, como un bodegón.",
      "Relaciona: Velázquez, a quien admira, y un _Soldado muerto_ que se le atribuía entonces; gusto por lo español en el París del Segundo Imperio.",
      "Sitúa: puente entre realismo e impresionismo, tras _Olympia_ y _El almuerzo sobre la hierba_, ambos de 1863."
    ],
    terminos: [["Escorzo", "figura colocada en profundidad hacia el espectador."], ["Salón", "exposición oficial de París."], ["Hispanismo", "interés por la cultura española."]],
    error: "Llamarlo impresionista sin matizar."
  },
  "an-2006-1-arte": {
    pista: "La frase se atribuye al propio retratado. ¿Qué vio en su cara?",
    pasos: [
      "Identifica: segundo viaje a Italia, óleo sobre lienzo. En el papel lleva la firma y el cargo del pintor.",
      "Analiza: rojo sobre rojo, blanco del roquete a pinceladas sueltas, tres cuartos y mirada de lado.",
      "Interpreta: poder y carácter. No adula ni acusa.",
      "Contextualiza: Roma del Barroco, comprador de obras para Felipe IV y deseo de honores: ingreso en la Orden de Santiago en 1659. Antes pintó a Juan de Pareja.",
      "Relaciona: Rafael (_Julio II_) y Tiziano (_Pablo III_); Francis Bacon lo convirtió en grito en el siglo XX."
    ],
    terminos: [["Pincelada suelta", "la que se ve y se une a distancia."], ["Retrato psicológico", "el que muestra el carácter."], ["Roquete", "prenda blanca de encaje de los prelados."]],
    error: "Quedarse en la cita y no describir la técnica."
  },
  "an-2006-2-arte": {
    pista: "Fíjate en lo que no tiene a los lados.",
    pasos: [
      "Identifica: jónico, mármol pentélico, atribuido a Calícrates.",
      "Analiza: anfipróstilo y tetrástilo, columnas de una pieza, arquitrabe de tres bandas y friso corrido.",
      "Explica el sitio: sobre un bastión junto a los Propileos. El tamaño se adapta a una terraza estrecha.",
      "Contextualiza: guerra del Peloponeso. Niké es la victoria que Atenas pide; el friso muestra luchas contra persas y griegos.",
      "Relaciona: Partenón y Erecteion; relieves del antepecho, como la Niké que se ata la sandalia, y los paños mojados. Ha sido desmontado y rehecho varias veces."
    ],
    terminos: [["Anfipróstilo", "con columnas en los dos frentes y no a los lados."], ["Tetrástilo", "de cuatro columnas en la fachada."], ["Paños mojados", "telas que se pegan al cuerpo en la escultura."]],
    error: "Llamarla Niké Áptera como si fuera otro templo."
  },
  "as-2006-1-geografia": {
    pista: "Traza una raya en 2,1. ¿Cuándo la cruza cada país?",
    pasos: [
      "Clasifica: gráfico de líneas, comparado. Unidad: hijos por mujer, no nacimientos por mil.",
      "Describe: todos bajan. Suecia y Francia caen antes y se recuperan en parte; Italia y España lo hacen después de 1975 y llegan a mínimos cercanos a 1,2.",
      "Explica: anticonceptivos, trabajo de las mujeres, más estudios, matrimonio y maternidad tardíos. En España, además, fin de la dictadura y crisis de 1973.",
      "Compara modelos: ayudas, guarderías y permisos en Suecia y Francia; en el sur, familia como único apoyo y paro juvenil.",
      "Consecuencias y medidas: envejecimiento, inmigración, pensiones. Conciliación, vivienda y empleo estable. Completa con el dato actual del INE."
    ],
    terminos: [["Nivel de reemplazo", "2,1 hijos por mujer."], ["Índice sintético de fecundidad", "hijos que tendría una mujer con las tasas de un año."], ["Segunda transición demográfica", "etapa de fecundidad baja y nuevas familias."]],
    error: "Decir «natalidad» cuando el gráfico mide fecundidad."
  },
  "as-2006-1-arte": {
    pista: "El original era de bronce. ¿Qué piezas sobran en el mármol?",
    pasos: [
      "Identifica: clasicismo pleno. Atleta que se ciñe la cinta del vencedor. Copia de un bronce perdido.",
      "Analiza: contraposto, cabeza de siete módulos, equilibrio de miembros tensos y sueltos; más gracia que en el Doríforo.",
      "Explica el canon: Policleto escribió un tratado sobre la proporción entre las partes.",
      "Señala la copia: tronco y apoyos que el bronce no necesitaba.",
      "Relaciona: ideal de cuerpo y virtud, juegos y polis; Fidias, y la curva de Praxíteles en el siglo IV. Copias halladas en Delos y Vaison."
    ],
    terminos: [["Canon", "regla de proporciones."], ["Contraposto", "peso del cuerpo sobre una pierna."], ["Módulo", "medida que se repite."]],
    error: "Tratar la copia romana como el original griego."
  },
  "as-2006-2-arte": {
    pista: "El cuadro tiene un abuelo de 1814 y un padre de 1937.",
    pasos: [
      "Identifica: óleo sobre contrachapado, casi en grises y verdes. Picasso militaba en el Partido Comunista francés desde 1944.",
      "Analiza: dos bandos, vacío en medio y un camino al fondo; soldados mecánicos frente a mujeres embarazadas y niños.",
      "Interpreta: denuncia de la guerra contra civiles. No hay banderas: el título da el lugar.",
      "Contextualiza: guerra de Corea desde 1950 y Guerra Fría. No gustó a los comunistas, por poco clara, ni en Estados Unidos.",
      "Relaciona: _Los fusilamientos_ de Goya, _La ejecución de Maximiliano_ de Manet y _Guernica_."
    ],
    terminos: [["Arte comprometido", "el que toma posición política."], ["Grisalla", "pintura en tonos grises."], ["Realismo socialista", "estilo oficial soviético, muy distinto de este cuadro."]],
    error: "Buscar en el cuadro un hecho concreto y fechado."
  },
  "as-2006-3-arte": {
    pista: "Alberti no vio la obra terminada. ¿Qué parte es suya de verdad?",
    pasos: [
      "Identifica: Quattrocento, encargo de Ludovico Gonzaga para guardar la reliquia de la Sangre de Cristo.",
      "Lee la planta: cruz latina, una sola nave, capillas grandes y pequeñas alternas y cúpula en el crucero.",
      "Lee el interior: bóveda de cañón con casetones de unos 18 metros, que apoya en los muros de las capillas; ritmo de arco de triunfo.",
      "Explica la idea: templo etrusco de Vitruvio y basílica romana. La fachada une frente de templo y arco triunfal.",
      "Relaciona: Alberti proyecta y Fancelli construye; cúpula de Juvarra en el siglo XVIII. Modelo para Il Gesù y la iglesia jesuítica."
    ],
    terminos: [["Casetón", "hueco cuadrado que decora un techo."], ["Orden gigante", "columna o pilastra que ocupa varios pisos."], ["Tratadista", "autor de textos teóricos de arte."]],
    error: "Atribuir la cúpula a Alberti."
  },
  "cm-2006-historia": {
    pista: "«Meridiano 9° Este»: nadie preguntó a quien vivía allí.",
    pasos: [
      "Clasifica: tratado internacional, fuente primaria de tipo jurídico.",
      "Resume: fija los límites de la futura Guinea española por ríos, paralelos y meridianos.",
      "Contextualiza: tras 1898, España busca un pequeño espacio en África; Francia manda en la negociación. Regla de la ocupación efectiva desde Berlín (1884-1885).",
      "Explica el resultado: de unos 300 000 km² reclamados quedan unos 26 000 en Río Muni, más el Sáhara. Los fang quedan repartidos entre colonias.",
      "Sigue el hilo: explotación de madera, café y cacao; provincias en 1959, autonomía en 1964 e independencia en 1968. Relaciona con Marruecos y el Rif."
    ],
    terminos: [["Ocupación efectiva", "control real exigido para reclamar una colonia."], ["_Thalweg_", "línea más honda del cauce de un río."], ["Hinterland", "territorio interior que depende de un puerto o una costa."]],
    error: "Hablar solo de geografía y olvidar el reparto de África."
  },
  "cm-2006-arte": {
    pista: "Pablo ve la luz con los ojos cerrados.",
    pasos: [
      "Identifica: óleo sobre lienzo, encargo de Tiberio Cerasi. Hay una primera versión rechazada o sustituida, en la colección Odescalchi.",
      "Analiza: caballo enorme, primer plano muy cerca, escorzo de Pablo y luz sin fuente visible.",
      "Interpreta: la gracia llega por dentro. No hay Cristo ni ángeles; el mozo ni se entera.",
      "Contextualiza: Contrarreforma, pobreza y cercanía al fiel; enfrente, _La crucifixión de san Pedro_; en el altar, Annibale Carracci.",
      "Relaciona: _La vocación de san Mateo_ y su influencia en Ribera, Zurbarán y Velázquez."
    ],
    terminos: [["Tenebrismo", "contraste fuerte de luz y sombra."], ["Escorzo", "figura colocada en profundidad."], ["Decoro", "adecuación de la imagen a lo que representa."]],
    error: "Contar el pasaje bíblico y no explicar qué ha quitado el pintor."
  },
  "cl-2006-geografia": {
    pista: "La temperatura baja justo cuando debería ser verano pleno.",
    pasos: [
      "Lee: máximo de temperatura en mayo o junio, antes de las lluvias; casi toda la lluvia de junio a septiembre; invierno seco y suave.",
      "Clasifica: monzónico, tropical o templado de invierno seco según el mes más frío (Aw o Cwa). Di el dato que te hace elegir.",
      "Explica: monzón del Índico, calor de Asia, barrera del Himalaya y retirada de la zona de convergencia.",
      "Relaciona el paisaje: bosque que pierde la hoja en la estación seca, llanura del Ganges, arroz en verano y trigo en invierno, población muy densa.",
      "Impacto y medidas: inundación, sequía si el monzón falla, río contaminado y olas de calor. Embalses y aljibes, depuradoras, avisos tempranos y cultivos resistentes."
    ],
    terminos: [["Monzón", "viento que cambia de sentido según la estación."], ["Kharif y rabi", "cosechas de verano y de invierno en la India."], ["Amplitud térmica", "diferencia entre el mes más cálido y el más frío."]],
    error: "Llamarlo ecuatorial por la cantidad de lluvia."
  },
  "cl-2006-1-arte": {
    pista: "Hay algo parecido en Córdoba, siete siglos antes.",
    pasos: [
      "Identifica: Barroco piamontés. Guarini es monje teatino, matemático y arquitecto de los Saboya.",
      "Analiza: ocho pares de nervios que se cruzan y dejan un octógono en el centro; ventanas entre ellos; la luz deshace el peso.",
      "Explica la estructura: lo que se ve no es todo lo que sujeta. Los apoyos reales quedan escondidos.",
      "Relaciona: cúpulas califales de Córdoba, bóvedas góticas y geometría de Borromini.",
      "Interpreta: infinito, ciencia y mística. Compárala con la capilla de la Sábana Santa, del mismo autor, y con Sant’Ivo."
    ],
    terminos: [["Nervio", "arco que refuerza o dibuja una bóveda."], ["Trampantojo estructural", "el que oculta cómo se sostiene un edificio."], ["Teatinos", "orden religiosa de la Contrarreforma."]],
    error: "Dar por segura la copia de Córdoba. Es una relación posible."
  },
  "cl-2006-2-arte": {
    pista: "Acababan de matar a un Médici cuando se encargó.",
    pasos: [
      "Identifica: busto de mármol sin terminar; su ayudante Tiberio Calcagni trabajó el manto.",
      "Analiza: giro brusco del cuello, perfil duro, mandíbula tensa; contraste entre piel acabada y pelo apenas marcado.",
      "Interpreta: elogio de quien mata al tirano. Lo pide Donato Giannotti para el cardenal Ridolfi, exiliados contrarios a los Médici.",
      "Contextualiza: asesinato del duque Alejandro de Médici por Lorenzino en 1537; Miguel Ángel vive en Roma.",
      "Relaciona: retratos de Caracalla, _non finito_ de los _Esclavos_ y debate: Dante pone a Bruto en el infierno."
    ],
    terminos: [["_Non finito_", "obra dejada sin terminar."], ["Tiranicidio", "muerte de un gobernante injusto."], ["Busto", "escultura de cabeza y parte del pecho."]],
    error: "Leerlo como un retrato romano antiguo."
  },
  "ex-2006-arte": {
    pista: "Es un cuadro para rezar solo, no para un altar lejano.",
    pasos: [
      "Identifica: Luis de Morales, «el Divino», pintor de Badajoz.",
      "Analiza: medias figuras muy cerca, fondo negro, cuerpos delgados, piel fina y acabado casi de esmalte.",
      "Interpreta: devoción íntima, sin sangre exagerada ni testigos. Está cerca de la mística de fray Luis de Granada.",
      "Relaciona: _sfumato_ de Leonardo, detalle flamenco y alargamiento manierista. Compárala con la _Piedad_ de Miguel Ángel.",
      "Contextualiza: obispado de Badajoz con san Juan de Ribera, Contrarreforma y taller que repite los modelos con éxito."
    ],
    terminos: [["Manierismo", "estilo que alarga y estiliza las formas del Renacimiento."], ["_Sfumato_", "contorno difuminado."], ["Imagen de devoción", "la pensada para la oración privada."]],
    error: "Fecharlo en el Barroco por el fondo oscuro."
  },
  "ga-2006-historia": {
    pista: "Mira la fecha: dos meses después de la rendición de Alemania.",
    pasos: [
      "Clasifica: ley fundamental del franquismo, fuente primaria jurídica y política.",
      "Resume: enumera derechos y deberes, con límites que los vacían.",
      "Contextualiza: derrota del Eje, condena internacional y lavado de cara. El mismo mes entra en el Gobierno el católico Martín-Artajo.",
      "Critica: sin tribunal que los defienda, sin partidos ni sindicatos libres; el Gobierno puede suspenderlos, como hizo varias veces. La confesión católica es la del Estado.",
      "Relaciona: Fuero del Trabajo (1938), Ley de Cortes (1942), Referéndum (1945), Sucesión (1947) y Constitución de 1978 como contraste."
    ],
    terminos: [["Ley fundamental", "norma básica del régimen de Franco."], ["Carta otorgada", "derechos concedidos por el poder y no por el pueblo."], ["Democracia orgánica", "representación por familia, municipio y sindicato."]],
    error: "Leerlo como una declaración de derechos auténtica."
  },
  "ga-2006-1-arte": {
    pista: "Compárala con la de Caravaggio: ¿quién hace fuerza?",
    pasos: [
      "Identifica: caravaggismo, etapa florentina. Existe otra versión anterior en Capodimonte, Nápoles.",
      "Analiza: brazos en triángulo, espada en el centro, luz lateral, fondo negro y sangre que salta.",
      "Interpreta: heroína del Antiguo Testamento. La lectura autobiográfica es posible, pero no la única.",
      "Contextualiza: primera mujer en la Academia del Dibujo de Florencia, en 1616; mecenas Médici.",
      "Relaciona: Caravaggio (hacia 1599), Donatello y Botticelli con el mismo tema. Recuperación por la crítica feminista desde los años setenta."
    ],
    terminos: [["Caravaggismo", "influencia de Caravaggio."], ["Claroscuro", "modelado con luz y sombra."], ["Iconografía", "estudio de los temas y símbolos."]],
    error: "Dar solo la versión de Nápoles o la de Florencia sin decir cuál es."
  },
  "ga-2006-2-arte": {
    pista: "¿Por qué está tumbada? Mira la forma de la piedra y el gesto de la serpiente.",
    pasos: [
      "Identifica: escultura románica borgoñona. Atribuida a Gislebertus, cuyo nombre aparece en el tímpano oeste.",
      "Analiza: cuerpo ondulado en un marco largo, piernas de perfil, torso de frente y plantas que tapan el sexo.",
      "Interpreta: arranca el fruto sin mirarlo y se lleva la mano a la cara: susurro a Adán o arrepentimiento. Enfrente estaba Adán, perdido.",
      "Contextualiza: iglesia de peregrinos de san Lázaro; portada por la que entraban los penitentes. Se halló en 1856 reutilizada en una casa.",
      "Relaciona: ley del marco, Moissac y Vézelay. Desnudo sensual muy raro en el Románico."
    ],
    terminos: [["Ley del marco", "adaptación de la figura al espacio que la contiene."], ["Dintel", "pieza horizontal sobre una puerta."], ["Tímpano", "espacio entre el dintel y el arco de una portada."]],
    error: "Decir que el Románico no sabía hacer desnudos."
  },
  "md-2006-arte": {
    pista: "Entre las ventanas hay más pilares de los que hacen falta.",
    pasos: [
      "Identifica: Escuela de Chicago, aunque está en San Luis. Estructura de acero.",
      "Analiza: base de dos plantas, cuerpo de pilares verticales y remate con ventanas redondas y cornisa, como una columna.",
      "Señala la contradicción: solo uno de cada dos pilares lleva acero dentro; el resto subraya la altura. «La forma sigue a la función», pero también la expresa.",
      "Contextualiza: ascensor de Otis, acero barato, suelo caro y oficinas. Incendio de Chicago de 1871.",
      "Relaciona: Home Insurance de Le Baron Jenney, Guaranty Building y el joven Frank Lloyd Wright, que trabajaba en el estudio."
    ],
    terminos: [["Estructura de acero", "esqueleto que soporta el edificio y libera el muro."], ["Escuela de Chicago", "grupo de arquitectos que crea el rascacielos."], ["Terracota", "barro cocido que decora la fachada."]],
    error: "Llamarlo racionalista porque no parece tener adornos: los tiene."
  },
  "mc-2006-historia": {
    pista: "Ese mismo año hubo hogueras en Valladolid y en Sevilla.",
    pasos: [
      "Clasifica: norma del rey, fuente primaria jurídica.",
      "Resume: nadie puede ir a estudiar ni enseñar fuera, y quien esté fuera vuelve en cuatro meses. Penas: rentas, bienes y destierro.",
      "Contextualiza: focos protestantes de 1558, autos de fe de 1559 e Índice de libros de Valdés. Trento sigue abierto.",
      "Matiza: había excepciones, como Bolonia, Roma, Nápoles y Coímbra, y no se cumplió siempre. No aplicaba igual en la Corona de Aragón.",
      "Valora: discute el tópico del aislamiento. Pesaron también la crisis de las universidades y el coste. Cita la leyenda negra y la polémica de la ciencia española."
    ],
    terminos: [["Pragmática", "ley dada por el rey con fuerza de cortes."], ["Temporalidades", "rentas que cobra un eclesiástico."], ["Índice", "lista de libros prohibidos."]],
    error: "Afirmar que España quedó cerrada a Europa de un día para otro."
  },
  "mc-2006-geografia": {
    pista: "Cambias tres veces de roca y tres de paisaje.",
    pasos: [
      "Ordena el recorrido: macizo Galaico, montes de León, cuenca del Duero, Sistema Central, cuenca del Tajo y La Mancha, sierras béticas y campo de Cartagena.",
      "Roca silícea al oeste: granito, pizarra y cuarcita. Suelos ácidos; prados, maíz, patata, castaño y viñedo de Rías Baixas y el Bierzo.",
      "Arcilla y yeso en las cuencas, con páramos calizos: cereal, girasol, viña, regadío en las vegas; olivar y azafrán en La Mancha.",
      "Caliza en el borde bético y sedimentos recientes en la costa: almendro, olivo, vid en Jumilla; huerta y cítricos en el Segura; hortalizas bajo plástico en Cartagena.",
      "Impacto y medidas: erosión, acuíferos agotados y el Mar Menor lleno de nitratos. Riego preciso, menos abono, cubiertas vegetales y control de pozos. Nombra el trasvase Tajo-Segura."
    ],
    terminos: [["Litología", "tipo de rocas de una zona."], ["Páramo", "llanura alta con capa de caliza."], ["Eutrofización", "exceso de nutrientes que agota el oxígeno del agua."]],
    error: "Hacer dos listas, rocas y cultivos, sin unirlas."
  },
  "mc-2006-1-arte": {
    pista: "Es el edificio griego menos simétrico. No fue un descuido.",
    pasos: [
      "Identifica: jónico, atribuido a Filocles o Mnesicles. Sustituye al viejo templo de Atenea.",
      "Lee la planta: cella partida para varios cultos, pórtico norte alto, pórtico este de seis columnas y tribuna de las cariátides al sur.",
      "Explica: terreno en dos niveles y lugares sagrados que no se podían tocar: marca del tridente, olivo de Atenea y tumba de Cécrope.",
      "Contextualiza: guerra del Peloponeso; se conservan las cuentas de la obra, con ciudadanos, metecos y esclavos con igual jornal.",
      "Relaciona: Partenón y su simetría. Usos posteriores: iglesia, palacio y harén. Una cariátide está en el Museo Británico."
    ],
    terminos: [["Cariátide", "escultura de mujer que hace de columna."], ["Cella", "sala interior del templo."], ["Pórtico", "espacio cubierto con columnas."]],
    error: "Dibujar solo la tribuna de las cariátides."
  },
  "mc-2006-2-arte": {
    pista: "Está en Granada por una reina que coleccionaba pintura flamenca.",
    pasos: [
      "Identifica: temple sobre tabla, última etapa de Botticelli. Procede de la colección de Isabel la Católica.",
      "Analiza: cerca de cañas, roca en alto, figuras de tamaño distinto según su importancia, línea dura y color claro.",
      "Interpreta: soledad y aceptación. El ángel ofrece el cáliz; Pedro, Santiago y Juan duermen.",
      "Contextualiza: Florencia de Savonarola y crisis del humanismo de los Médici. Comercio de arte con España.",
      "Relaciona: del mundo pagano de _La primavera_ a esta sencillez casi gótica. Compárala con Mantegna y Bellini."
    ],
    terminos: [["Temple", "pintura con yema de huevo como aglutinante."], ["Perspectiva jerárquica", "la que da más tamaño a lo más importante."], ["Quattrocento", "siglo XV italiano."]],
    error: "Suponer que Botticelli es solo mitología."
  },
  "vc-2008-arte": {
    pista: "El dueño era obispo, poeta y de origen hispano.",
    pasos: [
      "Identifica: arte carolingio. Lo manda hacer Teodulfo de Orleans, consejero de Carlomagno.",
      "Analiza: planta de cruz inscrita en un cuadrado, torre central, ábsides y arcos de herradura.",
      "Señala lo mejor: mosaico del ábside con el Arca de la Alianza y dos querubines; ninguna imagen de Cristo.",
      "Explica: Teodulfo participa en los _Libri Carolini_, contrarios al culto de las imágenes. Lazos con Bizancio, Armenia y el mundo visigodo.",
      "Matiza: la restauración de 1867-1876 lo rehízo casi entero. Relaciona con Aquisgrán y Santa Comba de Bande."
    ],
    terminos: [["Renacimiento carolingio", "impulso cultural de la corte de Carlomagno."], ["Cruz inscrita", "planta de cruz dentro de un cuadrado."], ["Iconoclasia", "rechazo de las imágenes religiosas."]],
    error: "Comentarlo como si todo lo visible fuera del siglo IX."
  },
  "cb-2024-a-historia": {
    pista: "Un mes antes el rey castigó a dos reinos enteros. Aquí responde a los que se quejaron. ¿Qué les devuelve y qué no?",
    pasos: [
      "Introducción: fuente primaria, jurídica y pública. Felipe V legisla para sus vasallos de Aragón y Valencia en plena guerra de Sucesión, tras la batalla de Almansa (25 de abril de 1707).",
      "Análisis: tres partes. Recuerda el decreto de junio, reconoce que hubo muchos leales y separa dos cosas: confirma privilegios de personas y lugares, pero no el gobierno ni los fueros del reino.",
      "Comentario, antecedentes: monarquía compuesta de los Austrias, proyecto de Olivares, testamento de Carlos II y división entre Felipe de Borbón y el archiduque Carlos.",
      "Comentario, consecuencias: Aragón recupera su derecho civil en 1711; siguen Mallorca en 1715 y Cataluña en 1716. Audiencias, capitanes generales, corregidores y nuevos impuestos como el equivalente.",
      "Crítica: el primer decreto alegaba rebelión y conquista; este añade otro motivo, la uniformidad. Navarra y las provincias vascas, leales, conservaron sus fueros: la regla no era tan general."
    ],
    terminos: [["Fueros", "leyes e instituciones propias de un reino o lugar."], ["Infanzón", "hidalgo aragonés."], ["Nueva Planta", "decretos que reorganizan el gobierno de la Corona de Aragón, 1707-1716."]],
    error: "Presentarlo como una marcha atrás. El rey perdona a personas, no devuelve las instituciones."
  },
  "cb-2024-a-geografia": {
    pista: "La roca parece apilada a mano. ¿Qué la cortó en vertical y qué en horizontal?",
    pasos: [
      "Identifica: fotografía de un paisaje natural. Relieve calizo, muy probablemente El Torcal de Antequera, en las cordilleras Béticas.",
      "Relieve: caliza en estratos casi horizontales, partida por fracturas verticales. La disolución y el hielo ensanchan las grietas y abren pasillos. Define lapiaz, dolina, sima y poljé.",
      "Suelo, clima y agua: suelo escaso y rojizo en las grietas; clima mediterráneo de montaña; el agua no corre por fuera, se infiltra y sale en manantiales.",
      "Vegetación y fauna: matorral mediterráneo, encinas y arces refugiados en los pasillos, plantas de roca, cabra montés y rapaces.",
      "Origen: sedimentos marinos del Jurásico, levantados en la orogenia alpina sin apenas plegarse, y erosión posterior. Reparte la España caliza: una Z invertida, del Prepirineo y la montaña Cantábrica al Sistema Ibérico y las Béticas, más Baleares. Canarias queda fuera, porque es volcánica.",
      "Ser humano, impacto y medidas: pastoreo y turismo; pisoteo, basura y contaminación rápida del acuífero. Paraje natural y sitio de los Dólmenes de Antequera, patrimonio mundial desde 2016: senderos marcados y aforo."
    ],
    terminos: [["Karst", "relieve formado por la disolución de rocas como la caliza."], ["Lapiaz", "surcos y aristas que abre el agua en la caliza."], ["Diaclasa", "grieta de la roca sin desplazamiento."]],
    error: "Llamarlo berrocal. Las capas horizontales delatan caliza, no granito."
  },
  "cb-2024-a-arte": {
    pista: "Las dos son de entreguerras. Una se cubre de metal; la otra es metal lleno de huecos.",
    pasos: [
      "Identifica A: autorretrato, óleo sobre tabla, 1929, para la portada de la revista alemana _Die Dame_.",
      "Analiza A: encuadre cortado como en el cine, diagonal del coche, volúmenes lisos y metálicos, pocos colores y mirada fría. Herencia de Ingres y de un cubismo suavizado.",
      "Identifica y analiza B: escultura de más de dos metros, hecha en yeso en 1933 y fundida en bronce después de morir Gargallo. Cóncavo por convexo y vacío que hace de volumen: la mitad del cuerpo la completa quien mira.",
      "Contexto: Europa entre guerras. En A, la mujer moderna, la velocidad y el lujo de los años veinte; en B, un grito y un aviso el año en que Hitler llega al poder.",
      "Relaciona: A con el art déco, el futurismo y la nueva objetividad; B con Picasso, Julio González y el san Juan Bautista de la tradición. Hay copias en Zaragoza y en el Reina Sofía."
    ],
    terminos: [["Art déco", "estilo decorativo y elegante de los años veinte y treinta."], ["Hueco", "vacío que en escultura cuenta como forma."], ["Entreguerras", "periodo de 1918 a 1939."]],
    error: "Mezclar las dos en un solo comentario. El enunciado pide hacerlo por separado."
  },
  "cb-2024-b-historia": {
    pista: "¿Por qué lee un texto sobre Italia? Fíjate en la última frase.",
    pasos: [
      "Introducción: fuente primaria, política, oral y recogida en el _Diario de Sesiones_. Autor: líder del Bloque Nacional y ministro de Hacienda con Primo de Rivera. Habla a la Cámara, pero se dirige a los agricultores.",
      "Análisis: tres partes. La cita sobre Italia en 1920, la comparación con España y la conclusión: ni el Parlamento ni los partidos, sino un Estado corporativo. Explica _bienio rojo_, socialización y sindicatos fascistas.",
      "Comentario, antecedentes: problema de la tierra, reforma agraria de 1932 y su freno en 1934-1935, triunfo del Frente Popular en febrero y ocupaciones de fincas en Badajoz en marzo de 1936.",
      "Comentario, consecuencias: asesinato del teniente Castillo y de Calvo Sotelo el 12 y el 13 de julio, golpe del 17 y 18, ya preparado, y contrarreforma agraria y sindicato vertical del franquismo.",
      "Crítica: usa la comparación para justificar una salida autoritaria. Calla la violencia de las escuadras fascistas y las causas de la protesta: jornales, paro y reparto de la tierra."
    ],
    terminos: [["Estado corporativo", "el que sustituye partidos y sindicatos libres por corporaciones de patronos y obreros."], ["Frente Popular", "coalición de izquierdas que gana en febrero de 1936."], ["Bloque Nacional", "alianza monárquica y autoritaria creada en 1934."]],
    error: "Decir que el asesinato causó la guerra. La conspiración militar venía de meses antes."
  },
  "cb-2024-b-geografia": {
    pista: "En el mapa de abajo no hay ninguna borrasca sobre España. ¿Dónde está el problema?",
    pasos: [
      "Identifica: A es un mapa de altura, con isohipsas en metros e isotermas; por las cotas, la topografía de 500 hPa. B es un mapa de superficie, con isobaras y frentes. No llevan fecha.",
      "Analiza A: vaguada en el Atlántico, dorsal con alta sobre las islas británicas y, al sur, una baja cerrada con aire a -28 °C sobre la península ibérica. Está aislada de la corriente del oeste.",
      "Analiza B: anticiclón de más de 1 028 hPa en las islas británicas, borrasca y frentes lejos, en el Atlántico, y presión más baja en el norte de África. Entre ambos llega viento del este al Mediterráneo.",
      "Explica: el chorro se ondula, una vaguada se estrangula y queda una bolsa de aire frío. Si debajo hay aire cálido y húmedo del mar, el aire sube con fuerza.",
      "Efectos: lluvias muy intensas en Levante, sureste y Baleares, más por el relieve costero. El riesgo es mayor en otoño, con el mar aún caliente; en invierno puede dar nieve. En el Cantábrico el tiempo suele ser más tranquilo.",
      "Clima, impacto y medidas: un mar más cálido aporta más vapor y favorece lluvias más fuertes. Cita octubre de 2024 en Valencia. Medidas: avisos, no construir en zonas inundables y recuperar cauces."
    ],
    terminos: [["DANA", "depresión aislada en niveles altos."], ["Isohipsa", "línea que une puntos de igual altura de una superficie de presión."], ["Vaguada y dorsal", "entrante de aire frío hacia el sur y de aire cálido hacia el norte."]],
    error: "Comentar solo el mapa de superficie y anunciar buen tiempo por el anticiclón."
  },
  "cb-2024-b-arte": {
    pista: "Las dos tienen que ver con Cantabria.",
    pasos: [
      "Identifica A: planta de iglesia pequeña y casi cuadrada, con tres naves, tres cabeceras rectas y cámaras a los pies.",
      "Analiza A: espacio partido en casillas, cada una con su bóveda de cañón. Los pilares llevan columnas adosadas para recibir los arcos, que son de herradura. La tradición la une a los condes de Liébana, Alfonso y Justa.",
      "Contexto de A: repoblación del siglo X, con rasgos asturianos, visigodos y andalusíes. Compárala con San Miguel de Escalada y San Cebrián de Mazote. Discute el nombre «mozárabe».",
      "Identifica y analiza B: óleo de la pintora santanderina en París. Figuras grandes en un cuarto cerrado, planos angulosos, luz metálica y contraste de rojo y verde sobre gris. Las manos concentran la emoción.",
      "Contexto de B: vuelta al orden tras la Primera Guerra Mundial. Blanchard trabajó junto a Juan Gris y dejó el cubismo hacia 1920. Compárala con _La comulgante_ y con la suerte de otras pintoras olvidadas."
    ],
    terminos: [["Arte de repoblación", "el de los reinos cristianos del norte en el siglo X."], ["Pilar compuesto", "el que lleva columnas adosadas."], ["Vuelta al orden", "regreso a la figura en el arte de los años veinte."]],
    error: "Clasificar la planta como románica por los pilares. Los compartimentos y las cabeceras rectas son anteriores."
  },
  "cm-2021-historia": {
    pista: "El destronado es un muñeco. ¿Por qué montar un teatro para quitar a un rey?",
    pasos: [
      "Clasifica: relato de una crónica castellana del siglo XV. El examen no indica cuál. El hecho es la Farsa de Ávila, 5 de junio de 1465.",
      "Explica el rito: cada noble retira una insignia, corona, cetro y espada. Cada objeto es un poder del rey.",
      "Contextualiza: Enrique IV contra una liga de nobles, con Juan Pacheco y Alfonso Carrillo. Proclaman a su hermano Alfonso.",
      "Saca consecuencias: batalla de Olmedo de 1467, muerte de Alfonso en 1468, pacto de Guisando y guerra de sucesión de Isabel."
    ],
    terminos: [["Cadahalso", "tablado alto levantado para un acto público."], ["Valido", "hombre de confianza en quien el rey deja el gobierno."], ["Pacto de Guisando", "acuerdo de 1468 que reconoció a Isabel como heredera."]],
    error: "Tomar la crónica como neutral. El insulto y los «agravios» forman parte de la campaña contra el rey."
  },
  "cm-2021-geografia": {
    pista: "Mira cuándo hace más calor. ¿En qué hemisferio está esta ciudad?",
    pasos: [
      "Clasifica: climograma. Gráfico combinado de doble eje: línea con marcadores para la temperatura y barras para la precipitación.", "Lee: máximo térmico en enero y febrero, mínimo en julio, y lluvias concentradas de mayo a agosto. Hemisferio sur.",
      "Clasifica: clima mediterráneo de verano seco, Csb. Corresponde a Ciudad del Cabo.",
      "Explica: en verano manda el anticiclón subtropical; en invierno llegan las borrascas del oeste. La corriente fría de Benguela suaviza.",
      "Compara con España: misma lógica, meses cambiados. Cita las otras zonas: California, Chile central y sur de Australia."
    ],
    terminos: [["Csb", "clima templado de verano seco y suave, según Köppen."], ["Fynbos", "matorral mediterráneo de Sudáfrica."], ["Corriente de Benguela", "corriente marina fría de la costa suroeste de África."]],
    error: "Decir que llueve en verano porque las barras altas están en el centro. Junio y julio son allí invierno."
  },
  "cm-2021-arte": {
    pista: "Lleva manto, corona y cetro, pero nadie lo trata como a un rey. ¿Qué momento es?",
    pasos: [
      "Identifica: _Ecce Homo_ de Luisa Roldán, la Roldana, 1684. Madera policromada. Catedral de Cádiz.",
      "Analiza: figura de pie de 165 cm, cuerpo girado, talla minuciosa, heridas y mirada baja. Hecha para verse de cerca.",
      "Interpreta: Pilato muestra a Cristo tras los azotes. Busca la compasión del fiel, según el espíritu de la Contrarreforma.",
      "Contextualiza: taller sevillano de Pedro Roldán, encargos en Cádiz y cargo de escultora de cámara en Madrid."
    ],
    terminos: [["_Ecce Homo_", "«he aquí el hombre», palabras de Pilato."], ["Policromía", "capa de color sobre la talla."], ["Estofado", "técnica que imita telas ricas con oro y color."]],
    error: "Presentarla solo como «hija de». Firmó obras propias y llegó a escultora de cámara."
  },
  "mc-2021-historia": {
    pista: "Los nombres en rojo son países nuevos. ¿De qué tres imperios salieron casi todos?",
    pasos: [
      "Clasifica: mapa político de Europa en 1923, fuente secundaria. No lleva título ni leyenda: deduce que el rojo marca los estados nuevos y sus fronteras, y el morado, las zonas en disputa.",
      "Lee: caen los imperios alemán, austrohúngaro, ruso y otomano. Nacen Polonia, Checoslovaquia, Yugoslavia y las repúblicas bálticas, entre otros.",
      "Explica: tratados de Versalles, Saint-Germain, Trianon, Neuilly y Sèvres, cambiado por Lausana en 1923. Principio de las nacionalidades.",
      "Saca consecuencias: minorías dentro de fronteras nuevas, revisionismo alemán, italiano y húngaro, y debilidad de la Sociedad de Naciones."
    ],
    terminos: [["Plebiscito", "votación para decidir a qué Estado pertenece un territorio."], ["Mandato", "territorio administrado por una potencia en nombre de la Sociedad de Naciones."], ["Revisionismo", "política que busca cambiar los tratados de paz."]],
    error: "Reducirlo todo a Versalles. Ese tratado solo afecta a Alemania; hubo otros para los demás vencidos."
  },
  "mc-2021-geografia": {
    pista: "Localiza el tramo más ancho y calcula en qué años nació esa gente.",
    pasos: [
      "Clasifica: pirámide de población, un doble histograma de barras horizontales en porcentajes, por sexo y grupos de cinco años. España, 2019.",
      "Describe: base estrecha, máximo entre 40 y 49 años y cúspide ancha, con más mujeres. Forma regresiva, de urna o bulbo.",
      "Explica por generaciones: _baby boom_ de 1960 a 1975, caída de la natalidad desde 1975 e inmigración, sobre todo entre adultos jóvenes.",
      "Proyecta: jubilación de los más numerosos, dependencia, cuidados y diferencias entre regiones. Propón políticas posibles."
    ],
    terminos: [["Índice de dependencia", "relación entre población no activa por edad y población en edad de trabajar."], ["Generación hueca", "cohorte pequeña por un hecho que redujo nacimientos."], ["Esperanza de vida", "años que se espera vivir al nacer."]],
    error: "Explicar la cúspide solo por la guerra civil. En 2019, casi todas las personas adultas que la vivieron ya habían muerto."
  },
  "mc-2021-arte": {
    pista: "Se llama pozo, pero lo que ves son profetas. ¿Qué falta en lo alto?",
    pasos: [
      "Identifica: _Pozo de Moisés_, de Claus Sluter y su taller, 1395-1405. Cartuja de Champmol, Dijon.",
      "Describe: pedestal hexagonal con seis profetas de tamaño casi natural y ángeles que lloran. Sostenía un Calvario, hoy perdido salvo fragmentos.",
      "Analiza: rostros con carácter, paños pesados y cuerpos que ocupan el espacio. Tenía color, obra de Jean Malouel.",
      "Contextualiza: panteón de los duques de Borgoña y monjes cartujos. Su realismo influye en la escultura y la pintura flamencas."
    ],
    terminos: [["Cartuja", "monasterio de la orden de san Bruno, de vida aislada."], ["Policromía", "color aplicado sobre la escultura."], ["Tipología", "lectura del Antiguo Testamento como anuncio del Nuevo."]],
    error: "Tratarlo como un pozo decorado. Es la base de una cruz monumental sobre un estanque."
  },
  "vc-2021-historia": {
    pista: "La práctica describe a un grupo del siglo XVIII por sus ideas. ¿Con qué nombre se le conoce?",
    pasos: [
      "Clasifica: fragmento de un estudio histórico del siglo XX, fuente secundaria. La web de origen lo atribuye a Antonio Mestre, 1975.",
      "Ordena los rasgos: regalismo, crítica histórica, rigorismo moral, oposición a los jesuitas y defensa de obispos y concilios.",
      "Explica: es el llamado jansenismo español. Tiene poco que ver con la teología de Jansenio y mucho con la reforma de la Iglesia.",
      "Contextualiza: Concordato de 1753, Mayans, expulsión de los jesuitas en 1767, Ilustración católica y su eco en Cádiz."
    ],
    terminos: [["Regalismo", "defensa de los derechos del rey sobre la Iglesia."], ["Conciliarismo", "idea de que el concilio está por encima del papa."], ["Probabilismo", "doctrina moral que permite seguir una opinión probable aunque otra lo sea más."]],
    error: "Presentarlos como enemigos de la religión. Eran católicos que querían reformar la Iglesia.",
    nota: "Aquí se resume; el texto completo está en la fuente original."
  },
  "vc-2021-geografia": {
    pista: "Suma la columna de población antes de comentar. ¿Te sale la población de España?",
    pasos: [
      "Clasifica: tabla estadística con ocho tramos por tamaño. La fuente la relaciona con un informe de la FEMP, de 2017.",
      "Calcula: 4 955 de los 8 125 municipios no pasan de 1 000 habitantes. Son el 61 % y reúnen a menos de 1,5 millones de personas.",
      "Explica: herencia medieval del norte, éxodo rural, industria, turismo y áreas metropolitanas. El sur tiene menos municipios y más grandes.",
      "Debate: servicios en pueblos pequeños, mancomunidades, diputaciones, despoblación y fusión de municipios."
    ],
    terminos: [["Mancomunidad", "asociación de municipios para prestar servicios."], ["Área metropolitana", "ciudad y municipios que funcionan como una unidad."], ["Rural profundo", "zona con muy baja densidad y pocos servicios."]],
    error: "Aceptar la última fila. La tabla suma 28,1 millones, muy por debajo de la población real: la cifra de las ciudades mayores no puede ser correcta."
  },
  "vc-2021-arte": {
    pista: "Es un suelo, pero también un calendario. Busca los medallones y piensa cuántos debe haber.",
    pasos: [
      "Identifica: mosaico de las Estaciones y los Meses, Hellín (Albacete), siglo III. Museo Arqueológico Nacional.",
      "Describe: teselas de varios colores, red de octógonos y figuras curvas, meses y estaciones en los medallones, y cenefas geométricas.",
      "Interpreta: cada mes se une a un dios y a un signo del zodiaco. El tiempo ordenado es imagen de abundancia.",
      "Contextualiza: villa romana, comedor o sala de recibir, y dueños que muestran riqueza y cultura en el campo."
    ],
    terminos: [["Opus tessellatum", "mosaico hecho con piezas cúbicas pequeñas."], ["Emblema", "escena central de un mosaico."], ["Villa", "casa de campo romana con zona agrícola y zona residencial."]],
    error: "Comentar solo la técnica. El programa de imágenes es lo que hace especial este suelo."
  },
  "an-2021-1a": {
    pista: "El autor no pide más sabios. ¿Qué pide, y para quién?",
    pasos: [
      "Clasifica: texto ensayístico e ilustrado. Jovellanos, _Memoria sobre educación pública_, 1802, escrita preso en Mallorca.",
      "Explica: la instrucción es útil si se reparte bien. Pide primeras letras para todos los niños, «de cualquier clase y sexo».",
      "Contextualiza: Ilustración, sociedades económicas, reformas de Carlos III, caída de los ilustrados con Carlos IV y destierro del autor.",
      "Valora sus límites: educación ligada al trabajo y a cada clase social. Relaciona con Cádiz, el informe Quintana y la ley Moyano."
    ],
    terminos: [["Primeras letras", "enseñanza básica de leer, escribir y contar."], ["Sociedades económicas", "grupos ilustrados que promovían mejoras útiles."], ["Ley Moyano", "ley de 1857 que organizó la enseñanza en España."]],
    error: "Presentarlo como defensor de la igualdad social. Pide escuela para todos, pero no el mismo destino para todos."
  },
  "an-2021-1b": {
    pista: "Sigue las líneas azules y las rojas. ¿Dónde se encuentran el norte y el sur?",
    pasos: [
      "Clasifica: mapa histórico temático de Europa y el Mediterráneo, siglos XIII a XV. Lee la leyenda: ferias, ciudades de la Hansa y rutas por mar y por tierra.",
      "Describe dos grandes áreas. En el norte, la Hansa une Londres, Brujas, Lübeck y Nóvgorod: lana, paños, madera, cereal, pieles. En el sur, Venecia, Barcelona y otros puertos conectan con Alejandría, Acre y Constantinopla: especias y seda.",
      "Explica el punto de unión: las ferias de Champaña, con su apogeo en el siglo XIII. Decaen después, cuando la ruta marítima por Gibraltar enlaza Italia con Brujas.",
      "Relaciona con los reinos hispánicos: lana de Burgos y ferias de Medina del Campo, ya en el siglo XV; expansión de la Corona de Aragón.",
      "Señala las consecuencias: letras de cambio, banca, crecimiento urbano y burguesía. Las mismas rutas extendieron la peste desde 1347."
    ],
    terminos: [["Hansa", "liga de ciudades mercantiles del mar del Norte y el Báltico."], ["Ferias de Champaña", "ciclo de grandes mercados que unía a mercaderes de Flandes e Italia."], ["Letra de cambio", "documento para pagar en otra ciudad y otra moneda sin llevar metal."]],
    error: "Tratarlo como una foto fija. El mapa junta realidades de momentos distintos: Champaña brilla en el siglo XIII y Medina del Campo en el XV."
  },
  "an-2021-2a": {
    pista: "Las manchas grises no están en toda la provincia. ¿Qué tienen en común esos lugares?",
    pasos: [
      "Clasifica: mapa de coropletas por municipios, con los cultivos bajo plástico encima. Huelva, 2019.",
      "Localiza: máximos en Almonte, Moguer y Lepe, entre otros, y casi vacío en la sierra. Franja litoral y suelos arenosos.",
      "Explica: inviernos suaves, agua, suelo ligero, exportación de frutos rojos y trabajo temporal, en gran parte inmigrante.",
      "Debate: acuífero de Doñana, pozos ilegales, residuos plásticos, vivienda de los temporeros y peso económico del sector."
    ],
    terminos: [["Coropletas", "mapa que colorea unidades según un valor."], ["Frutos rojos", "fresa, frambuesa, arándano y mora."], ["Acuífero", "roca o sedimento que guarda agua subterránea."]],
    error: "Leer el color del municipio como si todo él fuera invernadero. La superficie real son las manchas grises."
  },
  "an-2021-2b": {
    pista: "Traza una línea horizontal en la foto. ¿Qué cambia por encima y por debajo?",
    pasos: [
      "Clasifica: fotografía urbana. Parece una gran ciudad brasileña, quizá Paraisópolis, en São Paulo. El examen no lo indica.",
      "Describe el contraste: casas autoconstruidas, densas y sin trama clara, frente a torres altas de clase media o alta.",
      "Explica: éxodo rural, crecimiento sin vivienda pública suficiente, suelo ocupado, empleo informal y desigualdad.",
      "Amplía: segregación, barrios cerrados, servicios y riesgo en laderas. Compara respuestas: desalojo, mejora del barrio y títulos de propiedad."
    ],
    terminos: [["Favela", "barrio informal de las ciudades de Brasil."], ["Autoconstrucción", "vivienda levantada por sus propios habitantes."], ["Gentrificación", "sustitución de vecinos por otros con más renta."]],
    error: "Hablar solo de pobreza o delito. Son barrios con comercio, redes vecinales e historia propia."
  },
  "an-2021-3a": {
    pista: "Sus manos sujetaban algo que ya no está. ¿Para qué serviría la figura en una casa romana?",
    pasos: [
      "Identifica: Efebo de Antequera, bronce romano del siglo I. Museo de la Ciudad de Antequera.",
      "Describe: joven desnudo, peso sobre una pierna, cadera girada, cabeza baja con corona vegetal y ojos vacíos, antes incrustados.",
      "Interpreta: posible servidor mudo, que sostenía lámparas o bandejas en un comedor. Sigue modelos griegos.",
      "Contextualiza: villa de la Bética, aceite, élites locales y gusto por lo griego. Hallazgo casual en 1955."
    ],
    terminos: [["Efebo", "joven, en el mundo griego."], ["_Contrapposto_", "postura con el peso sobre una sola pierna."], ["Fundición a la cera perdida", "técnica para hacer bronces huecos."]],
    error: "Llamarla estatua griega. El modelo es griego, pero la pieza es romana y tenía un uso doméstico."
  },
  "an-2021-3b": {
    pista: "El cuerpo llena todo el lienzo. ¿La luz que recibe es natural o parece de metal?",
    pasos: [
      "Identifica: Tamara de Lempicka, _La túnica rosa_, 1927. Art déco.",
      "Analiza: figura tumbada en diagonal, volúmenes duros y pulidos, pocos colores y encuadre muy cercano.",
      "Relaciona: cubismo suavizado de André Lhote, manierismo italiano, Ingres, cine y publicidad.",
      "Contextualiza: París de entreguerras, mujer moderna y mercado del lujo. Compara con la Venus y la odalisca pintadas por hombres."
    ],
    terminos: [["Art déco", "estilo de los años veinte y treinta, geométrico y elegante."], ["Entreguerras", "periodo entre 1918 y 1939."], ["Odalisca", "mujer tumbada de ambiente oriental, tema frecuente del siglo XIX."]],
    error: "Llamarla cubista sin matiz. Toma la geometría, pero la figura es clara y reconocible."
  }
};
