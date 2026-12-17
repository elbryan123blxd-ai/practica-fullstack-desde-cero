# Sesión 007 — Repaso de selectores y foco de teclado

**Estado al cierre — 2026-12-08:** objetivo de foco completado con ayuda. Continuación de Flexbox adaptable guiada; padding/gap y límites de media queries necesitan repaso. Evidencia en MEMORIA.md y DIARIO.md.

## Objetivo observable

Dar un estilo de foco visible al botón del formulario y distinguirlo del estado hover mediante teclado y ratón.

## Punto de partida

- Etapa: 2 — CSS, en práctica.
- Archivos: `proyectos/gestor-tareas/index.html` y `proyectos/gestor-tareas/styles.css`.
- Requisito: Flexbox y hover escritos con orientación; explicó los tres selectores al cierre.
- Tiempo: confirmar disponibilidad; no asumir la de la sesión anterior.

## 1. Recupera lo anterior

Pedir que explique `.entrada-tarea input` sin apuntes. Preguntar qué regla controla la separación entre campo/botón. Recuperar con dos casos si max-width:600px incluye 375px y 800px. Si se confunde, resolver con una prueba pequeña y no encadenar conceptos.

## 2. Entiende un concepto

El foco indica qué control recibe acciones del teclado. `:focus-visible` permite estilizarlo cuando el navegador considera necesario mostrar esa indicación, normalmente al navegar con teclado. `outline` dibuja un contorno sin reservar espacio como el borde; `outline-offset` lo separa del elemento.

Ejemplo distinto del reto:

```css
a:focus-visible {
    outline: 3px solid darkblue;
    outline-offset: 2px;
}
```

No quitar el foco existente para introducir el ejercicio. Mostrar el ejemplo solo después del primer intento o si necesita una pista.

## 3. Escribe y prueba

Pedir una regla de foco visible solo para el botón dentro de .entrada-tarea. El alumno elige color legible y escribe selector/declaraciones. Dar primero pregunta orientadora, luego pista y finalmente ejemplo si hace falta.

Guardar, recargar y recorrer campo/botón con Tab y Shift+Tab. Comparar con hover usando ratón fuera de emulación táctil. Indicar qué comprobó el tutor y qué reportó el alumno.

## 4. Resuelve una variación

Aplicar un foco visible también al campo, conservando el del botón y sin cambiar el HTML. Pedir explicación del selector y prueba de teclado. No dar regla completa antes del intento.

## 5. Comprueba y explica

- [x] Distingue contenedor/input; selector de foco del botón corregido con ayuda.
- [x] Escribe estilo de foco y reconoce activación por teclado; grosor de 4px revisado.
- [x] Tab/Shift+Tab reportados; foco de botón visible en captura.
- [x] Variación del campo y agrupación con ayuda documentada.
- [x] Identifica focus-visible frente a hover al llegar con Tab sin puntero encima.

## Cierre

Registrar evidencia en MEMORIA.md y DIARIO.md. Si aún hay confusión, mantener en práctica; preparar un reto independiente de selectores antes de introducir Grid o JavaScript. Un objetivo pequeño por sesión.

**Siguiente acción:** sesión 008: recuperación visual de padding y gap. Las dificultades de continuación no implican dominio autónomo del diseño adaptable.
