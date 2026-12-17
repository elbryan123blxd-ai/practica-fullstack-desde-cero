# Sesión 012 — Repaso del flujo y protección del bucle

**Estado:** en práctica, adaptada el 2026-12-11 tras comunicación de experiencia previa. Se realizó diagnóstico/repaso de arrays y objetos; el objetivo original sobre protección sigue pendiente. No cuenta como nueva sesión completada.

## Estado actualizado — 2026-12-14

El filtrado previsto debajo ya fue practicado. También crear/añadir/completar/eliminar, búsqueda por id, for/for...of y find/filter/map. Reto filter → map correcto tras una corrección de conexión; archivo final revisado, salida ["almorzar"] reportada. Detalle de ayudas en DIARIO.md. Diez sesiones completadas se mantienen.

**Esta guía sigue en práctica por su objetivo original Cancelar/cero y consolidación pendiente.** El código antiguo de prompt ya no está en scripts.js tras reinicio solicitado por el alumno; recuperar con un ejemplo breve separado cuando corresponda, sin restaurarlo ni reemplazar el intento actual.

**Próxima acción activa:** guía [013 — Primer cambio con DOM](013-primer-cambio-dom.md), pendiente. Introducción compatible con repasar fundamentos; no declarar etapa 3 completada. Pendientes de cierre: variación integrada con datos nuevos y menos pistas, explicar parámetros/alcance/retorno/mutación y comprobar casos incorrectos. Funciones flecha solo presentadas.

## Reanudación histórica — cierre del 2026-12-13

Esta sección sustituye los puntos de reanudación antiguos; se conservan debajo como historial. contarPendientes, coincideTitulo y buscarTarea completas con ayuda; revisión estática y resultados reportados, sin ejecución del asistente. Objetivo original Cancelar/cero pendiente, por lo que la guía sigue en práctica.

### Objetivo observable siguiente

Obtener un array con tareas pendientes, distinguiendo filtrar de contar. No implementar la función por el alumno.

### Punto de partida

- Archivo: proyectos/gestor-tareas/scripts.js, última lectura 190 líneas.
- Requisito practicado: recorrido, estaPendiente, retorno de conteo/objeto/null; autonomía por consolidar.
- Disponibilidad: preguntar al retomar; duración previa no medida.

### 1. Recupera lo anterior

Pedir explicar por qué return puede estar dentro del while al buscar pero va después al contar. No repetir guía de cierres como si funciones siguieran incompletas. Recuperar Cancelar/cero en un repaso breve pendiente.

### 2. Entiende un concepto

Pregunta pendiente: tres tareas y dos pendientes, ¿filtrar devuelve 2 o array con dos objetos? Explicar diferencia de salida y presentar push con ejemplo distinto solo tras intento/pista.

### 3. Escribe y prueba

Pedir estructura pequeña para filtrar pendientes y array local de resultados. Alumno añade recorrido, selección mediante estaPendiente, acumulación y retorno final progresivamente. Revisar avance y límites antes de ejecutar. Comparar predicción/salida con lista mixta y vacía.

### 4. Resuelve una variación

Si entiende el primer filtro, pedir datos nuevos o lista con todas completadas; comprobar contenido del array, no solo su longitud. No introducir otro método hasta poder explicar el recorrido.

### 5. Comprueba y explica

- [ ] Distingue contar, buscar y filtrar por su valor devuelto.
- [ ] Construye una variación con menos pistas y explica índice/array local/return.
- [ ] Compara predicción con salida, indicando si ejecución reportada o comprobada.

### Cierre

Actualizar memoria/diario según evidencia y ayuda. Mantener guía en práctica mientras falten criterios originales; no contar una sesión por función ni generar muchas guías anticipadas.

## Adaptación y punto de reanudación — 2026-12-11

- Alumno reporta HTML/CSS/JS/TypeScript/Docker/GitHub Actions/MySQL previos, React/Node.js nuevos; comprobar con retos y reforzar lagunas concretas.
- Código revisado: objeto individual válido tras guía, arrays de textos y while por índices con ayuda. Predicciones de cuarto elemento, array vacío y contador final correctas al cierre. Array de objetos no conseguido aún; acceso a propiedad quedó sin responder.
- Primera acción adaptada: preguntar disponibilidad y pedir cómo mostrar el título de lista_insana, sin dar solución antes de intento.
- Revisar línea 60: última versión perdió paréntesis en indice + 1. Pedir resultado esperado/real y explicar agrupación tras intento. No reemplazar archivo del alumno.
- Recuperar índice/elemento/length con caso pequeño y luego una variación independiente. Si cuesta, mantener repaso; no avanzar a varias técnicas a la vez.
- El repaso de Cancelar/cero y guardia que sigue debajo permanece pendiente. Evidencia y ayuda de arrays en DIARIO.md; no marcar los criterios originales sin comprobarlos.

## Objetivo observable

### Reanudación prioritaria — cierre del 2026-12-12

**Estado: en práctica.** Se avanzó a objetos/arrays y funciones; contador externo revisado correcto con casos 1/0/2 reportados. Extracción a función aún incompleta, sin ejecución comprobada por asistente. El objetivo original de flujo protector sigue pendiente.

1. Preguntar disponibilidad y cambios desde cierre; leer scripts.js real.
2. Pedir identificar los tres cierres de if/while/función. Última versión carece del de función; reparar antes de ejecutar.
3. Pedir distinguir tareas global y listaTareas recibido: if aún consulta tareas[indiceTarea], mientras while usa listaTareas.length. Alumno corrige.
4. Recuperar return: dónde devolver el total para recorrer todas las tareas antes de terminar. Pedir intento, pista y ejemplo distinto si hace falta. Debe quedar tras while, dentro de función.
5. Alumno llama a función, guarda resultado y muestra. Probar lista vacía, una pendiente y todas completadas con arrays diferentes del global. Comparar predicción/salida y registrar evidencia reportada/comprobada.
6. Variación independiente pequeña solo si entiende índice, total, parámetro y retorno; de lo contrario mantener repaso. No crear más funciones por adelantado.

No marcar sesión completada ni aumentar porcentajes por código generado. Experiencia previa se recupera selectivamente. Detalle de ayudas en DIARIO.md.

Predecir cuándo se ejecutan el conteo y la felicitación, y resolver una variación pequeña sin perder la actualización del contador.

## Punto de partida

- Etapa: 3 — fundamentos de JavaScript.
- Requisito anterior demostrado: cuenta regresiva independiente; integración de while, if/else y && practicada con ayuda.
- Archivo de trabajo: `proyectos/gestor-tareas/scripts.js`; leer versión actual antes de revisar.
- Tiempo disponible: preguntar; tiempos de plantilla ajustables, no duración prometida.
- Dificultad prioritaria: un aviso no detiene el programa; código fuera del while no necesariamente está fuera del if. Última predicción de Cancelar fue incorrecta.

## 1. Recupera lo anterior

Pedir seguir un caso cada vez, sin ejecutar: Cancelar, cero y tres. Para cada uno: valor tras Number, resultado de guardia, entrada al while y ejecución de felicitación. Preguntar por negativo si hace falta. No dar respuestas antes de intento.

## 2. Entiende un concepto

Marcar verbalmente las llaves de if protector y while en el archivo real. Preguntar qué bloque contiene cada mensaje. Tras error, dar pista sobre la condición; si persiste, ejemplo mínimo distinto con un contador de intentos. No introducir funciones, break ni más operadores en este repaso.

## 3. Escribe y prueba

Pedir predicción y prueba de cero, decimal y entero positivo pequeño. Comparar esperado/real; distinguir salidas reportadas de ejecución comprobada. Ante error pedir mensaje exacto. Revisar condición y actualización antes de ejecutar cambios al bucle.

## 4. Resuelve una variación

Si puede explicar la protección, pedir una variación independiente: mensaje especial para exactamente tres pendientes, conservando los existentes y la resta en todas las vueltas. Pedir condición y ubicación antes de escribir. El alumno edita; no proporcionar solución completa.

Si el flujo sigue confuso, mantener un único caso con tabla de contador/condición/mensaje; no ampliar.

## 5. Comprueba y explica

- [ ] Explica Cancelar y cero sin código resuelto.
- [ ] Distingue aviso de validación de control de ejecución.
- [ ] Identifica qué instrucciones pertenecen al if y al while.
- [ ] Conserva actualización del contador y explica por qué termina.
- [ ] Resuelve variación y compara predicción con salida, indicando evidencia.

## Cierre

Actualizar MEMORIA.md y DIARIO.md según ayuda real. Si falta comprensión, mantener en práctica. Si consolida, preparar un siguiente objetivo pequeño sobre bucles o introducción a funciones; no generar más sesiones anticipadas.

**Primera acción actual:** seguir el estado actualizado del 2026-12-14 al inicio de esta guía; las consignas anteriores se conservan como historial y repaso pendiente.
