# Sesión 010 — JavaScript desde un archivo

**Estado:** completado con ayuda el 2026-12-11. Preparada al cerrar el 2026-12-10. El alumno creó scripts.js (plural); corrigió ruta y ubicación de script con instrucciones explícitas. Código revisado y ejecución reportada. Continuación guiada de condicionales/validación registrada en DIARIO.md; no equivale a dominio de toda la etapa.

## Objetivo observable

Escribir y ejecutar desde un archivo conectado al gestor un pequeño contador y un mensaje en consola, explicando qué persiste en el archivo y qué se reinicia al recargar.

## Punto de partida

- Etapa: 3 — JavaScript en práctica.
- Requisito demostrado: reto de consola con const, let, Number, incremento y concatenación; evidencia transcrita por el alumno.
- Archivos de trabajo: `proyectos/gestor-tareas/index.html` y un nuevo `script.js` que creará el alumno. No existe aún un script conectado en HTML al preparar esta guía.
- Tiempo disponible: preguntar; bloques ajustables, no duración prometida.
- Repaso pendiente: declarar variables con const/let; nombres exactos y espacios en mensajes. CSS se recuperará en pequeñas variaciones posteriores.

## 1. Recupera lo anterior

Pedir una variación breve de texto numérico convertido en contador y actualizado, sin dar código resuelto. Preguntar qué variable requiere let y por qué. Si falla, pista sobre declaración/conversión antes de ejemplo.

## 2. Entiende un concepto

Archivo de código: instrucciones guardadas que se ejecutan cuando la página lo carga. Consola: herramienta donde observar resultados y probar instrucciones. Introducir script src y console.log solo tras el intento de explicar cómo conservar el trabajo de consola.

Ejemplo mínimo distinto del reto, si necesita ayuda:

```js
const saludo = "Hola";
console.log(saludo);
```

No incorporar eventos, selección de elementos ni cambios de la lista todavía.

## 3. Escribe y prueba

El alumno crea script.js, enlaza el archivo al final de body con orientación gradual y escribe un contador de tareas y un resumen usando las herramientas practicadas. Pedir primero su intento, no generar el archivo por él.

Guardar, recargar la página y observar el mensaje en consola. Ante fallo, pedir resultado esperado, real y error exacto; revisar ruta y sintaxis por separado.

## 4. Resuelve una variación

Pedir cambiar el valor inicial y añadir una actualización antes del resumen. Debe predecir resultado y ejecutar sin copiar una solución completa. Preguntar qué sucederá con el contador al recargar; comprobarlo.

## 5. Comprueba y explica

- [x] Archivo scripts.js conectado; HTML/JS revisados y ejecución reportada.
- [x] Declara variables tras repaso inicial; const final coherente con ausencia de reasignación.
- [x] Usa el contador al construir el mensaje, sin incrustar resultado numérico.
- [x] Cambia valor inicial e incremento y explica predicción/orden de ejecución.
- [x] Explica reinicio del contador al recargar; no se ha implementado persistencia.

## Cierre

Registrar revisión de archivos y resultados reportados o comprobados por separado. Mantener en práctica si solo se ha creado/enlazado el archivo. Preparar un siguiente objetivo pequeño según evidencia, antes de ampliar a funciones o DOM.

**Primera acción:** preguntar tiempo disponible y recuperar declaración/conversión/actualización con un intento breve.
