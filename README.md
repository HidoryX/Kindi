# Kindi — Aprende Inga

Aplicación **web + Android nativa (Capacitor)** para aprender el idioma **Inga** con una experiencia gamificada, offline-first y comunitaria.

## Stack

- **UI:** React 19 + TypeScript
- **Build:** Vite
- **Estilos:** Tailwind CSS v4 (modo claro *Selva Luminosa* y modo oscuro *Noche Amazónica*)
- **Iconos:** Lucide React
- **Android Nativo:** Capacitor (`.apk` / `.aab`)
- **Offline / PWA:** `vite-plugin-pwa`
- **Datos:** Local-first (`localStorage` con adaptadores listos para migrar a Supabase)

## Requisitos

- **Node.js LTS** (20+ recomendado) y `npm`
- **Android Studio** (solo para compilar el APK nativo; incluye SDK + JDK 17+)

## Comandos principales

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo (navegador)
npm run dev

# Compilar versión de producción (genera dist/)
npm run build

# Previsualizar build de producción
npm run preview
```

### Android nativo (Capacitor)

```bash
# Solo la primera vez (requiere Android Studio instalado)
npx cap add android

# Cada vez que cambies el código web y quieras probar en Android
npm run build
npx cap sync android
npx cap open android
```

## Estructura del proyecto

```text
Kindi/
├── public/                 # Logo e iconos estáticos
├── docs/
│   ├── GIT_FLOW.md         # Guía práctica de ramas y commits
│   └── CAMBIOS_ARQUITECTURA.md
├── src/
│   ├── components/         # Header, BottomNav, Modal, Toast, Logo
│   ├── data/               # i18n (es/inga), vocabulario, lecciones, niveles, logros
│   ├── features/
│   │   ├── lessons/        # Roadmap de lecciones y vista previa
│   │   ├── exercises/      # Flujo interactivo de ejercicios y resultados
│   │   ├── community/      # Aportar, revisar con votos y ranking (local-first)
│   │   ├── dictionary/     # Búsqueda en tiempo real y filtros por categoría
│   │   └── profile/        # Nivel, stats, logros, tema claro/oscuro, idioma
│   ├── hooks/              # Estado global del usuario y tema (Context/Hooks)
│   ├── lib/                # Storage versionado, repositorios, gamificación, helpers nativos
│   └── types/              # Contratos TypeScript
├── capacitor.config.ts     # Configuración Capacitor (Android)
├── CHANGELOG.md            # Historial de cambios importantes
└── vite.config.ts          # Configuración Vite + Tailwind v4 + PWA
```

## Flujo de trabajo Git

Usamos un **Git Flow** adaptado y fácil de seguir:

- `main` → versiones estables
- `develop` → integración diaria
- `feature/*`, `fix/*`, `hotfix/*` → tareas puntuales
- `legacy-mockup` → respaldo del prototipo HTML/CSS/JS inicial

Consulta la guía completa en [docs/GIT_FLOW.md](docs/GIT_FLOW.md) y el detalle de cambios mayores en [docs/CAMBIOS_ARQUITECTURA.md](docs/CAMBIOS_ARQUITECTURA.md).
