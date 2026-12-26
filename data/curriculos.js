// Currículo vigente en cada comunidad. «desarrollo»: orden que concreta saberes y criterios.
const curriculosRevisados = "26 de diciembre de 2026";
const curriculos = {
  "ES-AN": {
    eso: { norma: "Decreto 102/2023, de 9 de mayo", boletin: "BOJA", url: "https://www.juntadeandalucia.es/eboja/2023/90/BOJA23-090-00035-8471-01_00283504.pdf",
      desarrollo: { norma: "Orden de 30 de mayo de 2023", url: "https://www.juntadeandalucia.es/eboja/2023/104/BOJA23-104-00289-9727-01_00284752.pdf" },
      modificada: ["Orden de 31 de agosto de 2026 (cambia la orden de desarrollo)"] },
    bach: { norma: "Decreto 103/2023, de 9 de mayo", boletin: "BOJA", url: "https://www.juntadeandalucia.es/boja/2023/90/4",
      desarrollo: { norma: "Orden de 30 de mayo de 2023", url: "https://juntadeandalucia.es/boja/2023/104/37" },
      modificada: ["Orden de 31 de agosto de 2026 (cambia la orden de desarrollo)"] }
  },
  "ES-AR": {
    eso: { norma: "Orden ECD/1172/2022, de 2 de agosto", boletin: "BOA", url: "https://noticias.juridicas.com/base_datos/CCAA/735941-orden-ecd-1172-2022-de-2-ago-ca-aragon-curriculo-y-las-caracteristicas-de.html",
      modificada: ["Orden ECD/867/2024, de 25 de julio"] },
    bach: { norma: "Orden ECD/1173/2022, de 3 de agosto", boletin: "BOA", url: "https://www.boa.aragon.es/cgi-bin/EBOA/BRSCGI?CMD=VERDOC&BASE=BOLE&SEC=BUSQUEDA_AVANZADA&SEPARADOR=&DOCN=007926626",
      modificada: ["Orden ECD/886/2024, de 25 de julio", "Orden ECD/739/2025, de 24 de junio"] }
  },
  "ES-AS": {
    eso: { norma: "Decreto 59/2022, de 30 de agosto", boletin: "BOPA", url: "https://noticias.juridicas.com/base_datos/CCAA/736822-d-59-2022-de-30-ago-ca-asturias-regula-la-ordenacion-y-establece-el-curriculo.html" },
    bach: { norma: "Decreto 60/2022, de 30 de agosto", boletin: "BOPA", url: "https://noticias.juridicas.com/base_datos/CCAA/736823-d-60-2022-de-30-ago-ca-asturias-regula-la-ordenacion-y-establece-el-curriculo.html" }
  },
  "ES-IB": {
    eso: { norma: "Decreto 42/2025, de 1 de agosto", boletin: "BOIB", url: "https://noticias.juridicas.com/base_datos/CCAA/969210-d-42-2025-de-1-ago-ca-illes-balear-se-establecen-la-ordenacion-y-el-curriculo.html" },
    bach: { norma: "Decreto 43/2025, de 1 de agosto", boletin: "BOIB", url: "https://www.caib.es/webgoib/es/-/decret-43/2025-d-1-d-agost-pel-qual-s-estableixen-l-ordenaci%C3%B3-i-el-curr%C3%ADculum-del-batxillerat-a-les-illes-balears" }
  },
  "ES-CN": {
    eso: { norma: "Decreto 30/2023, de 16 de marzo", boletin: "BOC", url: "https://www.gobiernodecanarias.org/boc/2023/058/001.html" },
    bach: { norma: "Decreto 30/2023, de 16 de marzo", boletin: "BOC", url: "https://www.gobiernodecanarias.org/boc/2023/058/001.html" }
  },
  "ES-CB": {
    eso: { norma: "Decreto 73/2022, de 27 de julio", boletin: "BOC", url: "https://noticias.juridicas.com/base_datos/CCAA/735650-d-73-2022-de-27-jul-ca-cantabria-curriculo-de-la-educacion-secundaria-obligatoria.html" },
    bach: { norma: "Decreto 73/2022, de 27 de julio", boletin: "BOC", url: "https://noticias.juridicas.com/base_datos/CCAA/735650-d-73-2022-de-27-jul-ca-cantabria-curriculo-de-la-educacion-secundaria-obligatoria.html" }
  },
  "ES-CL": {
    eso: { norma: "Decreto 39/2022, de 29 de septiembre", boletin: "BOCYL", url: "https://bocyl.jcyl.es/eli/es-cl/d/2022/09/29/39/" },
    bach: { norma: "Decreto 40/2022, de 29 de septiembre", boletin: "BOCYL", url: "https://bocyl.jcyl.es/eli/es-cl/d/2022/09/29/40/" }
  },
  "ES-CM": {
    eso: { norma: "Decreto 82/2022, de 12 de julio", boletin: "DOCM", url: "https://docm.jccm.es/docm/descargarArchivo.do?ruta=2022%2F07%2F14%2Fpdf%2F2022_6659.pdf&tipo=rutaDocm",
      modificada: ["Decreto 31/2024, de 25 de junio"] },
    bach: { norma: "Decreto 83/2022, de 12 de julio", boletin: "DOCM", url: "https://docm.jccm.es/docm/descargarArchivo.do?ruta=2022%2F07%2F14%2Fpdf%2F2022_6706.pdf&tipo=rutaDocm",
      modificada: ["Decreto 19/2024, de 9 de abril"] }
  },
  "ES-CT": {
    eso: { norma: "Decreto 175/2022, de 27 de septiembre", boletin: "DOGC", url: "https://portaljuridic.gencat.cat/ca/document-del-pjur/?documentId=938401",
      modificada: ["Decreto 480/2024, de 17 de diciembre"],
      aviso: "Una sentencia del TSJC de 2025 anuló parte del decreto." },
    bach: { norma: "Decreto 171/2022, de 20 de septiembre", boletin: "DOGC", url: "https://portaldogc.gencat.cat/utilsEADOP/PDF/8758/1927851.pdf",
      modificada: ["Decreto 103/2026, de 7 de julio"],
      aviso: "El cambio de 2026 se aplica a 1.º desde 2026-27 y a 2.º desde 2027-28." }
  },
  "ES-VC": {
    eso: { norma: "Decreto 107/2022, de 5 de agosto", boletin: "DOGV", url: "https://dogv.gva.es/es/eli/es-vc/d/2022/08/05/107",
      modificada: ["Decreto 66/2024, de 21 de junio"] },
    bach: { norma: "Decreto 108/2022, de 5 de agosto", boletin: "DOGV", url: "https://dogv.gva.es/es/eli/es-vc/d/2022/08/05/108/",
      modificada: ["Decreto 103/2026, de 26 de junio"],
      aviso: "El cambio de 2026 se aplica a 1.º desde 2026-27 y a 2.º desde 2027-28." }
  },
  "ES-EX": {
    eso: { norma: "Decreto 110/2022, de 22 de agosto", boletin: "DOE", url: "https://doe.juntaex.es/pdfs/doe/2022/1640o/22040165.pdf",
      modificada: ["Decreto 242/2023, de 12 de septiembre", "Decreto 155/2026, de 28 de julio"] },
    bach: { norma: "Decreto 109/2022, de 22 de agosto", boletin: "DOE", url: "https://doe.juntaex.es/pdfs/doe/2022/1640o/1640o.pdf",
      modificada: ["Decreto 243/2023, de 12 de septiembre", "Decreto 73/2025, de 8 de julio"] }
  },
  "ES-GA": {
    eso: { norma: "Decreto 156/2022, de 15 de septiembre", boletin: "DOG", url: "https://www.xunta.gal/dog/Publicados/2022/20220926/AnuncioG0655-190922-0002_es.html",
      modificada: ["Decreto 117/2023, de 27 de julio"] },
    bach: { norma: "Decreto 157/2022, de 15 de septiembre", boletin: "DOG", url: "https://www.xunta.gal/dog/Publicados/2022/20220926/AnuncioG0655-190922-0003_es.html",
      modificada: ["Decreto 118/2023, de 27 de julio"] }
  },
  "ES-MD": {
    eso: { norma: "Decreto 65/2022, de 20 de julio", boletin: "BOCM", url: "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/07/26/BOCM-20220726-2.PDF",
      modificada: ["Decreto 59/2024, de 12 de junio"] },
    bach: { norma: "Decreto 64/2022, de 20 de julio", boletin: "BOCM", url: "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/07/26/BOCM-20220726-1.PDF",
      modificada: ["Decreto 59/2024, de 12 de junio"] }
  },
  "ES-MC": {
    eso: { norma: "Decreto n.º 235/2022, de 7 de diciembre", boletin: "BORM", url: "https://www.borm.es/services/anuncio/ano/2022/numero/6346/pdf?id=813663",
      modificada: ["Decreto n.º 158/2024, de 1 de agosto"] },
    bach: { norma: "Decreto n.º 251/2022, de 22 de diciembre", boletin: "BORM", url: "https://www.borm.es/services/anuncio/ano/2022/numero/6755/pdf?id=814198" }
  },
  "ES-NC": {
    eso: { norma: "Decreto Foral 71/2022, de 29 de junio", boletin: "BON", url: "https://www.lexnavarra.navarra.es/detalle.asp?r=54997" },
    bach: { norma: "Decreto Foral 72/2022, de 29 de junio", boletin: "BON", url: "https://www.lexnavarra.navarra.es/detalle.asp?r=55074" }
  },
  "ES-PV": {
    eso: { norma: "Decreto 77/2023, de 30 de mayo", boletin: "BOPV", url: "https://www.euskadi.eus/web01-bopv/es/bopv2/datos/2023/06/2302729a.pdf" },
    bach: { norma: "Decreto 76/2023, de 30 de mayo", boletin: "BOPV", url: "https://www.euskadi.eus/bopv2/datos/2023/06/2302728a.pdf" }
  },
  "ES-RI": {
    eso: { norma: "Decreto 42/2022, de 13 de julio", boletin: "BOR", url: "https://noticias.juridicas.com/base_datos/CCAA/733874-d-42-2022-de-13-jul-ca-la-rioja-establece-el-curriculo-de-la-educacion-secundaria.html",
      modificada: ["Decreto 30/2025, de 1 de julio"] },
    bach: { norma: "Decreto 43/2022, de 21 de julio", boletin: "BOR", url: "https://ias1.larioja.org/boletin/Bor_Boletin_visor_Servlet?referencia=21531705-1-PDF-547622",
      modificada: ["Decreto 30/2025, de 1 de julio"] }
  },
  "ES-CE": {
    eso: { norma: "Orden EFP/754/2022, de 28 de julio", boletin: "BOE", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-13172" },
    bach: { norma: "Orden EFP/755/2022, de 31 de julio", boletin: "BOE", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-13173",
      modificada: ["Orden EFP/824/2023, de 19 de julio"] }
  },
  "ES-ML": {
    eso: { norma: "Orden EFP/754/2022, de 28 de julio", boletin: "BOE", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-13172" },
    bach: { norma: "Orden EFP/755/2022, de 31 de julio", boletin: "BOE", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-13173",
      modificada: ["Orden EFP/824/2023, de 19 de julio"] }
  }
};
