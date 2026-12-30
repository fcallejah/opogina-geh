// Requisitos de la programación y la unidad didáctica en la convocatoria de Secundaria más reciente de cada comunidad.
// paginas: [mínimo, máximo]; unidades: [mínimo, máximo]. Un valor null significa «no lo hemos podido confirmar».
const programacionRevisada = "26 de diciembre de 2026";
const programacion = {
  "ES-AN": {
    convocatoria: "Orden de 21 de febrero de 2025", estado: "2025, la última con Geografía e Historia localizada. La de 2027 está anunciada, sin publicar.",
    paginas: [null, 60], cuenta: "Fuera del cómputo: portada y contraportada. No se admiten anexos.", formato: "A4, tipo Times New Roman 12, interlineado sencillo.",
    unidades: [12, null], detalleUnidades: "Unidades numeradas en un índice. La unidad que se expone debe incluir al menos una situación de aprendizaje.",
    defensa: "Hasta 30 minutos.", exposicion: "1 hora de preparación y hasta 30 minutos de exposición. Guion de una cara A5, con 120 palabras como máximo.",
    peso: "Programación, 30 %; unidad, 70 %. Hace falta un 2,5 en cada parte y un 5 en total.", penalizacion: "Si no cumple los requisitos, la programación se invalida y la persona figura como no presentada.",
    rubricas: [
      { titulo: "Programación: documento escrito (30 % de esta parte)", filas: [["Justificación", 3], ["Expresión escrita", 3], ["Contextualización", 3], ["Estructura", 21]] },
      { titulo: "Programación: defensa oral (70 % de esta parte)", filas: [["Presentación e introducción", 3.5], ["Marco legislativo", 3.5], ["Competencias, saberes, criterios y concreción curricular", 6], ["Principios pedagógicos", 1], ["Orientaciones pedagógicas", 2.5], ["Procedimientos de evaluación y criterios de calificación", 5], ["Evaluación inicial", 3.5], ["Atención a la diversidad", 7], ["Materiales y recursos", 3.5], ["Evaluación", 9], ["Evaluación de la programación", 1.5], ["Actividades complementarias y extraescolares", 2], ["Expresión oral", 11], ["Uso de la pizarra", 2], ["Final de la defensa", 7], ["Bibliografía", 2]] },
      { titulo: "Unidad didáctica o situación de aprendizaje", filas: [["Presentación e introducción", 4], ["Centro de interés", 4], ["Descripción", 4], ["Asociación de competencias específicas", 4], ["Concreción curricular", 5], ["Integración de los aprendizajes", 5], ["Secuencia didáctica", 12], ["Metodología", 16], ["Evaluación", 20], ["Expresión oral", 15], ["Uso de la pizarra", 3], ["Final de la defensa", 5], ["Normativa", 1], ["Bibliografía", 2]] }
    ],
    notaRubrica: "Puntuación de 2026 para otras especialidades de Secundaria (006 a 019), que sirve de orientación: ese año no hubo plazas de Geografía e Historia ni de Lengua. En 2025 los indicadores eran casi los mismos, pero cada comisión fijaba los puntos. Si una unidad no tiene situación de aprendizaje, se restan 10 puntos sobre 100.",
    fuentes: [["Orden de 21/02/2025 (BOJA)", "https://www.juntadeandalucia.es/boja/2025/38/11"], ["Criterios comunes de 2025", "https://www.juntadeandalucia.es/educacion/portales/documents/20123/1771905/Criterios%20de%20actuaci%C3%B3n%20y%20homogenizaci%C3%B3n%20Cuerpo%20590%20sin%20FP.pdf/ecfd3eab-e635-71ca-6d7e-6babf3122ca1?version=1.0"], ["Criterios comunes de 2026", "https://www.juntadeandalucia.es/educacion/portales/documents/20123/3661183/Homologaci%C3%B3n+tribunales+Firma.pdf/84b69eea-ce98-1277-7e80-07759dea07b5?t=1774428704753"], ["Rúbricas de 2026 (Matemáticas, Música y otras)", "https://sipri.es/wp-content/uploads/2026/04/Rubricas-Criterios-de-Evaluacion-y-Calificacion-Oposiciones-2026.pdf"]]
  },
  "ES-AR": {
    convocatoria: "Orden ECD/137/2025, de 4 de febrero", estado: "2025. La de 2027 está anunciada, sin publicar.",
    paginas: [30, 60], cuenta: "Fuera del cómputo: anexos, portada y contraportada.", formato: "A4, en papel. La letra y el interlineado no los hemos podido confirmar.",
    unidades: [9, null], detalleUnidades: "Unidades numeradas en un índice.",
    defensa: "Hasta 20 minutos.", exposicion: "Hasta 40 minutos de exposición y 15 de debate. Guion de una página A4.",
    peso: "Programación, 40 %; unidad, 60 %.", penalizacion: "Menos 2 puntos, una sola vez, si falta el índice, hay menos de 9 unidades o la extensión no está entre 30 y 60 páginas. Un 0 si no es personal, no va en papel o no corresponde a la especialidad.",
    rubricas: [
      { titulo: "Programación (Geografía e Historia, 2025)", filas: [["Contextualización", 1], ["Elementos de la programación", 5.5], ["Exposición", 3], ["Debate", 0.5]] },
      { titulo: "Unidad didáctica (Geografía e Historia, 2025)", filas: [["Contextualización", 0.6], ["Criterios de evaluación", 1], ["Saberes básicos", 0.8], ["Actividades y situaciones de aprendizaje", 2.5], ["Procedimientos de evaluación", 2], ["Atención a necesidades específicas", 0.6], ["Exposición", 2], ["Debate", 0.5]] }
    ],
    fuentes: [["Convocatoria (BOA)", "https://educa.aragon.es/documents/20126/0/BOA+convocatoria+oposici%C3%B3n+2025.pdf/1b8f761b-bdd9-c64c-6a6d-5d74ac0a2cc0?t=1739260532972"], ["Plantilla de Geografía e Historia", "https://educa.aragon.es/documents/20126/0/para+WEB-GH+Plantilla+evaluaci%C3%B3n+PROG-UD.pdf/b4c22a7d-d629-0ce8-ec44-2521b0e203a6?t=1752234263919"]]
  },
  "ES-AS": {
    convocatoria: "Resolución de 24 de enero de 2025", estado: "2025. La siguiente se espera para enero de 2027.",
    paginas: [null, 30], cuenta: "Los anexos, tablas y materiales cuentan. Fuera: la portada y una hoja final en blanco.", formato: "A4, Arial 11, interlineado sencillo, márgenes de 2 cm.",
    unidades: [10, null], detalleUnidades: "Unidades numeradas en un índice.",
    defensa: "Defensa y unidad comparten 1 hora como máximo.", exposicion: "Hasta 1 hora de preparación. Guion de una cara A4.",
    peso: "Programación, 40 %; unidad, 60 %.", penalizacion: "No presentarla supone desistir de la segunda prueba.",
    fuentes: [["Resolución de 24/01/2025 (copia del BOPA)", "https://www.ecoem.es/wp-content/uploads/2025/02/asturias-convocatoria-oposiciones-2025-profesores.pdf"]]
  },
  "ES-IB": {
    convocatoria: "Resolución de 12 de febrero de 2026", estado: "2026. La de 2027 está anunciada, sin publicar.",
    paginas: [null, 60], cuenta: "Los anexos cuentan. Fuera: la portada.", formato: "A4, Times New Roman 12, interlineado 1,5. En tablas y gráficos, sencillo y letra de 10 como mínimo. Sin hipervínculos.",
    unidades: [12, null], detalleUnidades: "Unidades de programación desarrolladas, cada una con al menos una situación de aprendizaje, según la guía sindical consultada.",
    defensa: "Hasta 20 minutos.", exposicion: "1 hora de preparación, 25 minutos de exposición y 5 de debate. Guion de una cara A4.",
    peso: "Programación, 30 %; unidad, 70 %.", penalizacion: "Menos de 12 unidades: un 0 en la programación. Formato incorrecto: 1 punto menos en la segunda prueba.",
    fuentes: [["Convocatoria (copia del BOIB)", "https://www.campuseducacion.com/blog/wp-content/uploads/2026/02/Convocatoria-Oposiciones-EEMM-y-MAESTROS-2026-Islas-Baleares.pdf"], ["Guía de CCOO", "https://illesbalears.fe.ccoo.es/3a46432a6533471a138af0b186def63e000063.pdf"]]
  },
  "ES-CN": {
    convocatoria: "Orden de 11 de abril de 2025", estado: "2025. Las pruebas de 2027 están previstas, sin convocatoria.",
    paginas: [25, 50], cuenta: "Los anexos y la bibliografía cuentan. Fuera: portada, índice y contraportada.", formato: "A4, Times New Roman 11, interlineado sencillo. En tablas, letra de 8 como mínimo.",
    unidades: [6, 12], detalleUnidades: "Unidades didácticas o situaciones de aprendizaje, numeradas y tituladas.",
    defensa: "Hasta 15 minutos.", exposicion: "45 minutos de preparación y 30 de exposición. Guion de un folio.",
    peso: "Nota global de 0 a 10; no se detalla un reparto.", penalizacion: "Menos de 25 páginas, 1 punto; cada página de más, 0,25; sin portada o sin índice, 0,20; letra incorrecta, desde 0,5; cada falta de ortografía, 0,2, con un máximo de 1. Copiada o ya publicada: un 0.",
    fuentes: [["Orden de 11/04/2025 (BOC)", "https://www.gobiernodecanarias.org/boc/archivo/2025/077/pda/1484.html"]]
  },
  "ES-CB": {
    convocatoria: "Orden EDU/12/2025, de 27 de marzo", estado: "Pruebas de 2026. La siguiente está anunciada, sin publicar.",
    paginas: [null, 60], cuenta: "Los anexos cuentan. Fuera: la portada.", formato: "A4 vertical a una cara, Arial 12, interlineado 1,5, márgenes de 2,5 cm.",
    unidades: [10, 15], detalleUnidades: "Sin el número de unidades exigido, la programación tiene un 0.",
    defensa: "Defensa y unidad comparten 1 hora como máximo.", exposicion: "1 hora de preparación y hasta 15 minutos de debate. Guion de una cara A4.",
    peso: "Nota global de 0 a 10; no se detalla un reparto.", penalizacion: "Formato incorrecto: hasta 1 punto menos en la programación.",
    fuentes: [["Orden EDU/12/2025 (BOC)", "https://boc.cantabria.es/boces/verAnuncioAction.do?idAnuBlob=418148"]]
  },
  "ES-CL": {
    convocatoria: "Convocatoria de 2026", estado: "2026. En 2027 convoca Maestros, no Secundaria.",
    paginas: [null, 60], cuenta: "Fuera del cómputo: índice, portada, anexos y material de apoyo.", formato: "A4, Arial 12, interlineado sencillo, 6 puntos entre párrafos. Márgenes: 3 cm arriba e izquierda, 2 cm abajo y derecha.",
    unidades: [10, 30], detalleUnidades: "Unidades numeradas.",
    defensa: "Hasta 30 minutos.", exposicion: "1 hora de preparación. Defensa y unidad comparten 1 hora, más 15 minutos de preguntas. Guion de una cara.",
    peso: "Nota global de 0 a 10; no se detalla un reparto.", penalizacion: "Menos de 10 unidades: se entiende que desistes. Cada fallo de formato o extensión, 0,5; sin índice, sin portada o sin numerar, 0,25 cada uno. Si falta un elemento básico del currículo o no es propia, un 0.",
    criterios: { titulo: "Lo que valora el anexo VII (sin puntos)", lista: ["Programación: justificación, coherencia y visión de conjunto; dominio en la defensa; presentación formal; desarrollo de todos los apartados según la ley.", "Unidad: comunicación y claridad; contexto, estructura y justificación; elementos del currículo adaptados y bien secuenciados; metodología, recursos y atención a la diversidad."] },
    fuentes: [["Anexo VII: criterios y penalización", "https://www.educa.jcyl.es/profesorado/es/oposiciones/oposiciones-secundaria-cuerpos/oposiciones-pes-cuerpos-2026/oposiciones-2026-secundaria-cuerpos-convocatoria.ficheros/1855931-ANEXO%20VII_Criterios%20de%20evaluaci%C3%B3n%20y%20penalizaci%C3%B3n.pdf"], ["Convocatoria 2026 (Junta)", "https://www.educa.jcyl.es/profesorado/es/oposiciones/oposiciones-secundaria-cuerpos/oposiciones-pes-cuerpos-2026/oposiciones-2026-secundaria-cuerpos-convocatoria"], ["Resumen de un preparador", "https://oposicionesgeografiahistoria.es/convocatoria-de-oposiciones-castilla-y-leon-2026/"]]
  },
  "ES-CM": {
    convocatoria: "Resolución de 23 de enero de 2025", estado: "2025. La siguiente se espera entre enero y abril de 2027.",
    paginas: [null, 60], cuenta: "Folios a una cara. Los anexos y los índices cuentan. Fuera: la portada.", formato: "A4, Arial 12, interlineado sencillo. Encabezado y notas al pie pueden ir en letra menor.",
    unidades: [12, null], detalleUnidades: "Unidades numeradas en un índice.",
    defensa: "Hasta 30 minutos.", exposicion: "1 hora de preparación. Defensa y unidad comparten 1 hora. Guion de un folio.",
    peso: "Nota global de 0 a 10; no se detalla un reparto.", penalizacion: "Que no sea personal e individual se valora negativamente. Los criterios no fijan descuentos por formato.",
    criterios: { titulo: "Lo que valoró Geografía e Historia en 2025 (sin puntos)", lista: ["Programación, documento: presentación, organización, estructura y coherencia interna.", "Programación, exposición: orden y claridad, vocabulario didáctico, comunicación y ajuste al tiempo.", "Programación, contenido: justificación, marco legislativo, objetivos, competencias, saberes temporalizados, criterios, metodología, inclusión, actividades complementarias, evaluación del alumnado y de la enseñanza, relación con los planes del centro, conclusión y bibliografía.", "Unidad: contextualización, objetivos, competencias, saberes, metodología y actividades, evaluación y exposición."] },
    fuentes: [["Criterios oficiales de Geografía e Historia 2025 (ZIP)", "https://educacion.castillalamancha.es/sites/default/files/2025-06/GEOGRAF%C3%8DA%20E%20HISTORIA.zip"], ["Portal de la convocatoria", "https://educacion.castillalamancha.es/profesorado/oposiciones/concurso-oposicion-ensenanzas-medias-2025"]]
  },
  "ES-CT": {
    convocatoria: "Resolución EDF/4211/2026", estado: "Pruebas de 2027, ya convocadas: 40 plazas de Geografía e Historia.",
    paginas: [null, 70], cuenta: "Fuera del cómputo: portada, índice y bibliografía. Los anexos van aparte, con 20 páginas como máximo.", formato: "A4, Arial 11, interlineado 1,5. En tablas, letra de 9 como mínimo.",
    unidades: [6, 8], detalleUnidades: "Situaciones de aprendizaje desarrolladas. Con menos de seis, la prueba se invalida.",
    defensa: "Hasta 15 minutos.", exposicion: "45 minutos en total con la defensa, más 10 de preguntas. Guion de un folio por las dos caras.",
    peso: "Nota global de 0 a 10; no se detalla un reparto.", penalizacion: "Un guion distinto del entregado invalida la prueba. Si hay fraude en la autoría, puede no evaluarse.",
    fuentes: [["Resolución EDF/4211/2026, indexada", "https://secundaria.info/docu/professorat:oposicions:2027:convocatoriaindexada"], ["Página oficial", "https://web.gencat.cat/es/generalitat/treballar-generalitat/oposicions/funcionari/educacio/convocatoria-edf-4211-2026"]]
  },
  "ES-VC": {
    convocatoria: "Orden 30/2026", estado: "Pruebas de 2027, ya convocadas: 115 plazas de Geografía e Historia.",
    paginas: [null, 60], cuenta: "Fuera del cómputo: portada, índice y anexos. Los anexos, 15 páginas como máximo.", formato: "A4, Times New Roman 12, interlineado 1,5. En tablas y gráficos, sencillo y letra de 10 como mínimo. Hipervínculos, solo en la bibliografía.",
    unidades: [6, null], detalleUnidades: "Situaciones de aprendizaje desarrolladas. Con menos de seis, la prueba se invalida.",
    defensa: "Hasta 20 minutos.", exposicion: "45 minutos en total con la defensa, más 5 de preguntas.",
    peso: "Nota global de 0 a 10; no se detalla un reparto.", penalizacion: "Formato incorrecto: hasta 1 punto menos en la segunda prueba. Si no es propia, un 0.",
    notaRubrica: "Los criterios de 2027 aún no están. Los de Geografía e Historia de 2025 están publicados por la Conselleria, pero no los hemos podido abrir.",
    fuentes: [["Orden 30/2026 (DOGV)", "https://dogv.gva.es/datos/2026/12/14/pdf/2026_38801_es.pdf"], ["Resumen consultado", "https://aprobaos.com/comunitat-valenciana/programacion-didactica/"], ["Criterios de Geografía e Historia 2025", "https://ceice.gva.es/documents/162909733/392489790/205+GEOGRAFiA+I+HIST%C3%92RIA_DOC1_CRITAV_VAL-2_signed.pdf/9534cfb3-c290-2d21-b265-0d7d737150ec"]],
    aviso: "Datos tomados de un resumen, no de la orden: contrástalos con el DOGV."
  },
  "ES-EX": {
    convocatoria: "Resolución de 14 de marzo de 2025", estado: "2025. La siguiente se espera en enero de 2027.",
    paginas: [null, 60], cuenta: "Folios a una cara. La portada y los anexos cuentan.", formato: "A4, Arial 12, doble espacio.",
    unidades: [12, null], detalleUnidades: "Unidades numeradas.",
    defensa: "Hasta 30 minutos.", exposicion: "1 hora de preparación, hasta 30 minutos de exposición y 10 de preguntas. Guion de una cara, sin contenido curricular y con 20 palabras como máximo.",
    peso: "Media de las dos partes. Hace falta un 5 en cada una.", penalizacion: "Menos 10 puntos si no es A4, va a doble cara o no sigue el currículo. Menos 2 si hay menos de 12 unidades, falta el índice, falta tu nombre en las hojas o falta un elemento curricular (por cada uno). Letra o interlineado: 0,5 por página.",
    fuentes: [["Resolución de 14/03/2025 (DOE)", "https://doe.juntaex.es/pdfs/doe/2025/560o/25060902.pdf"]]
  },
  "ES-GA": {
    convocatoria: "Orden de 18 de febrero de 2026", estado: "2026, con 35 plazas de ingreso. La de 2027 está anunciada, sin publicar.",
    paginas: [null, 60], cuenta: "El índice cuenta. Fuera: anexos, portada y contraportada.", formato: "A4, Arial 12, doble espacio, salvo en las tablas.",
    unidades: [15, null], detalleUnidades: "Unidades numeradas, en ESO o Bachillerato.",
    defensa: "Hasta 20 minutos.", exposicion: "1 hora de preparación, 30 minutos de exposición y 10 de debate.",
    peso: "Programación, 40 %; unidad, 60 %.", penalizacion: "Quien no cumple el formato o la extensión queda excluido.",
    rubricas: [
      { titulo: "Programación (anexo VII)", filas: [["Concreción del currículo", 0.5], ["Relación y secuencia de unidades", 0.75], ["Diseño de las unidades", 0.75], ["Evaluación y criterios de calificación", 1], ["Recuperación", 1], ["Medidas de refuerzo", 1], ["Educación en valores y actividades complementarias", 0.5], ["Seguimiento y evaluación de la práctica docente", 0.5], ["Otros aspectos", 4]] },
      { titulo: "Unidad didáctica (anexo VII)", filas: [["Justificación y contexto", 0.5], ["Elementos de la unidad", 1], ["Diseño de las actividades", 1.5], ["Metodología, recursos y materiales", 1], ["Evaluación", 1.5], ["Medidas de refuerzo", 0.5], ["Debate", 1], ["Otros aspectos", 3]] }
    ],
    fuentes: [["Orden de 18/02/2026 (DOG)", "https://www.xunta.gal/dog/Publicados/2026/20260223/AnuncioG0761-190226-0001_es.html"]]
  },
  "ES-MD": {
    convocatoria: "Resolución de 20 de febrero de 2025", estado: "2025. La siguiente se espera entre finales de 2026 y febrero de 2027.",
    paginas: [null, 80], cuenta: "Los anexos y materiales cuentan. Fuera: la portada.", formato: "A4 a una cara, Arial 12, doble espacio, salvo en las tablas, márgenes de 2,54 cm.",
    unidades: [12, null], detalleUnidades: "Unidades didácticas, de trabajo o situaciones de aprendizaje, numeradas en el índice.",
    defensa: "Hasta 20 minutos.", exposicion: "1 hora de preparación, 30 minutos de exposición y 10 de debate. Guion de una cara A4.",
    peso: "Programación, 30 %; unidad, 70 %.", penalizacion: "Formato incorrecto: hasta 5 puntos. Más de 80 páginas: 2 puntos, y el exceso no se lee. Menos de 12 unidades o autoría ajena: un 0. No se permite usar inteligencia artificial.",
    rubricas: [
      { titulo: "Programación (Geografía e Historia, 2025)", filas: [["Presentación formal e índice", 0.5], ["Introducción y contexto del centro", 0.5], ["Relación con objetivos y competencias", 0.5], ["Distribución temporal en unidades", 2], ["Objetivos, contenidos, criterios, evaluación y práctica docente", 2.5], ["Metodología, recursos y materiales", 1], ["Uso de las TIC", 1], ["Atención a la diversidad", 2]] },
      { titulo: "Unidad didáctica (Geografía e Historia, 2025)", filas: [["Presentación de la unidad", 7], ["Defensa y debate", 3]] }
    ],
    fuentes: [["Criterios de Geografía e Historia 2025", "https://www.comunidad.madrid/docs/assets/2025/06/12/rh03_257_2025_ce_590005.pdf"], ["Resolución de 20/02/2025 (BOCM)", "https://www.bocm.es/boletin/CM_Orden_BOCM/2025/02/28/BOCM-20250228-17.PDF"]]
  },
  "ES-MC": {
    convocatoria: "Orden de 18 de diciembre de 2026", estado: "Pruebas de 2027, ya convocadas. Solicitudes del 12 de enero al 1 de febrero.",
    paginas: [null, 70], cuenta: "El índice, los anexos y la bibliografía cuentan. Fuera: la portada.", formato: "A4, Arial 11 también en tablas y notas, interlineado sencillo.",
    unidades: [12, 12], detalleUnidades: "El índice debe listar doce unidades. Si no, la unidad sale del temario oficial.",
    defensa: "Hasta 30 minutos.", exposicion: "1 hora de preparación. La prueba dura 1 h 30 min, con 15 minutos de debate. Guion de una cara.",
    peso: "Sobre 10: programación, 3; unidad, 5,5; debate, 1,5.", penalizacion: "Si falla la extensión, la letra, el interlineado o el A4, la programación tiene un 0. Cada falta de lengua, 0,5, con un máximo de 3.",
    rubricas: [
      { titulo: "Programación (Geografía e Historia, 2027)", filas: [["Presentación, originalidad e innovación", 0.25], ["Justificación y contextualización", 0.25], ["Elementos del currículo y evaluación", 1.5], ["Atención a necesidades específicas", 1]] },
      { titulo: "Unidad didáctica (Geografía e Historia, 2027)", filas: [["Contextualización", 0.15], ["Objetivos", 0.5], ["Competencias", 0.25], ["Saberes básicos", 0.5], ["Metodología y actividades", 2], ["Criterios y procedimiento de evaluación", 1.8], ["Exposición", 0.3]] },
      { titulo: "Debate (Geografía e Historia, 2027)", filas: [["Corrección y concreción", 1], ["Argumentos y datos actualizados", 0.5]] }
    ],
    fuentes: [["Orden de 18/12/2026 (BORM)", "https://www.borm.es/services/anuncio/ano/2026/numero/6448/pdf?id=847132"], ["Anexo de aspectos formales", "https://www.diariodeuninterinonopreferente.com/wp-content/uploads/2026/12/Anexo-VII-Aspectos-formales-programacion.pdf"], ["Criterios por especialidad", "https://www.diariodeuninterinonopreferente.com/wp-content/uploads/2026/12/Anexos-criterios-valoracion-especificos.pdf"]]
  },
  "ES-NC": {
    convocatoria: "Resolución 232/2026, de 15 de septiembre", estado: "Pruebas de 2027, ya convocadas: 20 plazas en castellano y 12 en euskera.",
    paginas: [null, 50], cuenta: "Los anexos cuentan. Fuera: portada, contraportada e índice.", formato: "A4, Arial 12, interlineado sencillo. En gráficas y tablas, Arial 10 como mínimo. Los hipervínculos y códigos QR no se tienen en cuenta.",
    unidades: [10, null], detalleUnidades: "Unidades numeradas.",
    defensa: "Hasta 30 minutos.", exposicion: "1 hora de preparación, 30 minutos de exposición y 15 de debate. Guion de una hoja A4 por las dos caras.",
    peso: "Programación, 30 %; unidad, 70 %.", penalizacion: "Fallos de forma: 50 % menos en la programación. Plagio o copia: exclusión.",
    criterios: { titulo: "Lo que valora el anexo V (sin puntos)", lista: ["Programación: organización, contenido técnico, contenido didáctico y competencia comunicativa.", "Unidad: aspectos generales, objetivos, actividades, evaluación y competencia comunicativa."] },
    fuentes: [["Resolución 232/2026 (copia del BON)", "https://www.campuseducacion.com/blog/wp-content/uploads/2026/10/Convocatoria-Oposiciones-2027-Navarra.pdf"]]
  },
  "ES-PV": {
    convocatoria: "Orden de 24 de febrero de 2025", estado: "2025. La siguiente se espera entre finales de 2027 y principios de 2028.",
    paginas: [40, 60], cuenta: "Folios a una cara. Fuera: portada, índice y bibliografía. No se admiten anexos.", formato: "A4. La letra y el interlineado no los hemos podido confirmar.",
    unidades: [9, null], detalleUnidades: "Unidades o situaciones de aprendizaje, numeradas desde el 1. No se admite una unidad 0 ni de presentación.",
    defensa: "Hasta 20 minutos.", exposicion: "1 hora de preparación, 50 minutos en total con la defensa y 10 de preguntas. Guion de un folio por las dos caras.",
    peso: "Programación, 30 %; unidad, 70 %.", penalizacion: "Un 0 en la programación si falla la extensión, el formato, el mínimo de 9 unidades o el currículo oficial.",
    criterios: { titulo: "Lo que valora el anexo VI (sin puntos)", lista: ["Programación: requisitos de la convocatoria, estructura y contenido, y presentación.", "Unidad: adecuación al grupo y al centro, coherencia entre objetivos, criterios y actividades, uso de las TIC y diseño universal para el aprendizaje."] },
    fuentes: [["Orden de 24/02/2025 (BOPV)", "https://www.euskadi.eus/bopv2/datos/2025/03/2501059a.pdf"]]
  },
  "ES-RI": {
    convocatoria: "Convocatoria de febrero de 2025", estado: "2025. La de 2027 está anunciada, sin publicar.",
    paginas: [null, 60], cuenta: "Fuera del cómputo: portada, contraportada e índice. Lo que exceda no se valora.", formato: "A4 a una cara, Arial 12, interlineado sencillo como mínimo.",
    unidades: [12, null], detalleUnidades: "Unidades numeradas.",
    defensa: "Defensa y unidad comparten 50 minutos como máximo.", exposicion: "1 hora de preparación y 10 minutos de debate. Guion de una cara.",
    peso: "Nota global de 0 a 10; no se detalla un reparto.", penalizacion: "El incumplimiento formal se valora negativamente, pero no impide la evaluación.",
    fuentes: [["Convocatoria (BOR)", "https://ias1.larioja.org/boletin/Bor_Boletin_visor_Servlet?referencia=33309042-1-PDF-567548"], ["Resumen de un preparador", "https://oposicionesgeografiahistoria.es/convocatoria-oposiciones-secundaria-geografia-e-historia-en-la-rioja-2025/"]],
    aviso: "Datos tomados de un resumen, no del boletín: contrástalos con el BOR."
  },
  "ES-CE": {
    convocatoria: "Resolución de 29 de diciembre de 2025 (Ministerio)", estado: "2026. Comprueba si tu convocatoria incluye Geografía e Historia: no la hemos localizado en esta.",
    paginas: [null, 60], cuenta: "Folios a una cara. Fuera: portada, índice y anexos.", formato: "A4, Times New Roman 12, interlineado sencillo.",
    unidades: [12, null], detalleUnidades: "Unidades numeradas en un índice.",
    defensa: "Hasta 30 minutos.", exposicion: "1 hora de preparación, 30 minutos de exposición y 10 de debate.",
    peso: "Nota global de 0 a 10; no se detalla un reparto.", penalizacion: "Si no es propia, no se califica.",
    fuentes: [["Resolución de 29/12/2025 (BOE)", "https://www.boe.es/boe/dias/2025/12/31/pdfs/BOE-A-2025-27152.pdf"]]
  }
};
programacion["ES-ML"] = programacion["ES-CE"];

// Texto de un límite [mínimo, máximo].
function limite([minimo, maximo]) {
  if (minimo && maximo) return minimo === maximo ? String(minimo) : `De ${minimo} a ${maximo}`;
  return maximo ? `${maximo} como máximo` : `${minimo} como mínimo`;
}
