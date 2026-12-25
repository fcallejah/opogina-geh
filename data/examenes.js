// Añade únicamente documentos contrastados; consulta el formato en README.md.
const examenes = [
  {
    id: "cl-2026-t12",
    ccaa: "ES-CL", ano: 2026, titulo: "Primera prueba: práctico",
    convocatoria: "Turnos 1 y 2", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1YGUtPdX4GIcIreZp9b682WL39DcSScDW/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpsegovia/es/personal-docente-laboral/oposiciones-pes-cuerpos-2026/oposiciones-pes-geografia-historia.ficheros/1936608-005_Primera_Prueba_%28Pr%C3%A1ctico%29_Turnos1_2.pdf" }
  },
  {
    ccaa: "ES-CL", ano: 2026, titulo: "Primera prueba: tema",
    convocatoria: "Turnos 1 y 2", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1WCFZ_gtMONV3C6FJNpzVuVwiCzmDc9oc/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpsegovia/es/personal-docente-laboral/oposiciones-pes-cuerpos-2026/oposiciones-pes-geografia-historia.ficheros/1936609-005_Primera_Prueba_%28Tema%29_Turnos1_2.pdf" }
  },
  {
    id: "cl-2026-fm",
    ccaa: "ES-CL", ano: 2026, titulo: "Primera prueba: práctico de fuerza mayor",
    convocatoria: "Turnos 1 y 2 · Fuerza mayor", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1YrTvYIEfkTlNnIJfiJcA236Br3qW0Zxt/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpsegovia/es/personal-docente-laboral/oposiciones-pes-cuerpos-2026/oposiciones-pes-geografia-historia.ficheros/1936610-005_Primera_Prueba_%28Pr%C3%A1ctico%29_Turnos1_2_FuerzaMayor.pdf" }
  },
  {
    ccaa: "ES-CL", ano: 2026, titulo: "Primera prueba: tema de fuerza mayor",
    convocatoria: "Turnos 1 y 2 · Fuerza mayor", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1b2aEhaQF7RdAaVYiWoU3lxGRVly7WDjq/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpsegovia/es/personal-docente-laboral/oposiciones-pes-cuerpos-2026/oposiciones-pes-geografia-historia.ficheros/1936611-005_Primera_Prueba_%28Tema%29_Turnos1_2_FuerzaMayor.pdf" }
  },
  {
    id: "cl-2026-t5",
    ccaa: "ES-CL", ano: 2026, titulo: "Primera prueba: práctico",
    convocatoria: "Turno 5", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1DbBqfmuRHiyPHyhyWeUneCsm-ZA_TrcH/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpsegovia/es/personal-docente-laboral/oposiciones-pes-cuerpos-2026/oposiciones-pes-geografia-historia.ficheros/1936612-005_Pr%C3%A1ctico_Turno5.pdf" }
  },
  {
    id: "ga-2026-a",
    ccaa: "ES-GA", ano: 2026, titulo: "Primera prueba: práctico, opción A",
    convocatoria: "Se elige la opción A o la B", tipo: "Práctico",
    drive: "https://drive.google.com/drive/folders/14GM6E43m1BJNLEGNTR24qoMel8n2sQvy",
    reconstruccion: "documentos/2026-Galicia-examen-geh.pdf",
    fuente: { tipo: "Enunciado oficial · Xunta de Galicia", url: "https://www.edu.xunta.gal/oposicions/" },
    nota: "La reconstrucción parte de fotografías del examen y no está cotejada con el original, que se descarga en la web de la Xunta con un código de verificación: Consultas públicas › 23/02/2026 S › 590 › 005 › tribunal 1 › «Opción A prácticos»."
  },
  {
    id: "ga-2026-b",
    ccaa: "ES-GA", ano: 2026, titulo: "Primera prueba: práctico, opción B",
    convocatoria: "Se elige la opción A o la B", tipo: "Práctico",
    drive: "https://drive.google.com/drive/folders/14GM6E43m1BJNLEGNTR24qoMel8n2sQvy",
    reconstruccion: "documentos/2026-Galicia-examen-geh.pdf",
    fuente: { tipo: "Enunciado oficial · Xunta de Galicia", url: "https://www.edu.xunta.gal/oposicions/" },
    nota: "La reconstrucción parte de fotografías del examen y no está cotejada con el original, que se descarga en la web de la Xunta con un código de verificación: Consultas públicas › 23/02/2026 S › 590 › 005 › tribunal 1 › «Opción B prácticos»."
  },
  {
    ccaa: "ES-GA", ano: 2026, titulo: "Primera prueba: rúbricas",
    convocatoria: "Prácticos y temas 5, 8, 47 y 56", tipo: "Rúbricas",
    fuente: { tipo: "Documento oficial · Xunta de Galicia", url: "https://www.edu.xunta.gal/oposicions/" },
    nota: "Se descarga en la web de la Xunta con un código de verificación: Consultas públicas › 23/02/2026 S › 590 › 005 › tribunal 1."
  },
  {
    ccaa: "ES-CL", ano: 2018, titulo: "Primera prueba: práctico",
    convocatoria: "Turnos 1 y 2", tipo: "Práctico",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpleon/en/personal-docente-laboral/oposiciones-pes-cuerpos-2018/oposiciones-pes-2018-geografia-historia.files/1243018-0590-_005_GEOGRAFIA%20E%20HISTORIA_PRUEBA%20PR%C3%81CTICA.pdf" }
  },
  {
    ccaa: "ES-MD", ano: 2021, titulo: "Práctico: historia, historia del arte y geografía",
    convocatoria: "Proceso selectivo 2021", tipo: "Práctico",
    fuente: { tipo: "Enunciado oficial · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2021/06/21/edu_rh03_2021_exam_590005_geografia_e_historia.pdf" }
  },
  {
    ccaa: "ES-MD", ano: 2023, titulo: "Práctico: documentos artístico, histórico y geográfico",
    convocatoria: "Proceso selectivo 2023 · Reposición", tipo: "Práctico",
    fuente: { tipo: "Documentos de examen · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2023/06/26/rh03_257_2023_exam_r_590005.pdf" }
  },
  {
    ccaa: "ES-MD", ano: 2025, titulo: "Práctico: documentos artístico, histórico y geográfico",
    convocatoria: "Proceso selectivo 2025", tipo: "Práctico",
    fuente: { tipo: "Documentos de examen · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2025/06/21/rh03_257_2025_exam_590005.pdf" }
  },
  {
    ccaa: "ES-VC", ano: 2025, titulo: "Primera prueba, parte B: práctico",
    convocatoria: "Orden 1/2025", tipo: "Práctico",
    fuente: { tipo: "Enunciado oficial · Generalitat Valenciana", url: "https://ceice.gva.es/documents/162909733/396220826/205.pdf/e230c31f-a8f8-0b55-d8c0-3fdcb343b133" }
  },
  {
    // El documento dice «OPE 2020»; incluye datos de 2021. Confirmar el año del examen.
    ccaa: "ES-PV", ano: 2021, titulo: "Práctico (castellano y euskera)",
    convocatoria: "OPE 2020 · año del examen por confirmar", tipo: "Práctico",
    fuente: { tipo: "Enunciado oficial · Gobierno Vasco", url: "https://www.euskadi.eus/contenidos/informacion/langile_d_ope_sec_fp_2020_azte/eu_def/adjuntos/BH/Geografia_eta_historia_Geografia_e_historia_cast_eusk.pdf" }
  }
];
