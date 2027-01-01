// Añade únicamente documentos contrastados; consulta el formato en README.md.
const examenes = [
  {
    id: "cl-2026-t12",
    ccaa: "ES-CL", ano: 2026, titulo: "Primera prueba: práctico",
    convocatoria: "Turnos 1 y 2", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1YGUtPdX4GIcIreZp9b682WL39DcSScDW/view",
    pdf: "examenes/2026-castilla-y-leon-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpsegovia/es/personal-docente-laboral/oposiciones-pes-cuerpos-2026/oposiciones-pes-geografia-historia.ficheros/1936608-005_Primera_Prueba_%28Pr%C3%A1ctico%29_Turnos1_2.pdf" }
  },
  {
    ccaa: "ES-CL", ano: 2026, titulo: "Primera prueba: tema",
    convocatoria: "Turnos 1 y 2", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1WCFZ_gtMONV3C6FJNpzVuVwiCzmDc9oc/view",
    pdf: "examenes/2026-castilla-y-leon-tema.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpsegovia/es/personal-docente-laboral/oposiciones-pes-cuerpos-2026/oposiciones-pes-geografia-historia.ficheros/1936609-005_Primera_Prueba_%28Tema%29_Turnos1_2.pdf" }
  },
  {
    id: "cl-2026-fm",
    ccaa: "ES-CL", ano: 2026, titulo: "Primera prueba: práctico de fuerza mayor",
    convocatoria: "Turnos 1 y 2 · Fuerza mayor", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1YrTvYIEfkTlNnIJfiJcA236Br3qW0Zxt/view",
    pdf: "examenes/2026-castilla-y-leon-practico-de-fuerza-mayor.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpsegovia/es/personal-docente-laboral/oposiciones-pes-cuerpos-2026/oposiciones-pes-geografia-historia.ficheros/1936610-005_Primera_Prueba_%28Pr%C3%A1ctico%29_Turnos1_2_FuerzaMayor.pdf" }
  },
  {
    ccaa: "ES-CL", ano: 2026, titulo: "Primera prueba: tema de fuerza mayor",
    convocatoria: "Turnos 1 y 2 · Fuerza mayor", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1b2aEhaQF7RdAaVYiWoU3lxGRVly7WDjq/view",
    pdf: "examenes/2026-castilla-y-leon-tema-de-fuerza-mayor.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpsegovia/es/personal-docente-laboral/oposiciones-pes-cuerpos-2026/oposiciones-pes-geografia-historia.ficheros/1936611-005_Primera_Prueba_%28Tema%29_Turnos1_2_FuerzaMayor.pdf" }
  },
  {
    id: "cl-2026-t5",
    ccaa: "ES-CL", ano: 2026, titulo: "Primera prueba: práctico",
    convocatoria: "Turno 5", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1DbBqfmuRHiyPHyhyWeUneCsm-ZA_TrcH/view",
    pdf: "examenes/2026-castilla-y-leon-practico-2.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpsegovia/es/personal-docente-laboral/oposiciones-pes-cuerpos-2026/oposiciones-pes-geografia-historia.ficheros/1936612-005_Pr%C3%A1ctico_Turno5.pdf" }
  },
  {
    id: "ga-2026-a",
    ccaa: "ES-GA", ano: 2026, titulo: "Primera prueba: práctico, opción A",
    convocatoria: "Se elige la opción A o la B", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1q1E20Oy_vYNX7ZkjvlixP2AS-zFSX-qu/view",
    pdf: "examenes/2026-galicia-practico-opcion-a.pdf",
    fuente: { tipo: "Copia del enunciado oficial · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/cb140959-9e70-4651-a4cb-9c4de25c190a/" },
    nota: "Enunciado original en gallego y castellano. También está en la web de la Xunta, con un código de verificación: Consultas públicas › 23/02/2026 S › 590 › 005 › tribunal 1 › «Opción A prácticos»."
  },
  {
    id: "ga-2026-b",
    ccaa: "ES-GA", ano: 2026, titulo: "Primera prueba: práctico, opción B",
    convocatoria: "Se elige la opción A o la B", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/185z6YiRvihX9TPqmYBEaWbsZ2VfrmShq/view",
    pdf: "examenes/2026-galicia-practico-opcion-b.pdf",
    fuente: { tipo: "Copia del enunciado oficial · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/e5da4df6-b326-4f91-b3ac-ab769bb04eff/" },
    nota: "Enunciado original en gallego y castellano. También está en la web de la Xunta, con un código de verificación: Consultas públicas › 23/02/2026 S › 590 › 005 › tribunal 1 › «Opción B prácticos»."
  },
  {
    ccaa: "ES-GA", ano: 2026, titulo: "Primera prueba: rúbricas",
    convocatoria: "Prácticos y temas 5, 8, 47 y 56", tipo: "Rúbricas",
    fuente: { tipo: "Documento oficial · Xunta de Galicia", url: "https://www.edu.xunta.gal/oposicions/" },
    nota: "Se descarga en la web de la Xunta con un código de verificación: Consultas públicas › 23/02/2026 S › 590 › 005 › tribunal 1."
  },
  {
    id: "cb-2026",
    ccaa: "ES-CB", ano: 2026, titulo: "Tema y práctica, opciones A y B",
    convocatoria: "Orden EDU/12/2025", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/12FZeY1kRUdGuubzMvdTQDXMt7RCnZcrU/view",
    pdf: "examenes/2026-cantabria-tema-y-practica-opciones-a-y-b.pdf",
    reconstruccion: true,
    fuente: { tipo: "Enunciado oficial · Gobierno de Cantabria", url: "https://www.educantabria.es/documentos/SUPUESTOS-PRACTICOS_EDU_12_2025.zip" },
    nota: "El PDF es una reconstrucción no oficial, con el aviso en cada página: la práctica está cotejada con el enunciado oficial y los cuatro temas salen de la copia del preparador Rafael Montes. El enlace oficial es un ZIP con todas las especialidades: busca Geografía e Historia (005)."
  },
  {
    id: "ga-2025-a",
    ccaa: "ES-GA", ano: 2025, titulo: "Práctico, opción A",
    convocatoria: "Se elige la opción A o la B", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1IjngkVYZdWtByK2osqsWSVL9bkqni1eh/view",
    pdf: "examenes/2025-galicia-practico-opcion-a.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/9c92d615-e1ce-4d5d-8fc1-9e897cb2517e/" }
  },
  {
    id: "ga-2025-b",
    ccaa: "ES-GA", ano: 2025, titulo: "Práctico, opción B",
    convocatoria: "Se elige la opción A o la B", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1lmRRTy2iPO7hxGFlx7869TrsPmOtAPsm/view",
    pdf: "examenes/2025-galicia-practico-opcion-b.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/7d46e888-1617-4eb6-9652-8813fbfb1f66/" }
  },
  {
    id: "nc-2025",
    ccaa: "ES-NC", ano: 2025, titulo: "Práctico (castellano)",
    convocatoria: "Proceso selectivo 2025", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1ZQzxiETbMP1mGaq4aJb4SEYpPx1scqiS/view",
    pdf: "examenes/2025-navarra-practico-castellano.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/99b357c6-be57-4de4-8030-4f7f83f51311/" }
  },
  {
    id: "nc-2025-eu",
    ccaa: "ES-NC", ano: 2025, titulo: "Práctico (euskera)",
    convocatoria: "Proceso selectivo 2025", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1nN2UfF8o9SHgJHqbkS37uwCWj9oTtzY9/view",
    pdf: "examenes/2025-navarra-practico-euskera.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/b04fae28-5e9c-403c-b400-18861f4fb420/" }
  },
  {
    id: "cn-2025",
    ccaa: "ES-CN", ano: 2025, titulo: "Primera prueba, parte A: práctico",
    convocatoria: "Proceso selectivo 2025", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1_wOF1agENdXdjSIGkVWA7fOEYgPBWt_Y/view",
    pdf: "examenes/2025-canarias-primera-prueba-parte-a-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Gobierno de Canarias", url: "https://www.gobiernodecanarias.org/cmsgob1/export/sites/educacion/web/personal/docente/oferta/oposiciones/secundaria-y-otros-cuerpos/2025/_doc/20251006_205.pdf" },
    nota: "Según Rafael Montes, salieron los temas 8, 23, 51 y 55."
  },
  {
    id: "vc-2025-acceso",
    ccaa: "ES-VC", ano: 2025, titulo: "Prueba B: práctico, acceso a otro cuerpo",
    convocatoria: "Acceso a cuerpo docente de subgrupo superior", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1-ascAcOwYf4Zq6cw6UqaX7824KlT-sHB/view",
    pdf: "examenes/2025-comunitat-valenciana-prueba-b-practico-acceso-a-otro-cuerpo.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/f5110520-6eeb-436d-9b1d-26ea5065115f/" }
  },
  {
    id: "as-2025",
    ccaa: "ES-AS", ano: 2025, titulo: "Parte A: prueba práctica",
    convocatoria: "Procedimiento selectivo 2024-2025", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/155HiYkxGI6yDDX6mzjyOnBbCYHfXjl5S/view",
    pdf: "examenes/2025-asturias-parte-a-prueba-practica.pdf",
    fuente: { tipo: "Enunciado oficial · Principado de Asturias", url: "https://www.educastur.es/documents/34868/23366747/PRUEBA+0590005+GEOGRAFI%CC%81A+E+HISTORIA.pdf/2fe5641e-af5f-75e9-2541-d27ce774d8e8" }
  },
  {
    ccaa: "ES-AR", ano: 2025, titulo: "Rúbricas de Geografía e Historia",
    convocatoria: "Proceso selectivo 2025", tipo: "Rúbricas",
    fuente: { tipo: "Documento oficial · Gobierno de Aragón", url: "https://educa.aragon.es/documents/20126/0/Para+WEB-R%C3%9ABRICAS+GEOGRAF%C3%8DA+E+HISTORIA.pdf/1ad98077-0b52-77d2-e7e3-dd462ef39cc8?t=1751632148023" },
    nota: "Son los criterios de corrección, no el enunciado. Se abre en la web oficial."
  },
  {
    ccaa: "ES-RI", ano: 2025, titulo: "Pruebas del proceso selectivo",
    convocatoria: "Proceso selectivo 2025", tipo: "Práctico",
    fuente: { tipo: "Página oficial · Gobierno de La Rioja", url: "https://www.larioja.org/edu-recursos-humanos/es/convocatorias-oposiciones/historico-convocatorias" },
    nota: "Histórico de convocatorias: hay que buscar en él el año y la especialidad."
  },
  {
    id: "ga-2024-a",
    ccaa: "ES-GA", ano: 2024, titulo: "Práctico, opción A",
    convocatoria: "Se elige la opción A o la B", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1BJeovQx2ta9rIeTpXJsCqmxh7OpwrDm3/view",
    pdf: "examenes/2024-galicia-practico-opcion-a.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/490e5241-6927-4615-ac43-6a89a77f4879/" }
  },
  {
    id: "ga-2024-b",
    ccaa: "ES-GA", ano: 2024, titulo: "Práctico, opción B",
    convocatoria: "Se elige la opción A o la B", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1ptrTCA5FWwmBAGBEThqAOz9xBMwddHKP/view",
    pdf: "examenes/2024-galicia-practico-opcion-b.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/e5979f2c-fefc-4f44-8528-b43043471c9f/" }
  },
  {
    id: "ct-2024",
    ccaa: "ES-CT", ano: 2024, titulo: "Primera prueba, parte A: práctico, opciones A y B",
    convocatoria: "Resolución EDU/4103/2022", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1Gam70Ml_zlpeLBW-PQ_GFLh9NSiu3W5I/view",
    pdf: "examenes/2024-cataluna-primera-prueba-parte-a-practico-opciones-a-y-b.pdf",
    fuente: { tipo: "Enunciado oficial · Generalitat de Catalunya", url: "https://educacio.gencat.cat/web/.content/home/serveis-tramits/treballa-amb-nosaltres/oposicions/personal-docent/concurs-oposicio-ordinari/enunciats-suposits-practics/cos-professors-secundaria/geografia-historia.pdf" },
    nota: "En catalán."
  },
  {
    id: "cb-2024",
    ccaa: "ES-CB", ano: 2024, titulo: "Primera prueba, parte B: práctica, opciones A y B",
    convocatoria: "Proceso selectivo 2024", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1mZ2oZFvsTOvh-216rdOU6-cmcdKZ2B5f/view",
    pdf: "examenes/2024-cantabria-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Gobierno de Cantabria", url: "https://www.educantabria.es/documents/39930/54326798/SECUNDARIA+Y+OTROS+CUERPOS.zip/9678ebb0-9739-2c5c-74c7-b09e4b3a64b8" }
  },
  {
    ccaa: "ES-MC", ano: 2023, titulo: "Tema (estabilización)",
    convocatoria: "Proceso de estabilización 2023", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1xX9IzO1GL-qH-sH0fmvqv-BnsNlfzq_1/view",
    pdf: "examenes/2023-murcia-tema-estabilizacion.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2393" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página. En este proceso no hubo ejercicio práctico: solo un tema y una unidad didáctica."
  },
  {
    ccaa: "ES-RI", ano: 2023, titulo: "Pruebas del proceso selectivo",
    convocatoria: "Proceso selectivo 2023", tipo: "Práctico",
    fuente: { tipo: "Página oficial · Gobierno de La Rioja", url: "https://www.larioja.org/edu-recursos-humanos/es/convocatorias-oposiciones/historico-convocatorias" },
    nota: "Histórico de convocatorias: hay que buscar en él el año y la especialidad."
  },
  {
    id: "mc-2023",
    ccaa: "ES-MC", ano: 2023, titulo: "Prueba práctica",
    convocatoria: "Adquisición de nuevas especialidades", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1Gjeva5PiHGgs8Otv4HKjQGwgcG47nm5J/view",
    pdf: "examenes/2023-murcia-prueba-practica.pdf",
    fuente: { tipo: "Enunciado oficial · Región de Murcia", url: "https://www.carm.es/web/pagina?IDCONTENIDO=72927&IDTIPO=100" },
    nota: "Es la prueba para funcionarios que piden otra especialidad, no la de ingreso."
  },
  {
    id: "ga-2022-a",
    ccaa: "ES-GA", ano: 2022, titulo: "Práctico, opción A",
    convocatoria: "Se elige la opción A o la B", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1udVG-ExK7UkCg37oOU6YnKpV7sFzJhT1/view",
    pdf: "examenes/2022-galicia-practico-opcion-a.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/975abd0b-6765-4cb7-96d2-e2fdaea19634/" },
    nota: "Según Rafael Montes, salieron los temas 19, 42, 61 y 63."
  },
  {
    id: "ga-2022-b",
    ccaa: "ES-GA", ano: 2022, titulo: "Práctico, opción B",
    convocatoria: "Se elige la opción A o la B", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1JbnuNKwJcEdV-eHtudNQj_PPPvNOr_Wd/view",
    pdf: "examenes/2022-galicia-practico-opcion-b.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/d6037252-c631-4e3a-85f9-f11a559c1141/" },
    nota: "Según Rafael Montes, salieron los temas 19, 42, 61 y 63."
  },
  {
    id: "ga-2021",
    ccaa: "ES-GA", ano: 2021, titulo: "Práctico, opciones A y B",
    convocatoria: "Proceso selectivo 2021", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1_1yhWKAokJSCSS3ZCnWnGbLYdnUf4vle/view",
    pdf: "examenes/2021-galicia-practico-opciones-a-y-b.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/33d790f6-7b64-4e48-929c-3d903b8a3f8b/" },
    nota: "Según Rafael Montes, salieron los temas 3, 16, 34, 52 y 64."
  },
  {
    id: "nc-2021-a",
    ccaa: "ES-NC", ano: 2021, titulo: "Práctico, 19 de junio",
    convocatoria: "Proceso selectivo 2021", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1hLbuoqB9mpXNDWmS8-IBeRgY69_LwX_A/view",
    pdf: "examenes/2021-navarra-practico-19-de-junio.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/019cca19-da18-46e2-a547-668bcb9f4575/" }
  },
  {
    id: "nc-2021-b",
    ccaa: "ES-NC", ano: 2021, titulo: "Práctico, 11 de julio",
    convocatoria: "Proceso selectivo 2021", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/17XpRo1d-AY9E5BoJhe49VLCdVy9S_Kgb/view",
    pdf: "examenes/2021-navarra-practico-11-de-julio.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/66935434-3bbe-46b1-81f2-1b65a96a0c2f/" }
  },
  {
    id: "nc-2021-eu",
    ccaa: "ES-NC", ano: 2021, titulo: "Práctico, 20 de junio (euskera)",
    convocatoria: "Proceso selectivo 2021", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1h9kSTSxLS0qd3LdzWELNzSFPfbbXSvQU/view",
    pdf: "examenes/2021-navarra-practico-20-de-junio-euskera.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/6ad92bd0-34ec-4a9e-b2b5-0b735db2165c/" }
  },
  {
    id: "nc-2021-c",
    ccaa: "ES-NC", ano: 2021, titulo: "Práctico, segundo examen (euskera)",
    convocatoria: "Proceso selectivo 2021", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1vqRBmT2QB0IV51qfgScbCpqhk9Q31gra/view",
    pdf: "examenes/2021-navarra-practico-segundo-examen-euskera.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/70f30950-cfb9-489c-a7c3-cdddd43c6aba/" }
  },
  {
    id: "cn-2021",
    ccaa: "ES-CN", ano: 2021, titulo: "Primera prueba, parte A: práctico",
    convocatoria: "Proceso selectivo 2021", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/14FyXfje8ANH-eAWmzHDMDuzvYZ0LTBPv/view",
    pdf: "examenes/2021-canarias-primera-prueba-parte-a-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Gobierno de Canarias", url: "https://www.gobiernodecanarias.org/cmsweb/export/sites/educacion/web/personal/docente/oferta/oposiciones/secundaria-y-otros-cuerpos/2021/_docs/20210927_205_geografia_historia.pdf" }
  },
  {
    id: "ct-2021",
    ccaa: "ES-CT", ano: 2021, titulo: "Segunda prueba, parte A: práctico",
    convocatoria: "Resolución EDU/17/2020", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1RBZc3te3HpW4R9qWPKCwHA9uz8ech0HR/view",
    pdf: "examenes/2021-cataluna-segunda-prueba-parte-a-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Generalitat de Catalunya", url: "https://educacio.gencat.cat/web/.content/home/serveis-tramits/treballa-amb-nosaltres/oposicions/personal-docent/que-cal-consultar/convocatories-anteriors/2019/enunciats-suposits-practics/cos-professors-secundaria/geografia-historia.pdf" },
    nota: "En catalán."
  },
  {
    id: "cb-2021",
    ccaa: "ES-CB", ano: 2021, titulo: "Primera prueba, parte B: práctica, opciones A y B",
    convocatoria: "Orden EFT/6/2021", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1-qdviC-3YmVanWfShiJteRPMzA2rCiuR/view",
    pdf: "examenes/2021-cantabria-primera-prueba-parte-b-practica-opciones-a-y-b.pdf",
    fuente: { tipo: "Enunciado oficial · Gobierno de Cantabria", url: "https://www.educantabria.es/documents/39930/24114212/OPOSICIONES+2021.zip/cce71c87-0866-1c37-9ee9-fceca35e9011" }
  },
  {
    id: "as-2021",
    ccaa: "ES-AS", ano: 2021, titulo: "Primera prueba: supuesto práctico, prueba A",
    convocatoria: "Convocatoria 2020", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1SvzGThvVCcn2XmIPlugYdID7C4wI4rPa/view",
    pdf: "examenes/2021-asturias-supuesto-practico-prueba-a.pdf",
    fuente: { tipo: "Enunciado oficial · Principado de Asturias", url: "https://www.educastur.es/documents/34868/430284/2020+0590005+GEOGRAF%C3%8DA+E+HISTORIA.zip/93626142-ed29-5ae6-a033-10ded38026b2" },
    nota: "Desde la página 4, el PDF incluye las orientaciones oficiales para resolverlo. Según Rafael Montes, salieron los temas 19, 22, 31, 35 y 48."
  },
  {
    id: "mc-2018",
    ccaa: "ES-MC", ano: 2018, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1v29wgzWghcFbzsy7ZhQPvj1sjkAwVeOc/view",
    pdf: "examenes/2018-murcia-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2391" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "an-2018",
    ccaa: "ES-AN", ano: 2018, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1BH_uZs838uADXW9cpkYFw29mF9I_C_gj/view",
    pdf: "examenes/2018-andalucia-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2353" },
    nota: "Cada tribunal andaluz sorteó sus propios temas; la parte práctica fue la misma para todos. Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "cl-2018",
    ccaa: "ES-CL", ano: 2018, titulo: "Primera prueba: práctico",
    convocatoria: "Turnos 1 y 2", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1FkFTPuFdIFd8F6vGTDN9oZgVzV_hGdOl/view",
    pdf: "examenes/2018-castilla-y-leon-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpleon/en/personal-docente-laboral/oposiciones-pes-cuerpos-2018/oposiciones-pes-2018-geografia-historia.files/1243018-0590-_005_GEOGRAFIA%20E%20HISTORIA_PRUEBA%20PR%C3%81CTICA.pdf" }
  },
  {
    id: "md-2021",
    ccaa: "ES-MD", ano: 2021, titulo: "Práctico: historia, historia del arte y geografía",
    convocatoria: "Proceso selectivo 2021", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/13O1JFtV_ZMQBgdpQZCLq8kil5Zd4UR-a/view",
    pdf: "examenes/2021-madrid-practico-historia-historia-del-arte-y-geografia.pdf",
    fuente: { tipo: "Enunciado oficial · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2021/06/21/edu_rh03_2021_exam_590005_geografia_e_historia.pdf" },
    nota: "Según Rafael Montes, salieron los temas 5, 12, 42, 69 y 72."
  },
  {
    id: "md-2023-r",
    ccaa: "ES-MD", ano: 2023, titulo: "Práctico: documentos artístico, histórico y geográfico",
    convocatoria: "Proceso selectivo 2023 · Reposición", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1YVxcRWDA4puuYBqyo3-uzLcKdjVJ4auf/view",
    pdf: "examenes/2023-madrid-practico-documentos-artistico-historico-y-geografi.pdf",
    fuente: { tipo: "Documentos de examen · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2023/06/26/rh03_257_2023_exam_r_590005.pdf" },
    nota: "Según Rafael Montes, en el proceso de reposición salieron los temas 34, 45, 49 y 72, y en el de estabilización, los temas 4, 15, 17, 24 y 48."
  },
  {
    id: "md-2025",
    ccaa: "ES-MD", ano: 2025, titulo: "Práctico: documentos artístico, histórico y geográfico",
    convocatoria: "Proceso selectivo 2025", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1-cASnhIe_xrR7pbd7qbJlQas16Ah4DlL/view",
    pdf: "examenes/2025-madrid-practico-documentos-artistico-historico-y-geografi.pdf",
    fuente: { tipo: "Documentos de examen · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2025/06/21/rh03_257_2025_exam_590005.pdf" }
  },
  {
    id: "vc-2025",
    ccaa: "ES-VC", ano: 2025, titulo: "Primera prueba, parte B: práctico",
    convocatoria: "Orden 1/2025", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1C8uPxpceMEaKuiM4wcCuqTmD4igWr_j5/view",
    pdf: "examenes/2025-comunitat-valenciana-primera-prueba-parte-b-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Generalitat Valenciana", url: "https://ceice.gva.es/documents/162909733/396220826/205.pdf/e230c31f-a8f8-0b55-d8c0-3fdcb343b133" }
  },
  {
    // El documento dice «OPE 2020»; incluye datos de 2021. Confirmar el año del examen.
    id: "pv-2021",
    ccaa: "ES-PV", ano: 2021, titulo: "Práctico (castellano y euskera)",
    convocatoria: "OPE 2020 · año del examen por confirmar", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/14Lgz9zRI900WROxr58tTOsN7ldjR08hD/view",
    pdf: "examenes/2021-pais-vasco-practico-castellano-y-euskera.pdf",
    fuente: { tipo: "Enunciado oficial · Gobierno Vasco", url: "https://www.euskadi.eus/contenidos/informacion/langile_d_ope_sec_fp_2020_azte/eu_def/adjuntos/BH/Geografia_eta_historia_Geografia_e_historia_cast_eusk.pdf" },
    nota: "Según Rafael Montes, salieron los temas 14, 34, 41, 48 y 56."
  },
  {
    id: "ib-2026-m-a",
    ccaa: "ES-IB", ano: 2026, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2026 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1eQVHasSmwubsTNL1bXYbv7m4gH_PXfHV/view",
    pdf: "examenes/2026-illes-balears-practico-opcion-a.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=071_0590005A.PDF&convoc=181" }
  },
  {
    id: "ib-2026-m-b",
    ccaa: "ES-IB", ano: 2026, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2026 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/17SOyN-NSf8XJitq368JyVDjtxNaUHqLS/view",
    pdf: "examenes/2026-illes-balears-practico-opcion-b.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=071_0590005B.PDF&convoc=181" }
  },
  {
    id: "ib-2026-e-a",
    ccaa: "ES-IB", ano: 2026, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2026 · Eivissa i Formentera", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1panhr3O8OFQ0RcZfyD3wZ_x_d_klEl5B/view",
    pdf: "examenes/2026-illes-balears-practico-opcion-a-2.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=073_0590005A.PDF&convoc=181" }
  },
  {
    id: "ib-2026-e-b",
    ccaa: "ES-IB", ano: 2026, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2026 · Eivissa i Formentera", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/16ez9BdDDW8O7mJTgzNKTevyRjm1WCeYw/view",
    pdf: "examenes/2026-illes-balears-practico-opcion-b-2.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=073_0590005B.PDF&convoc=181" }
  },
  {
    id: "ex-2025",
    ccaa: "ES-EX", ano: 2025, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2025", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1kSKX63TxE7kUCDsqearkaB7JCh9pDQz0/view",
    pdf: "examenes/2025-extremadura-practico.pdf",
    fuente: { tipo: "Enunciados oficiales (ZIP) · Junta de Extremadura", url: "https://profex.educarex.es/documents/20182/302857/Enunciados+590+-+Oposiciones+2025.zip/d5df664f-c07c-45e9-ad04-dc7123a05752" },
    nota: "Es un ZIP con varias especialidades: busca Geografía e Historia (005)."
  },
  {
    id: "an-2025",
    ccaa: "ES-AN", ano: 2025, titulo: "Primera prueba, parte A: práctico, opciones A y B",
    convocatoria: "Orden de 21/02/2025", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1hvNAk3nwjv24b4JJGYaKVLTUiA4ua1Uw/view",
    pdf: "examenes/2025-andalucia-primera-prueba-parte-a-practico-opciones-a-y-b.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Andalucía", url: "https://www.juntadeandalucia.es/educacion/portales/documents/20123/2642358/590-005%20GEOGRAFIA%20E%20HISTORIA.pdf/dc1c059d-85fa-bb08-0c8e-d4937d1abf1b" }
  },
  {
    id: "cm-2025",
    ccaa: "ES-CM", ano: 2025, titulo: "Tema y práctico, turno libre y turno de discapacidad",
    convocatoria: "Proceso selectivo 2025", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1dcFBgz9LOh5CtE4TPC8PcPMauMO0tR9u/view",
    pdf: "examenes/2025-castilla-la-mancha-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes, preparador", url: "https://rafaelmontes.net/?descargar_pdf=14021" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página; su última página dice qué falta por confirmar. La fuente es la copia de un preparador, con comentarios para la solución."
  },
  {
    id: "pv-2025",
    ccaa: "ES-PV", ano: 2025, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2025", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1BrvLjZwLZC3wWQzY6K1x7FhzWlkCuo0S/view",
    pdf: "examenes/2025-pais-vasco-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=13363" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. El texto de Historia puede no ser el exacto."
  },
  {
    id: "ri-2025",
    ccaa: "ES-RI", ano: 2025, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2025", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1zkkjpvGj3LbmOGAyCvdusvPt9p-QHlgB/view",
    pdf: "examenes/2025-la-rioja-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=14013" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ce-2025",
    ccaa: "ES-CE", ano: 2025, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2025", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1w1BOXzP65oEBSr7_bzZHjU5Z6TAikXHO/view",
    pdf: "examenes/2025-ceuta-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=14028" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. El mapa del tiempo puede no ser el exacto."
  },
  {
    id: "ml-2025",
    ccaa: "ES-ML", ano: 2025, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2025", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/163jtimPs_SWWjtCW65TE_avEDkKwkOa5/view",
    pdf: "examenes/2025-melilla-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=14014" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. Arte es lo que cayó; en Historia y Geografía se conoce el asunto, no el documento exacto."
  },
  {
    id: "mc-2025",
    ccaa: "ES-MC", ano: 2025, titulo: "Prueba práctica",
    convocatoria: "Orden de 20/11/2024", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1QKolk68tsboLN-0vWgV0GytJbf7ojBkD/view",
    pdf: "examenes/2025-murcia-prueba-practica.pdf",
    fuente: { tipo: "Enunciado oficial · Región de Murcia", url: "https://www.carm.es/web/pagina?IDCONTENIDO=74645&IDTIPO=100" }
  },
  {
    id: "ib-2024-e-a",
    ccaa: "ES-IB", ano: 2024, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2024 · Eivissa i Formentera", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1H_QMbycl75okwwBEM5DD9BQMk3eVZ14S/view",
    pdf: "examenes/2024-illes-balears-practico-opcion-a.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=073-074_0590005A.PDF&convoc=141" }
  },
  {
    id: "ib-2024-e-b",
    ccaa: "ES-IB", ano: 2024, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2024 · Eivissa i Formentera", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1QZ_1vJ7bsUOaTG8ILj4zK9sWngeGG8gZ/view",
    pdf: "examenes/2024-illes-balears-practico-opcion-b.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=073-074_0590005B.PDF&convoc=141" }
  },
  {
    id: "ib-2024-n-a",
    ccaa: "ES-IB", ano: 2024, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2024 · Menorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/169lRK67-zzCDzJLouivgVgOUFSFv_8BH/view",
    pdf: "examenes/2024-illes-balears-practico-opcion-a-2.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=072_0590005A.PDF&convoc=141" }
  },
  {
    id: "ib-2024-n-b",
    ccaa: "ES-IB", ano: 2024, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2024 · Menorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/167oAMsxR3JauiRF1B2gXJx8Mqp0sPfaz/view",
    pdf: "examenes/2024-illes-balears-practico-opcion-b-2.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=072_0590005B.PDF&convoc=141" }
  },
  {
    id: "cl-2024-t12",
    ccaa: "ES-CL", ano: 2024, titulo: "Primera prueba: práctico",
    convocatoria: "Turnos 1 y 2", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1Ixxn88qb1KgCEhTbzkDM99LPrEo0rhF-/view",
    pdf: "examenes/2024-castilla-y-leon-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/educacyl/cm/dpvalladolid/images?idMmedia=1724750" }
  },
  {
    ccaa: "ES-CL", ano: 2024, titulo: "Primera prueba: tema",
    convocatoria: "Turnos 1 y 2", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1QlKv0WIWdq9PWcN3QWkH52chYvV525Y-/view",
    pdf: "examenes/2024-castilla-y-leon-tema.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/educacyl/cm/dpvalladolid/images?idMmedia=1724751" }
  },
  {
    ccaa: "ES-CL", ano: 2024, titulo: "Primera prueba: tema de fuerza mayor",
    convocatoria: "Turnos 1 y 2 · Fuerza mayor", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1oDn9ZBjYWoNhnyI_ucexGnIw7iGRZgMx/view",
    pdf: "examenes/2024-castilla-y-leon-tema-de-fuerza-mayor.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/educacyl/cm/dpvalladolid/images?idMmedia=1724749" }
  },
  {
    ccaa: "ES-CL", ano: 2024, titulo: "Primera prueba: práctico",
    convocatoria: "Turno 3", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1-8FMOJhR8nz5eh-LrK0Ip4BKfqUidQW5/view",
    pdf: "examenes/2024-castilla-y-leon-practico-2.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/educacyl/cm/dpvalladolid/images?idMmedia=1724747" },
    nota: "Es el mismo enunciado que el de los turnos 1 y 2. Sus tres prácticas están en el banco en esa ficha."
  },
  {
    id: "cl-2024-t5",
    ccaa: "ES-CL", ano: 2024, titulo: "Primera prueba: práctico",
    convocatoria: "Turno 5", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/19G1V7E2uM5vWrGjXJHbAm_KA7tBNESpN/view",
    pdf: "examenes/2024-castilla-y-leon-practico-3.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/educacyl/cm/dpvalladolid/images?idMmedia=1724748" }
  },
  {
    ccaa: "ES-CN", ano: 2024, titulo: "Tema (estabilización)",
    convocatoria: "Proceso de estabilización 2024", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1yJnind4wYSczM69YFCXY9UKRxzDdXrD-/view",
    pdf: "examenes/2024-canarias-tema-estabilizacion.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2891" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página. En este proceso no hubo ejercicio práctico: solo un tema y una unidad didáctica."
  },
  {
    ccaa: "ES-EX", ano: 2024, titulo: "Tema (estabilización)",
    convocatoria: "Proceso de estabilización 2024", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1ODc0YbT7jQpjBlN29uHKPw_NbTkB9Lfz/view",
    pdf: "examenes/2024-extremadura-tema-estabilizacion.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2923" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página. En este proceso no hubo ejercicio práctico: solo un tema y una unidad didáctica."
  },
  {
    ccaa: "ES-NC", ano: 2024, titulo: "Tema (estabilización)",
    convocatoria: "Proceso de estabilización 2024", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1Vlkivg5VwiEKIPlXKkAyVcKgCcvTPtnV/view",
    pdf: "examenes/2024-navarra-tema-estabilizacion.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=3017" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página. En este proceso no hubo ejercicio práctico: solo un tema y una unidad didáctica."
  },
  {
    ccaa: "ES-RI", ano: 2024, titulo: "Tema (estabilización)",
    convocatoria: "Proceso de estabilización 2024", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1sxgxESQVlCg2rNiVVWQ669iUgJg2stoh/view",
    pdf: "examenes/2024-la-rioja-tema-estabilizacion.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=3027" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página. En este proceso no hubo ejercicio práctico: solo un tema y una unidad didáctica."
  },
  {
    id: "ib-2023-a",
    ccaa: "ES-IB", ano: 2023, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2023 · Illes Balears", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/16Vi0COJLzwTdw9CSbIZ_XoQ-hylppk0P/view",
    pdf: "examenes/2023-illes-balears-practico-opcion-a.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=07_0590005A.PDF&convoc=83" }
  },
  {
    id: "ib-2023-b",
    ccaa: "ES-IB", ano: 2023, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2023 · Illes Balears", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1B658D8x6H9-FeHJrEh3KlnqX3fylhgTC/view",
    pdf: "examenes/2023-illes-balears-practico-opcion-b.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=07_0590005B.PDF&convoc=83" }
  },
  {
    id: "md-2023-e",
    ccaa: "ES-MD", ano: 2023, titulo: "Práctico (prueba B2)",
    convocatoria: "Proceso selectivo 2023 · Estabilización", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1xzQ-laL1iDqtfQjXtFKnJc7_PVAB_sfP/view",
    pdf: "examenes/2023-madrid-practico-prueba-b2.pdf",
    fuente: { tipo: "Enunciado oficial · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2023/06/26/rh03_257_2023_exam_e_590005.pdf" }
  },
  {
    ccaa: "ES-AR", ano: 2023, titulo: "Tema (estabilización)",
    convocatoria: "Proceso de estabilización 2023", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1_haz_ARV8mggTlvwl2SgyVEDqR0CSRnZ/view",
    pdf: "examenes/2023-aragon-tema-estabilizacion.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2965" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página. En este proceso no hubo ejercicio práctico: solo un tema y una unidad didáctica."
  },
  {
    id: "pv-2023",
    ccaa: "ES-PV", ano: 2023, titulo: "Práctico",
    convocatoria: "OPE 2022", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1QAxTOi384O1hLjeXTVWL-FPPMCDlvbW8/view",
    pdf: "examenes/2023-pais-vasco-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Gobierno Vasco", url: "https://www.euskadi.eus/contenidos/informacion/langile_d_ope_2022_co_ord/es_def/adjuntos/secundaria/Geografia_e_Historia.pdf" },
    nota: "Según Rafael Montes, salieron los temas 3, 12, 49 y 68."
  },
  {
    id: "ex-2023",
    ccaa: "ES-EX", ano: 2023, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2023", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1fgK1f-PHk9LwOzyev7j9YXShdpsY8F2c/view",
    pdf: "examenes/2023-extremadura-practico.pdf",
    fuente: { tipo: "Enunciados oficiales (ZIP) · Junta de Extremadura", url: "https://profex.educarex.es/documents/20182/184683/Enunciados+P1A+Cuerpo+590+-+2023+v1.1.zip/375d177f-76c4-4ead-9495-eaa414c83ec3" },
    nota: "Es un ZIP con varias especialidades: busca Geografía e Historia (005)."
  },
  {
    id: "an-2023",
    ccaa: "ES-AN", ano: 2023, titulo: "Primera prueba, parte A: práctico, opciones A y B",
    convocatoria: "Orden de 06/03/2023", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1q1xawZHmeWZw8EN6f4ip85Sf1VywtUVi/view",
    pdf: "examenes/2023-andalucia-primera-prueba-parte-a-practico-opciones-a-y-b.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Andalucía", url: "https://www.juntadeandalucia.es/educacion/portales/documents/20123/922823/590005%20GEOGRAFI%C2%BFA%20E%20HISTORIA%20P.E.S..pdf/9a7afa96-55fc-19e6-c689-de2c173a2d52" },
    nota: "Cada tribunal andaluz sorteó sus propios temas; la parte práctica fue la misma para todos."
  },
  {
    ccaa: "ES-CM", ano: 2023, titulo: "Tema (estabilización)",
    convocatoria: "Proceso de estabilización 2023", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1ns0mtZuUTtf8AtdErfK4LYmvjl-Wg5NF/view",
    pdf: "examenes/2023-castilla-la-mancha-tema-estabilizacion.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2933" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página. En este proceso no hubo ejercicio práctico: solo un tema y una unidad didáctica."
  },
  {
    ccaa: "ES-CL", ano: 2023, titulo: "Tema (estabilización)",
    convocatoria: "Proceso de estabilización 2023", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1gb2t0IMNmvMGlEPeTP-LhijqDX2FraPo/view",
    pdf: "examenes/2023-castilla-y-leon-tema-estabilizacion.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2957" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página. En este proceso no hubo ejercicio práctico: solo un tema y una unidad didáctica."
  },
  {
    ccaa: "ES-AS", ano: 2023, titulo: "Tema (estabilización)",
    convocatoria: "Proceso de estabilización 2023", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1JLiypBoYAWdIBYNyZZpfUjNVC4yPLb1X/view",
    pdf: "examenes/2023-asturias-tema-estabilizacion.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2990" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página. En este proceso no hubo ejercicio práctico: solo un tema y una unidad didáctica."
  },
  {
    ccaa: "ES-CB", ano: 2023, titulo: "Tema (estabilización)",
    convocatoria: "Proceso de estabilización 2023", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1eSVkU2-vyrJ9Rj3gpyB601BuWlFBMrQf/view",
    pdf: "examenes/2023-cantabria-tema-estabilizacion.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=3003" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página. En este proceso no hubo ejercicio práctico: solo un tema y una unidad didáctica."
  },
  {
    ccaa: "ES-CE", ano: 2023, titulo: "Tema (estabilización)",
    convocatoria: "Proceso de estabilización 2023", tipo: "Tema",
    drive: "https://drive.google.com/file/d/15wwTcS-QxifgJ1xkNzPp7Gv0GsK2QSzu/view",
    pdf: "examenes/2023-ceuta-tema-estabilizacion.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2901" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página. En este proceso no hubo ejercicio práctico: solo un tema y una unidad didáctica."
  },
  {
    ccaa: "ES-ML", ano: 2023, titulo: "Tema (estabilización)",
    convocatoria: "Proceso de estabilización 2023", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1jPtiKFrvuDEOmbZPYXm-8qJJUkHM6Hdo/view",
    pdf: "examenes/2023-melilla-tema-estabilizacion.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2911" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página. En este proceso no hubo ejercicio práctico: solo un tema y una unidad didáctica."
  },
  {
    id: "ri-2023",
    ccaa: "ES-RI", ano: 2023, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2023", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1PdF3yIlclR_rUz-jKoIsQHf_RDgjXvA-/view",
    pdf: "examenes/2023-la-rioja-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=3025" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ib-2022-m-a",
    ccaa: "ES-IB", ano: 2022, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2022 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/17BoyE-jFu0EnE_TRU9xuEq8gg_CReLIi/view",
    pdf: "examenes/2022-illes-balears-practico-opcion-a.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=071_0590005A.PDF&convoc=61" }
  },
  {
    id: "ib-2022-m-b",
    ccaa: "ES-IB", ano: 2022, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2022 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1JI04aiHRW6qNMazhdfygk741m-SUqb74/view",
    pdf: "examenes/2022-illes-balears-practico-opcion-b.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=071_0590005B.PDF&convoc=61" }
  },
  {
    id: "ib-2022-e-a",
    ccaa: "ES-IB", ano: 2022, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2022 · Eivissa", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1wVNB7ZSeFZXDua_ZWY0ggsyjm-MxEz8k/view",
    pdf: "examenes/2022-illes-balears-practico-opcion-a-2.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=073_0590005A.PDF&convoc=61" }
  },
  {
    id: "ib-2022-e-b",
    ccaa: "ES-IB", ano: 2022, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2022 · Eivissa", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/12rrTV9-tjmgDPl-Pb6wVmPp2FtdUsqZy/view",
    pdf: "examenes/2022-illes-balears-practico-opcion-b-2.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=073_0590005B.PDF&convoc=61" }
  },
  {
    id: "ib-2021-m-a",
    ccaa: "ES-IB", ano: 2021, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2020 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1kPxc3cxFDpEEch3BZGhkIAsd2IMk6bzA/view",
    pdf: "examenes/2021-illes-balears-practico-opcion-a.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=071_0590005A.PDF&convoc=41" }
  },
  {
    id: "ib-2021-m-b",
    ccaa: "ES-IB", ano: 2021, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2020 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1U0KBLHSlGC0hQ83IcT4gak8jBzYHmwMl/view",
    pdf: "examenes/2021-illes-balears-practico-opcion-b.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=071_0590005B.PDF&convoc=41" }
  },
  {
    id: "ib-2021-e-a",
    ccaa: "ES-IB", ano: 2021, titulo: "Práctico, opción A",
    convocatoria: "Convocatoria 2020 · Eivissa", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1cxfBwJ5_CymoGOxr5YesDX415I165PKm/view",
    pdf: "examenes/2021-illes-balears-practico-opcion-a-2.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=073_0590005A.PDF&convoc=41" }
  },
  {
    id: "ib-2021-e-b",
    ccaa: "ES-IB", ano: 2021, titulo: "Práctico, opción B",
    convocatoria: "Convocatoria 2020 · Eivissa", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1ooWNKogAEp5E41BBrA1LA2EzfmtlJ6Ko/view",
    pdf: "examenes/2021-illes-balears-practico-opcion-b-2.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=B&id=073_0590005B.PDF&convoc=41" }
  },
  {
    id: "ib-2021-n",
    ccaa: "ES-IB", ano: 2021, titulo: "Práctico, opciones A y B",
    convocatoria: "Convocatoria 2020 · Menorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1D-J6OfWqXcZFq2uHCrsQpEqrtCApC7jl/view",
    pdf: "examenes/2021-illes-balears-practico-opciones-a-y-b.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=072_0590005A.PDF&convoc=41" }
  },
  {
    id: "cl-2021-t12",
    ccaa: "ES-CL", ano: 2021, titulo: "Primera prueba: práctico",
    convocatoria: "Convocatoria 2020 · Turnos 1 y 2", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1mQLP72DdLSvE4z7BbD68vawlG2DBD4Ai/view",
    pdf: "examenes/2021-castilla-y-leon-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpburgos/es/informacion-especifica-dp-burgos/personal-docente-laboral/oposiciones-pes-cuerpos-2020/oposiciones-pes-2020-geografia-historia.ficheros/1494428-005_modelo_examen_turno1y2.pdf" }
  },
  {
    id: "cl-2021-covid",
    ccaa: "ES-CL", ano: 2021, titulo: "Primera prueba: práctico",
    convocatoria: "Convocatoria 2020 · Turno COVID", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1v6CwDCkgxl8tExpXOCbiYbhan7-swjYn/view",
    pdf: "examenes/2021-castilla-y-leon-practico-2.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpburgos/es/informacion-especifica-dp-burgos/personal-docente-laboral/oposiciones-pes-cuerpos-2020/oposiciones-pes-2020-geografia-historia.ficheros/1494429-005_modelo_examen_turnocovid.pdf" }
  },
  {
    id: "cl-2021-t5",
    ccaa: "ES-CL", ano: 2021, titulo: "Primera prueba: práctico",
    convocatoria: "Convocatoria 2020 · Turno 5", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1wb8vP3C7NmbpHr4hOMn8VF5fM-U_E8XG/view",
    pdf: "examenes/2021-castilla-y-leon-practico-3.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpburgos/es/informacion-especifica-dp-burgos/personal-docente-laboral/oposiciones-pes-cuerpos-2020/oposiciones-pes-2020-geografia-historia.ficheros/1494430-005_modelo_examen_turno5.pdf" }
  },
  {
    ccaa: "ES-CL", ano: 2021, titulo: "Primera prueba: tema",
    convocatoria: "Convocatoria 2020 · Turnos 1 y 2", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1jh_5fxm4CqCBPxWebAP5MbPko4v0A_vR/view",
    pdf: "examenes/2021-castilla-y-leon-tema.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpburgos/es/informacion-especifica-dp-burgos/personal-docente-laboral/oposiciones-pes-cuerpos-2020/oposiciones-pes-2020-geografia-historia.ficheros/1498413-Modelo%20de%20examen_temas_005_Turno_1y2.pdf" }
  },
  {
    ccaa: "ES-CL", ano: 2021, titulo: "Primera prueba: tema",
    convocatoria: "Convocatoria 2020 · Turno COVID", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1cKe3Pl0pXI6qu8he8LmTnM2f95_5Wut3/view",
    pdf: "examenes/2021-castilla-y-leon-tema-2.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpburgos/es/informacion-especifica-dp-burgos/personal-docente-laboral/oposiciones-pes-cuerpos-2020/oposiciones-pes-2020-geografia-historia.ficheros/1498415-Modelo%20de%20examen_temas_005_Turno_covid.pdf" }
  },
  {
    ccaa: "ES-CL", ano: 2021, titulo: "Primera prueba: tema",
    convocatoria: "Convocatoria 2020 · Turno 5", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1x4yv0O_Y1Mw3-sJxMRkVaRbAu4OkG9cK/view",
    pdf: "examenes/2021-castilla-y-leon-tema-3.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpburgos/es/informacion-especifica-dp-burgos/personal-docente-laboral/oposiciones-pes-cuerpos-2020/oposiciones-pes-2020-geografia-historia.ficheros/1498414-Modelo%20de%20examen_temas_005_Turno_5.pdf" }
  },
  {
    id: "md-2021-ap",
    ccaa: "ES-MD", ano: 2021, titulo: "Práctico, examen aplazado",
    convocatoria: "Proceso selectivo 2021 · 1 de julio", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1GiESQTSH7GLa8ug3XK_eLXpQ2Y93OpXl/view",
    pdf: "examenes/2021-madrid-practico-examen-aplazado.pdf",
    fuente: { tipo: "Enunciado oficial · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2021/07/12/edu_rh03_2021_exam_a_590005_r.pdf" }
  },
  {
    id: "ex-2021",
    ccaa: "ES-EX", ano: 2021, titulo: "Práctico, opciones A, B y C",
    convocatoria: "Accesos 1 y 2", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/17S6n82qkEQOOTVs_LtSB0w9VRJVf8bbU/view",
    pdf: "examenes/2021-extremadura-practico-opciones-a-b-y-c.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Extremadura", url: "https://profex.educarex.es/documents/20182/122805/590-005.pdf" },
    nota: "Según Rafael Montes, salieron los temas 10, 33, 48, 59 y 65."
  },
  {
    id: "an-2021",
    ccaa: "ES-AN", ano: 2021, titulo: "Práctico, opciones A y B",
    convocatoria: "Proceso selectivo 2021", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1DcG6Oj-5_bND4KF5_XAVy7EACnjesVpZ/view",
    pdf: "examenes/2021-andalucia-practico-opciones-a-y-b.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes, preparador", url: "https://rafaelmontes.net/?descargar_pdf=2355" },
    nota: "Cada tribunal andaluz sorteó sus propios temas; la parte práctica fue la misma para todos. Reconstrucción no oficial en PDF, con el aviso en cada página; su última página dice qué falta por confirmar. Coincide con la copia de otro preparador, David Molina."
  },
  {
    id: "cm-2021",
    ccaa: "ES-CM", ano: 2021, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2021", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/19geYXL73wXqZDH8hB0_AgirAxwGUeQ_Y/view",
    pdf: "examenes/2021-castilla-la-mancha-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes, preparador", url: "https://rafaelmontes.net/?descargar_pdf=2931" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página; su última página dice qué falta por confirmar. Coincide con la copia de otro preparador, David Molina."
  },
  {
    id: "vc-2021",
    ccaa: "ES-VC", ano: 2021, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2021", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1AjkmEc694dp9TTv6XFYkln0ereeJJA27/view",
    pdf: "examenes/2021-comunitat-valenciana-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes, preparador", url: "https://rafaelmontes.net/?descargar_pdf=2408" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página; su última página dice qué falta por confirmar. Coincide con la copia de otro preparador, David Molina."
  },
  {
    id: "mc-2021",
    ccaa: "ES-MC", ano: 2021, titulo: "Primera prueba, parte A: práctico",
    convocatoria: "Orden de 25/01/2021", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1c6Dg74LrHeB_9vMd0_K_3LtaYZyILBiP/view",
    pdf: "examenes/2021-murcia-primera-prueba-parte-a-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Región de Murcia", url: "https://www.carm.es/web/pagina?IDCONTENIDO=70415&IDTIPO=100" },
    nota: "Según un preparador, salieron los temas 27, 28, 48, 54 y 66."
  },
  {
    ccaa: "ES-GA", ano: 2021, titulo: "Tema y práctico, opciones A y B",
    convocatoria: "Proceso selectivo 2021", tipo: "Tema y práctico",
    fuente: { tipo: "Recopilación no oficial · David Molina, preparador", url: "https://preparadoroposicionesgeografiahistoria.es/examen-oposiciones/" },
    nota: "Página de un preparador; incluye referencias o comentarios para la solución. Según Rafael Montes, salieron los temas 3, 16, 34, 52 y 64."
  },
  {
    id: "vc-2019",
    ccaa: "ES-VC", ano: 2019, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2019", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1srQrJH3GRbs03UtnGW8vNrxrM7qDtd_V/view",
    pdf: "examenes/2019-comunitat-valenciana-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2406" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ib-2019-m",
    ccaa: "ES-IB", ano: 2019, titulo: "Práctico",
    convocatoria: "Convocatoria 2019 · Mallorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/18JtNHBq3zGCA_vSkdMmVBueW8Il1Dj6E/view",
    pdf: "examenes/2019-illes-balears-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=071_0590005A.PDF&convoc=21" }
  },
  {
    id: "ib-2019-e",
    ccaa: "ES-IB", ano: 2019, titulo: "Práctico",
    convocatoria: "Convocatoria 2019 · Eivissa", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1X2jxUPgvSTUO3cWVsMmTX7XkdCTR8VIa/view",
    pdf: "examenes/2019-illes-balears-practico-2.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=073_0590005A.PDF&convoc=21" }
  },
  {
    id: "ib-2019-n",
    ccaa: "ES-IB", ano: 2019, titulo: "Práctico",
    convocatoria: "Convocatoria 2019 · Menorca", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1DUpXSxxvyB5_pcb_AVO7eT3QfAR5HNkH/view",
    pdf: "examenes/2019-illes-balears-practico-3.pdf",
    fuente: { tipo: "Enunciado oficial · Govern de les Illes Balears", url: "https://www.caib.es/oposedu04front/portal/examens.do?action=pdfAxamen&opcio=A&id=072_0590005A.PDF&convoc=21" }
  },
  {
    id: "ga-2019",
    ccaa: "ES-GA", ano: 2019, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2019", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1f1JPV5oF_I_gUoiBfNhatO34z3kuSRqu/view",
    pdf: "examenes/2019-galicia-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2977" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    ccaa: "ES-CL", ano: 2018, titulo: "Primera prueba: tema",
    convocatoria: "Turnos 1 y 2", tipo: "Tema",
    drive: "https://drive.google.com/file/d/1pzUeodJnob1N1gVreeDGTObXO_qeWGQG/view",
    pdf: "examenes/2018-castilla-y-leon-tema.pdf",
    fuente: { tipo: "Enunciado oficial · Junta de Castilla y León", url: "https://www.educa.jcyl.es/dpleon/es/personal-docente-laboral/oposiciones-pes-cuerpos-2018/oposiciones-pes-2018-geografia-historia.ficheros/1243017-0590_005_GEOGRAF%C3%8DA%20E%20HISTORIA_%20TEMAS.pdf" }
  },
  {
    id: "md-2018",
    ccaa: "ES-MD", ano: 2018, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1DBwGjt71oL617_PUpzhwxu25pj-Ibnoq/view",
    pdf: "examenes/2018-madrid-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Comunidad de Madrid", url: "https://www.comunidad.madrid/docs/assets/2020/02/17/edu_rrhh_opo_sec_2020_exam_2018_geografia_e_historia.pdf" },
    nota: "Según la academia Opogeo, salieron los temas 5, 12, 19, 50 y 71."
  },
  {
    id: "as-2018",
    ccaa: "ES-AS", ano: 2018, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1x54zxrr41jQsTtFCPBIuIwmweC9QKPVh/view",
    pdf: "examenes/2018-asturias-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=14018" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. Del segundo ejercicio de Geografía solo se conserva la descripción."
  },
  {
    id: "ib-2018",
    ccaa: "ES-IB", ano: 2018, titulo: "Práctico, opciones A y B de cada isla",
    convocatoria: "Proceso selectivo 2018 · Mallorca e Ibiza", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/12kQVuxMZ_fWM5T654VzrJ9dyu7qeFyh5/view",
    pdf: "examenes/2018-illes-balears-practico-opciones-a-y-b-de-cada-isla.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=14029" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. Faltan Menorca y Formentera. Varios documentos pueden no ser los exactos: cada uno lo avisa."
  },
  {
    id: "pv-2018",
    ccaa: "ES-PV", ano: 2018, titulo: "Práctico",
    convocatoria: "OPE 2018", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1m-zLnMLBXo0oJxBhb2CZyUZ-LIb1PuCb/view",
    pdf: "examenes/2018-pais-vasco-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Gobierno Vasco", url: "https://www.euskadi.eus/contenidos/informacion/langile_d_ope_2018_sec_fp_exam/es_def/adjuntos/Geografia%20e%20Historia_Geografia_eta_Historia.pdf" }
  },
  {
    id: "cm-2018",
    ccaa: "ES-CM", ano: 2018, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1Tzl27AKSxo1jLSV6yEykWs8ZBueVyOXC/view",
    pdf: "examenes/2018-castilla-la-mancha-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2929" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ar-2018",
    ccaa: "ES-AR", ano: 2018, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1ygHaMXJAHa84FiOTWN97v8ys4ZpFrxxT/view",
    pdf: "examenes/2018-aragon-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2963" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "cn-2018",
    ccaa: "ES-CN", ano: 2018, titulo: "Primera prueba, parte A: práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1h-tGZbnQdPcQ8JyWrsCNIpNi0TnaK2OP/view",
    pdf: "examenes/2018-canarias-primera-prueba-parte-a-practico.pdf",
    fuente: { tipo: "Enunciado oficial · Gobierno de Canarias", url: "https://www.gobiernodecanarias.org/cmsweb/export/sites/educacion/web/personal/docente/oferta/oposiciones/secundaria-y-otros-cuerpos/2018/_docs/GEOGRAFIA-E-HISTORIA.pdf" }
  },
  {
    id: "nc-2018-eu",
    ccaa: "ES-NC", ano: 2018, titulo: "Práctico (euskera)",
    convocatoria: "Proceso selectivo 2018", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/10bVyPSEk4YGQygm1-x-QX6JKaFR5dKQw/view",
    pdf: "examenes/2018-navarra-practico-euskera.pdf",
    fuente: { tipo: "Copia del enunciado · 4Docentes", url: "https://api.4docent.es/api/supuestos-oficiales/copia/c4316d95-efdb-4b20-b953-36a1e9926776/" }
  },
  {
    id: "ga-2018",
    ccaa: "ES-GA", ano: 2018, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1wwZXHaFGqsz2Iv5qXLdxglBkaB1I91VI/view",
    pdf: "examenes/2018-galicia-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2974" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ex-2018",
    ccaa: "ES-EX", ano: 2018, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1n4Y_AGMxBXgWDx2ZY7gxyGHq_v_cwgT1/view",
    pdf: "examenes/2018-extremadura-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2917" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ce-2018",
    ccaa: "ES-CE", ano: 2018, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1x53F3pj6_Si1pfTv_FDNUYXnfpxoGN_n/view",
    pdf: "examenes/2018-ceuta-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2897" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ml-2018",
    ccaa: "ES-ML", ano: 2018, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1KZGDpdTcxmMoIl2cCET3j5jnz2e3S_0V/view",
    pdf: "examenes/2018-melilla-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2907" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ct-2018",
    ccaa: "ES-CT", ano: 2018, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1Wc-P901Xzr7MfW0Xi8_BznGrYJ-Pa25S/view",
    pdf: "examenes/2018-cataluna-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2877" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. Los temas fueron distintos en cada tribunal."
  },
  {
    id: "cb-2018",
    ccaa: "ES-CB", ano: 2018, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2018", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1ACbxS0jPW7nXZeFZM9JpJLu9lDn10MDh/view",
    pdf: "examenes/2018-cantabria-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2998" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ga-2017",
    ccaa: "ES-GA", ano: 2017, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2017", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1zFX8tOL5-pQYyg2LNWlGiqfZjBtT7bku/view",
    pdf: "examenes/2017-galicia-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2973" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "vc-2016",
    ccaa: "ES-VC", ano: 2016, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2016", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1I11ovD0u9U3ORPPRJgR2U9dQYVd2PH3B/view",
    pdf: "examenes/2016-comunitat-valenciana-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2404" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "md-2016",
    ccaa: "ES-MD", ano: 2016, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2016", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1iNnB5v6jmLlBb1Ug-j_XKuWiXjEBAiBB/view",
    pdf: "examenes/2016-madrid-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Opogeo", url: "https://oposicionesgeografiaehistoria.es/preparador-madrid/wp-content/uploads/2019/06/CONVOCATORIA-2016.pdf" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de una academia: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "cb-2016",
    ccaa: "ES-CB", ano: 2016, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2016", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1hHoxKf2GSBPzMcCFjJP-PF9UpcL4-h3H/view",
    pdf: "examenes/2016-cantabria-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes, en El Faradio", url: "https://www.elfaradio.com/wp-content/uploads/2017/12/Examen-oposiciones-geograf%C3%ADa-e-historia-Cantabria-2016.pdf" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ga-2016",
    ccaa: "ES-GA", ano: 2016, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2016", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1ZzsoYa0nVGEmy8bJrBP6HobiYzEBu40A/view",
    pdf: "examenes/2016-galicia-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2970" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "an-2016",
    ccaa: "ES-AN", ano: 2016, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2016", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1AtK_W5sHPgKCafle86XTn6F3Te1JKKLD/view",
    pdf: "examenes/2016-andalucia-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2351" },
    nota: "Cada tribunal andaluz sorteó sus propios temas; la parte práctica fue la misma para todos. Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "cn-2016",
    ccaa: "ES-CN", ano: 2016, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2016", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1sv7ywMnlOtWYw6JD-_UCp2BmI0hmS_nL/view",
    pdf: "examenes/2016-canarias-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2885" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. Los temas fueron distintos en cada tribunal."
  },
  {
    id: "ce-2016",
    ccaa: "ES-CE", ano: 2016, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2016", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1QNGTNwRkffMhEiEGf9cGv-iERXSAu1Gy/view",
    pdf: "examenes/2016-ceuta-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2895" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ml-2016",
    ccaa: "ES-ML", ano: 2016, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2016", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1Oa9b7C2KixeRQtEa-9IgJldS_qLKRy9d/view",
    pdf: "examenes/2016-melilla-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2905" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "as-2016",
    ccaa: "ES-AS", ano: 2016, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2016", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1dFRTaWZSw0MSa4JMw7yMwLrudF42jimA/view",
    pdf: "examenes/2016-asturias-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2987" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "pv-2016",
    ccaa: "ES-PV", ano: 2016, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2016", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1kqjiWQlO_VbBBS8lAL3FGMbnF3_o13Ao/view",
    pdf: "examenes/2016-pais-vasco-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=3007" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "vc-2015",
    ccaa: "ES-VC", ano: 2015, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2015", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1uOPMw3IyYZPk4ZfCbhVwFPS7YDmZbvJK/view",
    pdf: "examenes/2015-comunitat-valenciana-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2402" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "mc-2015",
    ccaa: "ES-MC", ano: 2015, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2015", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/17jggGppW6fRRSiuDQpjiN0f3LG7cpyFq/view",
    pdf: "examenes/2015-murcia-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2389" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "md-2015",
    ccaa: "ES-MD", ano: 2015, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2015", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1cs7SEnK7eKA9NlSlf__l8nlnkH5dH1SL/view",
    pdf: "examenes/2015-madrid-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Opogeo", url: "https://oposicionesgeografiaehistoria.es/preparador-madrid/wp-content/uploads/2019/06/CONVOCATORIA-2015.pdf" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de una academia: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ex-2015",
    ccaa: "ES-EX", ano: 2015, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2015", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1b8209XE6tYG-6tiWN6sEA7Pp-kKxxw3D/view",
    pdf: "examenes/2015-extremadura-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2915" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "cm-2015",
    ccaa: "ES-CM", ano: 2015, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2015", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1dc1Jrl7mHjupZ9lc4TZyEhcMDzBzUeAg/view",
    pdf: "examenes/2015-castilla-la-mancha-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2927" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "cl-2015",
    ccaa: "ES-CL", ano: 2015, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2015", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1ZiMjA4qQzOZLlQTK0dgbvy2LON6dFZvX/view",
    pdf: "examenes/2015-castilla-y-leon-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2951" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ri-2015",
    ccaa: "ES-RI", ano: 2015, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2015", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1em_pk1WOfTKbPoZ6VrE8fDFeMwSZ4jpS/view",
    pdf: "examenes/2015-la-rioja-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=3023" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "an-2014",
    ccaa: "ES-AN", ano: 2014, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2014", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1brUNpHeuB7Dpeq8pnNdWdQiopSURHzoQ/view",
    pdf: "examenes/2014-andalucia-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2361" },
    nota: "Cada tribunal andaluz sorteó sus propios temas; la parte práctica fue la misma para todos. Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "md-2014",
    ccaa: "ES-MD", ano: 2014, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2014", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1yNmEC2BYVekizAPPcrjGeUFYn33_ydVx/view",
    pdf: "examenes/2014-madrid-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Opogeo", url: "https://oposicionesgeografiaehistoria.es/preparador-madrid/wp-content/uploads/2019/06/CONVOCATORIA-2014.pdf" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de una academia: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ga-2014",
    ccaa: "ES-GA", ano: 2014, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2014", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1eFrfb_hcMP8l9Ziz7IMKlrLwFV-bX9i-/view",
    pdf: "examenes/2014-galicia-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2969" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. No se conocen los temas."
  },
  {
    id: "ar-2014",
    ccaa: "ES-AR", ano: 2014, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2014", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1W02FRBRUcZ0m3PG3s0dq6ITVBhhcbLdI/view",
    pdf: "examenes/2014-aragon-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2961" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. No se conocen los temas."
  },
  {
    id: "vc-2008",
    ccaa: "ES-VC", ano: 2008, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2008", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1QWvyjdqE8KKQkjdatCzp319L4AHrxtKo/view",
    pdf: "examenes/2008-comunitat-valenciana-practico-testimonio.pdf",
    reconstruccion: true,
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-3441369.htm" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha con recuerdos de opositores en un foro. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. La última página dice qué falta por confirmar."
  },
  {
    id: "md-2006",
    ccaa: "ES-MD", ano: 2006, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1iawynyQ0Pziu3rIftzSaiJSMesP4KeE1/view",
    pdf: "examenes/2006-madrid-practico-testimonio.pdf",
    reconstruccion: true,
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1801920.htm" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha con recuerdos de opositores en un foro. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. La última página dice qué falta por confirmar."
  },
  {
    id: "as-2006",
    ccaa: "ES-AS", ano: 2006, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1Pdh2qgZ5Ojnocw8rJURvZLlyMODHcgtm/view",
    pdf: "examenes/2006-asturias-practico-testimonio.pdf",
    reconstruccion: true,
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1801920.htm" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha con recuerdos de opositores en un foro. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. La última página dice qué falta por confirmar."
  },
  {
    id: "mc-2006",
    ccaa: "ES-MC", ano: 2006, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1Gpw8W4AMfEeKys9MeUzsGRwqjCPlLkXf/view",
    pdf: "examenes/2006-murcia-practico-testimonio.pdf",
    reconstruccion: true,
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1801920.htm" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha con recuerdos de opositores en un foro. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. La última página dice qué falta por confirmar."
  },
  {
    id: "cl-2006",
    ccaa: "ES-CL", ano: 2006, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1gu_dhhj7qCX2zR10ihSKr1JAZorikd5D/view",
    pdf: "examenes/2006-castilla-y-leon-practico-testimonio.pdf",
    reconstruccion: true,
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1801920.htm" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha con recuerdos de opositores en un foro. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. La última página dice qué falta por confirmar."
  },
  {
    id: "cm-2006",
    ccaa: "ES-CM", ano: 2006, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1OYtxyeJhtO6ykR1-Xs6C11bPJ7AOwSnY/view",
    pdf: "examenes/2006-castilla-la-mancha-practico-testimonio.pdf",
    reconstruccion: true,
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1801920.htm" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha con recuerdos de opositores en un foro. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. La última página dice qué falta por confirmar."
  },
  {
    id: "ga-2006",
    ccaa: "ES-GA", ano: 2006, titulo: "Tema y práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1PeUB-Bp52p5Jt_Wb1jiRzAL0xY6VeUBE/view",
    pdf: "examenes/2006-galicia-tema-y-practico-testimonio.pdf",
    reconstruccion: true,
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1818056.htm" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha con recuerdos de opositores en un foro. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. La última página dice qué falta por confirmar."
  },
  {
    id: "ex-2006",
    ccaa: "ES-EX", ano: 2006, titulo: "Tema y práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1zrAYvyVR2TNhVkRIwH_ikrqjYnjn2wMD/view",
    pdf: "examenes/2006-extremadura-tema-y-practico-testimonio.pdf",
    reconstruccion: true,
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1801920.htm" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha con recuerdos de opositores en un foro. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. La última página dice qué falta por confirmar."
  },
  {
    id: "an-2006",
    ccaa: "ES-AN", ano: 2006, titulo: "Tema y práctico (testimonio)",
    convocatoria: "Proceso selectivo 2006", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1HWbtMM1zWndfxqHnz1Sm0-gLkwfkkIhC/view",
    pdf: "examenes/2006-andalucia-tema-y-practico-testimonio.pdf",
    reconstruccion: true,
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-Geografia-e-Historia-fmen-1319105-1803367.htm" },
    nota: "Incluye una tabla con los temas que recordaron los opositores en cada tribunal; la parte práctica fue común. Reconstrucción no oficial en PDF, con el aviso en cada página, hecha con recuerdos de opositores en un foro. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. La última página dice qué falta por confirmar."
  },
  {
    ccaa: "ES-CM", ano: 2004, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2004", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1Otpv5O6xmQK14k5RLM_ZQo3apPQAQQm5/view",
    pdf: "examenes/2004-castilla-la-mancha-practico-testimonio.pdf",
    reconstruccion: true,
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-fmen-40-44089.htm" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha con recuerdos de opositores en un foro. Es de las menos seguras: se sabe qué ejercicios hubo, pero no los documentos exactos. El texto de Historia es una aproximación para practicar. Naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "an-2004",
    ccaa: "ES-AN", ano: 2004, titulo: "Práctico (testimonio)",
    convocatoria: "Proceso selectivo 2004", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1Xk2ZLAb06JvjpKGB9iN_PwN7n0RpyZCK/view",
    pdf: "examenes/2004-andalucia-practico-testimonio.pdf",
    reconstruccion: true,
    fuente: { tipo: "Testimonio no oficial · Foro Buscaoposiciones", url: "https://www.buscaoposiciones.com/foro/Oposiciones-Profesores-Educacion-Secundaria-fmen-40-44089.htm" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha con recuerdos de opositores en un foro. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. La última página dice qué falta por confirmar."
  },
  {
    id: "ar-2025",
    ccaa: "ES-AR", ano: 2025, titulo: "Primera prueba, parte A: práctica",
    convocatoria: "Proceso selectivo 2025", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1V5_kWQyTHNLPE2ObT4r9NGdiugoF6H1x/view",
    pdf: "examenes/2025-aragon-primera-prueba-parte-a-practica.pdf",
    reconstruccion: true,
    fuente: { tipo: "Fotografías del examen · Manuel Vida, preparador", url: "https://oposicionesgeografiahistoria.es/examen-oposiciones-secundaria-geografia-e-historia-aragon-2025/" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha con fotografías del examen y las rúbricas oficiales. La fuente incluye comentarios para la solución."
  },
  {
    ccaa: "ES-CB", ano: 2026, titulo: "Documentos del práctico (comentario)",
    convocatoria: "Proceso selectivo 2026", tipo: "Práctico",
    fuente: { tipo: "Recopilación no oficial · Rafael Montes, preparador", url: "https://rafaelmontes.net/blog/oposiciones-de-geografia-e-historia-de-cantabria-2026/" },
    nota: "La página enumera los documentos de las opciones A y B, no el enunciado."
  },
  {
    ccaa: "ES-CE", ano: 2025, titulo: "Mapa del tiempo del práctico (comentario)",
    convocatoria: "Proceso selectivo 2025", tipo: "Práctico",
    fuente: { tipo: "Recopilación no oficial · Rafael Montes, preparador", url: "https://rafaelmontes.net/blog/como-comentar-un-mapa-del-tiempo-en-las-oposiciones-de-geografia-e-historia/" },
    nota: "Vídeo que resuelve uno de los ejercicios de Ceuta 2025; el resto del examen está en su propia ficha."
  },
  {
    ccaa: "ES-AS", ano: 2021, titulo: "Criterios de valoración",
    convocatoria: "Convocatoria 2020", tipo: "Rúbricas",
    drive: "https://drive.google.com/file/d/19zIkXIQhdjs6IZfI9BiFN25YhdQ8H8yo/view",
    pdf: "examenes/2021-asturias-criterios-de-valoracion.pdf",
    fuente: { tipo: "Documento oficial · Principado de Asturias", url: "https://www.educastur.es/documents/34868/430284/2020+0590005+GEOGRAF%C3%8DA+E+HISTORIA.zip/93626142-ed29-5ae6-a033-10ded38026b2" }
  },
  {
    ccaa: "ES-CB", ano: 2021, titulo: "Criterios de corrección y material",
    convocatoria: "Orden EFT/6/2021", tipo: "Rúbricas",
    drive: "https://drive.google.com/file/d/1Gc1dtfTDzy46arfBAV1TRGOoDCXx77if/view",
    pdf: "examenes/2021-cantabria-criterios-de-correccion-y-material.pdf",
    fuente: { tipo: "Documento oficial · Gobierno de Cantabria", url: "https://www.educantabria.es/documents/39930/24114212/OPOSICIONES+2021.zip/cce71c87-0866-1c37-9ee9-fceca35e9011" }
  },
  {
    ccaa: "ES-CB", ano: 2021, titulo: "Rúbrica del tema",
    convocatoria: "Orden EFT/6/2021", tipo: "Rúbricas",
    drive: "https://drive.google.com/file/d/1IWFWpmniz21Dy-KLa447vOdVLYsl8LYl/view",
    pdf: "examenes/2021-cantabria-rubrica-del-tema.pdf",
    fuente: { tipo: "Documento oficial · Gobierno de Cantabria", url: "https://www.educantabria.es/documents/39930/24114212/OPOSICIONES+2021.zip/cce71c87-0866-1c37-9ee9-fceca35e9011" }
  },
  {
    ccaa: "ES-CB", ano: 2021, titulo: "Rúbrica del práctico",
    convocatoria: "Orden EFT/6/2021", tipo: "Rúbricas",
    drive: "https://drive.google.com/file/d/14MM3ubgI2GQOWWm0rqw7fxcvLDn3-35L/view",
    pdf: "examenes/2021-cantabria-rubrica-del-practico.pdf",
    fuente: { tipo: "Documento oficial · Gobierno de Cantabria", url: "https://www.educantabria.es/documents/39930/24114212/OPOSICIONES+2021.zip/cce71c87-0866-1c37-9ee9-fceca35e9011" }
  },
  {
    ccaa: "ES-CB", ano: 2021, titulo: "Rúbrica de la programación",
    convocatoria: "Orden EFT/6/2021", tipo: "Rúbricas",
    drive: "https://drive.google.com/file/d/1SS5YG69Ffa8_fWJ9spb5FcKCatXBlou7/view",
    pdf: "examenes/2021-cantabria-rubrica-de-la-programacion.pdf",
    fuente: { tipo: "Documento oficial · Gobierno de Cantabria", url: "https://www.educantabria.es/documents/39930/24114212/OPOSICIONES+2021.zip/cce71c87-0866-1c37-9ee9-fceca35e9011" }
  },
  {
    ccaa: "ES-CT", ano: 2020, titulo: "Práctico",
    convocatoria: "Proceso selectivo 2020", tipo: "Práctico",
    drive: "https://drive.google.com/file/d/1kqmSRNjqhZ7T2J8Kev1Wne0S32PQkC4N/view",
    pdf: "examenes/2020-cataluna-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2879" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado. Los temas fueron distintos en cada tribunal. Los seis casos coinciden con el documento oficial que aparece en 2021: sus prácticas están en esa ficha."
  },
  {
    id: "ce-2021",
    ccaa: "ES-CE", ano: 2021, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2021", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1faZZbxTqv3iTPapMOVkv20kP6WileREh/view",
    pdf: "examenes/2021-ceuta-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2899" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    id: "ml-2021",
    ccaa: "ES-ML", ano: 2021, titulo: "Tema y práctico",
    convocatoria: "Proceso selectivo 2021", tipo: "Tema y práctico",
    drive: "https://drive.google.com/file/d/1H5_Xt6ILZq7SGDF66JE1DgM-f7InE9oH/view",
    pdf: "examenes/2021-melilla-tema-y-practico.pdf",
    reconstruccion: true,
    fuente: { tipo: "Recopilación no oficial · Rafael Montes", url: "https://rafaelmontes.net/?descargar_pdf=2909" },
    nota: "Reconstrucción no oficial en PDF, con el aviso en cada página, hecha a partir de la copia de un preparador: sin sus comentarios ni su publicidad. Los sellos de color indican la seguridad: verde, es lo que cayó; naranja, probable o equivalente; rojo, no encontrado."
  },
  {
    ccaa: "ES-CB", ano: 2021, titulo: "Rúbrica de la unidad didáctica",
    convocatoria: "Orden EFT/6/2021", tipo: "Rúbricas",
    drive: "https://drive.google.com/file/d/1FO6aBPvWvLeE4a3z9u7-W1HbAfd6YhIk/view",
    pdf: "examenes/2021-cantabria-rubrica-de-la-unidad-didactica.pdf",
    fuente: { tipo: "Documento oficial · Gobierno de Cantabria", url: "https://www.educantabria.es/documents/39930/24114212/OPOSICIONES+2021.zip/cce71c87-0866-1c37-9ee9-fceca35e9011" }
  }
];
