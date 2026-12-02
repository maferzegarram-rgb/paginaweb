# Marketing Studio · Casa Pardo

Estudio audiovisual asistido por Claude Code para promocionar Casa Pardo y futuras propiedades:
recorridos para la web, Reels/TikTok/Shorts, anuncios, subtítulos, fotos optimizadas y portadas,
siempre con la identidad de marca (`brand/`).

> Configurado y probado el 2026-12-02 en un contenedor Linux sin GPU (sesión en la nube de Claude Code).
> Todo es multiplataforma; en un PC con Windows y GPU NVIDIA se activa la aceleración con `--gpu`.

---

## 1. Diagnóstico de hardware

### Donde se instaló y probó (nube)

| Componente | Valor |
| --- | --- |
| Sistema | Ubuntu 24.04.5 LTS, x86_64 |
| CPU | Intel Xeon @ 2.30 GHz, 4 núcleos |
| RAM | 15 GB |
| Disco libre | ~60 GB |
| GPU | **Ninguna** (sin NVIDIA ni CUDA): todo corre en CPU |
| Python / Node | 3.13.18 / 22.23.5 |
| FFmpeg / FFprobe | 6.1.1 (con libx264, libvpx-vp9, libass) |

### Tu PC con Windows

Ese equipo no estaba conectado a esta sesión, así que **no se pudo diagnosticar**. Para hacerlo, ejecuta en PowerShell
(solo lectura, sin administrador; no instala ni cambia nada):

```powershell
powershell -ExecutionPolicy Bypass -File scripts\diagnose_windows.ps1
```

y pega `diagnose-report.txt` en Claude Code. Revisa: modelo de GPU y VRAM, versión de driver, "CUDA max (driver)",
si FFmpeg trae `h264_nvenc`, Python ≥ 3.10, Node ≥ 20 y espacio libre.

### Requisitos de hardware, almacenamiento y GPU

| Uso | Mínimo | Recomendado | GPU |
| --- | --- | --- | --- |
| Recorridos Remotion 1080p | 4 núcleos, 8 GB RAM | 8+ núcleos, 16 GB | No la usa (render por CPU con Chromium) |
| Codificación FFmpeg | cualquiera | — | NVENC (`--gpu`) en NVIDIA GTX 16xx/RTX: 3-6× más rápido |
| Transcripción faster-whisper `small` | 4 GB RAM | — | CUDA opcional |
| Transcripción `large-v3` | 8 GB RAM (lento en CPU) | NVIDIA ≥ 6 GB VRAM | CUDA 12 + cuDNN 9 (los instala pip) |
| Real-ESRGAN (opcional) | — | NVIDIA/AMD/Intel con Vulkan, ≥ 4 GB VRAM | Vulkan |
| ComfyUI (no instalado) | NVIDIA ≥ 8 GB VRAM | 12-24 GB VRAM | CUDA |

**Espacio en disco medido:**

| Elemento | Tamaño |
| --- | --- |
| `.venv/` (Python + librerías) | 915 MB |
| `.models/` (Whisper small) | 464 MB (`large-v3` ≈ 3 GB) |
| `templates/remotion/node_modules/` | 630 MB |
| Por proyecto | fotos ~5 MB · masters ~20 MB por formato (30 s) · exportaciones ~15 MB |
| Grabaciones de video en 4K | ~350-400 MB por minuto (planifica 50-100 GB para material bruto) |

Total de herramientas ≈ **2 GB**; reserva al menos **20 GB** para trabajar y guarda el material bruto en un disco aparte o en Drive.

---

## 2. Comparativa de herramientas y decisión

### A. Instaladas (necesarias)

| Herramienta | Versión | Licencia | Para qué | Por qué esta |
| --- | --- | --- | --- | --- |
| **FFmpeg** | 6.1.1 | LGPL/GPL | Codificar, recortar, escalar, subtítulos, audio, MP4/WebM | Es la base de todo; ya incluida en el sistema |
| **Remotion** (+ transitions, fonts) | 4.0.548 | Remotion License (ver nota) | Recorridos con títulos, transiciones y marca en 16:9 / 9:16 / 1:1 | Plantillas en código: consistencia de marca y versiones automáticas |
| **faster-whisper** | 1.2.1 | MIT | Subtítulos automáticos con tiempos por palabra | 4× más rápido y más liviano que openai/whisper, mismo modelo, sin PyTorch |
| **PySceneDetect** | 0.7.3 | BSD-3 | Detectar escenas/cortes en grabaciones | Estándar, activo (nov. 2026) |
| **auto-editor** | 31.11.0 | Unlicense | Quitar silencios y pausas | Hace una cosa y la hace bien; activo |
| **MoviePy** | 2.2.1 | MIT | Ediciones a medida en Python cuando haga falta | Liviano, sobre FFmpeg |
| **Pillow + OpenCV** | 11.3 / 5.1 | HPND / Apache-2 | Fotos: color, nitidez, WebP, portadas; puntuación de nitidez para "mejores momentos" | Sin GPU, rápidas |
| **Skill `remotion-best-practices`** | @10b5cd0 | (repo oficial) | Guía a Claude Code al crear animaciones nuevas | Oficial del equipo Remotion |
| **Skill `casa-pardo-video`** | propia | — | Traduce tus pedidos a comandos con reglas de marca y QA | Hecha a medida para este estudio |

**Nota de licencia Remotion:** gratis para personas, empresas con fines de lucro de **hasta 3 empleados** y organizaciones sin fines de lucro,
incluso para uso comercial. Si tu empresa supera 3 empleados necesitas una Company License (remotion.dev/docs/license).

### B. Opcionales (instalar solo si hace falta; piden aprobación)

| Herramienta | Licencia | Cuándo vale la pena | Notas |
| --- | --- | --- | --- |
| **Real-ESRGAN ncnn-vulkan** (binario portable) | BSD-3 | Fotos pequeñas o de celular antiguo que hay que ampliar | Descargar solo de github.com/xinntao/Real-ESRGAN/releases. `studio.py photos --upscale` lo usa automáticamente si está en el PATH. El paquete pip `realesrgan` está abandonado (2022) y choca con PyTorch moderno: no usarlo. |
| **Upscayl** (app) | AGPL-3 | Lo mismo con interfaz gráfica | Usa los mismos modelos; instalador oficial de upscayl.org/GitHub |
| **DaVinci Resolve** (gratis) | Propietaria freeware | Corrección de color profesional o edición manual fina | Solo del sitio de Blackmagic. No es automatizable desde Claude Code (la API de scripting es de la versión Studio). |
| **rembg** | MIT | Recortar objetos o logos para anuncios | Descarga modelos ONNX de ~170 MB desde GitHub releases (bloqueado en la nube). En interiores casi nunca hace falta. |
| **Demucs** | MIT | Separar voz de la música en una grabación existente | Requiere PyTorch (~2 GB); mejor con GPU |
| **DeepFilterNet** | MIT/Apache-2 | Voz grabada con mucho ruido (viento, tráfico) | Sin release desde 2023; `clean-audio` (FFmpeg) cubre lo normal |
| **WhisperX** | BSD-2 | Alineación por palabra muy precisa / identificar hablantes | faster-whisper ya da tiempos por palabra; diarización pide token de Hugging Face. No soporta Python 3.14 |
| **Gyroflow** | GPL-3 | Estabilizar tomas de cámara de acción/celular con datos de giroscopio | Solo si grabas sin gimbal |
| **LosslessCut** | GPL-2 | Recortar grabaciones largas sin recodificar, a mano | App de escritorio |

### C. No recomendadas (y por qué)

| Herramienta | Motivo |
| --- | --- |
| **openai/whisper** | Duplica faster-whisper; más lento y arrastra PyTorch (~2 GB) |
| **ComfyUI** | Pesado (≥ 8-12 GB VRAM) y el ecosistema de *custom nodes* es un riesgo real de cadena de suministro (nodos con código malicioso documentados). Además, generar o alterar fotos de un alojamiento puede engañar a huéspedes y va contra las políticas de Airbnb. Reconsiderar solo para *virtual staging* claramente etiquetado. |
| **ProPainter** | Licencia NTU S-Lab **no comercial**: no se puede usar para marketing |
| **SAM 2** | Segmentación de investigación; pesado y sin un uso concreto aquí |
| **RobustVideoMatting** | Recorte de personas, sin mantenimiento desde 2021; no aplica a propiedades |
| **FunClip** | Orientado a ASR chino (FunASR/ModelScope); duplica `transcribe` + `highlights` |
| **HandBrake, OpenShot, Audacity** | Apps gráficas que duplican FFmpeg/Resolve; no aportan a la automatización |
| **social-media-skills/video-editing-skill** | Sube video a un servicio de terceros (WoopSocial) con API key; repo de 3 commits |
| **gitethanwoo/video-editing** | Buenas ideas, pero su análisis envía audio/video a la API de Google Gemini (clave requerida) |
| **iamaanahmad/agents-video-editing-skills** | MIT pero muy nuevo (3 commits); su instalador escribe en carpetas de configuración del usuario; TTS de pago (ElevenLabs). Su contenido ya está cubierto |
| **Thedurancode/awesome-ai-video-tools** | Es una lista de enlaces, no hay nada que instalar |

---

## 3. Auditoría de seguridad

Método (2026-12-02): procedencia del repositorio (organización oficial), licencia, fecha del último release
(PyPI/npm) o commit, revisión estática de scripts (`curl | sh`, `eval`, `base64`, red, `subprocess`, escritura fuera del proyecto,
claves), y dependencias. **Limitación:** la API de GitHub no estaba disponible en la sesión, así que estrellas, issues y
avisos de seguridad (GHSA) de cada repositorio no se pudieron consultar; la actividad se verificó por fechas de release y commits.

| Componente | Origen verificado | Último release | Hallazgos | Resultado |
| --- | --- | --- | --- | --- |
| remotion 4.0.548 | npm `remotion` (remotion-dev) | 2026-11-30 | Licencia propia (ver arriba). No necesita descargar su navegador aquí: usa el Chromium preinstalado | ✅ |
| faster-whisper 1.2.1 | PyPI, SYSTRAN | 2025-10-31 | Modelos desde Hugging Face `Systran/*` (oficiales). Sin ejecución externa | ✅ |
| scenedetect 0.7.3 | PyPI, Breakthrough | 2026-11-08 | — | ✅ |
| auto-editor 31.11.0 | PyPI, WyattBlue | 2026-11-28 | Binario compilado dentro del wheel (normal en este proyecto) | ✅ |
| moviepy 2.2.1 | PyPI, Zulko | 2025-05-21 | — | ✅ |
| remotion-dev/skills | GitHub oficial, commit 10b5cd0 | 2026-11-30 | Solo Markdown y assets; 1 script local (`prep-cesium-path.mjs`) que lee/escribe JSON. Contiene una clave **pública de búsqueda** Algolia de la documentación (de solo lectura, publicada por Remotion) | ✅ |
| iamaanahmad/... | GitHub, 3 commits | 2026-11-23 | `install.py` copia en carpetas de configuración del usuario (`--scope user`) | ⛔ no instalado |
| social-media-skills/... | GitHub, 3 commits | 2026-11-11 | `upload_parts.py` sube a un servicio externo | ⛔ |
| gitethanwoo/video-editing | GitHub, 5 commits | 2026-11-12 | Envía medios a Gemini API | ⛔ |
| Fuentes Playfair Display, Montserrat | Google Fonts (fonts.gstatic.com) | — | SIL OFL 1.1 | ✅ |
| espeak-ng 1.51 | Repositorio oficial de Ubuntu (apt) | — | Solo se usó para generar una voz de prueba en la nube | ✅ |

Decisiones de seguridad aplicadas:

- Todo Python en un entorno aislado `.venv/`; nada se instaló con `sudo pip` ni a nivel de sistema (salvo `espeak-ng` vía apt en el contenedor de prueba).
- Versiones fijadas en `requirements.txt` y `templates/remotion/package.json` (sin `^`), con `package-lock.json`.
- Las skills se instalan en `.claude/skills/` **del repositorio**; no se tocó `~/.claude` ni ninguna configuración personal.
- Ninguna API key ni credencial en el repositorio. Nada sube archivos a servicios externos.
- En la nube se añadieron al entorno de red solo los hosts de Hugging Face necesarios para descargar el modelo Whisper
  (`huggingface.co`, `cdn-lfs.huggingface.co`, `cdn-lfs-us-1.hf.co`, `cas-bridge.xethub.hf.co`, `us.aws.cdn.hf.co`, `cas-server.xethub.hf.co`).
- Problema de compatibilidad encontrado y resuelto: PyAV 19 rompe `faster-whisper` 1.2.1; el estudio decodifica el audio con FFmpeg y evita PyAV.

---

## 4. Estructura

```
marketing-studio/
├── brand/            tokens.json, tokens.css, BRANDING.md, logos, fonts/ (OFL), vocabulary.txt (nombres para Whisper)
├── skills/           índice de skills (las skills viven en ../.claude/skills/)
├── projects/         un tour.json por propiedad/campaña (guion del video)
├── footage/          grabaciones originales (no se modifican; ignorado por git)
├── photos/           fotos originales (ignorado por git)
├── audio/            music/, sfx/, voice/ (ignorado por git)
├── templates/remotion/  plantilla PropertyTour (16:9, 9:16, 1:1)
├── scripts/          studio.py (CLI), tour.py (recorridos), selftest.py, diagnose_windows.ps1
├── renders/          intermedios y masters (ignorado por git)
├── exports/          entregables finales: web/, social/ (ignorado por git)
└── documentation/    este README
```

El repositorio es público: **los videos y fotos no se suben a git**. Guárdalos en tu disco o en Drive.
Para publicar un video en la web, copia el MP4/WebM/póster de `exports/<proyecto>/web/` a `img/` del sitio.

---

## 5. Instalación

### Windows (tu PC)

1. Ejecuta el diagnóstico (arriba) y confirma GPU/driver.
2. Instala lo base desde fuentes oficiales con **winget** (Microsoft) — pide aprobación de cada uno:
   ```powershell
   winget install --id Python.Python.3.13 -e
   winget install --id OpenJS.NodeJS.LTS -e
   winget install --id Git.Git -e
   winget install --id Gyan.FFmpeg -e
   ```
   `Gyan.FFmpeg` es el build para Windows enlazado desde ffmpeg.org e incluye `h264_nvenc`.
3. En la carpeta del repositorio:
   ```powershell
   cd marketing-studio
   py -3.13 -m venv .venv
   .venv\Scripts\python -m pip install --upgrade pip
   .venv\Scripts\python -m pip install -r requirements.txt
   cd templates\remotion
   npm ci
   cd ..\..
   ```
   Remotion descarga su propio Chrome Headless Shell la primera vez que renderiza.
4. (GPU, opcional) Whisper en CUDA necesita cuBLAS (CUDA 12) y cuDNN 9. En Windows sigue la sección
   "GPU" del README de faster-whisper (github.com/SYSTRAN/faster-whisper): copiar las DLL de cuBLAS/cuDNN junto al
   entorno o instalar CUDA 12 + cuDNN 9 de NVIDIA. En Linux basta `pip install nvidia-cublas-cu12 nvidia-cudnn-cu12==9.*`.
   Luego usa `--gpu`. NVENC (video) no necesita nada extra: solo el driver.
5. Prueba: `.venv\Scripts\python scripts\selftest.py --gpu` (sin espeak-ng usa el audio propio del video:
   pasa `--video` con una grabación con voz).

### Linux / macOS / nube

```bash
cd marketing-studio && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
```

```bash
cd marketing-studio/templates/remotion && npm ci
```

El primer `transcribe` descarga el modelo Whisper a `.models/` (small = 464 MB).

---

## 6. Uso (lo que puedes pedirle a Claude Code)

Pide en lenguaje natural ("crea un recorrido de 30 s de esta propiedad", "haz tres versiones verticales de este video",
"optimiza este video para la web"); la skill `casa-pardo-video` elige los comandos. Equivalencias manuales
(`PY` = `.venv/bin/python` o `.venv\Scripts\python`):

```bash
# Recorrido promocional desde fotos (30 s, 16:9 + 9:16 + 1:1, con web/social y QA)
PY scripts/tour.py new casa-pardo-901 --photos ruta/a/fotos
#   ...edita projects/casa-pardo-901/tour.json...
PY scripts/tour.py render casa-pardo-901 --formats 16x9 9x16 1x1

# Horizontal -> 3 verticales (centro, paneo, fondo difuminado)
PY scripts/studio.py reframe footage/toma.mp4 --modes center pan blur

# Subtítulos
PY scripts/studio.py transcribe footage/toma.mp4 --language es
PY scripts/studio.py burn footage/toma.mp4 --subs renders/toma.srt

# Reel con los mejores momentos
PY scripts/studio.py silence footage/larga.mp4
PY scripts/studio.py highlights exports/larga-nosilence.mp4 --seconds 20 --ratio 9:16
PY scripts/studio.py mix exports/larga-nosilence-highlights-9x16.mp4 --music audio/music/pista.m4a
PY scripts/studio.py social exports/larga-nosilence-highlights-9x16-music.mp4

# Web (MP4 + WebM + póster + snippet HTML). --mute para videos de fondo
PY scripts/studio.py web renders/master.mp4 --height 1080

# Fotos: mejora suave + WebP en varios tamaños (no toca originales)
PY scripts/studio.py photos photos/nueva-sesion --sizes 2400 1600 1080 640

# Portadas
PY scripts/studio.py cover photos/piscina.jpg --title "Atardeceres sobre el Pacífico" --ratio 9:16

# Control de calidad
PY scripts/studio.py qa exports/x.mp4 --target reels   # reels|tiktok|shorts|feed|web
```

Todos los comandos aceptan `-h` y `--gpu` donde aplica. Vista previa interactiva de la plantilla:
`cd templates/remotion && npx remotion studio`.

---

## 7. Proyecto de demostración

`projects/demo-casa-pardo/tour.json`: 30 s exactos (900 fotogramas), 12 fotos del sitio, gancho
"Piscina en la azotea con vista al mar", recorrido por sala, cocina, dormitorios, baño, balcón, azotea,
gimnasio y coworking, tarjeta de datos y cierre con logo y "Reserva ahora". Música: un fondo ambiental
**sintetizado con FFmpeg solo para pruebas** — reemplázalo por música con licencia antes de publicar.

| Entregable | Formato | Tamaño | QA |
| --- | --- | --- | --- |
| Web 1080p | MP4 H.264 + WebM VP9 + póster WebP | 7.2 MB / 5.6 MB | ✅ |
| Web 720p (móvil) | MP4 + WebM + póster | 3.5 MB / 3.3 MB | ✅ |
| Reels/TikTok/Shorts | 1080×1920 H.264, −14.0 LUFS | 14 MB | ✅ |
| Feed cuadrado | 1080×1080, −14.0 LUFS | 10 MB | ✅ |

Tiempo de render en la nube (4 núcleos, sin GPU): ~5 min para los tres formatos con exportaciones y QA.

## 8. Prueba de extremo a extremo (`scripts/selftest.py`)

Resultado del 2026-12-02: **7/7 PASS**.

| Paso | Herramienta | Resultado |
| --- | --- | --- |
| Importación | FFprobe | ✅ 27.5 s, 1920×1080 |
| Detección de escenas | PySceneDetect (Adaptive → Histogram con fundidos) | ✅ |
| Quitar silencios | auto-editor | ✅ 27.5 s → 16.5 s |
| Transcripción | faster-whisper small, CPU, int8 | ✅ 5.8 s; "Casa Pardo" y "Miraflores" correctos gracias a `brand/vocabulary.txt` |
| Subtítulos | ASS con Montserrat, marfil/carbón | ✅ |
| Edición y montaje | highlights 9:16, reframe, clean-audio, mix con ducking | ✅ |
| Render MP4 + calidad | social + qa | ✅ |

La voz de prueba es sintética (espeak-ng) y suena robótica: una frase salió mal transcrita
("Desde la azotea…"). Con voz humana la precisión es mucho mayor; usa `--model medium` o `large-v3` con GPU para máxima calidad.

---

## 9. Actualizar

```bash
# Python: revisar notas de versión, subir el pin en requirements.txt y luego
PY -m pip install -r requirements.txt
PY scripts/selftest.py
```

```bash
# Remotion: todas las @remotion/* deben tener la MISMA versión
cd templates/remotion && npx remotion upgrade && npx tsc && cd ../.. && PY scripts/tour.py render demo-casa-pardo
```

Skill de Remotion: clonar `github.com/remotion-dev/skills`, revisar el diff, copiar `skills/remotion-best-practices`
a `.claude/skills/` y actualizar el commit en `PROVENANCE.md`. Modelos Whisper: borrar `.models/whisper` para que se descarguen de nuevo.

## 10. Desinstalar

Todo está contenido en la carpeta; no hay cambios de sistema (salvo lo que instales con winget).

```bash
rm -rf marketing-studio/.venv marketing-studio/.models marketing-studio/templates/remotion/node_modules
```

Para quitarlo por completo: borra `marketing-studio/` y `.claude/skills/casa-pardo-video` y `.claude/skills/remotion-best-practices`.
En Windows además: `winget uninstall Gyan.FFmpeg` (y Python/Node si no los usas para otra cosa). Remotion guarda su
navegador en `templates/remotion/node_modules/.remotion`.

## 11. Limitaciones conocidas

- **Sin GPU en la nube:** Whisper y la codificación corren en CPU. En tu PC usa `--gpu`.
- **Mejora de resolución con IA** (Real-ESRGAN) no está instalada; `--upscale` usa Lanczos hasta que instales el binario opcional.
- **Quitar fondos** (rembg) no está instalado; ver opcionales.
- La plantilla Remotion anima **fotos**; para grabaciones de video usa `highlights` / `reframe` / `burn` / `mix`
  (o pide a Claude Code una composición Remotion con `<OffthreadVideo>`).
- `reframe` recorta por geometría (centro/izquierda/derecha/paneo), no sigue sujetos automáticamente.
- La música de la demo es un sintetizado de prueba, no apta como pieza final.
- Los gráficos de datos animados son posibles con Remotion (ver skill `remotion-best-practices`), pero no hay plantilla aún.
