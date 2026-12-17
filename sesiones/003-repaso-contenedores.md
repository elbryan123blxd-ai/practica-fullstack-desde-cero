# Sesión 003 — Repaso de contenedores HTML

**Estado al cierre — 2026-12-07:** completado con refuerzo semántico pendiente. Lista y nota bien colocadas, sin correcciones posteriores de ubicación; la nota se pidió explícitamente después de la lista. Nota sin punto reportada por el alumno. Las funciones de main/header requirieron nueva explicación; contenedor directo frente a ancestro y retención de title/h1 siguen pendientes de comprobación. Evidencia en DIARIO.md.

## Objetivo observable

Localizar aperturas y cierres, distinguir las funciones de los contenedores y modificar una sección sin sacar contenido de su lugar.

## Punto de partida

- Etapa: 1 — HTML.
- Archivo: `proyectos/gestor-tareas/index.html`.
- Sesión anterior: estructura terminada con ayuda; falta comprobar autonomía.
- Tiempo disponible: preguntar al comenzar y adaptar el repaso.

## 1. Recupera lo anterior

Sin editar ni consultar las respuestas anteriores:

1. Localiza la apertura y el cierre de main. ¿Qué dos secciones quedan entre ambas?
2. ¿Qué etiqueta contiene directamente a cada li? ¿Y a cada section?
3. ¿Qué cambia title y qué cambia h1?

Pedir primero un intento; si hay dificultad, dar una pregunta orientadora antes de una pista o ejemplo.

## 2. Entiende un concepto

Un contenedor directo envuelve un elemento sin otro contenedor intermedio. Un ancestro lo contiene a través de otros elementos.

Ejemplo distinto del gestor:

```html
<section>
  <ul>
    <li>Leer un cuento</li>
  </ul>
</section>
```

ul contiene directamente a li; section también lo contiene, pero a través de ul. La sangría ayuda a leer esos niveles; no sustituye las etiquetas de apertura y cierre.

Repasar si hace falta: head guarda información del documento; body contiene el contenido visible; header presenta la página; main contiene su contenido principal; footer aporta información de cierre.

## 3. Escribe y prueba

En la segunda sección del gestor, añade una lista de dos pasos para usarlo. Decide tú dónde abrir y cerrar las etiquetas. Conserva el encabezado y el párrafo existentes, la primera sección y el footer.

Guarda, recarga y describe el resultado. Revisar tanto la apariencia como la estructura escrita por el alumno.

## 4. Resuelve una variación

Añade dentro de esa misma sección una nota en un párrafo que no forme parte de la lista. No indicar la ubicación exacta antes de su intento. Pide que señale qué cierre separa la lista de la nota.

## 5. Comprueba y explica

- [ ] Distingue contenedor directo y ancestro con su propio código.
- [ ] Explica head, header, body y main sin confundir sus funciones.
- [ ] Identifica title para la pestaña y h1 para el encabezado.
- [ ] Lista nueva bien anidada con li; nota fuera de ul y dentro de la sección.
- [ ] Conserva las dos secciones dentro de main y footer fuera de main.
- [ ] Resultado del navegador comprobado o reportado, indicando la fuente.
- [ ] Variación realizada sin instrucciones exactas de ubicación, o ayuda registrada si fue necesaria.

## Cierre

Actualizar MEMORIA.md y DIARIO.md con evidencias y ayuda real. Si resuelve la variación y explica la estructura, preparar una práctica pequeña de form, label, input y button. Si necesita instrucciones de ubicación, continuar el repaso con un reto más pequeño.

**Primera acción:** localiza main y su cierre, e identifica qué secciones contiene, sin modificar el archivo.
