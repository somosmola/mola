/* ==========================================================
   PROYECTOS — editá solo este archivo para agregar o cambiar
   proyectos. Cada uno aparece en el carrusel del home y tiene
   su propia página (proyecto.html?p=<id>).

   Imágenes: poné los archivos en img/proyectos/<id>/
     - portada.jpg  → card del carrusel (vertical, 4:5)
     - 01.jpg, 02.jpg … → imágenes de la página del proyecto
   Si un archivo no existe, se ve el bloque negro de placeholder.

   Bloques de contenido (se muestran en orden, de arriba a abajo):
     { type: "image", src: "01.jpg", ratio: "16/10" }  ratio = alto del placeholder
       (agregá narrow: true para piezas verticales: se muestran centradas y más angostas)
     { type: "text", title: "…", body: ["párrafo", "párrafo"] }
     { type: "video", src: "video.mp4", poster: "poster.jpg" }   poster = imagen antes de dar play

   Campos opcionales: year, tagline (bajada debajo del título),
   collaborators: ["Nombre Apellido"] (se suman al "Por")
   ========================================================== */

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.";

function placeholderBlocks() {
  return [
    { type: "image", src: "01.jpg", ratio: "16/10" },
    { type: "text", title: "El desafío", body: [LOREM, LOREM] },
    { type: "image", src: "02.jpg", ratio: "16/9" },
    { type: "image", src: "03.jpg", ratio: "4/5" },
    { type: "text", title: "La idea", body: [LOREM] },
    { type: "image", src: "04.jpg", ratio: "16/10" },
    { type: "image", src: "05.jpg", ratio: "1/1" },
  ];
}

const PROJECTS = [
  {
    id: "birrandera",
    title: "Birrandera",
    category: "Acción digital",
    brand: "Quilmes × Cosquín Rock",
    collaborators: ["Agustina Vico"],
    tagline: "La bandera de tu barrio, la bandera de tu birra.",
    blocks: [
      { type: "video", src: "video.mp4", poster: "poster.jpg" },
      {
        type: "text",
        title: "La idea",
        body: [
          "En el Cosquín Rock, los rockeros de todo el país llevan el orgullo de su lugar al frente de sus bandas favoritas. Y entre todas esas banderas flameando, siempre aparece una que dice QUILMES.",
          "Por eso, quien le saque una foto y nos etiquete recibe un voucher para canjear su cerveza adentro del festival.",
        ],
      },
      { type: "image", src: "board.webp", ratio: "2000/1414" },
    ],
  },
  {
    id: "chupa-frio",
    title: "Chupá frío",
    category: "Gráfica",
    brand: "Brahma",
    tagline: "Este verano se chupa frío.",
    blocks: [
      { type: "image", src: "01.webp", ratio: "1055/1491", narrow: true },
      { type: "image", src: "02.webp", ratio: "1055/1491", narrow: true },
      { type: "image", src: "03.webp", ratio: "1055/1491", narrow: true },
    ],
  },
  {
    id: "hidden-gum",
    title: "Hidden Gum",
    category: "Acción",
    brand: "Beldent",
    collaborators: ["Agustina Vico"],
    tagline: "Entre tanto chicle sin sabor, escondimos una gema.",
    blocks: [
      { type: "image", src: "01.webp", ratio: "2000/1488" },
      {
        type: "text",
        title: "Contexto",
        body: [
          "Existe un lugar en el mundo al que van a parar todos los chicles. ¿El tacho de basura? No. ¿La suela de una zapatilla? A veces. El 92,3% termina pegado abajo de una mesa, y en escuelas y universidades la cifra llega al 100%.",
        ],
      },
      {
        type: "text",
        title: "Idea",
        body: [
          "Para lanzar el nuevo Beldent de larga duración fuimos justo a ese lugar. Escondimos cientos de packs debajo de los pupitres de las clases más largas, entre los chicles que ya no sabían a nada. Quien tanteaba abajo del banco buscando dejar su chicle se encontraba con uno nuevo que seguía con sabor hasta el final de la clase.",
          "Un chicle que dura toda la clase es un chicle menos abajo de las mesas.",
        ],
      },
      { type: "image", src: "02.webp", ratio: "1978/1385" },
    ],
  },
  {
    id: "sin-frutas",
    title: "Sin frutas",
    category: "Gráfica",
    brand: "Don Satur",
    collaborators: ["Agustina Vico"],
    tagline: "Para los de buen gusto, y los demás.",
    blocks: [{ type: "image", src: "01.webp", ratio: "1091/1450", narrow: true }],
  },
];

/* ---------- helpers compartidos ---------- */

function projectImg(project, file) {
  return `img/proyectos/${project.id}/${file}`;
}

// Si la imagen no carga, se oculta y queda el bloque negro.
function slotImg(src, alt) {
  const img = document.createElement("img");
  img.src = src;
  img.alt = alt || "";
  img.loading = "lazy";
  img.addEventListener("error", () => {
    img.classList.add("is-missing");
    img.closest(".slot")?.classList.add("is-empty");
  });
  img.addEventListener("load", () => img.closest(".slot")?.classList.remove("is-empty"));
  return img;
}

function projectCard(project) {
  const a = document.createElement("a");
  a.className = "card";
  a.href = `proyecto.html?p=${encodeURIComponent(project.id)}`;
  a.target = "_blank";
  a.rel = "noopener";

  const slot = document.createElement("div");
  slot.className = "slot";
  slot.appendChild(slotImg(projectImg(project, "portada.jpg"), project.title));

  const title = document.createElement("h3");
  title.className = "card__title";
  title.textContent = project.title;

  const meta = document.createElement("p");
  meta.className = "card__meta";
  meta.textContent = project.category;

  a.append(slot, title, meta);
  return a;
}

// Marca como "faltante" cualquier <img> estática dentro de un .slot que no cargue.
function wireStaticSlots() {
  document.querySelectorAll(".slot img").forEach((img) => {
    const fail = () => img.classList.add("is-missing");
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener("error", fail);
  });
}
