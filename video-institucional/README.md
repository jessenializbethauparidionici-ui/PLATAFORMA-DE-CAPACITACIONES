# Video institucional — Ecocentury · Plataforma Digital de Capacitaciones y Autorizaciones

Video corporativo narrado (~3:00) para presentar a gerencia el proyecto
**Plataforma Digital de Control de Capacitaciones y Autorizaciones**, creado
por Jessenia Ñaupari Dionicio (Supervisor Senior HSE) para Ecocentury.
Construido con [Remotion](https://www.remotion.dev) como motor de motion
graphics: un video animado de 1920×1080 a 30fps, con narración en off (voz
femenina, español), capturas reales de la plataforma y una identidad visual
(azul marino, naranja y verde) fiel a la presentación original a gerencia.

## Estructura del video

1. **Intro** — título del proyecto y presentación a gerencia.
2. **El objetivo** — qué resuelve la plataforma, en una frase.
3. **9 capacidades clave** (una escena por cada una):
   1. Control de cursos y autorizaciones
   2. Alertas automáticas al correo
   3. Alertas de EMOs
   4. Seguimiento al Programa Anual de Capacitaciones
   5. Fotocheck de cursos del trabajador
   6. Control de charlas de seguridad
   7. Historias de SafeStart y Evalúa tu Estado
   8. Ingreso con usuario y contraseña (administradores/lectores)
   9. Reportes gerenciales al instante
4. **Así se ve en la plataforma** — capturas reales rotando dentro de un
   marco tipo navegador: Programar Curso, Historial SafeStart, Evalúa tu
   Estado, PAC y Alertas.
5. **Cierre** — resumen del beneficio + crédito a la autora.

Cada escena dura lo que su narración necesita (+ un pequeño margen de
entrada/salida) — no un tiempo fijo — para que el audio nunca se corte ni
sobre silencio en pantalla.

## Estructura del proyecto

```
src/
  brand.ts             Paleta de colores y textos de marca (Ecocentury)
  fonts.ts              Carga local de Poppins/Inter (public/fonts) vía FontFace API
  data.ts               Contenido, audio y duración (en frames) de las 9 capacidades
  data-screenshots.ts   Lista de capturas reales mostradas en "Así se ve en la plataforma"
  Composition.tsx       Ensambla la línea de tiempo con TransitionSeries (fundidos)
  components/           Fondo con arcos de marca, logo, ícono animado, progreso, reveal de texto,
                         marco tipo navegador (BrowserFrame) para las capturas
  scenes/                Intro, Objective, FeatureScene (genérica), ScreenshotsShowcase,
                         Closing — cada una con su <Audio>
public/fonts/          Tipografías Poppins/Inter en .ttf (auto-hospedadas)
public/audio/          Narración en español (mp3) generada por scripts/tts.py
public/screenshots/    Capturas reales de la plataforma — NO están en el repo, ver nota abajo
scripts/tts.py         Genera la narración (voz femenina) y mide su duración
```

## Comandos

```console
npm i
npm run dev            # Remotion Studio (previsualización interactiva)
npx remotion render PlataformaCapacitaciones out/video.mp4   # Render final
```

> **Nota sobre el entorno sandbox:** `remotion.config.ts` apunta
> `Config.setBrowserExecutable(...)` al Chromium headless preinstalado del
> contenedor, porque este entorno no tiene salida a internet para descargar
> el "Chrome Headless Shell" propio de Remotion. En una máquina con acceso a
> internet normal, esa línea puede quitarse sin problema.

## Narración (voz)

`scripts/tts.py` sintetiza cada bloque de texto de `SCRIPT` (dentro del
mismo script) con voz femenina en español, usando el motor de síntesis de
voz de Google Translate, y guarda los mp3 resultantes en `public/audio/` más
sus duraciones en `public/audio/durations.json`. Para regenerar la
narración tras editar el guion:

```console
python3 scripts/tts.py
```

Después hay que actualizar a mano los `durationInFrames` en `src/data.ts`
(features) y `SCENE_DURATIONS` en `src/Composition.tsx` (intro/objetivo/
cierre) según las nuevas duraciones reportadas por el script
(`audio_seg + 0.25s entrada + 0.6s salida`, redondeado a frames a 30fps).

> La voz usada es la de síntesis de Google Translate (calidad "estándar",
> no una voz neuronal de última generación) — es la única opción de TTS en
> español alcanzable desde este entorno sandbox. Si más adelante hay acceso
> a un servicio de voz neuronal (ElevenLabs, Google Cloud TTS, Azure, etc.),
> basta con reemplazar los mp3 de `public/audio/` conservando los mismos
> nombres de archivo.

## Editar el contenido

- Textos, íconos y duración de las 9 capacidades: `src/data.ts`.
- Capturas y sus etiquetas: `src/data-screenshots.ts` / `public/screenshots/`.
- Colores, nombre de la empresa, autora: `src/brand.ts`.
- Guion de narración: `scripts/tts.py` (`SCRIPT`).
- Duraciones de intro/objetivo/capturas/cierre y las transiciones:
  `src/Composition.tsx` (`SCENE_DURATIONS` y `TRANSITION_FRAMES`).

## Nota sobre datos reales en las capturas

La escena "Así se ve en la plataforma" usa 5 capturas reales de la
plataforma en producción, que muestran datos de trabajadores (nombres, DNI,
teléfono, correo y, en "Evalúa tu Estado", fotos). Jessenia las proporcionó
explícitamente para el video final a gerencia — **pero por contener datos
personales, esas imágenes (`public/screenshots/*.png`) y su audio
(`public/audio/screens.mp3`) están en `.gitignore` y no viven en este
repositorio.** El video final con esas capturas se entregó directamente
(fuera de GitHub).

Para volver a renderizar el video completo con esa escena incluida:

1. Coloca las 5 capturas en `public/screenshots/` con los nombres que
   espera `src/data-screenshots.ts` (`01-programar-curso.png`, etc.).
2. Genera su narración: `python3 scripts/tts.py screens`.
3. `npx remotion render PlataformaCapacitaciones out/video.mp4`.

Sin esas capturas locales, `ScreenshotsShowcase` (y por lo tanto el render
completo) fallará al no encontrar los archivos — es la única escena con
esta dependencia externa al repo.
