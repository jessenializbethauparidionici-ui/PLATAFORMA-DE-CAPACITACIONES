# Video institucional — Ecocentury · Plataforma Digital de Capacitaciones y Autorizaciones

Video corporativo (2 minutos) para presentar a gerencia el proyecto **Plataforma
Digital de Control de Capacitaciones y Autorizaciones**, creado por Jessenia
Ñaupari Dionicio (Supervisor Senior HSE) para Ecocentury. Construido con
[Remotion](https://www.remotion.dev) como motor de motion graphics: un video
animado de 1920×1080 a 30fps que respeta la identidad visual (azul marino,
naranja y verde) de la presentación original a gerencia.

## Estructura del video (~120 segundos)

1. **Intro** — título del proyecto y presentación a gerencia.
2. **El objetivo** — qué resuelve la plataforma, en una frase.
3. **9 capacidades clave** (una escena por cada una, ~11s c/u):
   1. Control de cursos y autorizaciones
   2. Alertas automáticas al correo
   3. Alertas de EMOs
   4. Seguimiento al Programa Anual de Capacitaciones
   5. Fotocheck de cursos del trabajador
   6. Control de charlas de seguridad
   7. Historias de SafeStart y Evalúa tu Estado
   8. Ingreso con usuario y contraseña (administradores/lectores)
   9. Reportes gerenciales al instante
4. **Cierre** — resumen del beneficio + crédito a la autora.

## Estructura del proyecto

```
src/
  brand.ts        Paleta de colores y textos de marca (Ecocentury)
  fonts.ts         Carga local de Poppins/Inter (public/fonts) vía FontFace API
  data.ts          Contenido y orden de las 9 capacidades
  Composition.tsx  Ensambla la línea de tiempo con TransitionSeries (fundidos)
  components/      Fondo con arcos de marca, logo, ícono animado, progreso, reveal de texto
  scenes/          Intro, Objective, FeatureScene (genérica), Closing
public/fonts/      Tipografías Poppins/Inter en .ttf (auto-hospedadas)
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

## Editar el contenido

- Textos e íconos de las 9 capacidades: `src/data.ts`.
- Colores, nombre de la empresa, autora: `src/brand.ts`.
- Duraciones de cada escena y las transiciones: `src/Composition.tsx`
  (`SCENE_DURATIONS` y `TRANSITION_FRAMES`).
