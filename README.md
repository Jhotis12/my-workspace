# MyWorkspace — UI Component Library + Demo App

Angular workspace con una librería de componentes reutilizable (`ui-lib`) y una aplicación demo (`demo-app`) ambientada en el universo de **Rick & Morty**.

## Tecnologías

- Angular 21+ (Standalone, Signals API, OnPush)
- TypeScript strict
- Tailwind CSS v3
- Rick and Morty API

## Instalación y Ejecución

```bash
npm install
ng serve demo-app
```

La librería de componentes también está publicada en npm como **[@jhotis12/ui-lib](https://www.npmjs.com/package/@jhotis12/ui-lib)** y puede instalarse directamente en otros proyectos:

```bash
npm install @jhotis12/ui-lib
```

## Modos de Ejecución

El workspace soporta dos modos para consumir la librería, controlados desde `tsconfig.json`:

### Modo npm (por defecto)
Usa el paquete publicado en `node_modules/@jhotis12/ui-lib`. No requiere compilar la librería localmente.

```bash
npm run dev          # Inicia el servidor directamente
npm run build        # Compila solo la app demo
```

**tsconfig.json:** mantén comentada la línea del path alias:
```jsonc
"paths": {
  // @jhotis12/ui-lib: ["./dist/ui-lib"]
}
```

### Modo local
Usa el build local de la librería. Útil para desarrollar y probar cambios en los componentes sin publicar.

```bash
npm run build:local  # Compila ui-lib + demo-app
```

**tsconfig.json:** descomenta la línea del path alias:
```jsonc
"paths": {
  "@jhotis12/ui-lib": ["./dist/ui-lib"]
}
```

## Estructura del Proyecto

```
my-workspace/
├── projects/
│   ├── ui-lib/          ← Librería de componentes
│   └── demo-app/        ← App demo que consume la librería
│       └── src/app/
│           ├── star-field/       ← Canvas starfield background
│           ├── character-detail/ ← Panel de detalle por recurso
│           ├── services/         ← ApiService con signals
│           └── models/           ← Interfaces Character, Episode, Location
├── angular.json
├── package.json
├── tailwind.config.js
└── DEVELOPMENT_LOG.md
```

## Componentes de la Librería

### `<ui-button>`

| Input     | Tipo                                | Default     | Descripción                         |
|-----------|-------------------------------------|-------------|-------------------------------------|
| `label`   | `string` (required)                 | —           | Texto visible del botón             |
| `variant` | `'primary' \| 'secondary' \| 'danger'` | `'primary'` | Estilo visual                       |
| `size`    | `'sm' \| 'md' \| 'lg'`             | `'md'`      | Tamaño del botón                    |
| `disabled`| `boolean`                           | `false`     | Bloquea la interacción              |
| `loading` | `boolean`                           | `false`     | Muestra spinner y bloquea el click  |

| Output    | Tipo     | Descripción                                   |
|-----------|----------|-----------------------------------------------|
| `clicked` | `void`   | Emite solo si no está disabled ni loading     |

```html
<ui-button label="Ver" variant="primary" size="sm" (clicked)="onView()"></ui-button>
```

### `<ui-card>`

| Input     | Tipo                                      | Default    | Descripción                          |
|-----------|-------------------------------------------|------------|--------------------------------------|
| `title`   | `string` (required)                       | —          | Título del header                    |
| `subtitle`| `string \| null`                          | `null`     | Subtítulo opcional                   |
| `elevation`| `'flat' \| 'raised' \| 'outlined'`      | `'raised'` | Estilo visual del contenedor         |

| Output          | Tipo   | Descripción                          |
|-----------------|--------|--------------------------------------|
| `headerClicked` | `void` | Emite al hacer clic en el header     |

| Slot         | Descripción                              |
|--------------|------------------------------------------|
| `ng-content` | Proyecta contenido arbitrario en el body |

```html
<ui-card title="Rick Sanchez" subtitle="Human / Alive" elevation="raised">
  <p>Contenido proyectado</p>
</ui-card>
```

### `<ui-select>`

| Input         | Tipo                  | Default            | Descripción                      |
|---------------|-----------------------|--------------------|----------------------------------|
| `options`     | `SelectOption[]`      | —                  | Lista de opciones { label, value }|
| `label`       | `string`              | `''`               | Etiqueta sobre el select         |
| `placeholder` | `string`              | `'Seleccione...'`  | Texto placeholder                |
| `loading`     | `boolean`             | `false`            | Deshabilita mientras carga       |
| `disabled`    | `boolean`             | `false`            | Bloquea la interacción           |

| Model            | Tipo              | Descripción                          |
|------------------|-------------------|--------------------------------------|
| `[(value)]`      | `string \| null`  | Two-way binding del valor            |

| Output            | Tipo           | Descripción                          |
|-------------------|----------------|--------------------------------------|
| `selectionChange` | `SelectOption` | Emite el objeto completo al cambiar  |

```html
<ui-select label="Recurso" [options]="myOptions" [(value)]="selectedValue"></ui-select>
```

### `<ui-table>`

| Input          | Tipo                               | Default           | Descripción                         |
|----------------|------------------------------------|-------------------|-------------------------------------|
| `columns`      | `TableColumn[]` (required)         | —                 | Configuración de columnas           |
| `rows`         | `T[]` (required, genérico)         | —                 | Datos a renderizar                  |
| `loading`      | `boolean`                          | `false`           | Muestra skeleton rows               |
| `emptyMessage` | `string`                           | `'No hay datos.'` | Mensaje cuando no hay datos         |
| `errorMessage` | `string \| null`                   | `null`            | Mensaje de error visible en tabla   |

| Output            | Tipo                                      | Descripción                          |
|-------------------|-------------------------------------------|--------------------------------------|
| `actionTriggered` | `{ action: 'view' \| 'delete', row: T }`  | Emite acción del usuario             |

```html
<ui-table [columns]="cols" [rows]="data" [loading]="isLoading"
          emptyMessage="No hay resultados"
          (actionTriggered)="onAction($event)"></ui-table>
```

## Modelos de Datos

Definidos en `projects/demo-app/src/app/models/rick-and-morty.ts`:

- `Character` — personajes con id, name, status, species, type, gender, image, created
- `Episode` — episodios con id, name, air_date, episode, characters[]
- `Location` — ubicaciones con id, name, type, dimension, residents[]

## Publicación en npm

La librería `ui-lib` está publicada como `@jhotis12/ui-lib@^1.0.0`. El workspace la consume tanto desde el `package.json` como dependencia publicada, como desde el build local mediante el path alias en `tsconfig.json` (`"ui-lib": ["./dist/ui-lib"]`).

## Diseño Visual

- Paleta inspirada en Rick & Morty con acento portal green `#45f884`. Definida como tokens semánticos en Tailwind (`portal-green`, `portal-blue`, `portal-purple`, `portal-pink`, `portal-dark`, `portal-deep`) para mantenibilidad.
- Tipografías: Bangers (headings), Space Grotesk (body), JetBrains Mono (monitor)
- Responsivo: panel lateral en desktop, overlay full-screen en mobile
- Animaciones: portal spin, float, twinkle, pulse-glow, scan-beam, drift, fade-in
- Fondo animado: canvas starfield con efecto warp-speed (160 estrellas con profundidad Z)
- Accesibilidad: `scope="col"` en tablas, `aria-busy` en botones, `for`/`id` en select, `role="alertdialog"` en modales
- `prefers-reduced-motion`: todas las animaciones se desactivan respetando la preferencia del usuario
