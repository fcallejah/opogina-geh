# OPÓgina GEH

Web estática y adaptable con materiales de las oposiciones de Geografía e Historia de Secundaria, publicada en <https://fcallejah.github.io/opogina-geh/>. Tiene tres apartados:

- **Apuntes** (`apuntes/`): biblioteca con los 72 temas del temario de 1993, buscador, marcas y aviso de audiolibro.
- **Almacén de exámenes** (`almacen.html`): los exámenes, por territorio y año.
- **Simulacro** (`simulacro.html`): un sorteo de temas, prácticas o las dos cosas, con bombo, dado o saquito.
- **Banco de prácticas** (`banco.html`): el listado con las prácticas de esos exámenes, clasificadas en Geografía, Historia e Historia del Arte.

`que-ha-caido.html` reúne los documentos, autores y asuntos repetidos (la escribe `herramientas/repetidas.py`, que también pone las pestañas en `frecuencias.html` y `practicas-por-comunidad.html`; ejecútalo después de `frecuencias.py`).
- `herramientas/colores.py`: el color de cada comunidad, ciudad autónoma e isla en las etiquetas; los escribe en `styles.css` y los usan las demás herramientas y las miniaturas.

El botón «?» de la cabecera y «Ver la guía animada», en «Empieza aquí», abren la bienvenida (`tutorial.js` y `tutorial.css`): una pregunta inicial y ventanas cortas. Quien dice que es su primera vez ve también cómo son las oposiciones. Se abre sola una única vez, en la portada o en «Empieza aquí» (`localStorage`, clave `opogina-geh:tutorial`); no aparece al llegar por un enlace directo a un tema o a una práctica.

Los otros dos botones de la derecha de la cabecera permiten elegir entre seis paletas y alternar el modo claro y el oscuro. La paleta inicial es Petróleo con degradado. «Restablecer» recupera esos colores sin cambiar el modo de lectura. El modo sigue el ajuste del dispositivo hasta que se pulsa la luna o el sol. `apariencia.js` guarda la elección en el navegador (`localStorage`, clave `opogina-geh:apariencia`) para todas las páginas del sitio. Los apuntes se imprimen sobre fondo blanco.

El almacén (`almacen.html`) permite explorar las 17 comunidades autónomas, Ceuta y Melilla y los años 1994–2026. Al abrirlo muestra los documentos de todos los territorios para el año más reciente que tenga alguno; el mapa y los años resaltan dónde hay documentos. Los 19 territorios son opciones de consulta, no una afirmación de que haya 19 exámenes al año. Un año pendiente no implica que existiera o dejara de existir una convocatoria. Las fichas verificadas se añaden al array de `data/examenes.js`, por ejemplo:

```js
{
  id: "an-2020", ccaa: "ES-AN", ano: 2020, titulo: "Título del documento",
  convocatoria: "Turno y convocatoria, si se conocen", tribunal: "",
  tipo: "Práctico", drive: "https://drive.google.com/file/d/ID/view",
  fuente: { tipo: "Enunciado oficial", url: "https://ejemplo.es/documento" },
  temario: "Relación orientativa, si se ha revisado"
}
```

El ejemplo anterior muestra solo la estructura: **no es un documento real**. Los códigos de comunidad están en `data/territorios.js`. `id` solo hace falta si el examen tiene prácticas en el Banco; `nota` es opcional y sirve para explicar cómo llegar al documento; `reconstruccion: true` es opcional e indica que el PDF de `drive` está rehecho; nunca se presenta como oficial: lleva marca de agua, no usa escudos ni logotipos institucionales y su última página dice qué falta por confirmar; `temario` es opcional y debe distinguirse de los datos originales. `drive` es opcional: cuando está disponible se muestra primero, junto al enlace a la fuente original, que se conserva siempre. Para cada incorporación conviene verificar ambos enlaces, su acceso, la correspondencia de los documentos, la procedencia y los derechos de reproducción.

El Banco lee `data/practicas.js`, con **una ficha por práctica**: si cayeron varios documentos juntos, van todos en la misma ficha. `examen` es el `id` del examen en `data/examenes.js`, de donde salen el territorio, el año y los enlaces:

```js
{
  id: "an-2020-arte", examen: "an-2020", parte: "Ejercicio 3 de 3",
  disciplina: "Historia del Arte", titulo: "Título que no revele la solución",
  apartados: ["Lo que pide el enunciado"],
  documentos: [{
    tipo: "Pintura", imagen: "assets/practicas/archivo.jpg", ancho: 1000, alto: 800,
    alt: "Descripción que no revele la solución", solucion: "Autor, obra, fecha y lugar.",
    credito: "Dominio público.", enlaces: [["Wikimedia Commons", "https://ejemplo.es"]]
  }]
}
```

Cada práctica lleva además una pauta en `data/pautas.js`, con el mismo `id` como clave. `pista` dice por dónde empezar **sin desvelar la respuesta**; `pasos` es el guion, `terminos` reúne parejas de palabra y significado, `error` avisa del fallo más habitual y `nota` es opcional. Son orientaciones propias, no correcciones oficiales. Al añadir una práctica conviene escribir también su pauta; si falta, la ficha se muestra sin ella.

Cada práctica tiene su propio enlace: `banco.html?practica=` seguido de su `id` (por ejemplo, `banco.html?practica=cl-2026-t5-arte`). Si se cambia el `id` de una práctica publicada, los enlaces ya compartidos dejan de funcionar.

Solo se alojan imágenes de dominio público o con una licencia que lo permita, con su crédito. Las demás se describen con `texto` y se consultan en el examen o en la fuente enlazada.

El mapa del almacén (`assets/mapa-espana.svg`) es propio. Los contornos salen de [Natural Earth](https://www.naturalearthdata.com/), de dominio público; Canarias, Ceuta y Melilla van en recuadros. Los perfiles de Ceuta y Melilla salen de [OpenStreetMap](https://www.openstreetmap.org/copyright) (© sus colaboradores, ODbL), simplificados al mismo detalle.

La sección de temario destaca la orden de 1993 y conserva las referencias de 1974 y 2011–2012 en un apartado histórico desplegable. El alcance del proyecto se limita a Geografía e Historia; la relación entre temarios y el uso efectivo del temario de 2011 en alguna prueba están pendientes de comprobación.

En «Apuntes completos» están los 72 temas, con su bibliografía. Los temas 2 a 72 son borradores elaborados con ayuda de inteligencia artificial y pendientes de revisión. El botón «Descargar como PDF» abre la ventana de impresión del navegador, donde hay que elegir «Guardar como PDF».

## Vista previa en la red local

Desde esta carpeta:

```powershell
python -m http.server 8000 --bind 0.0.0.0
```

En el equipo anfitrión, abre `http://localhost:8000`. En otro equipo conectado a la misma red, utiliza `http://IP_DEL_EQUIPO:8000`. El acceso depende de la dirección IP actual, la configuración de la red y el cortafuegos; el servidor no tiene autenticación.

## Recorrido y programación

Las portadas usan un color por bloque: verde (Geografía), crema tostado (Historia), rosa (Historia del Arte) y azul (Mundo actual). El número va en grande, y mide lo mismo en todas. La estantería del inicio lleva una textura propia (`assets/madera.webp`), igual en todas las paletas; el modo oscuro la oscurece desde `styles.css`.

### Antes de publicar

`python3 herramientas/ortografia.py` revisa la ortotipografía según la RAE y, con `--corrige`, la aplica: títulos de obras en cursiva, cifras sin punto y con espacio desde cinco dígitos, `%` y `°C` separados y mayúsculas dudosas. En `data/practicas.js` y `data/pautas.js` los títulos van `_entre guiones bajos_`; `banco.js` los pinta en cursiva. Los textos literales de los exámenes no se corrigen.

`python3 herramientas/versiones.py` añade a cada `.js`, `.css` y portada enlazada una versión sacada de su contenido. Sin ese paso, el navegador puede mezclar archivos nuevos con otros guardados durante diez minutos.

### Marcas y dado

`progreso.js` guarda en el navegador los temas elegidos y estudiados (`opogina-geh:progreso`) y las marcas (`opogina-geh:marcas`): temas y prácticas para repasar, y prácticas estudiadas. `crearMarcas` dibuja los dos botones en los temas y en el banco, que también filtra por ellas. `animaciones.js` y `simulacro.css` dibujan el bombo, el dado y el saquito; cada persona elige la animación y una sola tirada sirve para todo. El dado y el saquito son láminas de fotogramas 3D (`herramientas/3d`). `simulacro.js` sortea de uno a cinco temas, tres prácticas (una por disciplina) o las dos cosas; las prácticas salen una debajo de otra, en fichas cortas con «Ver más»; `banco.html?sorteo=tema`, `ambos` o `practica` sortea al entrar.

### Audiolibros

`apuntes/audiolibro.js` añade «Escuchar el tema» a los temas que figuran en `voces.json`, con sus voces publicadas. Los audios se van añadiendo solos a medida que se graban, sin tocar esta web. Cada voz necesita `tema-N-voz.mp3` y `tema-N-voz.json`, con los capítulos y el segundo en que empieza cada bloque. Se guardan en otro repositorio, [opogina-audios](https://github.com/fcallejah/opogina-audios), para no llenar el GB que admite cada página de GitHub; los que no caben van a [opogina-audios-2](https://github.com/fcallejah/opogina-audios-2).

Las voces son sintéticas, creadas con Qwen3-TTS (licencia Apache 2.0); no imitan a ninguna persona. La dicción de la voz femenina se apoya en la voz «Sharvard» de [Piper](https://github.com/rhasspy/piper), adaptada, bajo [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). `herramientas/audiolibro.py` prepara el guion: lee siglos, cifras, siglas y porcentajes como se dicen. La narración se comprueba transcribiéndola y comparándola con el texto. La primera vez que se abre un tema con audio, una ventana pregunta qué voz se prefiere; elegir o cerrar queda guardado en `opogina-geh:voz`. Si cambia un tema con audio, hay que volver a narrarlo; mientras tanto se puede escuchar, pero no se marca el párrafo si cambia el número de bloques.

`titular.js` anima el titular del inicio: el bloque de «opaco» parpadea y se abre; después, «transparente» y las cuatro baldas se vuelven de cristal a la vez durante un instante. Dura cuatro segundos y medio, se repite al pulsar «Hagámoslo transparente» y no se mueve si el sistema pide menos movimiento.

`empieza.html` guía en tres pasos. El avance (temas elegidos y estudiados) lo gestiona `progreso.js` y se guarda solo en el navegador (`localStorage`, clave `opogina-geh:progreso`). `apuntes/tema.js` añade a cada tema el botón de estudiado y el visor de la portada en alta resolución (`assets/portadas/grande/`).

`programacion.html` lee `data/programacion.js`, con una ficha por comunidad de su convocatoria de Secundaria más reciente. Un dato que no se ha podido confirmar se dice en la propia ficha. Al publicarse una convocatoria nueva hay que revisar la ficha entera, sus `fuentes` y la fecha `programacionRevisada`. `data/curriculo-estatal.js` reproduce los anexos II de los Reales Decretos 217/2022 y 243/2022.

Si un audiolibro está sonando y se pasa a otra página, `audio-sigue.js` lo continúa en una barra pequeña (`sessionStorage`, clave `opogina-geh:sonando`). Las marcas son tres: «Para repasar» (cinta), «Estudiado» (sello) y «Favorito» (estrella); los parches de las portadas se dibujan con `herramientas/marcas.py`, y sus animaciones van a 18 fotogramas por segundo, como el dado y las bolas del simulacro.

## Derechos

© 2026-2027 Francisco Calleja Hidalgo. Derechos reservados. El contenido propio se puede consultar, descargar e imprimir para uso personal y gratuito, y enlazar o citar indicando la fuente. Para republicarlo, adaptarlo o venderlo hace falta permiso. Las obras, mapas, textos y enunciados ajenos pertenecen a sus autores y conservan su licencia. Más detalles en el [aviso legal](https://fcallejah.github.io/opogina-geh/aviso-legal.html). El pie de las páginas se pone con `herramientas/pie.py`.
