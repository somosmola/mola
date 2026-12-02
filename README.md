# mola* — web

Abrí `index.html` en el navegador (no necesita servidor ni instalar nada).

## Cambiar fotos
Los bloques negros son espacios para fotos. Si el archivo existe, se muestra; si no, queda el negro.

| Lugar | Archivo |
|---|---|
| Foto Lola (sección roja) | `img/lola.jpg` |
| Foto Martina (sección roja) | `img/martina.jpg` |
| Portada de cada proyecto (card del carrusel, vertical 4:5) | `img/proyectos/<id>/portada.jpg` |
| Imágenes dentro del proyecto | `img/proyectos/<id>/01.jpg`, `02.jpg`, … |

## Proyectos
Todo está en `projects.js`: título, categoría, año, marca, colaboradores y el orden de imágenes/textos de cada página.
Para agregar un proyecto, copiá una línea de `PROJECTS`, cambiale el `id` y creá su carpeta en `img/proyectos/`.

## Textos y colores
- Textos: directamente en `index.html` (los placeholder dicen "lorem ipsum" / "Intro de …").
- Colores y tipografías: variables al principio de `styles.css`.
- Links de contacto: los `href="#"` del footer en `index.html`.
