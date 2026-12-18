# Agrofresh JRV S.A.S. — sitio web

Catálogo web (sin precios) de hortalizas y frutas frescas de Agrofresh JRV S.A.S., en español e inglés.

Sitio estático: HTML, CSS y JavaScript sin dependencias. Se abre directo con `index.html` y se puede publicar gratis en Cloudflare Pages o GitHub Pages.

## Estructura

```
index.html          Página única: inicio, nosotros, cultivos, catálogo, cómo trabajamos, contacto
css/styles.css      Estilos y paleta de colores
js/productos.js     Catálogo: categorías, productos (ES/EN) y unidades de venta
js/main.js          Textos ES/EN, botón de idioma, filtro y buscador del catálogo, galería
img/cultivos/       Fotos propias de los cultivos (sin metadatos)
img/marca/          Logo
img/productos/      Fotos propias de productos (pendientes)
```

## Paleta

| Color | Hex | Uso |
| --- | --- | --- |
| Verde bosque | `#284E29` | Principal, encabezado, títulos |
| Verde hoja | `#77A258` | Secundario, detalles |
| Verde brote | `#EBF1D7` | Fondos suaves |
| Zanahoria | `#C2561A` | Botones de acción |
| Tierra | `#1E2A1E` | Texto |

## Cómo agregar una foto de producto

1. Guardar la foto en `img/productos/` (por ejemplo `acelga.webp`, idealmente 800 px de ancho).
2. En `js/productos.js`, agregar `img: "acelga.webp"` al producto.

## Pendientes

- Confirmar el número de WhatsApp (en el sitio: 312 253 0378) y el teléfono (313 496 4983).
- Fotos propias de los productos.
- Logo definitivo en alta calidad (PNG transparente o SVG).
- Revisar el nombre "AgroFresh" frente a marcas registradas antes de comprar el dominio.
- Revisión de los textos en inglés.
