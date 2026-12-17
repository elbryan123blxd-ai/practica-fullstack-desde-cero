# Sesión 006 — Repaso de caja y clases

**Estado al cierre — 2026-12-07:** práctica guiada completada. Incluyó continuación de ancho/centrado, media queries, Flexbox y hover. Código final revisado; comportamiento reportado. Autonomía con selectores y min/max necesita repaso en sesión 007; duración real no medida.

## Objetivo observable

Modificar solo el espacio interior de la segunda sección sin alterar la separación exterior ni el espacio interior de la primera, y explicar qué regla lo consigue.

## Punto de partida

- Etapa: 2 — CSS.
- Archivos: `proyectos/gestor-tareas/index.html` y `proyectos/gestor-tareas/styles.css`.
- Requisito demostrado: selectores y partes de una regla; clases y cascada probadas con orientación.
- Dificultad a recuperar: padding dentro del borde; margin fuera.
- Tiempo disponible: preguntar al comenzar.

## 1. Recupera lo anterior

Sin consultar respuestas anteriores:

1. ¿Qué propiedad separa el contenido del borde de su caja?
2. ¿Qué propiedad actual separa tus dos secciones?
3. ¿Por qué .instrucciones cambia el fondo de la segunda sección pero no el de la primera?

Pedir intento antes de dar pistas. No convertir el repaso en una sucesión larga de preguntas si puede comprobarlo con una prueba breve.

## 2. Entiende un concepto

Orden de dentro hacia fuera: contenido, padding, borde, margin. El fondo se pinta también en el padding, pero no en el margin.

Ejemplo distinto del reto:

```css
.aviso {
  padding: 8px;
  border: 1px solid black;
  margin-bottom: 20px;
}
```

Si dos reglas de clase coinciden y declaran la misma propiedad con igual especificidad, gana la que aparece después en este CSS sencillo. El orden de palabras dentro de class no decide la cascada.

## 3. Escribe y prueba

Reto: da a la segunda sección 20px de espacio interior. Conserva el espacio interior de la primera y la separación exterior entre ambas. Usa las clases existentes; no indiques selector ni declaración resueltos antes del intento.

Guarda y recarga. Describe qué cambió y qué se conservó. Revisa CSS y HTML para distinguir código observado de apariencia reportada.

## 4. Resuelve una variación

Sin cambiar el HTML ni los colores, haz temporalmente que ambas secciones compartan fondo usando solo el orden de las reglas. Explica el resultado y restaura después los colores distintos. No introducir !important.

## 5. Comprueba y explica

- [ ] Distingue padding y margin con su código, sin respuesta previa del tutor.
- [x] Modifica solo el espacio interior de la segunda sección (tras indicar padding y corregir el selector).
- [ ] Explica selector, propiedad y valor de su cambio.
- [x] Predice fondo al invertir reglas y reporta restauración; predicción de padding proporcionada por tutor.
- [ ] Conserva formulario, teclado y estructura; ejecución comprobada o reportada con fuente indicada.
- [x] Registra ayuda y variación asistida en DIARIO.md.

Los criterios sin marcar quedan como repaso: no se verificó explicación independiente completa ni recorrido de teclado tras los últimos cambios. La estructura HTML se conservó en el código revisado.

## Cierre

Actualizar MEMORIA.md y DIARIO.md con evidencia. Si comprende la caja y las clases, preparar ancho máximo y adaptación a ventana estrecha; si sigue confundiendo espacios, hacer una prueba más pequeña antes de introducir diseño nuevo.

**Siguiente acción:** sesión 007, recuperar selectores y condiciones de ancho; practicar foco de teclado. Ver cierre completo en MEMORIA.md y DIARIO.md.
