// Agrofresh — idioma, catálogo y galería.

const WHATSAPP = "573122530378";

const TEXTOS = {
  es: {
    "nav.nosotros": "Nosotros", "nav.cultivos": "Cultivos", "nav.catalogo": "Catálogo", "nav.contacto": "Contacto",
    "hero.etiqueta": "Colombia · Del campo a su cocina",
    "hero.titulo": "Productores directos de hortalizas y frutas frescas",
    "hero.texto": "Sin intermediarios y con frescura garantizada. Más de 100 productos disponibles durante todo el año.",
    "hero.verCatalogo": "Ver catálogo", "hero.whatsapp": "Escríbanos por WhatsApp",
    "nos.etiqueta": "Quiénes somos", "nos.titulo": "Cultivamos lo que llega a su mesa",
    "nos.p1": "Agrofresh JRV S.A.S. es una empresa colombiana dedicada a la producción y comercialización de hortalizas y frutas frescas de alta calidad.",
    "nos.p2": "Trabajamos directamente con hoteles, restaurantes y servicios de alimentación, eliminando intermediarios para ofrecer el mejor precio y la mayor frescura en cada entrega.",
    "pil.1t": "Precio directo", "pil.1d": "Sin intermediarios. Usted compra directamente al productor.",
    "pil.2t": "Variedad todo el año", "pil.2d": "Más de 100 productos disponibles en todas las temporadas.",
    "pil.3t": "Aliado confiable", "pil.3d": "Entregas puntuales, pedidos consistentes y precio estable.",
    "cul.etiqueta": "Nuestros cultivos", "cul.titulo": "Del campo de la Sabana de Bogotá",
    "cul.texto": "Cultivo hidropónico de lechugas y campo abierto con gran variedad de hortalizas en Cota, Funza, Mosquera, Sibaté y Tenjo.",
    "cat.etiqueta": "Catálogo", "cat.titulo": "Nuestros productos",
    "cat.texto": "Disponibilidad sujeta a temporada. Consúltenos por su pedido.",
    "cat.buscar": "Buscar producto…", "cat.todos": "Todos",
    "cat.conteo": (n) => n === 1 ? "1 producto" : `${n} productos`,
    "cat.vacio": "No encontramos ese producto. Escríbanos y le confirmamos disponibilidad.",
    "como.etiqueta": "Cómo trabajamos", "como.titulo": "De la cosecha a su cocina en menos de un día",
    "como.1": "Recibimos su pedido antes de las 6:00 p.m. del día anterior.",
    "como.2": "Cosechamos y seleccionamos el producto en la madrugada.",
    "como.3": "Entregamos fresco en su establecimiento según la ruta acordada.",
    "como.4": "Precio fijo durante la temporada pactada.",
    "como.5": "Atención directa por WhatsApp con el equipo productor.",
    "cond.dias": "Días de entrega", "cond.diasV": "Lunes, miércoles y viernes",
    "cond.zona": "Zona de cobertura", "cond.zonaV": "Bogotá y alrededores · consultas internacionales bienvenidas",
    "con.etiqueta": "Contacto", "con.titulo": "Hablemos de su pedido",
    "con.texto": "Escríbanos y le respondemos directamente desde el equipo productor.",
    "con.whatsapp": "Escribir por WhatsApp", "con.wa": "WhatsApp", "con.tel": "Teléfono", "con.correo": "Correo", "con.dir": "Local",
    "pie.lema": "Hortalizas y frutas frescas directo del productor",
    "wa.mensaje": "Hola Agrofresh, quisiera información sobre sus productos.",
    "titulo": "Agrofresh JRV S.A.S. — Hortalizas y frutas frescas de Colombia"
  },
  en: {
    "nav.nosotros": "About", "nav.cultivos": "Our farms", "nav.catalogo": "Products", "nav.contacto": "Contact",
    "hero.etiqueta": "Colombia · From the field to your kitchen",
    "hero.titulo": "Direct growers of fresh vegetables and fruit",
    "hero.texto": "No middlemen, guaranteed freshness. More than 100 products available all year round.",
    "hero.verCatalogo": "See products", "hero.whatsapp": "Message us on WhatsApp",
    "nos.etiqueta": "About us", "nos.titulo": "We grow what reaches your table",
    "nos.p1": "Agrofresh JRV S.A.S. is a Colombian company that grows and sells high-quality fresh vegetables and fruit.",
    "nos.p2": "We work directly with hotels, restaurants and food services. Without middlemen, we offer the best price and the freshest produce on every delivery.",
    "pil.1t": "Direct prices", "pil.1d": "No middlemen. You buy straight from the grower.",
    "pil.2t": "Variety all year", "pil.2d": "More than 100 products available in every season.",
    "pil.3t": "A reliable partner", "pil.3d": "On-time deliveries, consistent orders and stable prices.",
    "cul.etiqueta": "Our farms", "cul.titulo": "Grown on the Bogotá savanna",
    "cul.texto": "Hydroponic lettuce and open-field vegetables grown in Cota, Funza, Mosquera, Sibaté and Tenjo.",
    "cat.etiqueta": "Products", "cat.titulo": "What we grow and supply",
    "cat.texto": "Availability depends on the season. Contact us about your order.",
    "cat.buscar": "Search products…", "cat.todos": "All",
    "cat.conteo": (n) => n === 1 ? "1 product" : `${n} products`,
    "cat.vacio": "We couldn't find that product. Message us and we'll check availability.",
    "como.etiqueta": "How we work", "como.titulo": "From harvest to your kitchen in under a day",
    "como.1": "We take your order before 6:00 p.m. the day before.",
    "como.2": "We harvest and sort the produce before dawn.",
    "como.3": "We deliver it fresh to your business on the agreed route.",
    "como.4": "Fixed prices for the agreed season.",
    "como.5": "Direct WhatsApp service with the growing team.",
    "cond.dias": "Delivery days", "cond.diasV": "Monday, Wednesday and Friday",
    "cond.zona": "Coverage", "cond.zonaV": "Bogotá and surroundings · international inquiries welcome",
    "con.etiqueta": "Contact", "con.titulo": "Let's talk about your order",
    "con.texto": "Write to us and the growing team will answer you directly.",
    "con.whatsapp": "Message on WhatsApp", "con.wa": "WhatsApp", "con.tel": "Phone", "con.correo": "Email", "con.dir": "Store",
    "pie.lema": "Fresh vegetables and fruit, straight from the grower",
    "wa.mensaje": "Hello Agrofresh, I would like information about your products.",
    "titulo": "Agrofresh JRV S.A.S. — Fresh vegetables and fruit from Colombia"
  }
};

const GALERIA = [
  { img: "tenjo-04", lugar: "Tenjo" },
  { img: "sibate-01", lugar: "Sibaté" },
  { img: "funza-mosquera-01", lugar: "Funza · Mosquera" },
  { img: "cota-01", lugar: "Cota" },
  { img: "tenjo-08", lugar: "Tenjo" },
  { img: "sibate-05", lugar: "Sibaté" },
  { img: "funza-mosquera-03", lugar: "Funza · Mosquera" },
  { img: "cota-02", lugar: "Cota" },
  { img: "tenjo-05", lugar: "Tenjo" },
  { img: "funza-mosquera-04", lugar: "Funza · Mosquera" },
  { img: "sibate-02", lugar: "Sibaté" },
  { img: "tenjo-01", lugar: "Tenjo" }
];

let idioma = "es";
let categoria = "todos";

function guardarIdioma(valor) {
  try { localStorage.setItem("agrofresh-idioma", valor); } catch (e) { /* sin almacenamiento */ }
}
function leerIdioma() {
  const url = new URLSearchParams(location.search).get("lang");
  if (url === "es" || url === "en") return url;
  try {
    const guardado = localStorage.getItem("agrofresh-idioma");
    if (guardado === "es" || guardado === "en") return guardado;
  } catch (e) { /* sin almacenamiento */ }
  return (navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
}

function t(clave) { return TEXTOS[idioma][clave]; }

function aplicarIdioma(nuevo) {
  idioma = nuevo;
  document.documentElement.lang = nuevo;
  document.title = t("titulo");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
    el.setAttribute("aria-label", t(el.dataset.i18nPlaceholder));
  });
  document.querySelectorAll(".idioma button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === nuevo)));
  const enlace = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t("wa.mensaje"))}`;
  document.querySelectorAll(".js-whatsapp").forEach((a) => { a.href = enlace; a.target = "_blank"; a.rel = "noopener"; });
  pintarChips();
  pintarProductos();
}

function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function pintarChips() {
  const caja = document.getElementById("chips");
  caja.replaceChildren();
  const opciones = [{ id: "todos", es: TEXTOS.es["cat.todos"], en: TEXTOS.en["cat.todos"] }, ...CATEGORIAS];
  opciones.forEach((cat) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = cat[idioma];
    b.setAttribute("aria-pressed", String(cat.id === categoria));
    b.addEventListener("click", () => { categoria = cat.id; pintarChips(); pintarProductos(); });
    caja.appendChild(b);
  });
}

function pintarProductos() {
  const lista = document.getElementById("productos");
  const busqueda = normalizar(document.getElementById("buscar").value.trim());
  const otro = idioma === "es" ? "en" : "es";

  const visibles = PRODUCTOS
    .filter((p) => categoria === "todos" || p.c === categoria)
    .filter((p) => !busqueda || normalizar(p.es).includes(busqueda) || normalizar(p.en).includes(busqueda))
    .sort((a, b) => a[idioma].localeCompare(b[idioma], idioma));

  lista.replaceChildren();
  visibles.forEach((p) => {
    const li = document.createElement("li");
    li.className = "producto";

    const foto = document.createElement("div");
    foto.className = "producto__foto";
    if (p.img) {
      const img = document.createElement("img");
      img.src = `img/productos/${p.img}`;
      img.alt = p[idioma];
      img.loading = "lazy";
      foto.appendChild(img);
    } else {
      foto.classList.add(`producto__foto--${p.c}`);
      foto.textContent = p[idioma].charAt(0);
      foto.setAttribute("aria-hidden", "true");
    }

    const info = document.createElement("div");
    info.className = "producto__info";
    const nombre = document.createElement("p");
    nombre.className = "producto__nombre";
    nombre.textContent = p[idioma];
    const alt = document.createElement("p");
    alt.className = "producto__alt";
    alt.textContent = p[otro] !== p[idioma] ? p[otro] : "\u00a0";
    const unidad = document.createElement("span");
    unidad.className = "producto__unidad";
    unidad.textContent = UNIDADES[p.u][idioma];
    info.append(nombre, alt, unidad);

    li.append(foto, info);
    lista.appendChild(li);
  });

  if (!visibles.length) {
    const li = document.createElement("li");
    li.className = "vacio";
    li.textContent = t("cat.vacio");
    lista.appendChild(li);
  }
  document.getElementById("conteo").textContent = t("cat.conteo")(visibles.length);
}

function pintarGaleria() {
  const caja = document.getElementById("galeria");
  GALERIA.forEach((g) => {
    const fig = document.createElement("figure");
    const img = document.createElement("img");
    img.src = `img/cultivos/${g.img}.webp`;
    img.alt = g.lugar;
    img.loading = "lazy";
    const cap = document.createElement("figcaption");
    cap.textContent = g.lugar;
    fig.append(img, cap);
    caja.appendChild(fig);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("anio").textContent = new Date().getFullYear();
  pintarGaleria();
  document.getElementById("buscar").addEventListener("input", pintarProductos);
  document.querySelectorAll(".idioma button").forEach((b) => b.addEventListener("click", () => {
    guardarIdioma(b.dataset.lang);
    aplicarIdioma(b.dataset.lang);
  }));
  aplicarIdioma(leerIdioma());
});
