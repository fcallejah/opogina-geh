const territorios = [
  ["ES-AN", "Andalucía"], ["ES-AR", "Aragón"], ["ES-AS", "Principado de Asturias"],
  ["ES-IB", "Illes Balears"], ["ES-CN", "Canarias"], ["ES-CB", "Cantabria"],
  ["ES-CL", "Castilla y León"], ["ES-CM", "Castilla-La Mancha"], ["ES-CT", "Cataluña"],
  ["ES-VC", "Comunitat Valenciana"], ["ES-EX", "Extremadura"], ["ES-GA", "Galicia"],
  ["ES-MD", "Comunidad de Madrid"], ["ES-MC", "Región de Murcia"],
  ["ES-NC", "Comunidad Foral de Navarra"], ["ES-PV", "País Vasco"], ["ES-RI", "La Rioja"],
  ["ES-CE", "Ceuta"], ["ES-ML", "Melilla"]
];
// En Baleares cada isla suele poner su propio examen; si la convocatoria no nombra ninguna, el examen es de todas.
const islas = [["ES-IB-MA", "Mallorca", /Mallorca/], ["ES-IB-ME", "Menorca", /Menorca/], ["ES-IB-EF", "Ibiza y Formentera", /Eivissa|Ibiza/]];
