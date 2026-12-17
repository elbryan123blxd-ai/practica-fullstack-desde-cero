# Sesión 004 — Primer formulario de tareas

**Estado al pausar — 2026-12-07:** en práctica. Formulario con label, input y botón revisado en código; clic en label, escritura y Tab/Shift+Tab reportados por el alumno. Pendiente la variación de for/id y reforzar explicaciones propias. Duración total no registrada. Detalle en DIARIO.md.

**Actualización de cierre — 2026-12-07:** completada con ayuda. Variación for/id terminada con instrucciones explícitas; funcionamiento reportado. Continuó con submit, GET, name, required, minlength, pattern y ayuda visible dentro de form. Código final revisado y validaciones reportadas. Explicación propia de elementos y retención semántica siguen como repaso; ver entrada de continuación en DIARIO.md.

## Objetivo observable

Escribir un formulario HTML con una etiqueta asociada a un campo de texto y un botón; recorrerlo con el teclado y explicar su estructura.

## Punto de partida

- Etapa: 1 — HTML.
- Archivo: `proyectos/gestor-tareas/index.html`.
- Requisito demostrado: lista y párrafo colocados correctamente dentro de una sección. Reforzar funciones de header y main.
- Tiempo disponible: confirmar antes de adaptar la práctica.

## 1. Recupera lo anterior

¿Qué contiene todo lo visible? ¿Qué función tienen header y main? Identifica el h2 de la primera sección. Si hay confusión, explicar brevemente con el propio código antes de continuar.

## 2. Entiende un concepto

- form agrupa controles para introducir y enviar datos.
- label es el nombre visible de un campo.
- input permite introducir un valor; type="text" crea un campo de texto.
- id identifica un elemento en la página; el for de label debe coincidir con el id del campo al que describe.
- name identifica el dato al enviar el formulario.
- button crea un botón. Al principio usaremos type="button" para explorar los controles antes del envío.

Ejemplo mínimo con otro propósito:

```html
<label for="ciudad">Tu ciudad</label>
<input id="ciudad" name="ciudad" type="text">
```

Al pulsar la etiqueta, el foco debe pasar a su campo. input no lleva etiqueta de cierre. Un placeholder es una pista dentro del campo, no sustituye a label.

## 3. Escribe y prueba

Trabaja un paso por vez; el alumno escribe el código y el tutor revisa los intentos.

1. Dentro de la primera section, después del h2 y antes de ul, añade un form con su cierre. Conserva las tareas.
2. Dentro del form escribe un label con el texto «Nueva tarea» y un input de texto. Elige un id único para el campo y usa exactamente ese valor en for. Añade name al input.
3. Añade un button con type="button" y texto «Añadir tarea».
4. Guarda y recarga. Escribe una tarea y pulsa su label: comprueba que el cursor entra en el campo.
5. Recorre los controles con Tab y Shift+Tab. Describe dónde aparece el foco, la indicación de qué control recibe el teclado.

En esta primera práctica el botón todavía no añade tareas a la lista: esa acción requiere lógica que aprenderemos después.

## 4. Resuelve una variación

Sin copiar el ejemplo, cambia el id de tu campo y ajusta lo necesario para mantener la asociación del label. Comprueba pulsando la etiqueta y explica qué dos atributos deben coincidir. No dar la solución antes de su intento.

## 5. Comprueba y explica

- [x] Form dentro de la primera sección, lista original conservada (código revisado).
- [x] Label visible y asociado al input mediante for/id coincidentes; id único y name presente (código revisado; interacción reportada).
- [x] Campo de texto y botón con tipo explícito, ambos dentro del form (código revisado).
- [x] Clic en label y navegación de teclado reportados por el alumno: Tab al botón y Shift+Tab de vuelta al campo.
- [ ] Explica para qué sirven form, label e input y por qué el botón aún no modifica la lista.
- [x] Variación realizada con ayuda explícita y asociación conservada (código revisado y clic reportado).
- [ ] Distingue body, header y main en su documento, con ayuda registrada si hace falta.

## Cierre

Actualizar MEMORIA.md y DIARIO.md con evidencia, ayuda y dudas reales. Si comprende la asociación y maneja los controles, preparar después un repaso pequeño de envío, type="submit" y validación HTML. No dar por completada por leer o crear etiquetas vacías.

**Siguiente paso:** sesión 005, recuperación breve de HTML y primeros estilos CSS. Los criterios de explicación aún sin marcar son repasos pendientes, no evidencia de autonomía.
