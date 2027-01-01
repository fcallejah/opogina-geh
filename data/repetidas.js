// Documentos que han caído en más de un examen: [qué se repite, prácticas]. Cada práctica se queda en su examen, con su enunciado; la ficha enlaza con las demás.
const repetidas = [
  ["El mismo dibujo", ["md-2025-geografia", "ri-2015-1b-geografia"]],
  ["El mismo gráfico", ["ce-2025-geografia-1", "ga-2022-b-geografia"]],
  ["El mismo paisaje", ["ib-2024-n-a-geografia", "cb-2024-a-geografia", "ce-2021-a-geografia"]],
  ["El mismo texto", ["md-2021-ap-historia", "ml-2021-a-historia", "ib-2021-e-b-historia", "ce-2018-1b-historia", "pv-2016-1-historia"]],
  ["El mismo discurso", ["ga-2026-b-historia", "as-2025-historia", "cm-2025-historia"]],
  ["El mismo discurso", ["cb-2026-b-historia", "cl-2024-t12-historia"]],
  ["El mismo texto", ["ib-2019-n-b-historia", "ce-2018-1a-historia"]],
  ["El mismo texto", ["cb-2018-a1-historia", "ga-2014-a1-historia"]],
  ["El mismo tratado", ["ga-2026-a-historia", "cm-2006-historia"]],
  ["El mismo episodio, con un texto muy parecido,", ["cm-2021-historia", "md-2016-1-historia"]],
  ["La misma obra", ["cl-2026-fm-arte", "ib-2021-m-a-arte", "ga-2006-1-arte"]],
  ["La misma obra", ["cl-2024-t5-arte", "ib-2022-e-a-arte", "as-2006-2-arte"]],
  ["La misma obra", ["md-2023-e-arte", "ga-2019-b-arte", "ar-2014-c2-arte"]],
  ["La misma obra", ["ib-2022-e-b-arte", "ib-2018-m-b-arte"]],
  ["La misma obra", ["ga-2024-a-arte", "cm-2015-arte"]],
  ["La misma obra", ["cb-2024-a-arte", "ga-2021-a-arte"]],
  ["La misma obra", ["ml-2025-a-arte", "ga-2021-a-arte"]],
  ["La misma obra", ["cm-2025-arte", "ex-2021-c-arte"]],
  ["La misma obra", ["cb-2026-a-arte", "cl-2021-t12-arte"]],
  ["La misma obra", ["md-2025-arte", "cb-2016-c2-arte"]],
  ["La misma obra", ["ib-2024-e-b-arte", "md-2006-arte"]],
  ["La misma obra", ["ga-2021-b-arte", "ml-2021-b-arte"]],
  ["La misma obra", ["cl-2015-6-arte", "an-2004-1-arte"]]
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
