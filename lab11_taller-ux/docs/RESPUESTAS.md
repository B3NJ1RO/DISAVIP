# Respuestas del Laboratorio 11

## a) Diferencia entre UX y UI

UX es la experiencia completa de usar el producto: si la persona entiende qué hacer, si recibe respuesta, si puede corregir un error y si logra su objetivo. UI es la parte visible y tangible: colores, tipografía, espaciado, botones y componentes.

En este laboratorio, un cambio de **UX** fue agregar mensajes después de cada acción, confirmar antes de borrar todas las notas y permitir deshacer una eliminación. Un cambio de **UI** fue usar variables de color, una jerarquía clara con un solo `h1`, botones de 44 px y un botón principal grande y azul. Ambos se complementan: la UX define el flujo y la UI hace que ese flujo sea claro y atractivo.

## b) Por qué un placeholder no reemplaza a un label

Porque el `placeholder` desaparece en cuanto la persona empieza a escribir y no queda una referencia visible de qué dato va en el campo. Además, suele tener bajo contraste y no siempre se anuncia como etiqueta a los lectores de pantalla. Se incumple la heurística **Reconocer, no recordar**, porque obliga a memorizar el propósito del campo.

En accesibilidad provoca que una persona con lector de pantalla no sepa qué debe ingresar, y que quien tiene dificultades de memoria o atención pierda el contexto. La solución es un `label` visible asociado con `for` e `id`, y usar el `placeholder` solo como ejemplo adicional.

## c) Leyes de Fitts, Hick y Miller

- **Fitts:** el botón «Agregar nota» es grande, ocupa todo el ancho y está cerca del campo, por lo que es rápido de pulsar. Los botones «Eliminar» también tienen un área táctil de al menos 44 px.
- **Hick:** se redujo la cantidad de acciones visibles a una principal y se agrupó la acción destructiva en «Más acciones», para que la persona no tenga que elegir entre muchas opciones al mismo tiempo.
- **Miller:** las notas se agrupan por fecha y se muestran como máximo 7 a la vez, con la opción «Ver todas las notas», para no saturar la memoria y la vista.

## d) Por qué es mala idea usar `outline: none`

Porque elimina la única señal visual que indica qué elemento tiene el foco cuando se navega con teclado. Las personas que no usan mouse, especialmente quienes tienen discapacidad motriz, visual o cognitiva, pueden perderse y no saber dónde están. Se reemplazó por `:focus-visible` con un contorno de 3 px y buen contraste, de modo que el foco sigue siendo visible sin afectar el diseño con mouse.
