---
name: casa-pardo-video
description: Producción audiovisual de Casa Pardo con el estudio en marketing-studio/. Úsala para cualquier pedido de video o foto de marketing - recorridos promocionales de propiedades, Reels/TikTok/Shorts, versiones verticales 9:16 o cuadradas, subtítulos automáticos, mejores momentos de una grabación, quitar silencios, limpiar audio, música, optimizar video para la web (MP4/WebM), mejorar u optimizar fotografías, miniaturas y portadas, anuncios con textos y transiciones.
---

# Casa Pardo · Estudio audiovisual

Todo vive en `marketing-studio/` (ver `marketing-studio/documentation/README.md`).
La marca está en `marketing-studio/brand/` (`BRANDING.md`, `tokens.json`, logos, `fonts/`).

## Reglas

1. **Nunca modificar originales.** Entradas en `footage/`, `photos/` o `img/` del sitio; salidas solo en
   `renders/` (intermedios) y `exports/` (entregables). Los comandos ya escriben archivos nuevos.
2. **Marca:** solo colores de `tokens.json` y las fuentes Playfair Display (títulos, nunca negrita) y
   Montserrat (etiquetas en MAYÚSCULAS con 0.12em). Voz de "tú", frases cortas, sin emojis ni signos de
   exclamación. Texto pequeño nunca sobre `marron-tierra`; botón principal en `marron-profundo`.
3. **Verificar siempre**: correr `qa` sobre cada entregable y mirar 2-4 fotogramas
   (`ffmpeg -ss <t> -i video -frames:v 1 frame.jpg`) antes de decir que está listo.
4. Música: `audio/music/ambient-demo.m4a` es solo de prueba. Para publicar, pedir al usuario música con
   licencia (o la biblioteca de audio de Instagram/TikTok al subir).
5. No instalar herramientas nuevas sin aprobación. Los pesados (Real-ESRGAN, rembg, DeepFilterNet,
   ComfyUI) están documentados como opcionales.

## Cómo correr

Python del entorno: `marketing-studio/.venv/bin/python` (Linux/macOS) o `marketing-studio\.venv\Scripts\python` (Windows).
Abreviado abajo como `PY`. Ejecutar desde `marketing-studio/`. Añadir `--gpu` en un PC con NVIDIA
(NVENC para video; CUDA para Whisper).

## Pedido → comandos

| Pedido | Comandos |
| --- | --- |
| "Crea un recorrido promocional de 30 s de esta propiedad" (fotos) | `PY scripts/tour.py new <nombre> --photos <carpeta>` → editar `projects/<nombre>/tour.json` (gancho, orden, etiquetas, datos, cierre; duración total ≈ suma de `seconds` − 0.5 s por transición) → `PY scripts/tour.py render <nombre> --formats 16x9 9x16 1x1` |
| "Convierte este video horizontal en tres versiones verticales" | `PY scripts/studio.py reframe <video> --modes center pan blur` (también `left`, `right`; `--ratio 1:1`/`4:5`) |
| "Genera subtítulos y sincronízalos" | `PY scripts/studio.py transcribe <video> --language es` (SRT+VTT+palabras; vocabulario de marca en `brand/vocabulary.txt`) → revisar el `.srt` → `PY scripts/studio.py burn <video> --subs renders/<video>.srt` |
| "Mejora la calidad de estas fotografías" | `PY scripts/studio.py photos <carpeta> --sizes 2400 1600 1080 640` (`--upscale` para fotos pequeñas; `--no-enhance` para solo optimizar) |
| "Crea un Reel con los mejores momentos de esta grabación" | `PY scripts/studio.py silence <video>` (si hay voz) → `PY scripts/studio.py highlights <video> --seconds 20 --ratio 9:16` → `mix --music` → `social` → `qa` |
| "Optimiza este video para mi página web" | `PY scripts/studio.py web <video>` (+ `--height 720` para móvil, `--mute` para fondos/hero). Imprime el `<video>` HTML. Para el sitio: copiar a `img/` y usar `preload="metadata"` + `poster`. |
| "Crea una versión publicitaria con música, textos y transiciones" | Plantilla Remotion (`tour.py`) con gancho fuerte en los primeros 2 s, 3-5 datos y cierre con CTA. Para video real: `highlights` + `burn` + `mix`. Exportar 9:16, 1:1 y 4:5. |
| Miniatura / portada | `PY scripts/studio.py cover <foto> --title "..." --ratio 16:9` (9:16, 1:1, 4:5) |
| Limpiar audio / voz | `PY scripts/studio.py clean-audio <video>` (`--strength 6..30`) |
| Música bajo la voz | `PY scripts/studio.py mix <video> --music <pista>` (ducking automático; `--replace` sin voz) |
| Escenas / revisar una grabación larga | `PY scripts/studio.py scenes <video>` → `renders/<video>-scenes/` (CSV + miniaturas para elegir tomas) |
| Comprobar un archivo | `PY scripts/studio.py probe <video>` · `PY scripts/studio.py qa <video> --target reels|tiktok|shorts|feed|web` |

## Plantilla Remotion

`templates/remotion/` → composiciones `Tour-16x9`, `Tour-9x16`, `Tour-1x1` en `src/PropertyTour.tsx`
(gancho con capa `marron-tierra` 55%, tomas con Ken Burns y etiqueta+frase, tarjeta de datos sobre
`beige-calido`, cierre con logo marfil y botón "Reserva ahora"). Las fotos van en
`templates/remotion/public/<proyecto>/` (lo hace `tour.py new`). Vista previa: `cd templates/remotion && npx remotion studio`.
Para animaciones nuevas, cargar también la skill `remotion-best-practices`.

## Especificaciones de entrega

- Reels/TikTok/Shorts: 1080×1920, H.264 High, 30 fps, AAC 48 kHz estéreo, −14 LUFS, texto fuera del 20% inferior y del borde derecho.
- Feed: 1080×1080 o 1080×1350.
- Web: MP4 H.264 `faststart` + WebM VP9, ≤ 1080p, ~5 Mbps máx., póster WebP; hero de fondo sin audio y ≤ 15 s si es bucle.
