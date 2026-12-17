# Sesión 002 — Estructura del gestor de tareas

**Estado al cierre — 2026-12-07:** práctica guiada completada; necesita repaso de anidación y semántica. Archivo final revisado; visualización inicial en captura y cambios posteriores reportados por el alumno. La segunda sección se terminó con ayuda; no acredita variación autónoma. Seguimiento en DIARIO.md y sesión 003.

## Objetivo observable

Organizar una página inicial del gestor de tareas con header, main, section y footer, explicando qué contenido va dentro de cada elemento.

## Punto de partida

- Etapa: 1 — HTML: contenido y estructura.
- Requisito demostrado: encabezados, párrafos, listas y enlaces; anidación corregida con ayuda.
- Archivo de trabajo que creará el alumno: `proyectos/gestor-tareas/index.html`.
- Tiempo disponible: confirmar al comenzar. Puede hacerse por pasos.

## 1. Recupera lo anterior — 5 minutos

Sin mirar apuntes: ¿qué diferencia hay entre ul y li? ¿Dónde termina una lista? Explica también dónde pondrías un párrafo que no pertenece a ella.

## 2. Entiende un concepto — 10 minutos

HTML semántico usa etiquetas que describen la función del contenido:

- header: introducción o cabecera; aquí presentará el gestor.
- main: contenido principal de la página; usaremos uno.
- section: sección temática, normalmente identificada con un encabezado.
- footer: pie con información de cierre.

Estas etiquetas organizan el significado; por sí solas no crean un diseño con colores o columnas.

Ejemplo mínimo distinto del proyecto:

```html
<section>
  <h2>Libros pendientes</h2>
  <p>Estas son mis próximas lecturas.</p>
</section>
```

El encabezado y el párrafo están dentro de section. El cierre indica dónde termina esa sección.

## 3. Escribe y prueba — 25 minutos

### Paso A — Crear y abrir el archivo

1. Crea la carpeta `gestor-tareas` dentro de `proyectos` y el archivo `index.html` dentro de ella.
2. Escribe la estructura básica del documento. Puedes consultar tu primera página para recordar doctype, html, head, metadatos, title y body.
3. Dentro de body, añade un header con un h1 que nombre tu gestor y un párrafo que explique para qué servirá.
4. Guarda y abre el archivo en el navegador. Comprueba el título de la pestaña y el encabezado visible.

Comparte este primer intento antes de continuar si tienes dudas.

### Paso B — Contenido principal

1. Después del cierre de header, añade main.
2. Dentro de main, añade una section con h2 «Mis tareas».
3. Dentro de esa sección, escribe una ul con tres tareas de ejemplo, cada una dentro de su li.
4. Guarda, recarga y comprueba que aparecen el encabezado de sección y las tres tareas.

Antes de escribir cada cierre, di qué elemento estás terminando. Usa sangría para reconocer qué queda dentro de qué.

### Paso C — Pie de página

Después del cierre de main y antes de cerrar body, añade footer con un párrafo breve sobre tu proyecto de práctica. Guarda y recarga.

## 4. Resuelve una variación — 10 minutos

Sin copiar la primera sección, añade otra section dentro de main, después de la sección de tareas. Incluye un h2 y un párrafo sobre cómo usarás el gestor. Comprueba que footer sigue fuera de main y que no cambiaste la lista de tareas.

## 5. Comprueba y explica — 5 minutos

- [ ] Archivo escrito por el alumno y resultado en navegador comprobado o reportado.
- [ ] header, main y footer bien cerrados y colocados dentro de body.
- [ ] Dos section dentro de main, cada una con su encabezado.
- [ ] ul con tres li y sin contenido ajeno directamente dentro de la lista.
- [ ] Explica para qué sirve main y qué diferencia hay entre head y header.
- [ ] Explica por qué footer queda fuera de main en esta página.
- [ ] Realiza la variación y describe cómo comprobó la anidación.

## Cierre

Registrar evidencia, ayuda recibida, dificultades y próximo paso en DIARIO.md; actualizar MEMORIA.md. No marcar completada por crear el archivo o leer la guía. Formularios y botones quedarán para una práctica posterior según el resultado.

**Primera acción:** explica la diferencia entre ul y li y crea el archivo con la cabecera del gestor (paso A).
