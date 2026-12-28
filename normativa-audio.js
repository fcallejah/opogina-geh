// Intercala en el audiolibro la normativa de la comunidad elegida, al terminar «Aplicación en el aula y normativa».
// El tema se detiene, suena normativa-ES-XX-voz.mp3 (repositorio opogina-audios) y el tema continúa.
function normativaAudio(audio, alCambiar) {
  const almacen = "https://fcallejah.github.io/opogina-audios/";
  const clip = new Audio();
  clip.preload = "none";
  let momento, voz, disponibles = {}, antes = 0, activa = false;
  const comunidad = () => { try { return localStorage.getItem("opogina-geh:comunidad") || ""; } catch (error) { return ""; } };
  const direccion = () => { const cual = comunidad(); return momento && disponibles[voz]?.includes(cual) ? `${almacen}normativa-${cual}-${voz}.mp3` : ""; };
  // Se carga con el toque de «Reproducir»: sin eso, el iPad no la dejaría sonar después.
  function cargar() {
    const url = direccion();
    if (!activa && url && (clip.src !== url || clip.error)) { clip.src = url; clip.load(); }
  }
  function acabar(seguir) {
    if (!activa) return;
    activa = false;
    clip.pause();
    if (seguir) audio.play().catch(() => {});
    alCambiar();
  }
  audio.addEventListener("timeupdate", () => {
    const ahora = audio.currentTime, paso = ahora - antes;
    if (!activa && !audio.paused && antes < momento && ahora >= momento && paso < 3) {
      const url = direccion();
      if (url) {
        cargar();
        activa = true;
        clip.currentTime = 0;
        clip.playbackRate = clip.defaultPlaybackRate = audio.playbackRate;
        audio.pause();
        clip.play().then(alCambiar).catch(() => acabar(true));
      }
    }
    antes = ahora;
  });
  audio.addEventListener("seeking", () => { antes = audio.currentTime; acabar(!clip.paused); });
  clip.addEventListener("ended", () => acabar(true));
  clip.addEventListener("error", () => acabar(true));
  for (const tipo of ["play", "pause"]) clip.addEventListener(tipo, () => activa && alCambiar());
  return {
    preparar(segundo, cual, lista) { acabar(false); momento = segundo; voz = cual; disponibles = lista || {}; antes = audio.currentTime; },
    cargar,
    suena: () => activa && !clip.paused,
    activa: () => activa,
    seguir: () => clip.play().catch(() => acabar(true)),
    parar: () => clip.pause()
  };
}
