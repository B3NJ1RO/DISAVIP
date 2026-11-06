# Auditoría UX de app-notas

**Proyecto:** Laboratorio 11 — Fundamentos de UX/UI  
**Alumno:** Joel Benjamin Romero Ramirez  
**Repositorio:** <https://github.com/B3NJ1RO/DISAVIP>  
**Página publicada:** <https://B3NJ1RO.github.io/DISAVIP/lab11_taller-ux/>  
**Fecha:** 05/11/2026

## 1. Alcance y método

La aplicación `app-notas` no estaba versionada en el repositorio del Laboratorio 05: esa entrega fue de Markdown. Para poder comparar el antes y el después se reconstruyó una versión base de app-notas con los problemas habituales de una interfaz que «funciona» pero no se pensó desde quien la usa.

La auditoría se hizo con las cinco heurísticas de Nielsen trabajadas en clase. Después del diagnóstico se rediseñó la pantalla aplicando las leyes de Fitts, Hick y Miller, principios visuales y criterios de accesibilidad. Finalmente se verificó el resultado con la prueba de teclado y con Lighthouse.

En la versión original se podía escribir una nota, agregarla, eliminarla y borrar todas. El problema no era que faltara código: era que la interfaz no avisaba, no prevenía errores, no dejaba deshacer y no se podía usar bien con teclado.

## 2. Auditoría con las cinco heurísticas

| Heurística | Problema en la versión original | Gravedad | Solución aplicada |
|---|---|---|---|
| Visibilidad del estado | Al pulsar `ok` o `BORRAR TODO` no aparecía ningún mensaje. La persona no sabía si la nota se guardó, se eliminó o si la acción falló. | Alta | Mensajes visibles después de cada acción: «Nota agregada», «Nota eliminada», «Todas las notas fueron eliminadas» y sus confirmaciones. Se añadió un resumen con la cantidad de notas y un contador de caracteres. |
| Coincidencia con el mundo real | Los botones decían `ok`, `X` y `BORRAR TODO`. El texto «presiona ok» no explicaba qué acción se iba a ejecutar y `X` no describía que eliminaba una nota. | Media | Se usó lenguaje directo: «Agregar nota», «Eliminar» y «Borrar todas las notas». El texto de ayuda explica qué hace el formulario y qué ocurre con las notas. |
| Control y libertad | Una nota se eliminaba de inmediato, sin confirmación. `BORRAR TODO` vaciaba toda la lista sin preguntar y sin forma de recuperar los datos. | Alta | Cada eliminación muestra un botón **Deshacer** durante 8 segundos. «Borrar todas las notas» pide confirmación y también permite deshacer. Si se cancela, la interfaz avisa que las notas siguen ahí. |
| Prevención de errores | Se podía agregar una nota vacía o con solo espacios. La página no impedía la acción ni explicaba qué faltaba. | Alta | El botón «Agregar nota» permanece deshabilitado mientras el campo esté vacío o solo tenga espacios. Además, el formulario valida el texto antes de guardar y limita la nota a 280 caracteres. |
| Reconocer, no recordar | El único texto del campo era un `placeholder` que desaparecía al escribir. No había etiqueta visible ni ayuda permanente. | Alta | Se añadió un `label` visible, un texto de ayuda y un contador de caracteres. La persona no tiene que recordar qué escribe ni cuánto espacio le queda. |

Como complemento a las cinco heurísticas, se revisaron dos criterios más:

| Criterio | Problema en la versión original | Solución aplicada |
|---|---|---|
| Accesibilidad | La imagen no tenía `alt`, los campos no tenían `label`, el foco estaba oculto con `outline: none`, el texto gris no alcanzaba 4.5:1 y los botones medían menos de 44 px. | Imagen con `alt`, etiqueta asociada al campo, foco visible de 3 px, contraste AA y botones de al menos 44 px. También se añadió un enlace para saltar al contenido y mensajes con `role="status"`. |
| Principios visuales | Todo el texto era pequeño, gris y centrado. No había un `h1`, los botones no se distinguían entre sí y los elementos estaban amontonados. | Un solo `h1`, jerarquía con `h2` y `h3`, variables de color, tipografía de 16 px, espaciado en múltiplos de 8 px y una acción principal claramente destacada. |

## 3. Aplicación de las leyes de usabilidad

| Ley | Cambio concreto en el rediseño | Justificación |
|---|---|---|
| Fitts | El botón «Agregar nota» ocupa todo el ancho disponible y mide 52 px de alto. Los botones «Eliminar» miden al menos 44 px y la acción de borrar todo está separada del flujo principal. | Cuanto más grande y cercano es un objetivo, más rápido y fácil resulta pulsarlo. Esto ayuda tanto con mouse como con el dedo en el celular y reduce los errores al tocar acciones destructivas. |
| Hick | La versión original mostraba `ok`, una `X` por nota y `BORRAR TODO` con la misma importancia. El rediseño deja una sola acción principal visible («Agregar nota») y esconde la acción destructiva dentro de «Más acciones». Las acciones de eliminar aparecen solo en el contexto de cada nota. | Cuantas más opciones compiten al mismo tiempo, más tarda la persona en decidir. Reducir y agrupar las opciones hace que la acción principal sea evidente. |
| Miller | Las notas se agrupan por fecha («Hoy», «Ayer» y fechas anteriores) y se muestran como máximo 7 notas recientes. Si hay más, aparece el botón «Ver todas las notas». | La memoria de trabajo maneja pocos elementos a la vez. Agrupar y limitar la cantidad visible reduce la carga cognitiva y permite entender la lista por bloques. |

## 4. Antes y después

### Versión original

![Versión original de app-notas: texto gris, botones diminutos y sin etiquetas](capturas/antes-app.png)

### Versión rediseñada

![Versión rediseñada de app-notas con tarjetas, jerarquía y mensajes de estado](capturas/despues-app.png)

![Vista móvil de la app-notas rediseñada](capturas/despues-movil.png)

## 5. Resultados de Lighthouse

| Versión | Accesibilidad |
|---|---|
| Antes | 72 / 100 |
| Después | 100 / 100 |

![Informe de Lighthouse de la versión original](capturas/lighthouse-antes.png)

![Informe de Lighthouse de la versión rediseñada](capturas/lighthouse-despues.png)

## 6. Verificación de accesibilidad

- [x] Cada campo tiene un `label` asociado mediante `for` e `id`.
- [x] La imagen tiene un texto alternativo descriptivo.
- [x] El foco es visible con `:focus-visible` y un contorno de 3 px.
- [x] El texto normal cumple un contraste mínimo de 4.5:1.
- [x] Los botones y campos tienen una altura mínima de 44 px.
- [x] La página se puede recorrer y usar solo con teclado.
- [x] Los mensajes se anuncian mediante `role="status"` y `aria-live="polite"`.
- [x] El idioma de la página está declarado con `lang="es"`.
- [x] Se ofrece un enlace «Saltar al contenido».

Prueba manual: se recorrió la página con `Tab`, `Shift + Tab`, `Enter` y las flechas. El foco siempre fue visible y se pudo agregar, eliminar, deshacer y borrar notas sin usar el mouse.

## 7. Cómo ejecutar el proyecto

La versión rediseñada está en `index.html`, en la raíz de `lab11_taller-ux`. La versión original se conserva en `antes/` para comparar el antes y el después.

1. Abrir `lab11_taller-ux/index.html` con Live Server o con un servidor local.
2. Escribir una nota y pulsar «Agregar nota».
3. Probar a eliminar una nota y usar «Deshacer».
4. Probar «Más acciones › Borrar todas las notas».
5. Recorrer la página con el teclado.

Las notas se guardan en `localStorage` con la clave `notas-lab11`.

## 8. Enlaces

- Repositorio: <https://github.com/B3NJ1RO/DISAVIP>
- Página publicada: <https://B3NJ1RO.github.io/DISAVIP/lab11_taller-ux/>
- Esta auditoría: <https://github.com/B3NJ1RO/DISAVIP/blob/main/lab11_taller-ux/docs/AUDITORIA-UX.md>
