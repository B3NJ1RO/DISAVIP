# Laboratorio 11 — Fundamentos de UX/UI

**Alumno:** Joel Benjamin Romero Ramirez  
**Curso:** Diseño de Interfaces de Programación Avanzado  
**Grupo:** C

## Contenido

| Ruta | Descripción |
|---|---|
| `guiado/` | Formulario de inscripción rediseñado de la práctica guiada. |
| `guiado/antes/` | Formulario original con los problemas del Ejercicio 1. |
| `antes/` | Versión original de `app-notas`, usada como punto de comparación. |
| `index.html` | `app-notas` rediseñada con criterios de UX/UI y accesibilidad. |
| `docs/AUDITORIA-UX.md` | Auditoría con las cinco heurísticas y las leyes de Fitts, Hick y Miller. |
| `docs/RESPUESTAS.md` | Respuestas a las preguntas a), b), c) y d). |
| `docs/capturas/` | Capturas del antes, el después y los informes de Lighthouse. |

## Resultados de Lighthouse

| Versión | Accesibilidad |
|---|---|
| `app-notas` original | 72 / 100 |
| `app-notas` rediseñada | 100 / 100 |
| Formulario guiado | 100 / 100 |

## Página publicada

<https://B3NJ1RO.github.io/DISAVIP/lab11_taller-ux/>

## Práctica guiada

El formulario guiado está en `guiado/index.html` y la versión original en `guiado/antes/index.html`.

Cambios principales:

- Etiquetas `label` visibles y asociadas a cada campo.
- Bloques numerados con `fieldset` y `legend`.
- Talleres agrupados por categoría con `optgroup`.
- Mensajes de estado, validación y confirmación antes de limpiar.
- Variables CSS en `:root`, foco visible y botones de 44 px.

## Tarea individual

La versión original de `app-notas` está en `antes/` y la versión rediseñada en `index.html`.

Cambios principales:

- Mensajes visibles después de cada acción.
- Prevención de notas vacías.
- Confirmación y opción de deshacer al eliminar.
- Ley de Fitts: botón principal grande y acciones destructivas separadas.
- Ley de Hick: menos acciones visibles y acciones secundarias agrupadas.
- Ley de Miller: notas agrupadas por fecha y máximo 7 visibles.
- Accesibilidad: `label`, `alt`, foco visible, contraste AA y botones de al menos 44 px.

## Cómo ejecutar

Abrir `index.html` o `guiado/index.html` con Live Server, o usar cualquier servidor local:

```bash
python3 -m http.server 8000
```

Luego visitar `http://127.0.0.1:8000/lab11_taller-ux/`.

## Repositorio

<https://github.com/B3NJ1RO/DISAVIP>
