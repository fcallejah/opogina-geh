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
    reconstruccion: "documentos/2026-Galicia-examen-geh.pdf",
    fuente: { tipo: "Enunciado oficial · Xunta de Galicia", url: "https://www.edu.xunta.gal/oposicions/" },
    nota: "La reconstrucción parte de fotografías del examen y no está cotejada con el original, que se descarga en la web de la Xunta con un código de verificación: Consultas públicas › 23/02/2026 S › 590 › 005 › tribunal 1 › «Opción A prácticos»."
  },
  {
    id: "ga-2026-b",
    ccaa: "ES-GA", ano: 2026, titulo: "Primera prueba: práctico, opción B",
    convocatoria: "Se elige la opción A o la B", tipo: "Práctico",
    reconstruccion: "documentos/2026-Galicia-examen-geh.pdf",
    fuente: { tipo: "Enunciado oficial · Xunta de Galicia", url: "https://www.edu.xunta.gal/oposicions/" },
    nota: "La reconstrucción parte de fotografías del examen y no está cotejada con el original, que se descarga en la web de la Xunta con un código de verificación: Consultas públicas › 23/02/2026 S › 590 › 005 › tribunal 1 › «Opción B prácticos»."
  },
  {
    ccaa: "ES-GA", ano: 2026, titulo: "Primera prueba: rúbricas",
    convocatoria: "Prácticos y temas 5, 8, 47 y 56", tipo: "Rúbricas",
    fuente: { tipo: "Documento oficial · Xunta de Galicia", url: "https://www.edu.xunta.gal/oposicions/" },
    nota: "Se descarga en la web de la Xunta con un código de verificación: Consultas públicas › 23/02/2026 S › 590 › 005 › tribunal 1."
  }
];
