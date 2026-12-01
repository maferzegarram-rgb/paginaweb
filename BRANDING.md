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

Por ahora no hay un archivo de logo. El nombre "CASA PARDO" se compone en Playfair Display, en mayúsculas y en dos líneas (CASA / PARDO), en `carbon`. Cuando exista un logo definitivo, se agrega como recurso en el grupo Logos.

## Estructura del sitio (3 departamentos)

1. Inicio con el hero y una tarjeta por departamento.
2. Una página por departamento: franja de datos, galería, servicios, ubicación y botón de reserva hacia su anuncio de Airbnb.
3. Reseñas, preguntas frecuentes y contacto.

## Para Claude Code

- Usa siempre las variables de `tokens.css`; no inventes colores ni fuentes nuevas.
- Botón principal: clase `.btn-primario` (marrón profundo con texto marfil). Nunca pongas texto pequeño sobre `--marron-tierra`.
- Mobile first: el diseño debe verse igual de cuidado en celular y escritorio.
