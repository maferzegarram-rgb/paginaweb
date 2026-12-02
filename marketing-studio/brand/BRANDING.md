<!-- Guía de marca de Casa Pardo. Los valores exactos están en tokens.css / tokens.json. -->
# Casa Pardo

Alojamiento boutique en Lima: tres departamentos con una misma forma de recibir. La marca se siente cálida, sobria y elegante, como una casa bien cuidada y no como un hotel.

## Personalidad y voz

- **Moderno y elegante, cálido y acogedor.** Todo está pensado en la experiencia del huésped.
- Escribimos de "tú", en frases cortas y cercanas: "Tu hogar en el corazón de Miraflores", "Reserva ahora", "Ver galería".
- Los títulos de sección van en mayúsculas con espaciado amplio ("EL DEPARTAMENTO", "SERVICIOS"). Los titulares grandes, en tipo oración.
- Sin emojis ni signos de exclamación. Los datos clave (huéspedes, dormitorios, baños, zona, wifi) se dicen con íconos de línea y una palabra.
- Sitio bilingüe ES | EN.

## Color

Paleta neutra y terrosa. El marfil domina, con beige y taupe para dar calidez y marrón para la identidad.

| Token | Hex | Uso |
| --- | --- | --- |
| `marfil` | #F7F5F0 | Fondo principal |
| `beige-calido` | #E8DFD2 | Fondos de sección y botón secundario |
| `taupe` | #C1A898 | Líneas y detalles decorativos, nunca texto |
| `marron-tierra` | #8A7865 | Color de identidad: bloques, superposiciones y títulos grandes |
| `marron-profundo` | #6F5F4E | Botón principal y enlaces (versión accesible del marrón) |
| `carbon` | #34332F | Texto y títulos |

Proporción aproximada: 60% `marfil`, 25% `beige-calido`, 10% marrones y 5% `carbon` en texto.

**Accesibilidad:** el texto blanco o marfil sobre `marron-tierra` no llega a 4.5:1, así que el botón "Reserva ahora" usa `marron-profundo`. `marron-tierra` se queda para bloques, superposiciones sobre fotos y títulos de 24px o más.

## Tipografía

- **Playfair Display** (Google Fonts) para títulos y destacados: `display`, `titulo-1`, `titulo-2`. Peso regular, nunca en negrita.
- **Montserrat** (Google Fonts) para texto y navegación: `cuerpo`, `pequeno`, `etiqueta`. Las etiquetas y botones van en mayúsculas con 0.12em de espaciado.

## Forma y espacio

- Esquinas casi rectas: `radius-sm` en fotos, `radius-md` en botones y `radius-lg` solo en tarjetas.
- Mucho aire: `space-16` entre secciones y `space-8` entre tarjetas.
- Sin sombras marcadas. Se separa con líneas finas en `taupe` y cambios de fondo (`marfil` → `beige-calido`).

## Fotografía

Luz natural cálida, interiores ordenados, tonos crema, madera y verde de plantas. En el hero, una capa de `marron-tierra` al 55–65% sobre la foto deja leer el titular en `marfil`.

## Iconografía

Íconos de línea finos (1.5px) en `carbon` o `marron-tierra`, sin relleno: huéspedes, cama, ducha, ubicación, wifi, TV, piscina, gimnasio, seguridad y lavandería.

## Logotipo

Ilustración de línea fina de un balcón con buganvilla bajo un arco, con "CASA PARDO", "669" y "MIRAFLORES". La línea va en marrón y las flores en fucsia con hojas verde oliva. El fucsia se usa solo dentro del logo, nunca como color de la interfaz.

Archivos (en `img/`):
- `logo.webp`: versión completa a color, fondo transparente.
- `logo-horizontal.webp`: balcón + CASA PARDO / MIRAFLORES en una línea, para el encabezado.
- `logo-marfil.webp`: versión completa en marfil, para fondos oscuros como el pie de página.
- `favicon.png` y `apple-touch-icon.png` (en la raíz): el balcón solo.

## Estructura del sitio (3 departamentos)

Por ahora, una sola página para el departamento de Av. José Pardo 669: portada, datos, el departamento, galería, servicios, el edificio, ubicación, Tu Miraflores, llegada y normas, anfitriones, preguntas frecuentes y contacto. El botón de reserva lleva al anuncio de Airbnb.

## Para Claude Code

- Usa siempre las variables de `tokens.css`; no inventes colores ni fuentes nuevas.
- Botón principal: clase `.btn-primario` (marrón profundo con texto marfil). Nunca pongas texto pequeño sobre `--marron-tierra`.
- Mobile first: el diseño debe verse igual de cuidado en celular y escritorio.
