# Memoria de aprendizaje

## Objetivo del alumno

Aprender desarrollo full-stack desde cero, construir una buena base y saber escribir código mediante sesiones prácticas con seguimiento diario.

## Preferencias y contexto

- Idioma: español.
- Sistema: Windows / PowerShell.
- Carpeta: `C:\Users\USER\Documents\Practica_fullstack_Desde_Cero`.
- Enfoque solicitado: paso a paso, práctico y con memoria de progreso.
- Experiencia previa reportada el 2026-12-11: conocimientos de JavaScript, HTML, CSS, TypeScript, Docker, GitHub Actions y consultas MySQL; quiere consolidarlos. React y Node.js nuevos según el alumno. Alcance/autonomía de esa experiencia aún por comprobar mediante retos, sin repetir bloques completos por defecto.
- Tiempo diario disponible: escribió un compromiso de 2 horas diarias en el ejercicio; disponibilidad para cada sesión pendiente de confirmar. No equivale a tiempo ya practicado.
- Proyecto acumulativo propuesto: gestor de tareas personal.
- Referencia: repositorio `midudev/jscamp`.

## Entorno comprobado el 2026-12-05

- Node.js: `v26.14.0`.
- npm: `11.21.3`.
- Git: `2.56.0.windows.2`.
- Comando `code`: disponible en PATH.
- Navegador y apertura del HTML por el alumno: comprobados mediante captura compartida el 2026-12-07.

## Estado actual

- Etapa activa: **5 — Git, HTTP y asincronía, en práctica**. Bloque funcional de etapa 4 completado con ayuda; autonomía en fundamentos, DOM y módulos sigue en consolidación. No marcar todo JavaScript completado.
- Última práctica: 2026-12-18. Guía 017 completada con ayuda: GET parametrizado, estados de carga/éxito/error en DOM y POST JSON con manejo de errores. Revisión estática, captura y resultados reportados; sin ejecución del asistente. Tiempo real no medido.
- Guía 016 completada con ayuda; guía 017 completada con ayuda y variación de id con menos orientación. Próxima guía: [018 — Actualizar una tarea con PATCH](sesiones/018-actualizar-tarea-patch.md), pendiente. Repaso Cancelar/cero de 012 y consolidación transversal siguen pendientes; no sumar automáticamente guías 013–015.
- Sesiones numeradas completadas: **12**, incluyendo 017; no contar cada función ni POST como sesiones adicionales.
- Estimación global al 2026-12-18: **alrededor del 40% de la ruta**. Base de JavaScript previa a React (fundamentos + DOM/persistencia + asincronía): **alrededor del 85% de cobertura práctica**, con autonomía aún en consolidación. Ambas son estimaciones pedagógicas, no medición exacta, dominio de todo JavaScript ni tiempo restante. El 75% de etapa 3 de la línea siguiente es una referencia de alcance distinto, no comparable directamente. Etapa 5 en práctica; etapas 6–9 pendientes.
- Etapa 3 — fundamentos de JavaScript: **alrededor del 75% practicado; 25% pendiente de consolidación**, estimación orientativa al 2026-12-14. Sustituye como referencia actual al 45% anterior; no significa 75% de todo JavaScript ni dominio autónomo. Pendientes: parámetros/argumentos/alcance, retornos y mutación, entradas incorrectas, repaso Cancelar/cero, variación integrada con datos nuevos y menos pistas. Funciones flecha presentadas, todavía sin intento guardado.
- Proyecto revisado al cierre del 2026-12-18: scripts.js de 199 líneas. Conserva gestor local; añade cargarTarea(id), GET con try/catch, comprobación ok y mensajes en #estado-carga (párrafo añadido tras h1). Llamada actual cargarTarea(4). POST independiente al cargar con newTask, headers JSON, stringify, status, if/else y catch; URL válida restaurada. GET remoto solo muestra título, POST solo consola: no sincronizan el array local ni localStorage. Intento GET anterior comentado; línea de localStorage del POST comentada. Ambos hacen petición al cargar; POST simulado por JSONPlaceholder. Revisión estática, no ejecución del asistente.
- Conceptos demostrados: párrafos; ul como lista y li como elemento; href como destino; guardar y recargar. Distinguió title y h1 al finalizar un repaso, pero volvió a confundirlos durante la sesión 002; comprobar retención en la siguiente sesión.
- Gestor: `proyectos/gestor-tareas/index.html`, escrito por el alumno. Header con h1, main con dos section, formulario, botones de filtros y ul.lista-tareas vacío inicialmente; lista de instrucciones separada y footer. Los cuatro li estáticos fueron retirados por el alumno. Evidencia histórica y resultados reportados en DIARIO.md.
- Sesión 004 al cierre: formulario revisado dentro de la primera sección; ayuda visible en p; label for="texto-tarea" asociado a input id="texto-tarea", name="Descripcion", required, minlength="5" y pattern=".*\S.*"; button type="submit". Clic en label, escritura, teclado, validación y parámetros en URL reportados por el alumno.
- CSS actual revisado el 2026-12-10: body sans-serif, line-height 1.5, padding 24px; h1 rojo; section margin-bottom 48px; header/main/footer centrados con max-width 800px. .tareas aqua, padding 10px y borde negro de 2px; .instrucciones después cambia fondo a brown y padding a 20px. .entrada-tarea: flex, gap 40px, align-items center; input flex-grow 1; botón padding 12px 24px, Arial/negrita, hover lightblue. Lista: Grid de dos columnas iguales y gap 24px. Hasta 600px inclusive: body padding 12px, section margin-bottom 24px, formulario column/stretch con gap 12px, lista de una columna y gap 16px. Se conserva foco compartido outline 4px darkblue y offset 2px.
- Actualización revisada 2026-12-08: foco compartido de input/button con outline 4px solid darkblue y outline-offset 2px. Media query al final: .entrada-tarea en column, align-items stretch y gap 20px; fuera conserva fila, center y gap 34px. Botón con texto «Añadir nueva tarea pendiente» y padding final 8px 12px.
- Actualización final revisada 2026-12-09: .entrada-tarea gap general 40px y móvil 18px; botón padding 16px 32px. ul.lista-tareas contiene cuatro li, último «Pasear a pelusa». Grid general con cuatro columnas 1fr y gap 20px; a 600px o menos, una columna y gap 10px. Son valores guardados, distintos de las últimas consignas/reportes de dos columnas, gap móvil de formulario 28px y texto «Acariciar a Pelusa». Conservar elecciones, no corregir sin pedir intento. No quedó min-width 500px en archivos.
- Código del primer ejercicio: escrito y corregido por el alumno; revisado en disco. Captura del encabezado, párrafo y pestaña; visualización de listas y funcionamiento del enlace reportados por el alumno.
- Variación final: cambió solo el primer li de la segunda lista y conservó los otros dos, comprobado en código.

## Siguiente acción exacta

Retomar guía 018: preguntar disponibilidad y recuperar GET/POST; pedir identificar operación para cambiar completed de tarea existente. Alumno intenta PATCH /todos/4 con JSON parcial y lectura de respuesta. Mantener ejercicio remoto aparte del estado local. Después DELETE, .gitignore y reto breve de autonomía/fundamentos antes de React. No repetir pruebas GET ya realizadas. Distinguir consola, scripts.js y PowerShell en instrucciones.

## Cierre actual — 2026-12-18: GET, asincronía y POST

- Guía 017 completada con ayuda, doce sesiones numeradas completadas. Entrega de carga con estados conseguida; etapa 5 sigue en práctica. Próxima 018 pendiente; PATCH/DELETE no realizados, .gitignore ausente en búsqueda. Sin cierre independiente de fundamentos.
- Alumno comparó 200/true y 404/false, se autocorrigió al consultar variable equivocada; eligió inicialmente status === 200 y luego usó ok sin === true. Respondió que 500 va al else. Distingue leer propiedad de repetir petición.
- Promesas/await requirieron varias explicaciones: inicialmente creyó que await guarda o inicia la operación. Tras ejemplos predijo que console.log(promesa) no espera y que instrucciones previas a await continúan. Retención pendiente; no dominio independiente. Async puesto primero como async() en cuerpo, corregido con ejemplo distinto; aprendió declaración frente a llamada.
- GET: corrigió respuesta.ok.json(), falta de const, confusión función[propiedad], fetch fuera del try y selector sin #. textContent llamado como función se corrigió a asignación; else intentaba acceder a variable declarada dentro del if. Asistente dio correcciones explícitas. Pruebas reportadas/captura: 200 y título, 404/else, dominio .invalid/catch; luego los tres escenarios en párrafo con carga previa. Capturas y archivo revisados, no ejecución del asistente.
- Variación: tras aclarar objetivo, alumno escribió cargarTarea(id), concatenó URL con id y llamó con 4 sin recibir línea resuelta. Predijo URL inexistente y mensaje else; puso distinto número de nueves y se corrigió equivalencia exacta. Evidencia de variación con menos orientación, no independencia global.
- POST: objeto title/completed false; se conectó HTTP POST con SQL INSERT sin equipararlos. Corrigió away por await, application mal escrito, cierre anticipado fetch, console.log dentro del objeto y nombres inconsistentes. stringify interpretado inicialmente como conversión de respuesta; luego identificó .json para lectura y API como autora del id.
- POST con Content-Type application/json, body stringify, await y ok/json mostró 201 y objeto {title:'Practicar POST', completed:false, id:201} en captura. newTask no visible directamente en consola por ámbito del módulo; explicado. Guía para sacar localStorage del ejercicio: no equivale a enviar/guardar en servidor.
- Try del POST inicialmente después de fetch; alumno lo movió con indicaciones. Reportó mensaje de catch con dominio .invalid y, tras restaurar, objeto creado. Rama HTTP no exitosa del POST escrita pero no probada. JSONPlaceholder simula escritura, no persistencia real. Sin servidor/base de datos propios.
- Estimaciones solicitadas: 40% global y 85% de cobertura de base JS previa a React (etapas 3–5 para JS); no porcentajes de todo el lenguaje ni autonomía. Consolidar alcance, argumentos, retornos, mutación, propiedades/funciones y casos incorrectos.
- Usuario pidió guardar estado/documentos; cambios locales por asistente, sin commit ni push. No se midió duración ni se inventa racha.

## Cierre actual — 2026-12-17: persistencia, Git y primeras peticiones

- Guía 016 completada con ayuda. Pruebas reportadas: ids 1/2 tras recuperación y luego [1,3,4,5] sin repetición; completar y eliminar sobreviven recarga; filtros conservan datos; inicio sin clave y array vacío funcionan en normal/incógnito. No ejecución funcional del asistente.
- Intentos corregidos: guardarEstado separado innecesario y llamada residual que detenía submit; doble splice; pendientes_tareas() sobre botón; incremento de id/vaciado de input copiados a eliminación. Alumno hizo las correcciones guiadas. Favicon 404 no bloqueaba el gestor.
- Contador: intentó filtrarPendientes.length(tareas), omitió argumento y ejecutó números como funciones. Tras pistas, ejemplo y solución explícita movió cálculo/textContent desde submit a actualizarVista. Capturas iniciales mostraban desfase; revisión del asistente detectó que había dado por bueno demasiado pronto. Reportó corrección final. Cree inicialmente que localStorage guarda contador automáticamente; tras explicación de dato derivado respondió 1 pendiente para 4 tareas/3 completadas. Explicó guardar estado y actualizar vista en términos generales.
- Git comprobado en historial local: 1d85b94 y ee53dae. Alumno ejecutó init/status/diff/add/commit/log; dos commits. Aprendió salida q del visor, --oneline y preparación por archivo. Captura muestra árbol limpio. Push reportado con salida exitosa main -> main y seguimiento origin/main; captura de GitHub con dos commits. Remoto: https://github.com/elbryan123blxd-ai/practica-fullstack-desde-cero.git. Experiencia previa con GitHub reportada; evitar repetir bases completas.
- Diferenció con orientación Git local de GitHub remoto y commit de push. Respondió correctamente que commits quedan locales y varios pueden enviarse juntos. GitHub aloja código/historial, no localStorage; subir repositorio no despliega web. No crear commits ni push automáticamente al actualizar estos documentos.
- HTTP en consola: fetch /todos/1 mostró Promise fulfilled, Response 200/ok true en captura. Ejecutó await fetch y await respuesta.json; objeto recibido con completed false. Consultó title/completed con pistas; para /todos/2 transcribió petición y lectura correctas y luego title. Para /todos/3 mostró tareaRemota3.title = 'fugiat veniam minus'; instrucciones previas no transcritas, no afirmar implementación independiente completa.
- Confundió consulta de API con poner datos y preguntó origen de títulos; se explicó que JSONPlaceholder proporciona datos ficticios preexistentes y GET consulta. Cambió /2 a /3 correctamente. Sintaxis de propiedades, Response frente a datos, await/promesas y errores requieren consolidación. Sin archivo nuevo de red, función async, POST, manejo de errores ni prueba 404 todavía.
- Cierre solicitado por alumno; documentación actualizada por asistente. Próxima guía 017 pendiente; global orientativo 35%, no fecha estimada de finalización.

## Cierre actual — 2026-12-16: módulos y persistencia inicial

- Alumno retiró bloque inalcanzable y return temporal conservando cierre del submit y respaldo en ejercicios/001-mi-primera-pagina/respaldo-submit-antiguo.js. Prueba posterior reportada correcta. Orden y formato final realizados por asistente a petición expresa; no autonomía demostrada. La descripción anterior de 190 líneas es histórica.
- Separó filtrarPendientes en filtros.js con export e import en scripts.js; type=module en HTML. Movió también actualizarVista por error y la devolvió con orientación. Captura confirma Live Server; prueba de filtros tras separación reportada funcional. Organización básica suficiente para continuar; guía 015 en práctica por consolidación.
- JSON practicado en consola: typeof texto = string, Array.isArray tras parse = true; distinguió objeto de array tras corrección. Explicó conversión como empaquetar/desempaquetar. Inicialmente confundió convertir con persistir, clave con contenido y consola con archivo; parte de esta última confusión fue causada por instrucciones del asistente.
- Capturas y reporte muestran persistencia de prueba-tareas y recuperación del array real del gestor. Última captura muestra estudiar modulos renderizada tras recuperación y sin error de React. Import accidental de act desde react eliminado con orientación; favicon 404 distinguido del error que bloqueaba módulos.
- scripts.js revisado al cierre: 126 líneas. Lee gestor-tareas, inicia let tareas=[] y parsea si textoGuardado !== null. guardarTareas convierte array completo y setItem; se llama solo tras push. actualizarVista al final muestra datos iniciales. No guarda todavía al completar ni eliminar. Recuperación de JSON inválido no implementada.
- Próximo id: let siguienteId=1 y for con condición tarea.id >= siguienteId, asignando tarea.id+1. Corrigió declaración ausente y suma sobre variable incorrecta con ayuda. Respondió 11 para ids 2/5/8 (válido sin repetición, pero regla elegía 9); después 8 para 1/3/7 y 10 para id 9. Código final correcto estáticamente; prueba de ids y recarga con nueva tarea no reportada antes de parar.
- Etapa 4 en práctica; guardar/recuperar inicial implementado con ayuda, persistencia integrada incompleta. Diez sesiones numeradas completadas. Sin duración real medida ni nuevo porcentaje. Usuario pidió terminar por hoy.

## Cierre de la sesión 001 — 2026-12-07

- [x] Escribió encabezados, párrafos, listas y un enlace; eligió enlazar su juego favorito.
- [x] Visualización inicial comprobada en captura; listas y enlace reportados por el alumno.
- [x] Explicó correctamente las cuatro preguntas de comprensión.
- [x] Terminó la sección de compromiso con orientación y realizó una modificación puntual independiente, revisada en código.
- [x] Ayuda y dificultades registradas en DIARIO.md. La sección completa no se resolvió de forma autónoma; repasar anidación en la siguiente sesión.

## Cierre de la sesión 002 — 2026-12-07

- Práctica guiada completada; anidación y semántica necesitan repaso.
- El alumno creó el gestor, añadió tareas, footer y una segunda sección; corrigió los errores personalmente con instrucciones detalladas.
- Dificultades: main fuera de body, main y cierres body duplicados, header fuera de body y segunda section fuera de main. Todos corregidos en la versión revisada.
- Confundió header con body, main con una agrupación genérica y los contenedores inmediatos. Identificó main después de varias pistas; todavía falta comprobarlo sin ayuda.
- Explicó que footer está después del cierre de main. Identificó correctamente h1 y title al final del repaso; escribió «tittle», corregido verbalmente.
- La variación de la segunda sección necesitó ayuda; no se ha demostrado una variación estructural independiente.
- Tiempo real de práctica: no registrado.

## Cierre de la sesión 003 — 2026-12-07

- Práctica completada: identificó los dos encabezados dentro de main y ul como contenedor directo de li.
- Añadió una lista de dos pasos y una nota fuera de ul, dentro de la segunda section, conservando el resto del gestor. Código revisado en disco; no necesitó correcciones de ubicación.
- La consigna de la nota indicó que fuera después de la lista: independencia parcial, no prueba de una variación sin indicaciones de orden.
- Identificó ul como cierre previo a la nota; se precisó la escritura </ul>. Reportó que la nota aparece sin punto en el navegador.
- Reconoció body como contenido visible y head como configuraciones/title. Volvió a describir header como cuerpo y main como selección/agrupación: se corrigió verbalmente. Identificó su h1 como parte del header después de la explicación.
- Todavía falta comprobar retención de las funciones de header/main y distinción entre contenedor directo y ancestro. Tiempo real no registrado.

## Pausa de la sesión 004 — 2026-12-07

- Estado: en práctica. Creó el formulario, el label asociado, el campo de texto y el botón con orientación y ejemplos parciales.
- Reconoció for e id como los atributos que deben coincidir (escribió «fror», corregido a for).
- Reportó que puede escribir, que pulsar el label enfoca el campo y que Tab/Shift+Tab desplazan el foco entre campo y botón.
- Falta la variación de cambiar id manteniendo la asociación; no marcar completada todavía.
- Curiosidad por backend: recibió un ejemplo conceptual de POST /tareas y JSON; no se implementó servidor ni persistencia. Respondió que frontend muestra el formulario, backend procesa la petición, la base de datos conserva datos y los id diferencian tareas.
- Tiempo: dijo disponer de 5 minutos más; duración real total no registrada.

## Cierre de la sesión 004 — 2026-12-07

- Completada con ayuda. Cambió for/id a texto-tarea y reportó que pulsar el label sigue enfocando el campo. Tras confundir «for e input», recibió la corrección y la instrucción explícita de cambiar ambos valores; variación guiada, no autónoma.
- Incorporó submit, required, minlength="5" y pattern=".*\S.*". Reportó bloqueo para vacío, texto corto y solo espacios, y aceptación de texto válido.
- Observó GET en la URL; cambió name a Descripcion y reportó el nuevo parámetro. Explicó id como identificador asociado al label y name como nombre en URL; se precisó que name identifica el dato enviado y aparece en URL al enviar por GET.
- Ayuda visible corregida con varios movimientos guiados: p dentro de form. Se corrigió «los espacios no cuentan»: sí cuentan para minlength; pattern exige al menos un carácter distinto de espacio en blanco.
- Falta comprobar explicación de form/label/input y retención de semántica sin pistas. El formulario aún no añade ni guarda tareas. Tiempo real no registrado.

## Cierre de la sesión 005 — 2026-12-07

- Completada con ayuda. Creó styles.css y corrigió link dentro de head: inicialmente confundió rel con etiqueta, incluyó coma y cierre </link>; recibió corrección explícita.
- Identificó correctamente selector h1, propiedad color y valor darkblue. Personalizó el color final a red; reportó cambio de tipografía y teclado conservado.
- Escribió button con margin-top 12px correctamente; probó display:block con ejemplo directo y lo quitó por preferencia visual.
- Probó clases compartidas y combinadas: reportó mismo estilo en ambas secciones, luego colores distintos. Comprobó que invertir palabras en class no cambia el resultado, pero mover reglas de igual especificidad sí; orden final revisado.
- Modelo de caja guiado: confundió margin con espacio interior y ubicó padding fuera del borde. Tras cambiar padding y observar el fondo/borde, respondió padding para espacio interior y margin-bottom para separar secciones. Comprobar retención sin pistas.
- Evidencia: HTML/CSS revisados; apariencia e interacción de teclado reportadas, no ejecutadas por el asistente. Duración real no registrada.

## Cierre de la sesión 006 — 2026-12-07

- Práctica guiada completada; retención independiente pendiente. Declaró 1h20 disponibles al comienzo y 5 minutos restantes al final; no son duración medida.
- Añadió padding 20px a .instrucciones tras confundir propiedad y selector; cambió margin-bottom de section a 48px correctamente. Predijo el fondo aqua al invertir reglas y reportó restauración del marrón al devolver el orden.
- Practicó ancho máximo, centrado compartido y media query con correcciones de selectores, min/max y llaves. Confundió repetidamente mínimo con máximo; llegó a reconocer que 800 supera 600. Repasar antes de ampliar condiciones.
- Agrupó input y button correctamente en div.entrada-tarea. Practicó Flexbox, gap, align-items, flex-grow, padding y negrita. Confundió input/button y respondió div al pedir selector del botón; recibió ejemplos y repaso. Inicialmente usó font-family en lugar de font-weight.
- Pidió frenar porque se perdió: funcionó recuperar el mapa de tres selectores y un cambio por vez. Al final explicó contenedor, campo y botón:hover; se afinó que hover significa puntero encima, no cerca.
- Reportó formulario sin desbordar a 375px y hover funcional con ratón tras distinguir emulación táctil. No se repitió comprobación de teclado después de Flexbox.
- Código final revisado: gap 34px y margen móvil 24px, aunque durante las pruebas se hablaron otros valores (16px de margen móvil reportados, no presentes al cierre). No sobrescribir sus elecciones.
- Evidencia: revisión estática final de HTML/CSS y resultados reportados; las capturas de anchos y alineación fueron comentadas durante la práctica anterior, no verificadas de nuevo al registrar. No hay JavaScript ni persistencia.

## Cierre de la sesión 007 — 2026-12-08

- Objetivo de foco completado con ayuda y continuación adaptable guiada. Disponibilidad declarada: unos 40 minutos; luego reportó 30, 7 y 3 restantes. Duración real no medida.
- Reconoció .entrada-tarea input al recuperar. Corrigió foco aplicado al contenedor por button:focus-visible; captura muestra contorno azul del botón. Añadió foco al input y agrupó reglas tras precisar que cada selector debe mantener .entrada-tarea.
- Identificó focus-visible frente a hover, cambió outline a 4px conservando offset y eligió outline-offset para separar contorno. Código revisado; Tab/Shift+Tab y adaptación a 375px reportados.
- En Flexbox móvil corrigió llaves, ubicación de stretch y gap y orden de media query. El tutor también corrigió su indicación inicial: el ajuste móvil debe ir después de la regla general de igual especificidad para ganar en align-items.
- Predijo columna a 375 y fila a 800; después confundió mayor/menor y el caso exacto de 600. Reportó prueba de 600/601 y reconoció gap general 34px a 700px. Necesita comprobar el límite sin pistas otro día.
- Prueba con texto largo: reportó que el botón ocupa más espacio sin romper el diseño a 375/800px. Texto largo conservado en HTML.
- Al cierre respondió outline/outline-offset para espacio interior y separación entre controles; después eligió gap para espacio interior. Se practicó padding 20px arriba/abajo con observación reportada; guardó finalmente 8px 12px. Repaso prioritario: padding frente a gap.
- Evidencia: revisión estática final, captura del foco del botón y comportamiento reportado por el alumno. No se ejecutaron interacciones ni pruebas automatizadas del asistente.

## Registro de la sesión 008 — 2026-12-09

- Necesita repaso. Invirtió padding/gap al comenzar; tras pruebas distinguió espacio interior y separación. Eligió segundo valor de padding para los lados y modificó padding a 16px 32px. Volvió a describir padding como separación del contorno; recibió corrección.
- Usó DevTools para localizar padding, editarlo temporalmente, recargar y comparar con cambios guardados en styles.css. Observó gap general tachado a 375 y activo a 800. Resultados reportados.
- Desbordamiento guiado: añadió min-width 500px temporalmente a input; captura a 393px muestra campo fuera de sección. Lo desactivó y reportó corrección; recargó. Explicó mínimo 150px para el elemento, con precisión del tutor sobre alcance. No fue diagnóstico independiente de un error desconocido.
- Grid introducido como continuación: clase lista-tareas en ul correcto, cuarta tarea, dos/tres/cuatro columnas, una en móvil. Captura muestra dos columnas. Confundió filas/columnas en predicciones de tres y cuatro columnas; después acertó cuatro tareas/dos columnas = dos filas y una columna = cuatro filas.
- Eligió regla general para todos los tamaños verbalmente pero escribió gap en media query; corrigió con orientación. Al pedir separación móvil de lista cambió primero entrada-tarea. Al cierre respondió @media por selector y reconoció lista-tareas al ofrecer dos opciones. Selección autónoma de contenedor pendiente.
- Disponibilidad declarada en curso: 1h30 restante, luego 1h, 45min y 15min; duración real total no medida. Mantener un objetivo pequeño la próxima vez; no repetir expansión a muchos conceptos.
- Evidencia: archivos finales revisados, capturas de Grid/desbordamiento y comportamiento reportado. No ejecución del asistente. CSS en práctica, sin JavaScript ni persistencia.

## Próximo paso previsto

Referencia actual: cierre del 2026-12-17 y siguiente acción exacta al inicio de este archivo. Organización, módulo y persistencia ya practicados; guía 016 completada con ayuda. Etapa 5 activa, guía 017 pendiente. Los cierres fechados siguientes conservan evidencia histórica.

## Cierre del repaso CSS e inicio de JavaScript — 2026-12-10

- Repaso con guía 009: al principio confundió repetidamente lista/formulario y padding/gap. Ayudaron localizar padres en Elementos, resaltar contenedores y editar temporalmente en DevTools. Después resolvió variaciones de gap móvil y padding vertical, explicó el límite inclusivo de 600px y por qué la regla móvil no participa a 800px.
- Reto final CSS: eligió las reglas y valores correctos salvo gap móvil escrito como 16 sin unidad. Tras indicación lo corrigió a 16px, comprobado en disco al registrar. Adaptación a 375/800px y foco con Tab reportados. Se completa 008 mediante repaso 009 sin doble conteo. Depuración de un desbordamiento desconocido con autonomía sigue pendiente; el ejercicio previo fue guiado.
- JavaScript en consola: concatenación, números/textos, evaluación de izquierda a derecha y paréntesis, const/let, reasignación, contadores, mensajes calculados en un momento concreto, Number y NaN. Identificó que const impide reasignar. Entendió que un mensaje guardado no se actualiza solo al cambiar el contador.
- Variaciones independientes correctas: mascota y mensaje; sumar/restar al contador; reto final const textoCantidad = "4", let totalTareas = Number(textoCantidad), incremento y mensaje con 5. Explicó el error de reasignar si se hubiera usado const.
- Dificultades: omitió const/let en varias declaraciones, reinició un contador cuando se pedía continuar, omitió espacios/palabras; corrigió por sí mismo un espacio y una ç extra que provocó ReferenceError. Confundió inicialmente la segunda concatenación encadenada y escribió NUN/nan al hablar de NaN; seguir repasando con ejecución.
- Evidencia JavaScript: código y resultados de consola transcritos por el alumno; no ejecución del asistente ni archivos JS entregados. El formulario continúa enviando GET y no añade ni guarda tareas. Reportó Descripcion en URL.
- Tiempo: declaró dos horas disponibles y luego una hora y media restante; duración real no medida.
- Estimación global actualizada a alrededor del 15% por consolidación de CSS y primer reto integrado de lógica, no por tiempo ni cantidad de ejercicios.

## Cierre de sesión 010 — 2026-12-11

- Completada con ayuda: creó scripts.js (plural), trasladó contador/mensaje y añadió console.log. Copió saludo.js del ejemplo y ubicó script entre head/body; captura mostró ERR_FILE_NOT_FOUND y ReferenceError. Corrigió con indicación explícita a scripts.js antes de cerrar body; conexión final revisada.
- Recuperación inicial: usó var y asignó mensaje sin declaración; corrigió falta de + por sí mismo. Segundo intento declaró variables y separó conversión/incremento. ResumenHoy con mayúscula fue válido y consistente.
- Predijo 6 + 2 = 8, cambió incremento a 1, reportó mensaje 7. Explicó reinicio del archivo al recargar y texto construido antes de cambiar contador. No hay persistencia.
- Continuación: comparaciones, booleanos, if/else, prompt, Number.isNaN, Number.isInteger, ===, trim y null. Primer intento comparó mensaje con cero; corrigió al contador. Escribió if/else anidado válido para positivos/cero/negativos; recibió versión completa con else if al pedir comparación. El asistente restauró esa versión con comprobación de enteros tras borrado accidental solicitado por el alumno; no atribuir restauración al alumno.
- Dificultades: confundió significado de isNaN, entero frente a cantidad válida y false === false. Mejoró con evaluación de un paso por vez. Intentó break para pasar al siguiente if; recibió explicación y esquema de anidación.
- Casos guiados: vacío convertido en 0, espacios con trim y Cancelar devolviendo null. Capturó TypeError al usar trim sobre null. Añadió guardia null con ejemplo explícito. Al cierre distinguió aceptar vacío de cancelar, explicó que se omiten ramas posteriores y que instrucciones después del bloque sí continúan.
- Pruebas reportadas: palabra, decimal, negativo, positivo (introdujo 2, no 3), cero, vacío, espacios y cancelación. Archivos JS/HTML revisados; no pruebas ejecutadas por asistente. Primera cadena de decisiones extensa, no dominio independiente de validación.
- Disponibilidad declarada: 1h30 al comienzo y después indicó mucho tiempo; duración real no medida.
- Progreso orientativo: global 20%; etapa 3 JavaScript 25% practicado/75% pendiente. No equiparar temas vistos con dominio ni estimar horas.

## Cierre de sesión 011 y continuación de bucles — 2026-12-11

- Objetivo de variaciones de decisiones completado con ayuda; introducción a bucles en práctica. Disponibilidad: dijo mucho tiempo; duración no medida.
- Recuperación: distinguió null y vacío tras aclarar valor frente a mensaje. trim requirió ejemplos y pruebas: confundía quitar espacios con eliminar contenido; predijo luego caso de cero rodeado de espacios con precisión posterior sobre Number y copia de texto.
- Variaciones: condición === 1 correcta y prioridad antes de > 0 explicada; mensaje singular guiado. Añadió rama de muchas tareas por iniciativa, inicialmente >= 10; corrigió a > 10 tras indicación y reportó límites 10/11. Explicó isInteger(2.5) y comparación con false, y prioridad de validación sobre > 10.
- While: predijo 0/1/2 y ausencia de actualización como bucle infinito. Reto ascendente con ajustes guiados; cuenta regresiva 3/2/1 escrita sin código resuelto y salida transcrita. Explicó valores finales 0 y -1 según límite inclusivo.
- Integración: confundió nombres de contadores y ubicación de felicitación; corrigió con indicaciones. Error de redeclaración let al pegar bloque ya cargado desde scripts.js, explicado y resuelto con recarga. Probó cero vueltas y mensaje posterior.
- Anidación: recibió esquema if/else dentro de while. Omitió decremento y reportó navegador ralentizado; revisión confirmó bucle infinito. Corrigió decremento después de ramas, dentro del while; explicó después por qué restar solo en else deja contador en 1. Salidas correctas transcritas.
- Quiso conservar mensajes para 2 y 1; corrigió elif y nombre pendientesPruena con ayuda. Predijo salida desde 2. Conectó contador a tareasPendientes correctamente en primer intento revisado.
- Protección: creía que aviso invalidaba ejecución posterior; predijo luego descenso 2.5/1.5/0.5/-0.5. Tras ejemplo distinto con &&, escribió condición de entero y >= 0; corrigió a > 0 y movió felicitación al if con guía. Pruebas 3, 2.5, 0 transcritas revelaron else redundante para cero; lo retiró tras orientación y reportó corrección con cero.
- Retención pendiente: al final creyó que Cancelar mostraría felicitación. Se explicó Number(null) = 0 y guardia falsa; no hay nueva respuesta independiente sobre este caso. Última pregunta sobre negativo sin contestar por cierre.
- Evidencia: archivo final revisado y resultados transcritos/reportados; sin ejecución del asistente. Código escrito por el alumno durante esta continuación, con ejemplos y correcciones indicados. Estimación: global alrededor del 20%, etapa 3 alrededor del 35% practicado/65% pendiente, sin equivalencia temporal.

## Continuación: diagnóstico de objetos y arrays — 2026-12-11

- Experiencia previa comunicada por el alumno; desea repaso selectivo. No equiparar declaración de experiencia con dominio comprobado ni ignorarla por dificultades puntuales.
- Intento de tarea: let sin =, propiedades con = y valores String/Number/Boolean. Corrigió estructura y valores tras pistas y ejemplo distinto (producto). Objeto final lista_insana con titulo, id y estado_tarea válido; acceso a propiedad quedó como pregunta sin contestar.
- Lista de objetos: intentó Array(tareas) = [lista_insana]; tras explicación dijo perderse y pidió repaso de arrays. Aún no hay array de dos tareas ni variación independiente de objetos completada.
- Arrays de textos: escribió comidas y juegos correctamente, accedió a índices 0/1/2 y reportó salidas. length e índice final acertados con contenido; confundió inicialmente null/undefined y length de vacío. Separó cálculo de índice de consulta después de ejemplos y pruebas reportadas; requiere retención posterior.
- Último elemento: varios intentos mezclaron length, [] y acceso; recibió expresión completa con length - 1. Reportó que se adapta al cuarto elemento. No atribuir esa construcción completa a resolución autónoma.
- Recorrido: necesitó esquema de while, contador y condición; confundió modificar juego con incrementar índice, recibió actualización explícita. Corrigió mostrar antes de sumar tras revisión; reportó tres juegos sin undefined. Explicó luego adaptación a cuatro juegos, cero vueltas para array vacío y contador final 3.
- Variación: unió índice/texto/juego correctamente y propuso (indice + 1) solo al mostrar; versión con paréntesis revisada y funcionamiento reportado. Última lectura al cierre muestra otra vez sin paréntesis: console.log("indice: "+ indice+ 1 + "-" + juegos_fav[indice]); produce 01/11/21 por concatenación. Registrado y comunicado, no corregido por el asistente.
- Evidencia: scripts.js final revisado y resultados reportados por alumno, sin ejecución del asistente. Duración de esta continuación no medida. No nueva sesión numerada completada; guía 012 adaptada en práctica. Porcentajes previos pendientes de reevaluación, no aumentados por temas vistos.

## Práctica — 2026-12-12: objetos, funciones y contador integrado

- Recuperó acceso a titulo y explicó id number/estado booleano. Actualización de propiedad requirió guía; asignación encadenada válida, inicialmente sin declarar variable. Confundió cambio de tarea[1] con estado de tarea[0]; comprobó false tras explicación.
- Construyó dos objetos y array común con ayuda en objeto completo frente a propiedad, sintaxis y orden de declaración. Creó segundo objeto correcto; error de uso de tareas antes de const corregido con guía. Limpió ejercicios anteriores por iniciativa.
- Funciones: definió mostrarTarea y conectó prompt correctamente. Duplicó nombre y luego separó en dos funciones válidas; no error funcional conservar ambas. Explicó log frente a return verbalmente; al escribir necesitó guía sobre valor devuelto, alcance de parámetro y captura de resultado.
- CrearMensaje: return concatenado y captura final correctos tras varios intentos; reutilización con CCNA correcta sin cambiar función, explicó independencia de resultados. Integró título de tareas[1] tras corregir selección de primera tarea.
- sumarUno: corrigió Number.numero; return con asignación al parámetro es válido aunque innecesario. Predijo resultado 5 y cantidad externa 4. sumar(a,b) escrita correctamente; no mostró su resultado en ese intento.
- estaPendiente: necesitó separar asignación/comparación, objeto/propiedad y argumento completo/booleano. Función final y llamadas revisadas; resultados true/false reportados. Conteo externo con while construido paso a paso: confundió contadores y return fuera de función. Se aclaró que llamada devuelve condición del if; luego reportó 1, 0 y 2 pendientes para distintos estados.
- Extracción a contarPendientes: explicó que parámetro recibe array completo. Declaró locales con let tras recordatorio. Último archivo: while usa listaTareas.length, if aún usa tareas[indiceTarea], incremento está dentro de while/fuera de if, falta llave de función y return. No llamar a función ni marcar reto terminado. Sintaxis incompleta impide ejecutar el archivo actual; pruebas reportadas corresponden a versiones previas.
- Evidencia: lectura estática y resultados reportados, sin ejecución del asistente. Duración/disponibilidad de hoy no confirmadas. Se mantienen diez sesiones completadas; porcentajes históricos sin nueva medición. Próxima práctica centrada solo en terminar y comprobar función con datos distintos.

## Continuación — 2026-12-13: conteo y búsqueda

- contarPendientes final revisada: locales desde cero, recorrido del parámetro, suma condicional, avance fuera de if y return tras while. Necesitó varios intentos para ubicar return/cerrar función. Reportó 2 con lista de dos pendientes y 0 con vacía; variación de tres objetos corregida tras pistas (estados y propiedad estado_tarea_1), luego reportó 2.
- Explicó que índice permite revisar tareas 0/1/2 y sin avance repetiría la misma; predijo 1/0 en llamadas sucesivas y 0 para tarea completada. No atribuir toda la construcción a autonomía.
- coincideTitulo construida con guía: confundió objetos, textos, booleanos y sintaxis de if; final return tarea.titulo === textoBuscado correcto. Tras confundir salida con datos del objeto, predijo true/false y reportó false/true. Reconoció argumento como objeto completo y que comparar no cambia título.
- buscarTarea construida paso a paso: índice local tras varios recordatorios de ubicación/guardado; corrigió >, return en incremento, if sin llaves, comparación objeto/texto y paréntesis de llamada a coincideTitulo. Final devuelve objeto desde if y null tras while. Llamada corrigió falta de array y texto en su lugar; reportó objeto botar la basura, id 2, estado false; después null para título inexistente y array vacío.
- Archivo final leído: 190 líneas; funciones completas, prueba inexistente y vacía guardadas; prueba de búsqueda exitosa fue sustituida, pero resultado transcrito conservado en conversación. Línea 173 compara tareas[0] con aprender java: false esperado, no cambio de título.
- Evidencia estática y ejecución reportada; asistente no ejecutó código. Tiempo no confirmado. Guía 012 en práctica por protección pendiente y autonomía por consolidar; diez sesiones completadas. Próximo reto de filtrado aún sin intento.

## Continuación — 2026-12-14: manipulación de tareas y métodos de arrays

- Reinicio de scripts.js solicitado expresamente por el alumno por confusión con código acumulado; se vació sin copia y reconstruyó. Ejercicios retirados permanecen como evidencia histórica, no implementación actual.
- Filtrar pendientes: reconstruyó array, recorrido y push con guía; explicó posición fija/índice variable y conservación del origen al añadir a resultados. Reportó lista mixta, todas completadas, una pendiente y vacío. Función revisada con parámetro, locales y return final; al recuperar retorno anticipado contestó que dentro del if devolvería solo la primera pendiente.
- Crear/añadir/completar: necesitó corregir sintaxis de objeto, guardar retorno, argumento ausente, push invertido, objeto frente a texto, nombre duplicado y definición frente a llamada. Funciones finales correctas y ejecución exitosa reportada. Asignación directa a tareas[0].estado_tarea correcta; explicación de mutar frente a crear no contestada de forma independiente.
- splice: llamadas correctas, pero confundió índice inicial y desplazamiento; tras tabla predijo índice 1 y reportó dos tareas restantes. Añadió id 10/11/12; reconoció tareas[0].id === 10. crearTarea aún no recibe/genera id.
- buscarPorId guiada: corrigió condición del while y retorno del array completo; final devuelve objeto o null. Encontrado 10 e inexistente 69 reportados. for corrigió ; final y bloque; for...of corrigió nombre repetido que causaba ReferenceError. Recorridos reportados correctos.
- Variación for...of con if escrita correctamente sin corrección; explicó que false no cumple === true. Concatenación previa requirió cambiar || por +.
- find correcto en primer intento a partir de ejemplo; inexistente devolvió undefined según alumno. filter correcto, pero el alumno confundió estados iniciales con mutaciones posteriores; con ayuda ubicó asignación false antes del filtro y reportó una pendiente. Confundió find/filter con null/undefined; tras repaso explicó array con dos objetos para filter.
- map: confundió objetos con títulos y copió * 2 de ejemplo numérico; corrigió a propiedad. Variación estados correcta sin corrección y [false, true] reportado. Reto filter → map necesitó una corrección: recorrer filter_map en lugar de tareas; final correcto en disco y ["almorzar"] reportado.
- Evidencia: revisiones estáticas de código del alumno y salidas reportadas; sin ejecución del asistente. Ayuda frecuente con mejoras puntuales de autonomía; no declarar módulo dominado. Tiempo real/disponibilidad no confirmados. Diez sesiones numeradas completadas; 012 en práctica y 013 pendiente.
- Progreso orientativo actualizado: 75% de fundamentos etapa 3 y 25% global. DOM propuesto, sin implementación; funciones flecha solo presentadas. Repasos pendientes y siguiente acción arriba.

## Continuación registrada — 2026-12-15: repaso de DOM y datos

- Tras una primera práctica guiada que llegó a renderizado, el alumno vació scripts.js por su cuenta y pidió repasar desde una base pequeña. La implementación anterior no está en el archivo actual; no restaurarla automáticamente. No se conoce la duración ni la distribución exacta entre días de toda la conversación previa.
- Reconstruyó selección de h1/input/form/lista, textContent, submit y preventDefault, creación e inserción de li/botón, classList.toggle, remove y stopPropagation. Añadir, tachar/desmarcar, eliminar una de dos tareas y vaciar input reportados funcionales. Capturas muestran tareas nuevas y objetos en consola; no ejecución del asistente.
- Dificultades corregidas con ayuda: Submit frente a submit, value del input frente al form, creación frente a selección, cierres de callbacks, alcance de nuevaTarea, clase literal nombre-clase frente a completada, array frente a objeto y bucle innecesario para ids. stopPropagation necesitó explicación adicional porque no cambia el resultado visible al eliminar.
- Validación: HTML conserva required, minlength=5 y pattern que exige algún carácter no blanco. El navegador bloquea entradas inválidas antes de submit; por tanto el rechazo reportado no demuestra ejecución del if de JavaScript. trim explicado, sin exigir añadirlo como si faltara validación HTML.
- Datos: array vacío corregido tras intento con llaves; objeto datosTarea corregido tras envolverlo en array; push correcto después de pista. Contador id construido con ayuda tras while fuera de alcance; ids consecutivos reportados. Explicó contador sin bucle, diferencia entre datos y apariencia, cadena vacía y orden de vaciado del input.
- Último ajuste revisado en disco: clic de nuevaTarea invierte datosTarea.completada y alterna clase completada. Comprensión explicada por el alumno; falta prueba específica del booleano tras dos clics. Eliminar sigue afectando solo al DOM; contador y array se reinician al recargar.
- Etapa 4 en práctica, no completada: quedan eliminación en datos, renderizado unificado incluyendo tareas iniciales, filtros visibles, funciones/módulos, JSON/localStorage y reto de depuración con menos ayuda. Sin nueva estimación porcentual ni nueva sesión numerada completada.

## Cierre — 2026-12-15: eliminación en datos y renderizado

- Eliminación previa al renderizado: corrigió findindex por findIndex, comparación fija id=1 por datosTarea.id, log tras return y splice(1,1) por splice(posicion,1). Capturas muestran eliminación de segunda y primera tareas; en la última quedan ids 2/3 en índices 0/1. Alumno explicó id frente a posición y que quitar HTML no borra datos.
- Renderizado construido con ayuda frecuente: corrigió nombre/parámetro de función, sintaxis for...of, asignación invertida y orden elemento.propiedad, y llamada textContent("") por asignación. append/appendChild válidos. No atribuir construcción autónoma.
- Se introdujo return temporal tras renderizar/incrementar/vaciar para evitar duplicación conservando intento anterior. Código oscurecido causó confusión; se explicó que es inalcanzable, no fallo de sintaxis. Añadir reportado funcional.
- Clic dentro del renderizado actualiza objeto y clase. Tras reportar pérdida visual al añadir otra tarea, implementó if(completada) con classList.add; después reportó tachado conservado. Esto comprueba reconstrucción visual desde estado reportada, sin inspección directa del booleano por asistente.
- Pendiente inmediato sin intento guardado: botón Eliminar dentro del renderizado. Antes funcionaba en DOM y array; ahora ese bloque está desactivado por return. No declarar eliminación actual funcional ni restaurarla automáticamente.
- Alumno pidió finalizar por cansancio. Seguimiento actualizado y guía 014 preparada con objetivo único. Etapa 4 y guía 013 en práctica, sin aumentar conteo ni porcentajes; no se conoce duración real.

## Continuación — 2026-12-16: eliminación renderizada y filtros

- Botón de eliminar trasladado al renderizado; corrigió Document/document, textContent como asignación, appendChild con variable y splice con cantidad 1. Capturas previas muestran eliminación intermedia conservando tachado de otra tarea; variación de títulos repetidos e ids distintos practicada. Explicó id frente a índice. No atribuir a captura de títulos repetidos prueba de conservación del tachado.
- filtrarPendientes construida con ayuda en función exterior/callback, parámetro array frente a objeto, propiedad completada frente a estado_tarea y alcance de datosTarea. Explicó que comparación devuelve booleano y filter devuelve array de objetos. Capturas muestran una pendiente frente a dos objetos originales y renderizado de solo la pendiente; entendió ocultar frente a borrar.
- Añadió controles de filtros; corrigió name por value para texto visible. Aprendió a calcular pendientes dentro de la actualización, no una sola vez al cargar. filtroActivo y actualizarVista centralizan elección; añadir/completar/eliminar ya usan esa función.
- Errores corregidos con indicaciones explícitas: ambos botones asignaban todas; pendientes fuera de alcance; return fuera de función durante intento; llamadas elementoTarea.actualizarVista y tareas.splice.actualizarVista. Capturas de ReferenceError/TypeError y código revisado. Reforzar llamada directa frente a método, llaves/alcance y comparación frente a asignación.
- Pruebas finales reportadas: filtro mantenido al añadir, completar oculta de Pendientes y reaparece tachada en Todas; eliminar una pendiente mantiene completada oculta y no recupera eliminada. Asistente no ejecutó navegador ni tests. Ayuda frecuente; no declarar dominio independiente ni aumentar conteo/porcentajes.
- Próximo objetivo: organizar sin borrar automáticamente intentos. Pregunta sobre límites del bloque inalcanzable pendiente. Persistencia aún no iniciada.

## Dudas y repasos

- Reforzar anidación y cierres: inicialmente usó varias ul para elementos individuales, puso a directamente en ul, confundió ul con lu y colocó párrafos dentro de ul. Lo corrigió con pistas y pasos detallados.
- Distinguir estructura válida de apariencia: que el navegador muestre contenido no garantiza que las etiquetas estén bien organizadas.
- Sesión 002: separar head, header y body; main como contenido principal; contenedor directo frente a ancestro; title cambia la pestaña, no la dirección ni el encabezado visible.
- Sesión 005: padding dentro del borde y margin fuera; bottom (abajo) no es button (botón). Cascada comprobada con selectores de clase de igual especificidad: no generalizar «la última regla siempre gana» a selectores distintos.
- Sesión 006: selector frente a propiedad; input frente a button; .clase etiqueta selecciona descendientes, no necesariamente hijos directos. Flexbox organiza hijos directos. min-width significa desde el mínimo y max-width hasta el máximo, ambos inclusive. hover depende del dispositivo de interacción, no solo del ancho.

## Historial de hitos

| Fecha | Hito | Evidencia |
| --- | --- | --- |
| 2026-12-05 | Espacio de aprendizaje preparado | Archivos iniciales y comprobación de herramientas; no cuenta como sesión completada |
| 2026-12-07 | Sesión 001 completada con ayuda | Código del alumno revisado, captura inicial, resultados reportados, cuatro respuestas correctas y modificación puntual independiente |
| 2026-12-07 | Sesión 002: práctica guiada completada | Gestor revisado con dos secciones y footer; variación asistida. Repaso de anidación y semántica pendiente |
| 2026-12-07 | Sesión 003 completada con refuerzo semántico pendiente | Lista y nota colocadas correctamente; código revisado y nota sin punto reportada. Funciones de header/main aclaradas con ayuda |
| 2026-12-07 | Sesión 004 en práctica: primeros controles de formulario | Código revisado; clic en label, escritura y Tab/Shift+Tab reportados. Variación for/id pendiente |
| 2026-12-07 | Sesión 004 completada con ayuda | Variación for/id guiada, envío GET y validación reportados; código final y ayuda visible revisados |
| 2026-12-07 | Sesión 005 completada con ayuda | HTML/CSS revisados; estilos, cascada, borde y teclado reportados; padding/margin requieren repaso de retención |
| 2026-12-07 | Sesión 006: práctica guiada completada | Caja, centrado, media queries, Flexbox y hover; HTML/CSS final revisados y comportamiento reportado. Selectores y min/max necesitan repaso |
| 2026-12-08 | Sesión 007 completada con ayuda | Foco visto en captura; reglas agrupadas y outline 4px revisados; Flexbox móvil guiado. Padding/gap requieren repaso |
| 2026-12-09 | Sesión 008 practicada, necesita repaso | DevTools, desbordamiento provocado y Grid guiados; código revisado. Selección de contenedor/regla y filas/columnas requieren recuperación |
| 2026-12-10 | Sesión 008 completada mediante repaso 009; inicio de JavaScript | CSS final revisado y pruebas reportadas; retos de consola transcritos, conversión/contador/mensaje resueltos sin correcciones al cierre |
| 2026-12-11 | Sesión 010 completada con ayuda y continuación de validación | scripts.js conectado, código revisado, entradas y salidas reportadas; retención de condiciones pendiente de variación independiente |
| 2026-12-11 | Sesión 011 completada con ayuda; while introducido | Variaciones de mensajes, cuenta regresiva independiente y protección guiada; flujo con Cancelar/cero necesita repaso |
