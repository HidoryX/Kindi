# Guía de Git Flow — Kindi

Esta guía adapta **Git Flow** a un nivel **básico/intermedio**: es profesional y ordenada, pero evita burocracia innecesaria para que puedas manejarla cómodamente en el día a día.

## Mapa de ramas

```mermaid
flowchart LR
    L["legacy-mockup\n(respaldo del mockup v1)"]
    M["main\n(versiones estables / APK)"]
    D["develop\n(integración diaria)"]
    F1["feature/nombre-funcion"]
    F2["fix/nombre-arreglo"]
    H["hotfix/fallo-urgente"]

    M -. respaldo inicial .-> L
    M --> D
    D --> F1
    D --> F2
    F1 --> D
    F2 --> D
    D --> M
    M --> H
    H --> M
    H --> D
```

| Rama | Para qué sirve | ¿Puedes commitear directo? |
|---|---|---|
| `main` | Código **estable** listo para compilar APK o publicar. Cada versión lleva un *tag* (`v0.1.0`, `v0.2.0`…). | **No.** Solo recibe merges desde `develop` o `hotfix/*`. |
| `develop` | Rama principal de trabajo donde se juntan las nuevas funciones probadas. | **Casi nunca.** Trabaja en `feature/*` o `fix/*`. |
| `legacy-mockup` | Foto congelada del primer prototipo HTML/CSS/JS (commit `1c34c39`). | **No.** Es solo referencia histórica. |
| `feature/<tema>` | Una funcionalidad nueva (ej. `feature/audio-pronunciacion`, `feature/supabase-auth`). | **Sí.** Sale de `develop` y vuelve a `develop`. |
| `fix/<tema>` | Un arreglo de un bug encontrado durante desarrollo. | **Sí.** Sale de `develop` y vuelve a `develop`. |
| `hotfix/<tema>` | Arreglo **urgente** de un fallo en una versión ya publicada en `main`. | **Sí.** Sale de `main` y se une a `main` y `develop`. |

---

## Flujo diario paso a paso

### 1. Empezar una nueva tarea
Siempre arranca desde `develop` actualizado:

```bash
git checkout develop
git pull origin develop
git checkout -b feature/mi-nueva-funcion
```

> **Regla de oro:** usa nombres cortos, en minúsculas y con guiones.  
> Ejemplos: `feature/ejercicios-audio`, `fix/recarga-vidas`, `docs/guia-android`.

### 2. Guardar cambios (Conventional Commits)
Haz commits pequeños y descriptivos siguiendo este formato:

```text
<tipo>(<alcance opcional>): <descripción corta en imperativo>
```

| Prefijo | Cuándo usarlo | Ejemplo |
|---|---|---|
| `feat:` | Nueva funcionalidad | `feat(exercises): add word matching exercise` |
| `fix:` | Corrección de bug | `fix(storage): preserve user progress on reload` |
| `style:` | Cambios visuales / CSS sin lógica | `style(theme): refine dark mode card border` |
| `refactor:` | Mejorar código sin cambiar comportamiento | `refactor(data): split vocabulary by category` |
| `docs:` | Documentación (`README`, guías, changelog) | `docs: update android build instructions` |
| `chore:` | Configuración, dependencias, tooling | `chore(capacitor): configure android status bar` |

```bash
git status
git add .
git commit -m "feat(lessons): add progress indicator per category"
```

### 3. Terminar y unir la tarea a `develop`
```bash
# 1. Asegúrate de que compile sin errores
npm run build

# 2. Vuelve a develop y une tu rama
git checkout develop
git merge --no-ff feature/mi-nueva-funcion

# 3. Borra la rama temporal (ya quedó integrada)
git branch -d feature/mi-nueva-funcion
```

*(¿Por qué `--no-ff`? Porque deja una marca clara en el historial de cuándo entró cada feature, mucho más fácil de leer y revertir si algo falla).*

### 4. Sacar una versión estable a `main`
Cuando `develop` tiene un conjunto sólido de cambios (por ejemplo un hito o antes de generar un `.apk`):

```bash
git checkout main
git merge --no-ff develop
git tag -a v0.2.0 -m "Release v0.2.0: descripción breve"
```

### 5. Subir a GitHub (cuando tú decidas)
```bash
git push -u origin main develop legacy-mockup
git push origin --tags
```

---

## Trucos útiles si trabajas solo o te equivocas

- **Ver en qué rama y estado estás:** `git status` y `git branch -a`.
- **Ver el historial bonito en árbol:**
  ```bash
  git log --oneline --graph --decorate --all -n 15
  ```
- **Guardar cambios a medias sin commitear:** `git stash` (y para recuperarlos: `git stash pop`).
- **Cambiar el mensaje del último commit (antes de hacer push):** `git commit --amend`.
- **Si alguna vez necesitas consultar el mockup viejo:**
  ```bash
  git checkout legacy-mockup
  # ...cuando termines de mirar:
  git checkout develop
  ```

## Ciclo de releases sugerido para Kindi

- `v0.1.0` — Base nueva React + Vite + TS + Tailwind v4 + Modo claro/oscuro + Capacitor + PWA + Local-first.
- `v0.2.0` — Nuevos tipos de ejercicio (emparejar, completar frase) + recarga automática de vidas con temporizador.
- `v0.3.0` — Integración con Supabase (comunidad real, autenticación, votos en la nube) + audios de pronunciación en Inga.
- `v1.0.0` — Primera versión pública en `.apk` / Google Play con notificaciones nativas de racha.
