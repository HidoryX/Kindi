# Changelog

Todos los cambios notables de **Kindi** se documentarán en este archivo.
El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [Versionado Semántico](https://semver.org/lang/es/).

## [Unreleased]

## [0.1.0] - 2026-12-31

### Added
- Reescritura desde cero con **React 19 + Vite + TypeScript + Tailwind CSS v4**.
- Sistema de diseño dual con **modo claro (*Selva Luminosa*)**, **modo oscuro (*Noche Amazónica*)** y opción de seguir al sistema.
- Configuración base de **Capacitor** para Android (`capacitor.config.ts`) y soporte **PWA offline** (`vite-plugin-pwa`).
- Capa **local-first** desacoplada (`src/lib/storage.ts`, `src/lib/repository.ts`) con versionado de esquema, lista para conectar **Supabase**.
- **Regeneración automática de vidas** (temporizador y estado persistido) y botón de práctica para recuperar vidas.
- **XP por respuesta correcta** (`+10 XP`) además del bono de lección completada (`+50 XP`) y aporte comunitario (`+5 XP`).
- **Botón Atrás / Haptics** preparados mediante helper seguro `src/lib/native.ts`.
- Documentación de proyecto: [README.md](README.md), [docs/GIT_FLOW.md](docs/GIT_FLOW.md) y [docs/CAMBIOS_ARQUITECTURA.md](docs/CAMBIOS_ARQUITECTURA.md).
- Rama de respaldo `legacy-mockup` conservando el prototipo HTML/CSS/JS original.

### Fixed
- **Persistencia rota del mockup:** ya no se reinicia el progreso del usuario al recargar la app.
- **Datos de vocabulario:** eliminada la propiedad sobrante `Mikuykuna: 'comida'` en la entrada `id: 35` (`mikuy`).
- **i18n:** ampliada la cobertura de traducciones Español / Inga en lecciones, ejercicios, comunidad, diccionario y perfil.
- **Seguridad:** eliminadas inserciones directas con `innerHTML` para contenido de usuario.

## [0.0.1] - 2026-07-10 *(rama `legacy-mockup`)*

### Added
- Prototipo web estático inicial (`index.html`, `css/styles.css`, `js/*.js`, `manifest.json`) con lecciones, ejercicios de opción múltiple, comunidad local, diccionario, gamificación básica y perfil.
