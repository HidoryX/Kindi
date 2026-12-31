# Cambios de Arquitectura: Mockup v1 → Kindi v2

Este documento registra las decisiones técnicas y los cambios más grandes al rehacer **Kindi** desde cero.

## 1. De HTML/JS vanilla a React + Vite + TypeScript

| Aspecto | Mockup v1 (`legacy-mockup`) | Kindi v2 (`main` / `develop`) | Por qué se cambió |
|---|---|---|---|
| **Framework UI** | HTML estático + manipulación manual con `innerHTML` | **React 19 + TypeScript** | UI declarativa, segura contra inyección HTML/XSS y mucho más fácil de escalar. |
| **Build / Empaquetado** | Sin bundler, scripts globales en `window.Kindi` | **Vite** | Módulos ES reales, recarga instantánea (HMR) y build optimizado en `dist/`. |
| **Tipado** | JavaScript sin tipos | **TypeScript estricto** | Evita errores silenciosos en datos, lecciones, progreso y storage. |
| **Estilos** | 1 archivo CSS de 1.057 líneas con estilos inline mezclados | **Tailwind CSS v4** con tokens semánticos | Sistema de diseño consistente, mantenible y liviano para Android. |
| **Móvil Android** | Solo `manifest.json` (sin SW ni wrapper) | **Capacitor (Android) + PWA offline** | Permite generar `.apk`/`.aab` nativo con vibración, botón Atrás, barra de estado y notificaciones futuras. |

## 2. Nuevo sistema visual y modo claro / oscuro

Se reemplazó el tema azul oscuro genérico (`#0F172A`) por una identidad propia alineada al logo del colibrí (**Kindi**):

- **Modo claro — *Selva Luminosa*:** fondo crema suave (`#F8FAF7`), tarjetas blancas (`#FFFFFF`), verde esmeralda (`#059669`), turquesa río (`#0D9488`) y dorado XP (`#D97706`). El logo geométrico sobre blanco se integra de forma limpia.
- **Modo oscuro — *Noche Amazónica*:** fondo verde-carbón profundo (`#091714`), superficies mate (`#112621`), esmeralda vivo (`#10B981`), turquesa luz (`#14B8A6`) y oro XP (`#F59E0B`).
- **Comportamiento del tema:** detecta la preferencia del sistema (`prefers-color-scheme`) en el primer inicio y permite cambiar entre **Claro**, **Oscuro** o **Sistema** desde **Perfil**, guardando la elección localmente.
- **Sensación nativa en móvil:** `100dvh`, respeto de *safe areas* (`env(safe-area-inset-*)`), `overscroll-behavior: none`, `user-select: none` en controles interactivos y botones con relieve táctil (`active:translate-y`).

## 3. Persistencia Local-First lista para Supabase

En lugar de llamar directamente a `localStorage` desde toda la app, se diseñó una **capa de repositorio** (`src/lib/storage.ts` y `src/lib/repository.ts`):

- **Corrección del bug crítico del v1:** en el mockup, `initDefaultUser()` sobrescribía el progreso en cada carga. En v2, la inicialización solo ocurre si no existe estado previo, con versión de esquema (`schemaVersion`) para futuras migraciones.
- **Preparado para Supabase:** las interfaces `UserRepository` y `CommunityRepository` permiten sustituir el adaptador local por Supabase sin reescribir las pantallas de React.
- **Recarga de vidas real:** se agrega lógica de regeneración temporal (1 vida cada 30 min hasta el máximo) y opción de recargar al practicar una lección ya completada.

## 4. Mejoras sobre el dominio y datos (Inga)

- **Datos tipados** en `src/data/` (`i18n.ts`, `vocabulary.ts`, `lessons.ts`, `gamification.ts`).
- **Corrección de datos:** se eliminó la clave sobrante `Mikuykuna: 'comida'` presente en la palabra `id: 35` (`mikuy`) del mockup original.
- **Ejercicios mejorados:** evita repetir la misma palabra consecutivamente dentro de una lección y **sí otorga XP por respuesta correcta** (`+10 XP`) además del bono por completar lección (`+50 XP`).
- **i18n ampliado:** todos los textos visibles principales usan el diccionario `es` / `inga` de forma consistente.
- **Seguridad:** React escapa automáticamente cualquier texto aportado por el usuario en Comunidad y Perfil (adiós `innerHTML`).

## 5. Preparación nativa (Android con Capacitor)

- Configuración base en `capacitor.config.ts` (`appId: com.kindi.app`, `webDir: dist`).
- Helper nativo (`src/lib/native.ts`) que abstrae de forma segura las APIs de Capacitor (háptica y manejo de errores en web) para que la app funcione igual de bien en navegador y en Android.
- **Nota sobre compilación APK:** para generar la carpeta `android/` y compilar el `.apk` se requiere instalar **Android Studio** (que incluye el Android SDK y JDK 17+) y luego ejecutar:
  ```bash
  npx cap add android
  npm run build
  npx cap sync android
  npx cap open android
  ```

## 6. Próximos cambios planeados

1. **Vidas y práctica guiada:** pantalla de repaso de palabras falladas y ejercicios de emparejar pares / ordenar sílabas.
2. **Backend Supabase:** autenticación opcional, palabras comunitarias compartidas entre usuarios, moderación y ranking real.
3. **Audio en Inga:** grabación y reproducción nativa de pronunciaciones reales aportadas por la comunidad.
4. **Notificaciones locales:** recordatorios diarios de racha mediante `@capacitor/local-notifications`.
