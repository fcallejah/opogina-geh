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
    drive: "https://drive.google.com/file/d/1oX9GVbFol32s2DcJSpRjVYB9ISewUsrB/view",
    reconstruccion: "documentos/2026-Galicia-examen-geh.pdf",
    fuente: { tipo: "Enunciado oficial · Xunta de Galicia", url: "https://www.edu.xunta.gal/oposicions/" },
    nota: "La reconstrucción parte de fotografías del examen y no está cotejada con el original, que se descarga en la web de la Xunta con un código de verificación: Consultas públicas › 23/02/2026 S › 590 › 005 › tribunal 1 › «Opción A prácticos»."
  },
  {
    id: "ga-2026-b",
    ccaa: "ES-GA", ano: 2026, titulo: "Primera prueba: práctico, opción B",
    convocatoria: "Se elige la opción A o la B", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1oX9GVbFol32s2DcJSpRjVYB9ISewUsrB/view",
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
    id: "cl-2018",
    ccaa: "ES-CL", ano: 2018, titulo: "Primera prueba: práctico",
    convocatoria: "Turnos 1 y 2", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1FkFTPuFdIFd8F6vGTDN9oZgVzV_hGdOl/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpleon/en/personal-docente-laboral/oposiciones-pes-cuerpos-2018/oposiciones-pes-2018-geografia-historia.files/1243018-0590-_005_GEOGRAFIA%20E%20HISTORIA_PRUEBA%20PR%C3%81CTICA.pdf" }
  },
  {
    id: "md-2021",
    ccaa: "ES-MD", ano: 2021, titulo: "Práctico: historia, historia del arte y geografía",
    convocatoria: "Proceso selectivo 2021", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/13O1JFtV_ZMQBgdpQZCLq8kil5Zd4UR-a/view",
    fuente: { tipo: "Enunciado oficial · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2021/06/21/edu_rh03_2021_exam_590005_geografia_e_historia.pdf" }
  },
  {
    id: "md-2023-r",
    ccaa: "ES-MD", ano: 2023, titulo: "Práctico: documentos artístico, histórico y geográfico",
    convocatoria: "Proceso selectivo 2023 · Reposición", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1YVxcRWDA4puuYBqyo3-uzLcKdjVJ4auf/view",
    fuente: { tipo: "Documentos de examen · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2023/06/26/rh03_257_2023_exam_r_590005.pdf" }
  },
  {
    id: "md-2025",
    ccaa: "ES-MD", ano: 2025, titulo: "Práctico: documentos artístico, histórico y geográfico",
    convocatoria: "Proceso selectivo 2025", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1-cASnhIe_xrR7pbd7qbJlQas16Ah4DlL/view",
    fuente: { tipo: "Documentos de examen · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2025/06/21/rh03_257_2025_exam_590005.pdf" }
  },
  {
    id: "vc-2025",
    ccaa: "ES-VC", ano: 2025, titulo: "Primera prueba, parte B: práctico",
    convocatoria: "Orden 1/2025", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1C8uPxpceMEaKuiM4wcCuqTmD4igWr_j5/view",
    fuente: { tipo: "Enunciado oficial · Generalitat Valenciana", url: "https://ceice.gva.es/documents/162909733/396220826/205.pdf/e230c31f-a8f8-0b55-d8c0-3fdcb343b133" }
  },
  {
    // El documento dice «OPE 2020»; incluye datos de 2021. Confirmar el año del examen.
    id: "pv-2021",
    ccaa: "ES-PV", ano: 2021, titulo: "Práctico (castellano y euskera)",
    convocatoria: "OPE 2020 · año del examen por confirmar", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/14Lgz9zRI900WROxr58tTOsN7ldjR08hD/view",
    fuente: { tipo: "Enunciado oficial · Gobierno Vasco", url: "https://www.euskadi.eus/contenidos/informacion/langile_d_ope_sec_fp_2020_azte/eu_def/adjuntos/BH/Geografia_eta_historia_Geografia_e_historia_cast_eusk.pdf" }
  },
  {
    ccaa: "ES-IB", ano: 2026, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2026 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1eQVHasSmwubsTNL1bXYbv7m4gH_PXfHV/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=071_0590005A.PDF&convoc=181" }
  },
  {
    ccaa: "ES-IB", ano: 2026, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2026 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/17SOyN-NSf8XJitq368JyVDjtxNaUHqLS/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=071_0590005B.PDF&convoc=181" }
  },
  {
    ccaa: "ES-IB", ano: 2026, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2026 · Eivissa i Formentera", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1panhr3O8OFQ0RcZfyD3wZ_x_d_klEl5B/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=073_0590005A.PDF&convoc=181" }
  },
  {
    ccaa: "ES-IB", ano: 2026, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2026 · Eivissa i Formentera", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/16ez9BdDDW8O7mJTgzNKTevyRjm1WCeYw/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=073_0590005B.PDF&convoc=181" }
  },
  {
    id: "ex-2025",
    ccaa: "ES-EX", ano: 2025, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2025", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1kSKX63TxE7kUCDsqearkaB7JCh9pDQz0/view",
    fuente: { tipo: "Enunciados oficiales (ZIP) · Junta de Extremadura", url: "https://profex.educarex.es/documents/20182/302857/Enunciados+590+-+Oposiciones+2025.zip/d5df664f-c07c-45e9-ad04-dc7123a05752" },
    nota: "Es un ZIP con varias especialidades: busca Geografía e Historia (005)."
  },
  {
    id: "an-2025",
    ccaa: "ES-AN", ano: 2025, titulo: "Primera prueba, parte A: práctico, opciones A y B",
    convocatoria: "Orden de 21/02/2025", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1hvNAk3nwjv24b4JJGYaKVLTUiA4ua1Uw/view",
    fuente: { tipo: "Enunciado oficial · Junta de Andalucía", url: "https://www.juntadeandalucia.es/educacion/portales/documents/20123/2642358/590-005%20GEOGRAFIA%20E%20HISTORIA.pdf/dc1c059d-85fa-bb08-0c8e-d4937d1abf1b" }
  },
  {
    ccaa: "ES-CM", ano: 2025, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2025", tipo: "Práctico",
    fuente: { tipo: "Recopilación no oficial · David Molina, preparador", url: "https://preparadoroposicionesgeografiahistoria.es/soluciones-examen-oposiciones-geografia-e-historia-2025/castilla-la-mancha/" },
    nota: "Página de un preparador; incluye referencias o comentarios para la solución."
  },
  {
    ccaa: "ES-MC", ano: 2025, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2025", tipo: "Práctico",
    fuente: { tipo: "Recopilación no oficial · David Molina, preparador", url: "https://preparadoroposicionesgeografiahistoria.es/soluciones-examen-oposiciones-geografia-e-historia-2025/murcia/" },
    nota: "Página de un preparador; incluye referencias o comentarios para la solución."
  },
  {
    ccaa: "ES-IB", ano: 2024, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2024 · Eivissa i Formentera", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1H_QMbycl75okwwBEM5DD9BQMk3eVZ14S/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=073-074_0590005A.PDF&convoc=141" }
  },
  {
    ccaa: "ES-IB", ano: 2024, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2024 · Eivissa i Formentera", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1QZ_1vJ7bsUOaTG8ILj4zK9sWngeGG8gZ/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=073-074_0590005B.PDF&convoc=141" }
  },
  {
    ccaa: "ES-IB", ano: 2024, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2024 · Menorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/169lRK67-zzCDzJLouivgVgOUFSFv_8BH/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=072_0590005A.PDF&convoc=141" }
  },
  {
    ccaa: "ES-IB", ano: 2024, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2024 · Menorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/167oAMsxR3JauiRF1B2gXJx8Mqp0sPfaz/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=072_0590005B.PDF&convoc=141" }
  },
  {
    id: "cl-2024-t12",
    ccaa: "ES-CL", ano: 2024, titulo: "Primera prueba: práctico",
    convocatoria: "Turnos 1 y 2", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1Ixxn88qb1KgCEhTbzkDM99LPrEo0rhF-/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/educacyl/cm/dpvalladolid/images?idMmedia=1724750" }
  },
  {
    ccaa: "ES-CL", ano: 2024, titulo: "Primera prueba: tema",
    convocatoria: "Turnos 1 y 2", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1QlKv0WIWdq9PWcN3QWkH52chYvV525Y-/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/educacyl/cm/dpvalladolid/images?idMmedia=1724751" }
  },
  {
    ccaa: "ES-CL", ano: 2024, titulo: "Primera prueba: tema de fuerza mayor",
    convocatoria: "Turnos 1 y 2 · Fuerza mayor", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1oDn9ZBjYWoNhnyI_ucexGnIw7iGRZgMx/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/educacyl/cm/dpvalladolid/images?idMmedia=1724749" }
  },
  {
    ccaa: "ES-CL", ano: 2024, titulo: "Primera prueba: práctico",
    convocatoria: "Turno 3", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1-8FMOJhR8nz5eh-LrK0Ip4BKfqUidQW5/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/educacyl/cm/dpvalladolid/images?idMmedia=1724747" }
  },
  {
    id: "cl-2024-t5",
    ccaa: "ES-CL", ano: 2024, titulo: "Primera prueba: práctico",
    convocatoria: "Turno 5", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/19G1V7E2uM5vWrGjXJHbAm_KA7tBNESpN/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/educacyl/cm/dpvalladolid/images?idMmedia=1724748" }
  },
  {
    ccaa: "ES-IB", ano: 2023, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2023 · Illes Balears", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/16Vi0COJLzwTdw9CSbIZ_XoQ-hylppk0P/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=07_0590005A.PDF&convoc=83" }
  },
  {
    ccaa: "ES-IB", ano: 2023, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2023 · Illes Balears", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1B658D8x6H9-FeHJrEh3KlnqX3fylhgTC/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=07_0590005B.PDF&convoc=83" }
  },
  {
    id: "md-2023-e",
    ccaa: "ES-MD", ano: 2023, titulo: "Práctico (prueba B2)",
    convocatoria: "Proceso selectivo 2023 · Estabilización", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1xzQ-laL1iDqtfQjXtFKnJc7_PVAB_sfP/view",
    fuente: { tipo: "Enunciado oficial · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2023/06/26/rh03_257_2023_exam_e_590005.pdf" }
  },
  {
    id: "pv-2023",
    ccaa: "ES-PV", ano: 2023, titulo: "Práctico",
    convocatoria: "OPE 2022", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1QAxTOi384O1hLjeXTVWL-FPPMCDlvbW8/view",
    fuente: { tipo: "Enunciado oficial · Gobierno Vasco", url: "https://www.euskadi.eus/contenidos/informacion/langile_d_ope_2022_co_ord/es_def/adjuntos/secundaria/Geografia_e_Historia.pdf" }
  },
  {
    id: "ex-2023",
    ccaa: "ES-EX", ano: 2023, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2023", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1fgK1f-PHk9LwOzyev7j9YXShdpsY8F2c/view",
    fuente: { tipo: "Enunciados oficiales (ZIP) · Junta de Extremadura", url: "https://profex.educarex.es/documents/20182/184683/Enunciados+P1A+Cuerpo+590+-+2023+v1.1.zip/375d177f-76c4-4ead-9495-eaa414c83ec3" },
    nota: "Es un ZIP con varias especialidades: busca Geografía e Historia (005)."
  },
  {
    id: "an-2023",
    ccaa: "ES-AN", ano: 2023, titulo: "Primera prueba, parte A: práctico, opciones A y B",
    convocatoria: "Orden de 06/03/2023", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1q1xawZHmeWZw8EN6f4ip85Sf1VywtUVi/view",
    fuente: { tipo: "Enunciado oficial · Junta de Andalucía", url: "https://www.juntadeandalucia.es/educacion/portales/documents/20123/922823/590005%20GEOGRAFI%C2%BFA%20E%20HISTORIA%20P.E.S..pdf/9a7afa96-55fc-19e6-c689-de2c173a2d52" }
  },
  {
    ccaa: "ES-IB", ano: 2022, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2022 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/17BoyE-jFu0EnE_TRU9xuEq8gg_CReLIi/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=071_0590005A.PDF&convoc=61" }
  },
  {
    ccaa: "ES-IB", ano: 2022, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2022 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1JI04aiHRW6qNMazhdfygk741m-SUqb74/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=071_0590005B.PDF&convoc=61" }
  },
  {
    ccaa: "ES-IB", ano: 2022, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2022 · Eivissa", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1wVNB7ZSeFZXDua_ZWY0ggsyjm-MxEz8k/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=073_0590005A.PDF&convoc=61" }
  },
  {
    ccaa: "ES-IB", ano: 2022, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2022 · Eivissa", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/12rrTV9-tjmgDPl-Pb6wVmPp2FtdUsqZy/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=073_0590005B.PDF&convoc=61" }
  },
  {
    ccaa: "ES-IB", ano: 2021, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2020 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1kPxc3cxFDpEEch3BZGhkIAsd2IMk6bzA/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=071_0590005A.PDF&convoc=41" }
  },
  {
    ccaa: "ES-IB", ano: 2021, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2020 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1U0KBLHSlGC0hQ83IcT4gak8jBzYHmwMl/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=071_0590005B.PDF&convoc=41" }
  },
  {
    ccaa: "ES-IB", ano: 2021, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2020 · Eivissa", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1cxfBwJ5_CymoGOxr5YesDX415I165PKm/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=073_0590005A.PDF&convoc=41" }
  },
  {
    ccaa: "ES-IB", ano: 2021, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2020 · Eivissa", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1ooWNKogAEp5E41BBrA1LA2EzfmtlJ6Ko/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=073_0590005B.PDF&convoc=41" }
  },
  {
    ccaa: "ES-IB", ano: 2021, titulo: "Práctico, opciones A y B",
    convocatoria: "Convocatoria 2020 · Menorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1D-J6OfWqXcZFq2uHCrsQpEqrtCApC7jl/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=072_0590005A.PDF&convoc=41" }
  },
  {
    id: "cl-2021-t12",
    ccaa: "ES-CL", ano: 2021, titulo: "Primera prueba: práctico",
    convocatoria: "Convocatoria 2020 · Turnos 1 y 2", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1mQLP72DdLSvE4z7BbD68vawlG2DBD4Ai/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpburgos/es/informacion-especifica-dp-burgos/personal-docente-laboral/oposiciones-pes-cuerpos-2020/oposiciones-pes-2020-geografia-historia.ficheros/1494428-005_modelo_examen_turno1y2.pdf" }
  },
  {
    id: "cl-2021-covid",
    ccaa: "ES-CL", ano: 2021, titulo: "Primera prueba: práctico",
    convocatoria: "Convocatoria 2020 · Turno COVID", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1v6CwDCkgxl8tExpXOCbiYbhan7-swjYn/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpburgos/es/informacion-especifica-dp-burgos/personal-docente-laboral/oposiciones-pes-cuerpos-2020/oposiciones-pes-2020-geografia-historia.ficheros/1494429-005_modelo_examen_turnocovid.pdf" }
  },
  {
    id: "cl-2021-t5",
    ccaa: "ES-CL", ano: 2021, titulo: "Primera prueba: práctico",
    convocatoria: "Convocatoria 2020 · Turno 5", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1wb8vP3C7NmbpHr4hOMn8VF5fM-U_E8XG/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpburgos/es/informacion-especifica-dp-burgos/personal-docente-laboral/oposiciones-pes-cuerpos-2020/oposiciones-pes-2020-geografia-historia.ficheros/1494430-005_modelo_examen_turno5.pdf" }
  },
  {
    ccaa: "ES-CL", ano: 2021, titulo: "Primera prueba: tema",
    convocatoria: "Convocatoria 2020 · Turnos 1 y 2", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1jh_5fxm4CqCBPxWebAP5MbPko4v0A_vR/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpburgos/es/informacion-especifica-dp-burgos/personal-docente-laboral/oposiciones-pes-cuerpos-2020/oposiciones-pes-2020-geografia-historia.ficheros/1498413-Modelo%20de%20examen_temas_005_Turno_1y2.pdf" }
  },
  {
    ccaa: "ES-CL", ano: 2021, titulo: "Primera prueba: tema",
    convocatoria: "Convocatoria 2020 · Turno COVID", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1cKe3Pl0pXI6qu8he8LmTnM2f95_5Wut3/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpburgos/es/informacion-especifica-dp-burgos/personal-docente-laboral/oposiciones-pes-cuerpos-2020/oposiciones-pes-2020-geografia-historia.ficheros/1498415-Modelo%20de%20examen_temas_005_Turno_covid.pdf" }
  },
  {
    ccaa: "ES-CL", ano: 2021, titulo: "Primera prueba: tema",
    convocatoria: "Convocatoria 2020 · Turno 5", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1x4yv0O_Y1Mw3-sJxMRkVaRbAu4OkG9cK/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpburgos/es/informacion-especifica-dp-burgos/personal-docente-laboral/oposiciones-pes-cuerpos-2020/oposiciones-pes-2020-geografia-historia.ficheros/1498414-Modelo%20de%20examen_temas_005_Turno_5.pdf" }
  },
  {
    id: "md-2021-ap",
    ccaa: "ES-MD", ano: 2021, titulo: "Práctico, examen aplazado",
    convocatoria: "Proceso selectivo 2021 · 1 de julio", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1GiESQTSH7GLa8ug3XK_eLXpQ2Y93OpXl/view",
    fuente: { tipo: "Enunciado oficial · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2021/07/12/edu_rh03_2021_exam_a_590005_r.pdf" }
  },
  {
    id: "ex-2021",
    ccaa: "ES-EX", ano: 2021, titulo: "Práctico, opciones A, B y C",
    convocatoria: "Accesos 1 y 2", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/17S6n82qkEQOOTVs_LtSB0w9VRJVf8bbU/view",
    fuente: { tipo: "Enunciado oficial · Junta de Extremadura", url: "https://profex.educarex.es/documents/20182/122805/590-005.pdf" }
  },
  {
    ccaa: "ES-AN", ano: 2021, titulo: "Práctico, opciones A y B",
    convocatoria: "Proceso selectivo 2021", tipo: "Práctico",
    fuente: { tipo: "Recopilación no oficial · David Molina, preparador", url: "https://preparadoroposicionesgeografiahistoria.es/historia-andalucia/" },
    nota: "Página de un preparador; incluye referencias o comentarios para la solución."
  },
  {
    ccaa: "ES-CM", ano: 2021, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2021", tipo: "Tema y práctico",
    fuente: { tipo: "Recopilación no oficial · David Molina, preparador", url: "https://preparadoroposicionesgeografiahistoria.es/examen-de-geografia/" },
    nota: "Página de un preparador; incluye referencias o comentarios para la solución."
  },
  {
    ccaa: "ES-VC", ano: 2021, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2021", tipo: "Práctico",
    fuente: { tipo: "Recopilación no oficial · David Molina, preparador", url: "https://preparadoroposicionesgeografiahistoria.es/examen-oposiciones-gh/" },
    nota: "Página de un preparador; incluye referencias o comentarios para la solución."
  },
  {
    ccaa: "ES-MC", ano: 2021, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2021", tipo: "Tema y práctico",
    fuente: { tipo: "Recopilación no oficial · David Molina, preparador", url: "https://preparadoroposicionesgeografiahistoria.es/examen-gh-murcia/" },
    nota: "Página de un preparador; incluye referencias o comentarios para la solución."
  },
  {
    ccaa: "ES-GA", ano: 2021, titulo: "Tema y práctico, opciones A y B",
    convocatoria: "Proceso selectivo 2021", tipo: "Tema y práctico",
    fuente: { tipo: "Recopilación no oficial · David Molina, preparador", url: "https://preparadoroposicionesgeografiahistoria.es/examen-oposiciones/" },
    nota: "Página de un preparador; incluye referencias o comentarios para la solución."
  },
  {
    ccaa: "ES-IB", ano: 2019, titulo: "Práctico",
    convocatoria: "Convocatoria 2019 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/18JtNHBq3zGCA_vSkdMmVBueW8Il1Dj6E/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=071_0590005A.PDF&convoc=21" }
  },
  {
    ccaa: "ES-IB", ano: 2019, titulo: "Práctico",
    convocatoria: "Convocatoria 2019 · Eivissa", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1X2jxUPgvSTUO3cWVsMmTX7XkdCTR8VIa/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=073_0590005A.PDF&convoc=21" }
  },
  {
    ccaa: "ES-IB", ano: 2019, titulo: "Práctico",
    convocatoria: "Convocatoria 2019 · Menorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1DUpXSxxvyB5_pcb_AVO7eT3QfAR5HNkH/view",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=072_0590005A.PDF&convoc=21" }
  },
  {
    ccaa: "ES-CL", ano: 2018, titulo: "Primera prueba: tema",
    convocatoria: "Turnos 1 y 2", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1pzUeodJnob1N1gVreeDGTObXO_qeWGQG/view",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpleon/es/personal-docente-laboral/oposiciones-pes-cuerpos-2018/oposiciones-pes-2018-geografia-historia.ficheros/1243017-0590_005_GEOGRAF%C3%8DA%20E%20HISTORIA_%20TEMAS.pdf" }
  },
  {
    id: "md-2018",
    ccaa: "ES-MD", ano: 2018, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1DBwGjt71oL617_PUpzhwxu25pj-Ibnoq/view",
    fuente: { tipo: "Enunciado oficial · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2020/02/17/edu_rrhh_opo_sec_2020_exam_2018_geografia_e_historia.pdf" }
  },
  {
    ccaa: "ES-MD", ano: 2018, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Tema y práctico",
    fuente: { tipo: "Recopilación no oficial · Opogeo", url: "https://oposicionesgeografiaehistoria.es/preparador-madrid/wp-content/uploads/2019/06/CONVOCATORIA-2018.pdf" },
    nota: "Transcripción de una academia, no el documento original."
  },
  {
    id: "pv-2018",
    ccaa: "ES-PV", ano: 2018, titulo: "Práctico",
    convocatoria: "OPE 2018", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1m-zLnMLBXo0oJxBhb2CZyUZ-LIb1PuCb/view",
    fuente: { tipo: "Enunciado oficial · Gobierno Vasco", url: "https://www.euskadi.eus/contenidos/informacion/langile_d_ope_2018_sec_fp_exam/es_def/adjuntos/Geografia%20e%20Historia_Geografia_eta_Historia.pdf" }
  },
  {
    ccaa: "ES-CM", ano: 2018, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2018", tipo: "Práctico",
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-6476390.htm" },
    nota: "Recuerdos de opositores en un foro, no el enunciado; los mensajes comentan las respuestas."
  },
  {
    ccaa: "ES-GA", ano: 2017, titulo: "Tema y práctico (testimonio)",
    convocatoria: "Proceso selectivo 2017", tipo: "Tema y práctico",
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-6363612.htm" },
    nota: "Recuerdos de opositores en un foro, no el enunciado; los mensajes comentan las respuestas."
  },
  {
    ccaa: "ES-MD", ano: 2016, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2016", tipo: "Tema y práctico",
    fuente: { tipo: "Recopilación no oficial · Opogeo", url: "https://oposicionesgeografiaehistoria.es/preparador-madrid/wp-content/uploads/2019/06/CONVOCATORIA-2016.pdf" },
    nota: "Transcripción de una academia, no el documento original."
  },
  {
    ccaa: "ES-CB", ano: 2016, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2016", tipo: "Tema y práctico",
    fuente: { tipo: "Recopilación no oficial · Rafael Montes, en El Faradio", url: "https://www.elfaradio.com/wp-content/uploads/2017/12/Examen-oposiciones-geograf%C3%ADa-e-historia-Cantabria-2016.pdf" },
    nota: "Transcripción de un preparador, no el documento original."
  },
  {
    ccaa: "ES-MD", ano: 2015, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2015", tipo: "Tema y práctico",
    fuente: { tipo: "Recopilación no oficial · Opogeo", url: "https://oposicionesgeografiaehistoria.es/preparador-madrid/wp-content/uploads/2019/06/CONVOCATORIA-2015.pdf" },
    nota: "Transcripción de una academia, no el documento original."
  },
  {
    ccaa: "ES-VC", ano: 2015, titulo: "Práctico (comentario)",
    convocatoria: "Proceso selectivo 2015", tipo: "Práctico",
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/blog/comentario-examen-valencia-2015/" },
    nota: "La página describe y comenta los ejercicios, con pistas de solución; no reproduce el enunciado."
  },
  {
    ccaa: "ES-CM", ano: 2015, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2015", tipo: "Tema y práctico",
    fuente: { tipo: "Recopilación no oficial · Scribd", url: "https://es.scribd.com/doc/270530853/Examen-Oposiciones-Geografia-e-Historia-Castilla-La-Mancha-20151" },
    nota: "Copia subida por un usuario; Scribd puede pedir registro."
  },
  {
    ccaa: "ES-MD", ano: 2014, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2014", tipo: "Práctico",
    fuente: { tipo: "Recopilación no oficial · Opogeo", url: "https://oposicionesgeografiaehistoria.es/preparador-madrid/wp-content/uploads/2019/06/CONVOCATORIA-2014.pdf" },
    nota: "Transcripción de una academia, no el documento original."
  },
  {
    ccaa: "ES-VC", ano: 2008, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2008", tipo: "Práctico",
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-3441369.htm" },
    nota: "Recuerdos de opositores en un foro, no el enunciado; los mensajes comentan las respuestas."
  },
  {
    ccaa: "ES-MD", ano: 2006, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Práctico",
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1801920.htm" },
    nota: "Recuerdos de opositores en un foro, no el enunciado; los mensajes comentan las respuestas. El hilo reúne varias comunidades."
  },
  {
    ccaa: "ES-AS", ano: 2006, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Práctico",
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1801920.htm" },
    nota: "Recuerdos de opositores en un foro, no el enunciado; los mensajes comentan las respuestas. El hilo reúne varias comunidades."
  },
  {
    ccaa: "ES-MC", ano: 2006, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Práctico",
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1801920.htm" },
    nota: "Recuerdos de opositores en un foro, no el enunciado; los mensajes comentan las respuestas. El hilo reúne varias comunidades."
  },
  {
    ccaa: "ES-CL", ano: 2006, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Práctico",
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1801920.htm" },
    nota: "Recuerdos de opositores en un foro, no el enunciado; los mensajes comentan las respuestas. El hilo reúne varias comunidades."
  },
  {
    ccaa: "ES-CM", ano: 2006, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Práctico",
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1801920.htm" },
    nota: "Recuerdos de opositores en un foro, no el enunciado; los mensajes comentan las respuestas. El hilo reúne varias comunidades."
  },
  {
    ccaa: "ES-EX", ano: 2006, titulo: "Tema y práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Tema y práctico",
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1801920.htm" },
    nota: "Recuerdos de opositores en un foro, no el enunciado; los mensajes comentan las respuestas. El hilo reúne varias comunidades."
  },
  {
    ccaa: "ES-AN", ano: 2006, titulo: "Tema y práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Tema y práctico",
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1803367.htm" },
    nota: "Recuerdos de opositores en un foro, no el enunciado; los mensajes comentan las respuestas."
  },
  {
    ccaa: "ES-CM", ano: 2004, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2004", tipo: "Práctico",
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-fmen-40-44089.htm" },
    nota: "Recuerdos de opositores en un foro, no el enunciado; los mensajes comentan las respuestas. El hilo reúne dos comunidades."
  },
  {
    ccaa: "ES-AN", ano: 2004, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2004", tipo: "Práctico",
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-fmen-40-44089.htm" },
    nota: "Recuerdos de opositores en un foro, no el enunciado; los mensajes comentan las respuestas. El hilo reúne dos comunidades."
  }
];
