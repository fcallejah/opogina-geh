# OPÓgina GEH

Prototipo estático y adaptable de un catálogo abierto de oposiciones de Geografía e Historia de Secundaria. El catálogo de portada contiene **ejemplos ficticios**; el almacén incorpora documentos reales con fuentes identificadas. No hay frecuencias históricas calculadas.

El catálogo separa los metadatos de origen de cada ejercicio de su clasificación orientativa con el temario de 1993/94. Las búsquedas y filtros funcionan sobre los ejemplos en el navegador; no se guardan ni comparten datos.

El almacén (`almacen.html`) permite explorar las 17 comunidades autónomas, Ceuta y Melilla y los años 1994–2026. Al abrirlo muestra los documentos de todos los territorios para el año más reciente que tenga alguno; el mapa y los años resaltan dónde hay documentos. Los 19 territorios son opciones de consulta, no una afirmación de que haya 19 exámenes al año. Un año pendiente no implica que existiera o dejara de existir una convocatoria. Las fichas verificadas se añaden al array de `data/examenes.js`, por ejemplo:

```js
{
  ccaa: "ES-AN", ano: 2020, titulo: "Título del documento",
  convocatoria: "Turno y convocatoria, si se conocen", tribunal: "",
  tipo: "Práctico", drive: "https://drive.google.com/file/d/ID/view",
  fuente: { tipo: "Enunciado oficial", url: "https://ejemplo.es/documento" },
  temario: "Relación orientativa, si se ha revisado"
}
```

El ejemplo anterior muestra solo la estructura: **no es un documento real**. Los códigos de comunidad están en `almacen.js`; `temario` es opcional y debe distinguirse de los datos originales. `drive` es opcional: cuando está disponible se muestra primero, junto al enlace a la fuente original, que se conserva siempre. Para cada incorporación conviene verificar ambos enlaces, su acceso, la correspondencia de los documentos, la procedencia y los derechos de reproducción.

El mapa es una adaptación interactiva de [Spain SVG Map](https://www.amcharts.com/svg-maps/spain/) de amCharts, bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se ha desplazado Canarias a un recuadro para mejorar la visualización. El archivo original y su crédito se conservan en `assets/spainLow.svg`.

La sección de temario destaca la orden de 1993 y conserva las referencias de 1974 y 2011–2012 en un apartado histórico desplegable. El alcance del proyecto se limita a Geografía e Historia; la relación entre temarios y el uso efectivo del temario de 2011 en alguna prueba están pendientes de comprobación.

En «Apuntes completos» está disponible el tema 1, con su bibliografía; los demás temas están pendientes de elaboración. El botón «Descargar como PDF» abre la ventana de impresión del navegador, donde hay que elegir «Guardar como PDF».

## Vista previa en la red local

Desde esta carpeta:

```powershell
python -m http.server 8000 --bind 0.0.0.0
```

En el equipo anfitrión, abre `http://localhost:8000`. En otro equipo conectado a la misma red, utiliza `http://IP_DEL_EQUIPO:8000`. El acceso depende de la dirección IP actual, la configuración de la red y el cortafuegos; el servidor no tiene autenticación.
