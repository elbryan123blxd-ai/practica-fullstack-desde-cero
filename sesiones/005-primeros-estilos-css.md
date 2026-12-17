# Sesión 005 — Primeros estilos CSS

**Estado al cierre — 2026-12-07:** completada con ayuda. HTML y CSS revisados; cambios visuales y teclado reportados. Continuó con clases combinadas, cascada de igual especificidad y modelo de caja. Padding/margin requirieron correcciones y pruebas guiadas; comprobar retención en sesión 006. Detalle en DIARIO.md.

## Objetivo observable

Enlazar una hoja de estilos al gestor, escribir una regla y explicar qué elementos cambia.

## Punto de partida

- Etapa: transición de HTML a CSS.
- Archivos: `proyectos/gestor-tareas/index.html` y `proyectos/gestor-tareas/styles.css` (lo creará el alumno).
- Requisito: formulario y validación practicados con ayuda.
- Tiempo disponible: preguntar antes de adaptar la práctica.

## 1. Recupera lo anterior

¿Qué diferencia hay entre head y header? ¿Qué contiene body y para qué sirve main? ¿Qué diferencia hay entre id y name en el campo del formulario?

Pedir intento; reforzar brevemente las confusiones sin resolver el siguiente reto por adelantado.

## 2. Entiende un concepto

CSS describe la presentación. Una regla tiene un selector (a qué elementos se aplica) y declaraciones entre llaves (qué propiedades cambia).

Ejemplo distinto del reto:

```css
h2 {
  color: darkblue;
}
```

h2 selecciona los encabezados de ese tipo; color cambia el color del texto. Dos puntos separan propiedad y valor; punto y coma termina la declaración.

Una hoja externa se conecta mediante link dentro de head. rel="stylesheet" indica que es una hoja de estilos y href indica su ruta. link no lleva cierre.

## 3. Escribe y prueba

1. Crea styles.css junto a index.html, sin modificar el contenido del gestor.
2. Intenta escribir en head un link con rel="stylesheet" y href="styles.css". Revisa primero este intento.
3. En styles.css escribe una regla para body con font-family: sans-serif y line-height: 1.5. Explicar que cambian la familia de letra y la altura de línea.
4. Guarda ambos archivos, recarga y describe qué cambió. Comprueba que el formulario sigue siendo utilizable con Tab.

Si no hay cambio, revisar guardado, href y nombre real del archivo antes de atribuirlo a otra causa.

## 4. Resuelve una variación

Escribe una regla que cambie solo el color del h1, sin cambiar los h2. Elige un color legible sobre blanco. Pedir intento antes de dar solución. Explica por qué no afectó a los otros encabezados.

## 5. Comprueba y explica

- [x] Hoja enlazada correctamente desde head (con correcciones guiadas).
- [x] Regla body válida revisada; resultado visual reportado.
- [x] Regla h1 revisada; cambio limitado al h1 reportado.
- [x] Identifica selector, propiedad y valor en la regla h1.
- [x] Recorrido de teclado conservado, reportado por el alumno.
- [x] Ayuda recibida y dudas registradas en DIARIO.md y MEMORIA.md.

## Cierre

Actualizar MEMORIA.md y DIARIO.md según evidencia real. Si comprende el enlace y las reglas, preparar después clases y modelo de caja. No completar la sesión por crear el archivo vacío.

**Siguiente acción:** sesión 006, recuperación de padding/margin y variación pequeña con clases.
