# Sesión 001 — Escribe tu primera página

**Estado inicial:** pendiente de tu práctica. **Duración sugerida:** 45–60 minutos.

**Cierre — 2026-12-07:** completada con ayuda en anidación. Código revisado, captura inicial y resultados posteriores reportados por el alumno. Respondió las cuatro preguntas correctamente y modificó un elemento de la segunda lista sin alterar los demás. La sección de compromiso requirió orientación; reforzar autonomía en la sesión 002. Detalle en `DIARIO.md`.

## Objetivo

Escribir una página HTML sencilla y explicar la diferencia entre el título de la pestaña, un encabezado, un párrafo y una lista.

## 1. Abre tu espacio — 5 minutos

1. Abre esta carpeta en VS Code.
2. Abre `ejercicios/001-mi-primera-pagina/index.html` en el editor.
3. Abre ese mismo archivo en un navegador: doble clic en el Explorador de archivos o el comando del README.

La página empieza sin contenido visible. Los comentarios del archivo te indican dónde trabajar.

Antes de continuar, identifica: ¿cuál ventana sirve para editar y cuál muestra el resultado?

## 2. Entiende lo mínimo — 10 minutos

HTML describe el contenido y su estructura. Muchas etiquetas tienen apertura y cierre:

```html
<p>Estoy practicando una habilidad nueva.</p>
```

`<p>` abre un párrafo, el texto es su contenido y `</p>` lo cierra. El navegador interpreta esas etiquetas para mostrar el texto.

En el archivo inicial:

- `<!doctype html>` indica que el documento usa HTML moderno.
- `<html lang="es">` contiene el documento y declara su idioma.
- `<head>` guarda información sobre la página; `<title>` define el título de la pestaña.
- `<meta charset="UTF-8">` permite representar caracteres como tildes y eñes.
- `<body>` contiene lo que verás en la página.
- `<!-- texto -->` es un comentario y no aparece como contenido visible.

Etiquetas que usarás hoy:

| Etiqueta | Para qué sirve |
| --- | --- |
| `h1` | Encabezado principal de la página |
| `h2` | Encabezado de una sección |
| `p` | Párrafo |
| `ul` | Lista sin orden numérico |
| `li` | Cada elemento dentro de una lista |
| `a` | Enlace; su atributo `href` indica el destino |

Ejemplo de enlace, con un destino distinto del reto:

```html
<a href="https://developer.mozilla.org/es/">Consultar documentación</a>
```

Escribe cada parte a mano en la práctica. Usa el ejemplo como referencia para entender su forma.

## 3. Construye tu página — 25 minutos

### Paso A — Tu primer cambio

Dentro de `<body>`, escribe:

1. Un `h1` con tu nombre y una frase que identifique tu página.
2. Un `p` explicando por qué quieres aprender full-stack.

Guarda con `Ctrl+S` y recarga el navegador con `Ctrl+R`.

**Comprueba:** debes ver un encabezado grande y tu párrafo debajo. Si ves las etiquetas escritas como texto, comparte cómo abriste o guardaste el archivo.

### Paso B — Cambia la pestaña

Cambia el texto que está dentro de `<title>` por uno elegido por ti. Guarda y recarga.

**Comprueba:** cambia la pestaña del navegador. El `h1` conserva su contenido hasta que lo edites por separado.

### Paso C — Organiza tus metas

Debajo del párrafo:

1. Añade un `h2` que presente tus metas.
2. Añade una lista `ul` con tres elementos `li`, uno por habilidad que quieras aprender.

Pista: los elementos `li` se escriben entre la apertura y el cierre de `ul`. Usa sangría para ver esa relación.

### Paso D — Añade un recurso

Añade un enlace a `https://jscamp.dev` con un texto que explique a dónde lleva. Guarda, recarga y comprueba que el enlace abre el destino. No necesitas registrarte para completar esta práctica.

## 4. Reto sin copiar — 10 minutos

Sin copiar los bloques anteriores, añade una segunda sección:

- Un `h2` con el texto «Mi compromiso de práctica».
- Un párrafo que diga cuánto tiempo realista puedes dedicar.
- Una nueva lista con dos acciones para estudiar activamente.

Después cambia solo el texto del primer `li` de esta nueva lista. Comprueba que el resto de la página se conserva.

## 5. Explica y comprueba — 5 minutos

Contesta con tus palabras:

1. ¿Qué diferencia hay entre `<title>` y `<h1>`?
2. ¿Por qué `li` va dentro de `ul`?
3. ¿Qué hace `href`?
4. Si editas algo y no aparece, ¿qué dos cosas comprobarías primero?

### Criterios para completar la sesión

- [ ] Título de pestaña y encabezado principal personalizados.
- [ ] Párrafo con tu objetivo.
- [ ] Lista de tres metas y enlace que funciona.
- [ ] Reto escrito por ti.
- [ ] Puedes explicar las cuatro preguntas.
- [ ] Resultado revisado con el tutor y anotado en el diario.

## Si te atascas

Comparte el fragmento de código, lo que esperabas ver y lo que realmente ves. Pide primero una pista. Si necesitas cerrar antes, registra el último paso terminado y deja la sesión en práctica.

**Primera acción ahora:** escribe el `h1` y el primer párrafo; después avisa al tutor para revisarlos.
