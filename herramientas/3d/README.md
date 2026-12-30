# Animaciones en 3D del simulacro

El saquito, el dado y el bombo de `assets/sorteo/` están hechos con Blender (`pip install bpy opencv-python scipy pillow`). Se ejecutan desde esta carpeta:

1. `python3 tela.py 56`: simula la tela del saco (`tela.npz`). La mano que empuja por dentro está en `mano.json`.
2. `python3 render.py`: dibuja los 57 fotogramas del saquito en `f/`.
3. `python3 dado.py`: dibuja las seis tiradas del dado en `d/`, a 60 fotogramas por segundo.
4. `python3 bombo.py`: simula los choques de las bolas y dibuja el bombo en `b/`.
5. `python3 laminas.py saco dado bombo`: junta los fotogramas en láminas webp.

La mano es el modelo `generic-hand` de WebXR Input Profiles (`npm pack @webxr-input-profiles/assets`, en `npm/`), copyright 2019 Amazon, licencia MIT. El saco, la cuerda, los papeles, la manga, el dado y el bombo son propios.
