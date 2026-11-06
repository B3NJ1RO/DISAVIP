# Observaciones

1. La aplicación `app-notas` del Laboratorio 05 no estaba en el repositorio porque esa entrega fue de Markdown. Por eso se reconstruyó una versión base con problemas típicos de usabilidad y se conservó en `antes/` para poder comparar el antes y el después.
2. La interfaz original sí funcionaba: agregaba, eliminaba y borraba notas. Los problemas no aparecían en la consola, sino en la experiencia: no había mensajes, no se prevenían errores y no se podía deshacer.
3. La auditoría se hizo antes de tocar el diseño. Eso permitió priorizar los cambios por gravedad y evitar arreglos visuales al azar.
4. Lighthouse se ejecutó en un navegador Chromium sin interfaz gráfica y con un servidor local. El puntaje automático es una referencia: la prueba de teclado y la revisión manual siguen siendo necesarias.
5. Las notas se guardan en `localStorage`, por lo que quedan asociadas al navegador y al dispositivo. No se sincronizan entre equipos porque el laboratorio no incluye backend.
6. GitHub Pages publica el laboratorio desde la raíz del repositorio general `DISAVIP`; la página queda en la ruta `lab11_taller-ux/`.

# Conclusiones

1. La auditoría confirmó que una interfaz puede «funcionar» y aun así ser difícil de usar. Las heurísticas de Nielsen ayudaron a convertir quejas generales en problemas concretos y comprobables.
2. Empezar por la auditoría fue la decisión más útil: permitió justificar cada cambio con un problema real y no solo con una preferencia estética.
3. Las leyes de Fitts, Hick y Miller se aplicaron en decisiones concretas: botones grandes, menos acciones visibles y listas agrupadas con un máximo de 7 notas.
4. La accesibilidad no se resolvió solo al final: los `label`, el `alt`, el foco visible, el contraste y las áreas táctiles se incorporaron al diseño y después se verificaron con Lighthouse y con el teclado.
5. El resultado es una app-notas más clara, segura y fácil de usar: avisa lo que ocurre, impide notas vacías, permite deshacer y se adapta al celular.
6. Como opinión crítica, el rediseño mejora mucho la experiencia, pero sigue siendo una práctica académica. Para un producto real faltarían pruebas con usuarios, sincronización de datos, edición de notas y pruebas automatizadas de interfaz.
