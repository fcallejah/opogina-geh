// Documentos que han caído en más de un examen: [qué se repite, prácticas, nombre para «Qué ha caído»]. Cada práctica se queda en su examen, con su enunciado; la ficha enlaza con las demás.
const repetidas = [
  ["El mismo dibujo", ["md-2025-geografia", "ri-2015-1b-geografia"], "Corte geológico de la sierra de Guadarrama a Arganda"],
  ["El mismo gráfico", ["ce-2025-geografia-1", "ga-2022-b-geografia"], "Cliserie de la sierra de Grazalema, con su pinsapar"],
  ["El mismo paisaje", ["ib-2024-n-a-geografia", "cb-2024-a-geografia", "ce-2021-a-geografia"], "El Torcal de Antequera"],
  ["El mismo texto", ["md-2021-ap-historia", "ml-2021-a-historia", "ib-2021-e-b-historia", "ce-2018-1b-historia", "pv-2016-1-historia"], "_Gran Memorial_ del conde-duque de Olivares"],
  ["El mismo discurso", ["ga-2026-b-historia", "as-2025-historia", "cm-2025-historia"], "Discurso fúnebre de Pericles"],
  ["El mismo discurso", ["cb-2026-b-historia", "cl-2024-t12-historia"], "Victoria Kent, sobre el voto femenino"],
  ["El mismo texto", ["ib-2019-n-b-historia", "ce-2018-1a-historia"], "Joaquín Costa, sobre la tierra y la libertad"],
  ["El mismo texto", ["cb-2018-a1-historia", "ga-2014-a1-historia"], "Memorial de Luis Ortiz a Felipe II"],
  ["El mismo tratado", ["ga-2026-a-historia", "cm-2006-historia"], "Convenio de París de 1900, sobre el Sáhara y Guinea"],
  ["El mismo episodio, con un texto muy parecido,", ["cm-2021-historia", "md-2016-1-historia"], "La Farsa de Ávila"],
  ["La misma obra", ["cl-2026-fm-arte", "ib-2021-m-a-arte", "ga-2006-1-arte"], "Artemisia Gentileschi, _Judit decapitando a Holofernes_"],
  ["La misma obra", ["cl-2024-t5-arte", "ib-2022-e-a-arte", "as-2006-2-arte"], "Picasso, _Masacre en Corea_"],
  ["La misma obra", ["md-2023-e-arte", "ga-2019-b-arte", "ar-2014-c2-arte"], "Sáenz de Oiza, Torres Blancas"],
  ["La misma obra", ["ib-2022-e-b-arte", "ib-2018-m-b-arte"], "Bernini, _David_"],
  ["La misma obra", ["ga-2024-a-arte", "cm-2015-arte"], "Brancusi, _El beso_"],
  ["La misma obra", ["cb-2024-a-arte", "ga-2021-a-arte"], "Gargallo, _El profeta_"],
  ["La misma obra", ["ml-2025-a-arte", "ga-2021-a-arte"], "_Moscóforo_"],
  ["La misma obra", ["cm-2025-arte", "ex-2021-c-arte"], "Picasso, _Ciencia y caridad_"],
  ["La misma obra", ["cb-2026-a-arte", "cl-2021-t12-arte"], "Clara Peeters, _Bodegón con flores_"],
  ["La misma obra", ["md-2025-arte", "cb-2016-c2-arte"], "Rodin, _Los burgueses de Calais_"],
  ["La misma obra", ["ib-2024-e-b-arte", "md-2006-arte"], "Sullivan y Adler, edificio Wainwright"],
  ["La misma obra", ["ga-2021-b-arte", "ml-2021-b-arte"], "Le Corbusier, capilla de Ronchamp"],
  ["La misma obra", ["cl-2015-6-arte", "an-2004-1-arte"], "_Los tetrarcas_"]
];

// Artistas que han caído en más de un examen: [nombre, cómo se busca en la identificación]. La web cuenta sola en cuántas prácticas están.
const artistas = [
  ["Alberti", "alberti"], ["Artemisia Gentileschi", "artemisia gentileschi"], ["Bernini", "gian lorenzo bernini"], ["Botticelli", "botticelli"], ["Brancusi", "brancusi"],
  ["Caravaggio", "caravaggio"], ["Cézanne", "cezanne"], ["Clara Peeters", "clara peeters"], ["Claus Sluter", "claus sluter"], ["Duchamp", "duchamp"],
  ["Gargallo", "gargallo"], ["Georges de La Tour", "georges de la tour"], ["Ghiberti", "ghiberti"], ["Goya", "francisco de goya"], ["Gropius", "gropius"],
  ["Josep Lluís Sert", "josep lluis sert"], ["Le Corbusier", "le corbusier"], ["Lempicka", "lempicka"], ["Luis de Morales", "luis de morales"], ["Luisa Roldán", "luisa roldan"],
  ["Magritte", "magritte"], ["Manet", "manet"], ["Mantegna", "mantegna"], ["Mies van der Rohe", "mies van der rohe"], ["Morisot", "morisot"],
  ["Picasso", "picasso"], ["Pompeo Leoni", "pompeo leoni"], ["Rodin", "auguste rodin"], ["Rubens", "rubens"], ["Sáenz de Oiza", "saenz de oiza"],
  ["Sofonisba Anguissola", "anguissola"], ["Sullivan", "louis sullivan"], ["Tiziano", "tiziano"], ["Van der Weyden", "van der weyden"], ["Vandelvira", "vandelvira"],
  ["Velázquez", "velazquez"], ["Vermeer", "vermeer"], ["Zurbarán", "zurbaran"]
];
