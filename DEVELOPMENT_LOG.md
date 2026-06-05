# Development Log

## Estructura del Proyecto

Se creó un Angular workspace con dos projects: `ui-lib` (librería de componentes) y `demo-app` (aplicación demo que consume la librería).

## Decisiones Técnicas

- Todos los componentes usan `standalone: true` y `ChangeDetectionStrategy.OnPush`
- Se usa Signals API (`input()`, `output()`, `model()`) en lugar de decoradores `@Input`/`@Output`
- Prefijo consistente `ui-` para todos los selectores de componentes
- Tailwind CSS v3 para estilos, con animaciones definidas en `tailwind.config.js`
- Diseño visual inspirado en Rick & Morty: portal green `#45f884` como color principal
- Panel lateral en desktop, overlay full-screen en mobile

## Uso de Herramientas de IA

### Claude (opencode)
Se utilizó para:
- Refactorizar el código para separar responsabilidades en archivos más pequeños
- Agregar tipado estricto (interfaces Character, Episode, Location) eliminando usos de `any`
- Agregar JSDoc a todos los inputs, outputs y métodos públicos
- Corregir la configuración de Tailwind (eliminar paquete v4 incompatible)
- Agregar input `loading` faltante en `ui-select`
- Hacer que el detalle del panel muestre campos según el tipo de recurso

### Decisiones con IA
- Se aceptó la creación de interfaces específicas para Character, Episode y Location para eliminar `any`
- Se aceptó modificar los tests rotos para que reflejen el contenido real de la app
- Se aceptó la eliminación de archivos CSS vacíos y del componente placeholder `UiLib`

## Retos y Soluciones

1. **Incompatibilidad Tailwind v3/v4**: `@tailwindcss/postcss` v4 estaba instalado junto con `tailwindcss` v3. Se eliminó el paquete v4 ya que Tailwind v3 incluye su propio plugin PostCSS.
2. **Panel de detalle genérico**: El detalle estaba hardcodeado para personajes. Se modificó para mostrar campos diferentes según el tipo de recurso (character/episode/location).
3. **Eliminación de `any`**: Se requería tipado estricto. Se crearon interfaces en `models/rick-and-morty.ts` y se tiparon todos los signals y métodos.
4. **Faltaba `loading` en ui-select**: Se agregó el input `loading` al componente y se vinculó al atributo `disabled` del select.
5. **Publicación en npm**: La librería `ui-lib` se publicó en npm como `@jhotis12/ui-lib@^1.0.0`. Se implementó un sistema de doble modo:

## Resultados de Pruebas

### ui-lib (4 archivos · 9 pruebas)

| Archivo | Prueba | Resultado |
|---------|--------|-----------|
| `ui-button.spec.ts` | Debería mostrar el texto del label | ✅ |
| `ui-button.spec.ts` | Debería emitir `clicked` cuando no está deshabilitado ni cargando | ✅ |
| `ui-button.spec.ts` | No debería emitir `clicked` cuando está deshabilitado | ✅ |
| `ui-button.spec.ts` | No debería emitir `clicked` cuando está cargando | ✅ |
| `ui-button.spec.ts` | Debería mostrar spinner cuando loading=true | ✅ |
| `ui-button.spec.ts` | Debería aplicar clase de variant danger | ✅ |
| `ui-card.spec.ts` | Debería crearse | ✅ |
| `ui-select.spec.ts` | Debería crearse | ✅ |
| `ui-table.spec.ts` | Debería crearse | ✅ |

### demo-app (2 archivos · 5 pruebas)

| Archivo | Prueba | Resultado |
|---------|--------|-----------|
| `app.spec.ts` | Debería crear la app | ✅ |
| `app.spec.ts` | Debería renderizar el título "RICK AND MORTY" | ✅ |
| `api.spec.ts` | Debería crearse | ✅ |
| `api.spec.ts` | Debería obtener personajes al inicializar | ✅ |
| `api.spec.ts` | Debería establecer mensaje de error en fallo HTTP | ✅ |

**Total: 6 archivos · 14 pruebas · 100% pasan ✅**

### Auditoría de código y correcciones

Se realizó una auditoría completa del código fuente enfocada en malas prácticas, escalabilidad y adherencia a los requisitos del proyecto. Se corrigieron los siguientes hallazgos:

| Área | Problema | Corrección |
|------|----------|------------|
| Rendimiento | `(mouseenter)="0"` en filas de tabla disparaba change detection en cada hover | Eliminados los handlers; hover manejado con CSS puro |
| Rendimiento | `track $index` en listas de tabla causaba re-render completo en cada cambio | Reemplazado por `trackById` usando el `id` único del registro |
| Rendimiento | Suscripciones HTTP no se cancelaban al cambiar de recurso rápido | `fetchSubscription?.unsubscribe()` antes de cada nueva petición + `DestroyRef` cleanup |
| Accesibilidad | `<th>` sin `scope`, `<label>` sin `for`, botón sin `aria-busy`, modal sin `role="dialog"` | Agregados atributos ARIA correspondientes |
| Accesibilidad | Animaciones infinitas sin respetar `prefers-reduced-motion` | Media query en `styles.css` desactiva animaciones cuando el usuario lo prefiere |
| Mantenibilidad | Color `#45f884` hardcodeado en 60+ lugares | Tokens semánticos en `tailwind.config.js`: `portal-green`, `portal-blue`, etc. |
| API pública | Métodos de template expuestos como públicos | Marcados como `protected` para ocultar detalles de implementación |

### Uso de Herramientas de IA (auditoría)

Se utilizó opencode (Claude) para:
- Analizar el código fuente en busca de malas prácticas, rendimiento y accesibilidad (48 hallazgos iniciales)
- Contrastar cada hallazgo contra los requisitos documentados del proyecto para eliminar falsos positivos
- Implementar las correcciones priorizadas: rendimiento (mouseenter, track, suscripciones), accesibilidad (ARIA, reduced-motion), y mantenibilidad (colores semánticos, protected methods)
- Generar commits atómicos con mensajes convencionales

### Decisiones con IA (auditoría)
- Se **rechazó** refactorizar `character-detail.ts` para eliminar el cast `unknown as Record<string, unknown>` porque el componente ya cumple con `strict: true` (no usa `any`) y la naturaleza genérica del renderizado de campos dinámicos lo requiere.
- Se **rechazó** eliminar `headerClicked` de ui-card, `selectionChange` de ui-select y cambiar los tipos de acción de ui-table, porque están explícitamente definidos en los requisitos.
- Se **aceptó** marcar métodos internos como `protected` para mejorar el encapsulamiento.

### Notas sobre las pruebas
- Framework: **Vitest** v4.1.8 (configurado en `tsconfig.spec.json` con `"types": ["vitest/globals"]`)
- Mocking HTTP: `HttpTestingController` de `@angular/common/http/testing`
- Los tests de `ui-button` validan: renderizado de label, emisión condicional de `clicked` (según disabled/loading), presencia de SVG spinner, y aplicación de clases según variant.
- Los tests de `api.service` validan: creación del servicio, fetching correcto del endpoint de personajes, y manejo de errores HTTP con mensaje al usuario.
- Se corrigieron imports en los spec files de la librería (los nombres de clase habían cambiado) y se eliminó `ui-lib.spec.ts` que referenciaba un componente eliminado.
   - **Modo npm (default)**: imports apuntan a `@jhotis12/ui-lib`, se resuelve desde `node_modules`. No requiere compilar la librería.
   - **Modo local**: descomentar el path alias `@jhotis12/ui-lib: ["./dist/ui-lib"]` en `tsconfig.json` para usar el build local. Requiere `ng build ui-lib` primero.
    - Las importaciones en el código siempre usan `from '@jhotis12/ui-lib'`; el toggle se hace exclusivamente en `tsconfig.json`.

## Actualizaciones Posteriores

### Columnas dinámicas por recurso
- `tableColumns` en `app.ts` cambió de array estático a `computed` signal que retorna distintas columnas según el recurso activo (character: id, name, status, species; episode: id, name, episode, air_date; location: id, name, type, dimension).

### Filtro de status contextual
- El filtro de estado se deshabilita (`disabled`) cuando el recurso activo no es `character`, ya que el campo `status` solo existe en personajes.

### Subtítulo dinámico en panel de detalle
- `character-detail.ts` ahora genera un `subtitle` computado según el tipo de recurso: `"Alive · Human"` para personajes, `"S01E01"` para episodios, `"Planet"` para ubicaciones.

### Transiciones suaves en carga
- Se agregó keyframe `fade-in` (0 → 1 opacidad) a `tailwind.config.js`.
- **Imagen de personaje**: skeleton pulsing (`animate-pulse`) como placeholder mientras carga, con la imagen superpuesta y fade-in (`animate-fade-in`) al aparecer.
- **Filas de tabla**: cada fila de datos tiene `animate-fade-in` con stagger de 40ms por fila (`animation-delay`), logrando una aparición secuencial sutil.

### Correcciones
- **Reseteo de panel al cambiar recurso**: `onResourceChange` en `app.ts` ahora limpia `selectedRecord` antes de cambiar, evitando que quede información huérfana.
- **Formato de fechas**: se agregó `formatDate()` en `character-detail.ts` que convierte ISO 8601 (`2017-11-04T18:48:46.250Z`) a formato legible español (`4 de noviembre de 2017`).
- **URL query parameter**: se corrigió `?/status=` → `?status=` en `api.ts`.
- **Dependencia huérfana**: se eliminó `pdf-parse` de `package.json` (no se utilizaba).
- **Header formal**: se reemplazó "Prueba Técnica Frontend" por "Rick and Morty Explorer" en `app.html`.

## Resultados de Pruebas (Actualizado)

### ui-lib (4 archivos · 9 pruebas)
*Sin cambios — mismas 9 pruebas que en la versión anterior.*

| Archivo | Prueba | Resultado |
|---------|--------|-----------|
| `ui-button.spec.ts` | Debería mostrar el texto del label | ✅ |
| `ui-button.spec.ts` | Debería emitir `clicked` cuando no está deshabilitado ni cargando | ✅ |
| `ui-button.spec.ts` | No debería emitir `clicked` cuando está deshabilitado | ✅ |
| `ui-button.spec.ts` | No debería emitir `clicked` cuando está cargando | ✅ |
| `ui-button.spec.ts` | Debería mostrar spinner cuando loading=true | ✅ |
| `ui-button.spec.ts` | Debería aplicar clase de variant danger | ✅ |
| `ui-card.spec.ts` | Debería crearse | ✅ |
| `ui-select.spec.ts` | Debería crearse | ✅ |
| `ui-table.spec.ts` | Debería crearse | ✅ |

### demo-app (2 archivos · 5 pruebas)
*Sin cambios — mismas 5 pruebas que en la versión anterior.*

| Archivo | Prueba | Resultado |
|---------|--------|-----------|
| `app.spec.ts` | Debería crear la app | ✅ |
| `app.spec.ts` | Debería renderizar el título "RICK AND MORTY" | ✅ |
| `api.spec.ts` | Debería crearse | ✅ |
| `api.spec.ts` | Debería obtener personajes al inicializar | ✅ |
| `api.spec.ts` | Debería establecer mensaje de error en fallo HTTP | ✅ |

**Total: 6 archivos · 14 pruebas · 100% pasan ✅**
