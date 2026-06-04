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

### Notas sobre las pruebas
- Framework: **Vitest** v4.1.8 (configurado en `tsconfig.spec.json` con `"types": ["vitest/globals"]`)
- Mocking HTTP: `HttpTestingController` de `@angular/common/http/testing`
- Los tests de `ui-button` validan: renderizado de label, emisión condicional de `clicked` (según disabled/loading), presencia de SVG spinner, y aplicación de clases según variant.
- Los tests de `api.service` validan: creación del servicio, fetching correcto del endpoint de personajes, y manejo de errores HTTP con mensaje al usuario.
- Se corrigieron imports en los spec files de la librería (los nombres de clase habían cambiado) y se eliminó `ui-lib.spec.ts` que referenciaba un componente eliminado.
   - **Modo npm (default)**: imports apuntan a `@jhotis12/ui-lib`, se resuelve desde `node_modules`. No requiere compilar la librería.
   - **Modo local**: descomentar el path alias `@jhotis12/ui-lib: ["./dist/ui-lib"]` en `tsconfig.json` para usar el build local. Requiere `ng build ui-lib` primero.
   - Las importaciones en el código siempre usan `from '@jhotis12/ui-lib'`; el toggle se hace exclusivamente en `tsconfig.json`.
