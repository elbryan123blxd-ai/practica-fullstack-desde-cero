# Ruta full-stack: aprender construyendo

Esta es una secuencia por competencias. No hay una fecha límite: algunas etapas necesitarán más sesiones que otras. Las sesiones se preparan progresivamente según tus intentos.

## Estado actual — 2026-12-18

- **Etapa activa: 5 — Git, HTTP y asincronía, en práctica.** Etapa 4 completada con ayuda por su entrega funcional; autonomía de fundamentos/DOM/módulos sigue en consolidación.
- Implementado con ayuda: formulario sin navegación, datos con ids, renderizado desde array, añadir/completar/eliminar y filtros Todas/Pendientes. actualizarVista respeta filtroActivo tras cambios de datos.
- Evidencia: código del alumno revisado, capturas de filtrado sin borrar el array original y resultados finales reportados. No ejecución del asistente ni demostración independiente completa.
- Organización realizada con ayuda; primer módulo conectado mediante export/import y type="module". Live Server utilizado. JSON y localStorage practicados; guardado al añadir y recuperación/renderizado inicial implementados. Captura muestra tarea recuperada tras recarga. Cálculo del próximo id desde ids recuperados revisado estáticamente; prueba final pendiente.
- Actualización: guarda también al completar/eliminar; ids [1,3,4,5] reportados únicos y casos sin clave/lista vacía probados por alumno en normal/incógnito. Contador derivado en actualizarVista implementado con ayuda detallada y resultado final reportado correcto. Guía 016 completada con ayuda; no reto autónomo completo.
- Git: dos commits locales, diff y preparación por archivo, remoto origin y primer push a GitHub demostrados por salidas/capturas; historial local comprobado al cierre. HTTP: GET a JSONPlaceholder, Promise/Response y await/json practicados en consola; acceso a propiedades reforzado. Sin integración de API al gestor.
- Actualización del 2026-12-18: guía 017 completada con ayuda. GET parametrizado con async/await, ok y try/catch; estados de carga/éxito/error en párrafo DOM. Tres escenarios reportados probados: éxito, 404 y red inválida. POST con JSON mostró 201 y objeto creado en captura; fallo de red y recuperación reportados. Error HTTP del POST no probado. Datos remotos no sincronizados con gestor local; JSONPlaceholder simula escritura. Variación de id realizada con menos orientación.
- Próxima guía: [018 — Actualizar una tarea con PATCH](sesiones/018-actualizar-tarea-patch.md), pendiente. Después DELETE, .gitignore y repaso breve de autonomía en fundamentos antes de React. Doce sesiones numeradas completadas; no contar POST aparte. Entrega funcional de carga conseguida, etapa 5 todavía en práctica.
- **Avance global orientativo: alrededor del 40%. Base JavaScript previa a React: alrededor del 85% de cobertura práctica** (fundamentos, DOM/persistencia y asincronía; autonomía en consolidación). No es 85% de todo el lenguaje, medida exacta ni porcentaje de tiempo. Las estimaciones anteriores de solo etapa 3 tenían otro alcance. Etapas 6–9 pendientes. Los apartados siguientes son historial fechado.

## Seguimiento histórico — 2026-12-07

- Herramientas básicas y HTML practicados; escritura autónoma de estructura y semántica todavía necesita repaso.
- Etapa activa: **2 — CSS**, en práctica. Hay evidencia de caja, clases, cascada, centrado, media queries y Flexbox con ayuda; hover reportado como funcional con ratón.
- Pendiente en CSS: retención de selectores y min/max, foco con teclado, Grid y depuración de desbordamientos con autonomía.
- Etapas 3–9: pendientes de implementación; interés conceptual por backend no equivale a práctica del servidor.
- **Avance global orientativo: alrededor del 10%.** Estimación pedagógica por cobertura y autonomía observadas, no escala validada ni cálculo de tiempo restante. Las etapas no pesan igual; no se obtiene dividiendo sesiones entre un total fijo. Detalle de evidencia y ayuda en MEMORIA.md y DIARIO.md.

### Actualización — 2026-12-08

- Sesión 007: foco de teclado practicado, contorno compartido de input/button y Flexbox en columna hasta 600px. Código revisado, foco del botón visto en captura y pruebas de teclado/anchos reportadas.
- Repaso prioritario: padding frente a gap, llaves/ubicación y caso inclusivo de 600px. Próxima sesión 008; CSS continúa en práctica. Se mantiene la estimación global orientativa anterior, sin convertir una sesión más en porcentaje de dominio.

### Actualización — 2026-12-09

- Sesión 008 practicada, necesita repaso: espaciado, inspección/edición temporal con DevTools, desbordamiento provocado y desactivación de su causa, introducción a Grid adaptable.
- Capturas de Grid y desbordamiento; archivos revisados y resultados de interacción reportados. La depuración fue guiada, no diagnóstico independiente.
- Pendiente prioritario: elegir .entrada-tarea frente a .lista-tareas y regla general frente a media query; filas/columnas y retención de padding/gap. Grid ya se practicó de forma introductoria, no queda como tema nunca visto.
- Se mantiene **alrededor del 10% global orientativo**, sin medición exacta ni equivalencia con horas. Siete sesiones completadas y 008 necesita repaso. Preparada guía 009 para consolidar antes de nuevas propiedades o JavaScript.

### Actualización — 2026-12-10

- Etapa activa: **3 — JavaScript**, en práctica. Bloque introductorio de CSS cerrado tras repaso 009 de sesión 008; ocho sesiones numeradas completadas, sin doble conteo por guía de repaso.
- CSS final revisado: lista dos columnas/gap 24px general y una/gap 16px móvil; botón padding 12px 24px; foco y Flexbox conservados. Unidad de gap corregida tras indicación; tamaños/teclado reportados. Retención y diagnóstico independiente de desbordamiento se seguirán practicando.
- Primer bloque de JavaScript en consola: const/let, strings/números, concatenación, reasignación, contador, Number y NaN. Reto integrado de conversión, incremento y mensaje correcto sin correcciones al cierre; resultados transcritos por el alumno. Aún sin archivo JS conectado, funciones, DOM ni persistencia.
- **Avance global actual: alrededor del 15%**, estimación pedagógica de cobertura/autonomía, no medición de dominio ni tiempo restante. Etapas 4–9 pendientes de implementación. Próxima guía 010: lógica pequeña ejecutada desde un archivo.

### Actualización — 2026-12-11

- Sesión 010 completada con ayuda: primer archivo scripts.js conectado y mensaje automático; continuación guiada de comparaciones, if/else if/else y validación mediante prompt. Nueve sesiones numeradas completadas.
- Código final revisado: distingue cancelación antes de trim, vacío/espacios, NaN, no entero, negativo, positivo y cero. Pruebas reportadas por el alumno. Recibió ejemplos explícitos y restauración de archivo tras borrado accidental; no confundir con implementación autónoma completa.
- **Avance global orientativo: alrededor del 20%. JavaScript etapa 3: alrededor del 25% practicado y 75% pendiente**, incluida consolidación. Estimaciones pedagógicas de cobertura/autonomía, no medidas exactas ni porcentajes de tiempo. No abarcan todo el lenguaje ni incluyen DOM/asincronía dentro de ese 25%.
- Próxima práctica: guía 011, repaso independiente de decisiones. Después: bucles, funciones, arrays, objetos, alcance y retos integrados. Tras etapa 3: **DOM, eventos y persistencia local**. Etapas 4–9 pendientes de implementación.

### Continuación — 2026-12-11: decisiones y while

- Sesión 011 completada con ayuda; diez sesiones numeradas completadas. Variaciones de mensajes y límite > 10; cuenta regresiva independiente y continuación guiada de while, anidación y &&.
- Código final revisado: conteo desde cantidad del prompt protegido por entero positivo; decremento fuera de ramas y felicitación dentro del if. Salidas reportadas/transcritas, sin ejecución del asistente. Ralentización por bucle sin decremento corregida con guía.
- **Global: alrededor del 20%. Etapa 3 JavaScript: alrededor del 35% practicado y 65% pendiente**, incluyendo consolidación. Se mantiene global por alcance limitado dentro de la ruta; no incremento por cantidad de ejercicios ni equivalencia con tiempo.
- Pendiente inmediato: flujo con Cancelar/cero y distinción entre terminar cadena, bucle y programa; último caso de Cancelar respondió incorrectamente y recibió explicación. Próxima guía 012 para retención antes de ampliar bucles o funciones. Después funciones, arrays, objetos, alcance y retos integrados; DOM/eventos/persistencia siguen en etapa 4.

### Continuación — 2026-12-11: diagnóstico de experiencia previa

- El alumno reporta conocimientos de HTML/CSS/JS/TypeScript/Docker/GitHub Actions/MySQL; React y Node.js nuevos. Ajustar mediante retos breves de recuperación y práctica específica, sin repetir automáticamente todo ni saltar bases sin comprobarlas.
- Arrays/objetos en práctica: objeto individual y arrays de textos corregidos con ayuda; recorrido por índices con while reportado funcional. Predijo adaptación a cuarto elemento y cero vueltas con lista vacía. Acceso a propiedad y lista de objetos pendientes.
- Último archivo pierde paréntesis de suma al mostrar numeración: registrar corrección pendiente. No equivale a dominio independiente del recorrido.
- Guía 012 adaptada en práctica; diez sesiones completadas se mantienen. Su objetivo original de flujo protector no se realizó aún. Porcentajes previos (20% global/35% etapa 3) son referencias históricas del trabajo observado, pendientes de reevaluación con experiencia previa; no medir conocimiento total ni horas a partir de ellos.

### Actualización — 2026-12-12

- Etapa 3 en práctica: objetos en arrays, lectura/actualización de propiedades, funciones con parámetros/return y reutilización. Función sumar de dos parámetros correcta; otras construcciones requirieron pistas y ejemplos explícitos.
- Contador externo con while e invocación a estaPendiente revisado correcto; resultados 1/0/2 reportados por alumno en versiones previas. Extracción a contarPendientes(listaTareas) incompleta: falta cierre de función y retorno, y sustituir array global dentro del if por parámetro.
- Próximo paso de guía 012: terminar esa función y comprobar lista vacía/arrays distintos antes de ampliar. Objetivo original de guardia pendiente. Diez sesiones completadas, sin incremento por cada bloque; porcentajes históricos sujetos a diagnóstico y sin actualización automática.

### Actualización — 2026-12-13

- contarPendientes completa y revisada; reportó conteos correctos con lista nueva y vacía. coincideTitulo y buscarTarea completas con guía; reportó coincidencias true/false, objeto encontrado y null para inexistente/vacío. No ejecución del asistente.
- Explicó avance del índice en todas las vueltas y que comparar no modifica el título. Aún necesita reforzar argumentos/tipos, locales, llaves y ubicación de return sin instrucciones explícitas.
- **Fundamentos etapa 3: alrededor del 45% practicado / 55% pendiente**, estimación orientativa comunicada tras el 40% previo en conversación. No todo JavaScript, dominio autónomo ni tiempo restante. Global alrededor del 20%; diez sesiones completadas; 012 adaptada en práctica por protección pendiente y consolidación.
- Siguiente: distinguir filtro (array) de conteo (número), acumular pendientes y probar variaciones. Después añadir/crear tareas, buscar por id, actualizar/eliminar, for/for...of y find/filter/map según comprensión. Luego etapas 4 y 5: DOM/eventos/persistencia y HTTP/asincronía antes de React/Node.js. Pregunta de primer filtro aún sin respuesta; no registrar como practicado.

### Actualización actual — 2026-12-14

- **Fundamentos de JavaScript (etapa 3): en práctica; alrededor del 75% practicado / 25% pendiente de consolidación. Global: alrededor del 25%.** Estimaciones pedagógicas por cobertura y autonomía observadas, no medidas de dominio, de todo JavaScript ni de tiempo restante. Las cifras anteriores se conservan como historial.
- Nuevas evidencias: filtrar con while/push y función, crear/añadir/completar tareas, splice, identificadores, buscarPorId, for/for...of, find/filter/map. Código del alumno revisado y resultados reportados; sin ejecución del asistente. Reto de títulos pendientes resuelto con una corrección para conectar filter → map. Variaciones de map a estados y for...of con if correctas sin corrección.
- Cierre de etapa 3 pendiente: variación integrada con datos nuevos y menos pistas; explicar parámetros/argumentos, alcance, retorno y mutación; comprobar vacíos y entradas incorrectas. Repaso original Cancelar/cero de 012 sigue pendiente. Crear tareas con id coherente queda por integrar; funciones flecha solo presentadas.
- **Siguiente bloque: etapa 4 — DOM, eventos y persistencia local.** Se permite una introducción pequeña mientras se consolidan fundamentos; todavía sin primer ejercicio DOM. Preparada guía 013, pendiente: seleccionar h1 y cambiar su textContent. Luego eventos, formulario, renderizado, interacción, módulos y JSON/localStorage.
- Diez sesiones numeradas completadas; 012 en práctica y 013 pendiente. Reinicio de scripts.js realizado a petición del alumno; los ejercicios anteriores son evidencia histórica. La lista HTML y el formulario siguen estáticos.
- Para completar la ruta después: etapa 5 (Git, HTTP y asincronía), 6 (React y TypeScript), 7 (Node.js/Express), 8 (SQL, autenticación y calidad), 9 (despliegue y autonomía). No omitir DOM/HTTP antes de frameworks.

## 0. Manejar las herramientas

**Practicar:** carpetas, rutas, extensiones, editor, guardar, navegador y terminal.

**Entrega:** primera página personal.

**Para avanzar:** puedes abrir un archivo, cambiarlo y comprobar el resultado; distingues el código fuente de lo que muestra el navegador.

## 1. HTML: contenido y estructura

**Practicar:** etiquetas, atributos, anidación, encabezados, listas, enlaces, HTML semántico, formularios, `label` y botones.

**Entrega:** estructura del gestor con un formulario para escribir una tarea y una lista inicial estática.

**Para avanzar:** escribes una página pequeña sin copiar y explicas qué hace cada elemento. Puedes navegar por el formulario con el teclado.

## 2. CSS: presentación y diseño adaptable

**Practicar:** selectores, cascada, clases, modelo de caja, espaciado, Flexbox, Grid, estados de foco y media queries.

**Entrega:** gestor legible en móvil y escritorio.

**Para avanzar:** cambias un diseño con intención, encuentras la regla que lo afecta y corriges un desbordamiento usando las herramientas del navegador.

## 3. JavaScript: lógica antes de frameworks

**Practicar:** valores, variables, tipos, comparaciones, condicionales, bucles, funciones, arrays, objetos, alcance y errores.

**Entrega:** funciones independientes para crear tareas, buscar por identificador, filtrar completadas y calcular pendientes.

**Para avanzar:** resuelves una variación con datos distintos, explicas parámetros y retorno y compruebas casos vacíos e incorrectos.

## 4. Navegador, DOM y persistencia local

**Practicar:** seleccionar elementos, eventos, formularios, renderizado seguro con `textContent`, módulos, JSON y `localStorage`.

**Entrega:** añadir, completar, filtrar y eliminar tareas; mantenerlas tras recargar.

**Para avanzar:** conectas un formulario con tu lógica, evitas el envío accidental, explicas dónde viven los datos y depuras un evento que falla.

## 5. Git, HTTP y asincronía

**Practicar:** `status`, `diff`, `add`, `commit`, historial, `.gitignore`, peticiones y respuestas HTTP, métodos, estados, promesas, `async/await`, `fetch` y manejo de errores.

Git se puede introducir antes en sesiones pequeñas cuando ya manejes los archivos. No subas contraseñas ni tokens al historial.

**Entrega:** historial comprensible y ejercicio de carga de datos con estados de carga, éxito y error.

**Para avanzar:** interpretas un `404`, compruebas `response.ok`, distingues frontend y servidor, y puedes leer tus cambios antes de guardarlos en Git.

## 6. React y TypeScript

**Practicar:** npm, Vite, componentes, props, estado, formularios controlados, listas y claves, efectos, rutas; después tipos, interfaces y validación en tiempo de ejecución.

**Entrega:** reconstruir el gestor en React y tipar progresivamente sus datos y funciones.

**Para avanzar:** decides dónde colocar el estado, explicas una actualización de interfaz y distingues lo que comprueba TypeScript de lo que debe validar una API.

## 7. Backend con Node.js y Express

**Practicar:** servidor, rutas, middleware, controladores, API REST, validación, errores y configuración con variables de entorno.

**Entrega:** API de tareas con listar, crear, actualizar y eliminar; conexión con la interfaz.

**Para avanzar:** cada ruta responde, usas estados HTTP coherentes, rechazas entradas inválidas y puedes seguir el recorrido de un dato desde el formulario hasta el servidor.

## 8. SQL, autenticación y calidad

**Practicar:** tablas, claves, CRUD SQL, consultas parametrizadas, migraciones básicas, relaciones, transacciones; después usuarios, hash de contraseñas, sesiones y autorización por propietario.

**Entrega:** tareas persistentes en SQLite asociadas a usuarios.

**Pruebas prácticas:** lógica de tareas, entradas inválidas, persistencia y acceso entre usuarios. Incorporaremos pruebas pequeñas desde que aparezca lógica que valga la pena proteger.

**Para avanzar:** los datos sobreviven al reinicio, todas las operaciones usan la misma base y un usuario no puede modificar las tareas de otro.

## 9. Despliegue y autonomía

**Practicar:** configuración por entorno, build, logs, CI con lint/pruebas/build, Docker y despliegue con frontend, API y almacenamiento persistente.

**Entrega:** aplicación accesible con README de instalación y explicación de su arquitectura.

**Para terminar:** puedes añadir una funcionalidad pequeña de extremo a extremo, diagnosticar un error y explicar tus decisiones sin depender de una solución copiada.

## Cómo mediremos la mejora

Por cada competencia anotaremos: qué construiste, qué puedes explicar, qué resolviste sin ayuda y qué error aprendiste a corregir. La cantidad de archivos o vídeos vistos no es una medida de dominio.
