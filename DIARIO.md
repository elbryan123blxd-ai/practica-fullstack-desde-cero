# Diario de práctica

Una entrada por sesión real. Si practicas varias veces el mismo día, usa números distintos. Si un día no practicas, retoma sin reiniciar tu progreso.

## 2026-12-05 — Preparación del espacio

- Tipo: preparación, no sesión completada.
- Realizado por el asistente: estructura de aprendizaje, memoria, ruta, plantilla y primera sesión.
- Herramientas comprobadas: Node.js, npm, Git y comando de VS Code.
- Práctica del alumno: pendiente.
- Próxima acción: escribir el primer encabezado y párrafo en el ejercicio 001.

---

## 2026-12-07 — Sesión 001: Mi primera página

- Estado: completado con ayuda en anidación.
- Tiempo de práctica: no registrado. El compromiso de 2 horas diarias escrito en la página no es duración observada.
- Archivo escrito por el alumno: `ejercicios/001-mi-primera-pagina/index.html`.
- Logros: añadió h1, párrafo de objetivo, título de pestaña, dos secciones con listas y un enlace a su juego favorito, `https://survev.io/`.
- Ayuda recibida: explicación de title frente a h1; ejemplo distinto de ul/li; indicación de mover el enlace fuera de ul; corrección de lu; instrucciones detalladas para separar párrafo y lista.
- Dificultad principal: anidación. Usó ul para cada meta y después párrafos directamente dentro de ul. La versión final contiene listas con li y el párrafo fuera de la lista.
- Comprensión: explicó correctamente title frente a h1, ul frente a li, texto de enlace frente a href y guardar/recargar ante cambios no visibles.
- Reto: sección de compromiso terminada con orientación; después cambió solo el primer li de la segunda lista por una frase sobre dormir ocho horas y conservó los otros dos. Esta modificación se comprobó en el archivo.
- Evidencia: revisiones del código; captura del navegador con título, encabezado y párrafo; listas con puntos y navegación del enlace reportadas por el alumno. El asistente consultó la URL del juego y recibió su página, sin probar el clic en el archivo local.
- Repaso: contenedores, cierres y anidación; comprobar estructura además de apariencia.
- Próximo paso: sesión 002, HTML semántico aplicado al gestor de tareas. Sesión preparada, todavía pendiente de práctica.

---

## 2026-12-07 — Sesión 002: Estructura del gestor de tareas

- Estado: práctica guiada completada; necesita repaso de anidación y semántica antes de avanzar.
- Tiempo de práctica: no registrado.
- Archivo escrito por el alumno: `proyectos/gestor-tareas/index.html`.
- Logros observados en código: documento en español; header con h1; un main con dos section, encabezados h2, lista con tres li y párrafo de uso; footer separado de main dentro de body.
- Errores y correcciones: main inicialmente fuera de body; aperturas main y cierres body duplicados; header fuera de body; segunda section fuera de main; párrafo de uso ausente. El alumno corrigió cada caso con indicaciones detalladas y revisiones sucesivas. Mejoró también la sangría.
- Ayuda recibida: mapas de estructura, analogía de cajas, ejemplos parciales, ubicación exacta de etiquetas y movimientos de cortar/pegar. Algunas revisiones no mostraban cambios guardados; se pidió guardar y confirmar la ruta, sin atribuir una causa no comprobada.
- Comprensión observada: reconoce li como elementos de una lista y footer después del cierre de main. Confundió contenedor directo con body y ul antes de identificar main con pistas. Describió main como agrupación genérica y confundió header con cuerpo; se explicaron sus funciones.
- Repaso title/h1: respondió inicialmente h1 para cambiar la pestaña; cambió title a «Mis tareas de hoy» en el archivo y luego reportó verlo en la pestaña. Al final identificó h1 para el encabezado y «tittle» para la pestaña; se corrigió la escritura a title.
- Evidencia: captura inicial con pestaña, encabezado y párrafo; revisiones del código final. Párrafo de uso y cambio de pestaña confirmados por el alumno. No se realizó una ejecución automatizada del gestor.
- Reto: añadió una segunda sección, pero necesitó ayuda para colocarla dentro de main y añadir el párrafo. Autonomía en variaciones estructurales todavía pendiente.
- Próximo paso: sesión 003, repaso breve en el mismo gestor antes de formularios. Localizar parejas de etiquetas, explicar sus funciones y realizar una variación sin instrucciones de ubicación.

---

## 2026-12-07 — Sesión 003: Repaso de contenedores

- Estado: completado, con refuerzo semántico pendiente.
- Tiempo de práctica: no registrado.
- Archivo modificado por el alumno: `proyectos/gestor-tareas/index.html`.
- Recuperación: identificó los dos h2 dentro de main y ul como contenedor directo de los li.
- Práctica: añadió correctamente una lista de dos pasos en la segunda sección sin instrucciones de línea exacta y conservó el contenido existente.
- Variación: añadió la nota en un p fuera de ul y dentro de section, conservando el párrafo anterior. La consigna sí indicó «después de la lista»; por tanto, hubo orientación de orden, aunque no correcciones posteriores.
- Evidencia: revisión del código final; el alumno reportó que la nota se ve sin punto de lista. Identificó ul como el cierre que la separa de la lista; se precisó </ul>.
- Comprensión: acertó body para el contenido visible y head para configuraciones/title. Describió main como selección/agrupación y header como cuerpo; recibió explicación y un mapa. Después identificó el encabezado propio como parte de header.
- Pendiente: retención de las funciones de main/header y distinción explícita entre contenedor directo y ancestro. No se volvió a comprobar title/h1 en esta sesión.
- Próximo paso: sesión 004, formulario HTML por pasos con recuperación breve de semántica. Todavía no añadir lógica de creación de tareas.

---

## 2026-12-07 — Sesión 004: Primer formulario de tareas (en práctica)

- Estado: en práctica; pausa solicitada por el alumno.
- Tiempo: indicó que disponía de 5 minutos más; no se registró duración real total.
- Archivo modificado por el alumno: `proyectos/gestor-tareas/index.html`.
- Observado en código: form dentro de la primera section, después del h2 y antes de la lista original; label con for="tarea"; input type="text" id="tarea" name="nueva-tarea"; button type="button" con texto final «Add task». Estructura previa conservada.
- Ayuda recibida: ubicación exacta del form, ejemplo de label/input para una ciudad adaptado por el alumno y ejemplo directo del botón. Se explicaron for/id, name y el foco. Al principio no aparecía el form en el archivo guardado; se pidió guardar y se verificó después.
- Resultado reportado por el alumno: pulsar el label coloca el cursor en el campo; puede introducir texto; ve el botón; Tab pasa al botón y Shift+Tab vuelve al campo. El asistente no ejecutó estas interacciones en el navegador.
- Comprensión: identificó for e id como atributos asociados (escribió «fror», corregido verbalmente). Se explicó que el formulario todavía no añade tareas ni las guarda.
- Introducción conceptual a backend a petición del alumno: recorrido formulario/JavaScript/backend/base de datos; ejemplo de POST /tareas con JSON. Respondió correctamente que frontend muestra el formulario, backend procesa la petición, se necesita base de datos para persistencia y los id permiten distinguir tareas. No hay implementación backend ni evidencia de uso práctico de HTTP o base de datos.
- Pendiente: variación de cambiar id y mantener la asociación con label; explicación propia de form/label/input y repaso breve de body/header/main. No se completa la sesión todavía.
- Siguiente acción exacta: pedir el cambio de id sin dar el ajuste resuelto, revisar el código y solicitar prueba de clic en el label tras guardar y recargar.

---

## 2026-12-07 — Sesión 004: continuación y cierre

- Estado: completado con ayuda; continuación de la entrada anterior, no una sesión adicional.
- Tiempo real: no registrado.
- Archivo: `proyectos/gestor-tareas/index.html`, modificado por el alumno y revisado en disco.
- Variación for/id: inicialmente respondió «for e input»; se corrigió a for/id y se indicó cambiar ambos a texto-tarea. Código coincidente y clic en label reportado como funcional. Variación guiada.
- Envío: el botón seguía type="button" y el alumno reportó validación solo con Enter. Se detectó en código y se indicó submit; después reportó validación también al hacer clic.
- Validación: añadió required, minlength="5" y pattern=".*\S.*" con instrucciones. Reportó aviso para campo vacío, longitud insuficiente y cinco espacios; texto válido permitido. Cinco espacios inicialmente produjeron cinco + en la URL antes de añadir pattern.
- GET y name: reportó index.html?nueva-tarea=comprar+pan y después index.html?Descripcion=1234123 al cambiar name. Se explicaron parámetros, codificación del espacio y envío GET predeterminado a la misma página. No hay backend ni persistencia.
- Ayuda visible: primero escribió un h2 fuera de form, luego p fuera de form. Tras varios movimientos guiados terminó con p dentro de form antes del label. Se corrigió el texto «los espacios no cuentan»: cuentan para minlength, pero pattern bloquea contenido compuesto únicamente de espacios en blanco.
- El atributo title del input fue sugerido, pero no está en el código final revisado; la explicación sí quedó visible en un párrafo.
- Comprensión final: distinguió for/id y explicó id como identificador conectado al label; describió name como nombre en URL, precisado por el tutor como nombre del dato enviado, visible en URL al enviar mediante GET.
- Evidencia: código final revisado; ejecución, mensajes de validación y resultados de URL reportados por el alumno. No se ejecutaron pruebas automatizadas ni clics del asistente.
- Repaso pendiente: funciones de form/label/input y head/header/body/main con palabras propias; anidación sin instrucciones exactas. Finalizar con ayuda no demuestra dominio autónomo.
- Próximo paso: sesión 005, primeros estilos CSS, empezando con recuperación breve de HTML. No se ha iniciado CSS todavía.

---

## 2026-12-07 — Sesión 005: Primeros estilos CSS y continuación

- Estado: completado con ayuda. Clases, cascada y caja fueron continuación de esta sesión, no sesiones adicionales.
- Tiempo real de práctica: no registrado.
- Archivos escritos por el alumno: `proyectos/gestor-tareas/index.html` y `proyectos/gestor-tareas/styles.css`.
- Recuperación HTML: distinguió head como configuración y header como cabecera visible; se afinó que header es la presentación dentro de body.
- Enlace CSS: creó el archivo vacío, pero escribió rel como etiqueta, una coma entre atributos y cierre </rel>; luego conservó coma y </link>. Corrigió con ejemplos explícitos. Enlace final válido revisado en head.
- Reglas: escribió body con font-family, line-height y padding; h1 con color final red. Identificó correctamente selector, propiedad y valor. Reportó cambio de letra y solo del h1, y recorrido Tab/Shift+Tab conservado.
- Espaciado: añadió margin-bottom a section y resolvió button con margin-top 12px correctamente. Confundió inicialmente bottom con button. Probó display:block con ejemplo directo, lo quitó por preferencia y esa ausencia está confirmada en CSS.
- Clases y cascada: añadió tareas a ambas secciones y también instrucciones a la segunda. Con orientación comprobó reutilización, combinación, ausencia de efecto del orden de palabras en class y cambio de fondos al mover reglas de igual especificidad. Orden final: .tareas primero, .instrucciones después; colores aqua y brown.
- Modelo de caja: inicialmente eligió margin para espacio interior y dijo que padding quedaba fuera del borde. Recibió explicación y pruebas guiadas aumentando padding y añadiendo border; reportó que crece el fondo y lo rodea el borde. Finalmente eligió padding para espacio interior y margin-bottom para separación exterior. Falta comprobar retención independiente.
- Estado final revisado: body padding 24px; section margin-bottom 32px; button margin-top 12px; .tareas padding 10px y border 2px solid black; .instrucciones background-color brown. HTML conserva formulario, tareas y footer; h1 personalizado por el alumno a «Tareas de mama».
- Evidencia: revisión estática de HTML y CSS; cambios visuales y teclado reportados por el alumno. No se ejecutó navegador ni pruebas automatizadas del asistente.
- Ayuda: ejemplos directos de enlace, display, clases, cascada y borde; pistas y cambios guiados para padding/margin. Identificación de partes de regla y regla button resueltas correctamente por el alumno.
- Próximo paso: sesión 006, repaso de caja/clases con una variación pequeña antes de ancho y adaptación de pantalla.

---

## 2026-12-07 — Sesión 006: repaso, diseño adaptable y Flexbox

- Estado: práctica guiada completada, con repaso de autonomía pendiente. Incluye continuaciones de centrado, media queries, Flexbox y hover; no se cuentan sesiones nuevas por cada concepto.
- Tiempo: dijo disponer de 1 hora y 20 minutos y más tarde de 5 minutos restantes. Duración real no medida; no se registra como 75 u 80 minutos realizados.
- Archivos escritos por el alumno y revisados al cierre: `proyectos/gestor-tareas/index.html` y `proyectos/gestor-tareas/styles.css`.
- Caja y cascada: al pedir propiedad de espacio interior respondió section; recibió distinción selector/propiedad y padding. Añadió padding 20px a .instrucciones; modificó margin-bottom general a 48px correctamente. Predijo fondo aqua al poner .tareas después; el tutor dio también la predicción de padding 10px. Reportó restauración al devolver el orden. Variación orientada, no completamente independiente.
- Ancho y centrado: escribió max-width 800px y margin-inline auto. Para agrupar selectores escribió primero main h1, .p; corrigió a header, main, footer con ejemplo directo. Reportó adaptación a 375px. En el intercambio previo se comentaron capturas de alineación y ancho estrecho; no se volvieron a inspeccionar durante este registro.
- Media query: escribió inicialmente padding 48px, segunda condición min-width y margen en body. Tras un esquema corrigió los valores, pero anidó section dentro de body; recibió la estructura explícita de reglas hermanas dentro de @media. Confundió varias veces min/max y comparación 1200/900; después reconoció 1200 mayor que 900 y 800 superior al máximo de 600. Retención independiente pendiente.
- Reportó prueba de margen móvil 16px frente a 48px general. El archivo final conserva 24px en móvil: diferencia registrada, sin modificar su código.
- Flexbox: identificó input y button como controles a agrupar y los colocó correctamente en div.entrada-tarea, dejando ayuda/label fuera. Escribió display flex, gap y align-items; retiró margen superior del botón; input con flex-grow 1. Reportó campo alargado y formulario sin desbordar a 375px.
- Selectores: confundió campo con botón y respondió div al preguntar por el botón descendiente. Recibió ejemplos .entrada-tarea input y .entrada-tarea button. Solicitó pausa porque se había perdido; se retomaron tres selectores y cambios pequeños. Explicó correctamente que gap pertenece al contenedor y separa sus elementos.
- Botón: añadió padding 8px 12px; escribió font-family al pedir negrita y después corrigió con font-weight bold. Probó fondo habitual verde y hover amarillo; al cierre ya no hay fondo verde y hover es lightblue.
- Hover: primero cambió el fondo de la regla normal; recibió regla :hover separada. Reportó diferencias en emulación táctil y funcionamiento al pasar/retirar ratón fuera de ella. Explicó hover como cursor cerca; se precisó encima.
- Explicación final: reconoció contenedor completo, input como campo y button:hover como estado del botón. No demuestra aún escritura autónoma de todas las reglas; repetir recuperación breve al retomar.
- Estado guardado: gap 34px; input flex-grow 1; botón con padding, Arial y bold; hover lightblue; media query max-width 600px con body padding 12px y section margin-bottom 24px; ancho máximo compartido 800px. Formulario y validación conservados en HTML.
- Evidencia: revisión estática final; interacción, ancho estrecho y cambios visuales reportados por el alumno. No se ejecutó navegador ni prueba automatizada al registrar; teclado tras Flexbox sin comprobar.
- Estimación solicitada: alrededor de 10% de la ruta completa, orientativa por cobertura y autonomía, no porcentaje medido de dominio. HTML y parte de CSS practicados; etapas 3–9 pendientes de implementación.
- Próximo paso: sesión 007, recuperar selectores/min-max y practicar foco visible con teclado, un objetivo pequeño.

---

## 2026-12-08 — Sesión 007: foco y Flexbox adaptable

- Estado: objetivo de foco completado con ayuda; continuación adaptable guiada. Retención de espaciado necesita repaso en sesión 008.
- Tiempo: declaró unos 40 minutos disponibles y posteriormente 30, 7 y 3 minutos restantes. Duración real no medida; no convertir disponibilidad en tiempo realizado.
- Archivos escritos por el alumno y revisados al cierre: `proyectos/gestor-tareas/index.html` y `proyectos/gestor-tareas/styles.css`.
- Recuperación: identificó input dentro del contenedor entrada-tarea. Reportó indicador inicial y navegación Tab/Shift+Tab.
- Foco: escribió inicialmente .entrada-tarea:focus-visible, corregido al botón. Una captura mostraba foco en campo; tras Tab otra mostró claramente contorno azul oscuro del botón. Añadió regla de input tras un primer guardado sin cambios. Agrupó selectores con coma, inicialmente dejando input sin prefijo de clase; corrigió con explicación de selectores independientes.
- Variación: cambió outline a 4px conservando darkblue y outline-offset 2px, revisado en archivo. Eligió focus-visible cuando se llega con Tab y outline-offset para alejar contorno. Reportó grosor mayor sin mover controles y formulario completo a 375px.
- Flexbox adaptable: predijo columna a 375 y fila a 800. Anidó .entrada-tarea dentro de section; corrigió la llave con esquema. Colocó stretch primero en regla general duplicando center; lo movió a media query. El tutor corrigió su propia indicación inicial sobre el orden, y el alumno trasladó el bloque @media al final.
- Separación: escribió gap 12px primero en regla general junto al de 34px; corrigió ubicación al bloque móvil y después lo cambió a 20px. Confundió mayor/menor de 600 y dijo fila a exactamente 600; recibió tabla y reportó prueba de 600/601. Al final reconoció 34px general a 700px, aunque explicó inicialmente prioridad en lugar de condición.
- Contenido largo: conservó «Añadir nueva tarea pendiente» en botón y reportó que cabe en 375/800px, con botón más ancho. No se provocó ni depuró un desbordamiento.
- Dificultad final: respondió outline para espacio dentro del botón y outline-offset para separación campo/botón; después eligió gap para interior. Prueba guiada de padding 20px 12px le permitió reportar más espacio arriba/abajo del texto. Archivo final volvió a padding 8px 12px. No hay evidencia de retención independiente de padding/gap.
- Ayuda: ejemplos parciales/directos, esquemas de llaves, ubicación de declaraciones y corrección de cascada. Variación de grosor resuelta y revisada; adaptación móvil requirió varios ajustes guiados.
- Estado final: gap general 34px, center; foco compartido 4px darkblue y offset 2px; media query max-width 600px al final, con body padding 12px, section margin-bottom 24px y .entrada-tarea column/stretch/gap 20px. Formulario y validación conservados.
- Evidencia: revisiones de HTML/CSS y captura visible de foco en botón; desplazamiento con teclado, anchos y apariencia de pruebas reportados. No se ejecutaron navegador ni pruebas automatizadas del asistente al registrar.
- Próximo paso: sesión 008, distinguir padding/gap con dos cambios aislados, predicción y explicación; sin añadir conceptos nuevos.

---

## 2026-12-09 — Sesión 008: espaciado, DevTools y continuación de Grid

- Estado: necesita repaso; no se suma a completadas. Hubo progreso práctico, pero al cierre todavía confundía selector/contenedor con @media. DevTools y Grid fueron continuación de esta práctica, no sesiones adicionales.
- Tiempo real: no registrado. Declaró 1h30 restante durante la sesión, después 1h, 45min y 15min. No inferir duración acumulada a partir de esas estimaciones.
- Archivos escritos por el alumno: `proyectos/gestor-tareas/index.html` y `proyectos/gestor-tareas/styles.css`, revisados al cierre.
- Espaciado: invirtió padding/gap inicialmente. Probó padding vertical y horizontal, distinguió que segundo valor cambia lados; identificó gap como separación entre controles tras observarlos. Resolvió gap general 40px conservando móvil y posteriormente gap móvil 28px; padding final 16px 32px revisado. Al explicar volvió a decir separación del contorno para padding; se corrigió y eligió padding entre dos opciones.
- Adaptación: reportó que cabe a 320, 375 y alrededor de 601px. Captura mostraba 614px, no exactamente 601. Input de una línea no muestra frase larga completa: reportó poder recorrer inicio/final sin pérdida. No confundir desplazamiento interno del texto con desbordamiento de la caja.
- DevTools: localizó padding 12px 30px, editó temporalmente a 24px 30px y reportó restauración al recargar. Guardó después en editor y comprobó persistencia al recargar. Observó gap general tachado a 375px y activo a 800px; predijo separación al probar 70px temporalmente. Pruebas guiadas, resultados reportados.
- Desbordamiento: añadió min-width 500px temporal en element.style del input. Captura a 393px muestra campo saliendo por derecha; desactivó declaración y reportó corrección, luego recargó. Reconoció que mínimo 200 cabe con 300 disponibles y eligió min-width 150px para mínimo. Tutor precisó que el límite afecta al elemento seleccionado. No queda estilo temporal en HTML guardado.
- Grid: añadió clase lista-tareas al ul de tareas y una cuarta tarea sobre su gato. Predijo bien cuarta tarea en segunda fila/segunda columna con dos columnas. En tres columnas predijo ubicación incorrecta; recibió mapa. Confundió cuatro columnas con cuatro filas; después acertó dos filas con dos columnas y cuatro con una. Reportó cambio de una/dos columnas a 600/601px.
- Alcance: dijo regla general para gap en todos los tamaños, pero lo escribió en regla móvil; corrigió con ayuda. Al pedir gap móvil de lista cambió gap de entrada-tarea, luego reportó corrección. Al cierre contestó fuera de @media sin clase y después @media como selector; reconoció lista-tareas al elegir entre dos clases. Necesita práctica independiente para asociar grupo y selector.
- Ayuda: dibujos de cajas/filas, valores y ubicaciones explícitos, selección entre opciones y revisión de archivos. Hubo variaciones correctas puntuales; no demostrar dominio autónomo por haber seguido todas las pruebas.
- Estado final revisado: entrada-tarea gap general 40px/móvil 18px; botón padding 16px 32px; lista Grid de cuatro columnas y gap 20px general, una columna/gap 10px móvil. Último li guardado «Pasear a pelusa». Durante el diálogo se reportó «Acariciar a Pelusa», dos columnas finales y separación móvil del formulario 28px; registrar diferencias sin sobrescribir trabajo del alumno.
- Evidencia: revisiones estáticas de HTML/CSS, capturas de desbordamiento y Grid, pruebas de navegador reportadas por el alumno. No ejecución ni pruebas automatizadas del asistente al cerrar. Formulario sigue sin añadir/persistir tareas.
- Porcentaje: se conserva alrededor del 10% global orientativo. Mayor cobertura de CSS y primer uso de Grid/DevTools; autonomía todavía en consolidación, sin aumentar por número de propiedades vistas.
- Siguiente paso: guía 009, identificar contenedor, propiedad y condición para una sola modificación independiente; después valorar completar 008.

---

## 2026-12-10 — Cierre del repaso CSS e inicio de JavaScript

- Estado: sesión 008 completada mediante guía de repaso 009, sin sumar dos sesiones por el mismo objetivo. Bloque introductorio CSS cerrado con retención y depuración autónoma pendientes de seguimiento. Etapa 3 JavaScript en práctica; primer bloque de consola realizado.
- Disponibilidad reportada: dos horas y después una hora y media restante. Tiempo real no medido.
- CSS: inicialmente confundió .lista-tareas con .entrada-tarea, direcciones de padding y gap con padding. Recibió mapas de HTML, opciones, valores explícitos y ayuda para seleccionar el elemento correcto en DevTools. Localizar padres y resaltar sus cajas ayudó más que repetir preguntas abstractas.
- Progreso: resolvió variaciones de separación móvil de campo/botón y padding vertical; explicó 600px inclusive y por qué una declaración móvil posterior no participa a 800px. Reportó valores en Computed y comparación de 375/800px. Se explicó que las propiedades se resuelven por separado: retirar gap móvil no requiere retirar la columna móvil.
- Reto final: lista general dos columnas/gap 24px; móvil una columna/gap 16px; botón padding 12px 24px en todos los tamaños, foco y Flexbox conservados. Primer intento tenía gap: 16 sin unidad; tras indicación corrigió. Archivo final leído al registrar confirma todos esos valores. Reportó adaptación y foco con Tab. No pruebas ejecutadas por el asistente; desbordamiento previo corregido con guía, no demostrar diagnóstico autónomo.
- Formulario: reportó parámetro Descripcion en URL tras envío válido. Se aclaró diferencia entre enviar por GET y añadir/persistir tareas. HTML sigue sin scripts.
- JavaScript: ejercicios en consola de números y strings, concatenación, orden de izquierda a derecha, paréntesis, variables const/let, reasignación, suma/resta de contador, mensajes, conversión Number y NaN.
- Comprensión: predijo texto frente a referencia a variable, const frente a let y error al reasignar const. Predijo y comprobó mediante transcripción que un mensaje construido con contador 6 conserva ese texto aunque el contador pase a 5. Comprendió Number("12") + 3 y Number("15") + 2.
- Ayuda/dificultades: concatenación encadenada corregida con pasos; varias declaraciones sin const/let; contador reiniciado en vez de continuado; mensajes sin espacio o incompletos. Se dieron correcciones explícitas tras intentos. Escribió NUN/nan al responder sobre NaN; el resultado real de cada caso se pidió por separado. Corrigió por sí mismo una ç extra en nombre (ReferenceError) y un espacio faltante en mensaje.
- Evidencia independiente al cierre: escribió const textoCantidad = "4"; let totalTareas = Number(textoCantidad); totalTareas = totalTareas + 1; y concatenó mensaje con resultado 5, sin corrección funcional. Explicó que la tercera línea fallaría con const por reasignación. Otras variaciones correctas: mascota/mensaje y actualización de contador sin redeclaración.
- Evidencia: HTML/CSS revisados en disco; resultados de navegador reportados; JavaScript y salidas transcritos por el alumno. Sin archivo JS persistido ni ejecución del asistente.
- Avance global: alrededor del 15%, estimación orientativa por mayor autonomía en CSS e inicio de lógica. No representa dominio medido, duración ni suma de sesiones. Ocho sesiones numeradas completadas; guía 009 usada como repaso de 008.
- Siguiente paso: guía 010, recuperar const/let/Number y escribir un primer archivo JavaScript conectado al gestor, mostrando un resumen en consola; eventos/DOM todavía pendientes.

---

## 2026-12-11 — Sesión 010: archivo JavaScript y continuación de validación

- Estado: objetivo de archivo/consola completado con ayuda; continuación de condicionales y validación practicada con ayuda. Nueve sesiones numeradas completadas; no sumar una por cada concepto de esta continuación.
- Tiempo: declaró 1h30 disponibles al comenzar y mucho tiempo más adelante; duración real no medida.
- Recuperación: convirtió texto a número, inicialmente usó var, calculó incremento en declaración y omitió declaración del mensaje. Corrigió por sí mismo un + faltante. Tras indicación escribió const/let, conversión e incremento por separado y un mensaje coherente.
- Archivo: creó scripts.js, escribió contador/mensaje y console.log. Copió nombre saludo.js del ejemplo y situó script entre head/body. Captura mostró archivo no encontrado y variable no definida; corrigió ruta y posición con instrucciones explícitas. HTML final revisado carga scripts.js antes de cerrar body.
- Variación: cambió texto inicial a 6, predijo 8 al sumar 2 y luego cambió a sumar 1 para obtener 7. Reportó ejecución automática, explicó que recargar reinicia desde valor inicial y que un mensaje creado antes del incremento conserva el valor anterior.
- Comparaciones/condicionales: respondió bien 7 > 0 y 0 > 0; primero comparó ResumenHoy con cero y corrigió a contador tras revisión. Escribió if con copia tareitas y mensaje propio. Añadió else y estructura anidada; intentó break para pasar a siguiente bloque y recibió explicación. Probó número y cero.
- Prompt/validación: propuso pedir cantidad al usuario; implementó prompt con orientación. Una palabra produjo NaN y entró inicialmente al mensaje de tareas terminadas. Se explicó que else cubre condición falsa, no solo cero. Confundió repetidamente isNaN hasta separar conversión/comprobación; requiere repaso independiente.
- Negativos/enteros: predijo rama de cero para negativo y escribió una cadena anidada funcional que distinguía positivo, negativo y cero. Pidió comparación y recibió solución más plana con else if. Confundió enteros con cantidades válidas; practicó isInteger y comparación con false. Implementó rama de decimales y reportó cinco casos correctos.
- Restauración: tras borrado accidental pidió devolver código; asistente restauró la última versión revisada con isInteger. Esta edición fue ayuda directa, no autoría independiente del alumno.
- Vacío: intentó tareasPendientes === " "; recibió explicación de Number("") = 0 y condición sobre texto original. Añadió trim con indicación para espacios. Cancelar produjo TypeError por trim sobre null; añadió guardia null antes de trim con ejemplo resuelto.
- Comprensión al cierre: distinguió aceptar vacío ("") de cancelar (null); tras corrección explicó que la primera rama coincidente omite el resto de la cadena y predijo que una instrucción fuera de ella sí se ejecutaría. No demostrar aún una variación completa de validación sin ayuda.
- Pruebas reportadas: palabra, decimal, negativo, positivo, cero, vacío, espacios, Cancelar. En una prueba introdujo 2 en vez de 3 y aclaró por qué apareció 2; resultado coherente. Captura de error de carga y transcripciones de consola; archivos leídos al cierre, sin ejecución del asistente.
- Estado final revisado: const textoInicial = prompt(...), const tareasPendientes = Number(textoInicial), ramas null, texto.trim vacío, NaN, no entero, negativo, positivo y cero. index.html conectado. El formulario no añade tareas a la lista y no guarda datos.
- Estimación orientativa actual: global alrededor del 20%; fundamentos de JavaScript (etapa 3) alrededor del 25% practicado y 75% pendiente, incluyendo consolidación. No medición exacta de dominio ni tiempo. Quedan bucles, funciones, arrays, objetos, alcance y retos integrados; etapa 4 después será DOM/eventos/persistencia.
- Próximo paso: guía 011, retención de validación y pequeña variación independiente; bucles después de comprobar esa base. Evitar ampliar a muchos conceptos antes de una recuperación.

---

## 2026-12-11 — Continuación: sesión 011 y primeros bucles

- Estado: objetivo de variaciones de decisiones completado con ayuda; bucles/protección en práctica. Diez sesiones numeradas completadas, sin contar cada reto como otra sesión. Continuación del mismo día local, no nueva fecha de práctica.
- Disponibilidad: indicó mucho tiempo; duración real no medida.
- Recuperación: respondió mensajes en lugar de valores de prompt; luego identificó null y "". trim necesitó ejemplos y comprobaciones; confundió espacios con contenido, después identificó texto conservado. No asumir retención independiente de toda la validación.
- Mensajes: propuso === 1, explicó prioridad antes de > 0 y personalizó mensaje con guía. Reportó casos 1/2. Añadió rama de muchas tareas sin solución completa; usó >= 10 en vez de > 10, corrigió tras indicación y reportó límites 10/11. Explicó isInteger(2.5), comparación con false y aviso de entero antes de rama > 10.
- While: predijo vueltas 0/1/2 y bucle infinito sin actualización. Primer archivo <= 4 empezaba en 0; corrigió inicio y texto con pistas. Cuenta regresiva 3/2/1 resuelta sin código completo y salida transcrita; predijo finales 0 y -1 para condiciones > 0 y >= 0.
- Contador independiente: inicialmente mezcló vueltas y pendientesPrueba y dejó felicitación dentro; corrigió con guía. Redeclaración de let al pegar bloque también guardado en scripts.js produjo SyntaxError, resuelto al usar recarga sin pegar de nuevo. Transcribió salidas 3/2/1 y mensaje final; reportó caso inicial cero sin vueltas.
- Anidación: recibió ejemplo if/else dentro de while. Archivo sin decremento produjo bucle infinito; reportó ralentización del navegador. Se detectó estáticamente y se pidió cerrar pestaña y corregir antes de ejecutar. Añadió resta fuera de ramas, dentro de while; explicó posteriormente que restar solo en else dejaría 1 indefinidamente. Salida final transcrita coincide.
- Variación: quiso mantener dos mensajes especiales en vez de sustituir uno. Corrigió elif por else if y error pendientesPruena con ayuda; salida 3/2/1 personalizada transcrita, predicción desde 2 correcta.
- Integración con prompt: escribió let pendientesPrueba = tareasPendientes correctamente en primer intento revisado. Atribuyó incorrectamente entrada del bucle con decimal a que no se cumplían condiciones previas; se aclaró que aviso no detiene código posterior. Predijo descenso decimal hasta -0.5.
- Protección &&: recibió explicación y ejemplo de edad/entrada, escribió guardia numérica propia con >= 0 y isInteger. Ajustó > 0 y ubicación de felicitación con pistas. Resultados 3/2.5/0 transcritos; else redundante generaba mensaje inválido para cero. Quitó rama tras indicación y reportó solo mensaje de tareas terminadas con cero.
- Última retención: creyó que Cancelar mostraría felicitación. Recibió explicación de Number(null) y guardia > 0 falsa. Pregunta posterior sobre negativo quedó sin respuesta por cierre. No marcar comprensión del flujo protector como consolidada.
- Archivo final leído: validación original, ramas 1/>10, copia del contador, if entero positivo con &&, while descendente, mensajes 2/1, decremento cada vuelta y felicitación dentro del if; sin else redundante. No ejecución del asistente; evidencia estática y salidas reportadas/transcritas por el alumno. No hay tareas reales completadas ni persistencia.
- Estimación pedagógica: global se mantiene alrededor del 20%; etapa 3 pasa de aproximadamente 25% a 35% practicado (65% pendiente) por variaciones y cuenta regresiva independiente. No dominio medido ni porcentaje de tiempo; consolidación de bucles/flujo, funciones, arrays, objetos, alcance y retos integrados pendientes.
- Siguiente: guía 012, repaso pequeño de flujo con Cancelar/cero/positivo y una variación independiente. No añadir repetición de prompt o funciones antes de comprobar esta base.

---

## 2026-12-11 — Continuación: experiencia previa y repaso de arrays/objetos

- Estado: diagnóstico y repaso en práctica; guía 012 adaptada, objetivo original de protección aún pendiente. Se mantienen diez sesiones numeradas completadas. Misma fecha local; tiempo real no medido.
- Contexto nuevo reportado: conocimientos de HTML, CSS, JavaScript, TypeScript, Docker, GitHub Actions y consultas MySQL; React/Node.js nuevos. Pide consolidar. Propuesta: diagnóstico práctico selectivo para evitar repetir lo demostrado. Experiencia en esas herramientas no comprobada todavía aquí; porcentajes históricos no evalúan todo su conocimiento y estimaciones horarias anteriores requieren reevaluación.
- Objetos: primer intento carecía de =, usaba = en propiedades y String/Number/Boolean como si declararan tipos. Con pistas y ejemplo de producto, corrigió hasta objeto válido con título, id 1 y estado false. No se completó acceso a propiedad ni lista de objetos.
- Arrays: intentó Array(tareas) = [lista_insana]; pidió bajar dificultad. Escribió listas de comidas/juegos con valores propios; accedió correctamente a 0/1/2, reportó resultados. Corrigió null por undefined al consultar índice inexistente. Acertó length 3/último índice 2. Para último elemento recibió expresión completa después de varios intentos de sintaxis.
- Vacío: confundió length con 1 y cálculo de índice con valor encontrado. Mediante pasos y prueba [] [-1] reportó undefined. Más tarde respondió bien length 0 y bucle sin vueltas; verificar retención otro día.
- While con array: necesitó repasar sintaxis, contador variable y límite exclusivo. Modificaba juegos_fav[indice] en vez de indice; se explicó riesgo de no avanzar y recibió incremento explícito. Corrigió orden de mostrar/incrementar con guía, reportó tres juegos sin undefined.
- Variaciones: añadió índice y juego al mensaje; para numerar desde 1 escribió (indice + 1) y mantuvo acceso por indice, revisado correctamente y salida reportada. Explicó adaptación a cuarto elemento, condición falsa para vacío y contador final 3.
- Última lectura al cerrar: scripts.js línea 60 perdió paréntesis y quedó "indice: " + indice + 1 + "-" + juegos_fav[indice]. Esto concatena 01/11/21, aunque antes reportó versión correcta. Se comunicó hallazgo; archivo no editado. Diferenciar última versión de evidencia anterior.
- Evidencia: revisión estática de intentos en scripts.js y pruebas reportadas, sin ejecutar código por el asistente. Código de ejercicios escrito por alumno, con ayuda detallada registrada. No aumentar porcentaje por exponer conceptos ni marcar arrays/objetos dominados.
- Próximo paso exacto: intento de console.log para título de lista_insana (pregunta pendiente), recuperar suma frente a concatenación en línea 60 y variación breve de índices. Luego volver al flujo protector de 012. Mantener un objetivo pequeño y avanzar a funciones/DOM/asincronía según diagnóstico antes de React/Node.js.

---

## 2026-12-12 — Objetos, funciones y extracción del contador (en práctica)

- Estado: sesión 012 adaptada en práctica; reto integrado incompleto. Diez sesiones numeradas completadas se mantienen. Disponibilidad y duración de hoy no confirmadas.
- Objetos: mostró titulo desde objeto y predijo booleano/id numérico correctamente. Actualizar propiedad necesitó corregir asignación en corchetes y variable no declarada. Array inicialmente contenía booleano; corrigió a objeto completo, lo comprobó por consola según transcripción. Accedió a titulo desde tareas[0] tras confundir crear array con consultar propiedad.
- Dos tareas: segundo objeto correcto, inicialmente dos arrays y console.log con corchetes. Con guía unificó array y corrigió uso antes de declaración; salida de dos objetos transcrita. Limpió código anterior voluntariamente. Cambió segunda tarea y título de primera con asignaciones encadenadas válidas; confundió efecto sobre primera/segunda y comprobó false tras explicación.
- Funciones: mostrarTarea y prompt conectados en intento revisado. Nombre duplicado reemplazaba primera declaración; lo resolvió con mostrarTarea2, válido aunque duplicación de lógica. Explicación verbal log/return correcta, escritura de return requirió práctica (texto fijo, parámetro fuera de alcance, return vacío). CrearMensaje final devuelve texto y guarda resultado; reutilización con CCNA correcta y resultado reportado. Combinó función con tareas[1].titulo tras corregir referencia a primera tarea.
- Números: sumarUno pasó de Number.numero a return numero = numero + 1 (válido, simplificación sugerida). Predijo 11 y variable externa conservada en 4. sumar(a,b) correcta sin corrección del return; llamada con 4/5 guardada, sin log en intento.
- Predicado estaPendiente: inicialmente asignaba false al parámetro, luego comparaba objeto completo y pasaba booleanos. Corrigió con guía a tarea.estado_tarea === false y llamadas con objetos. Explicó papel del parámetro y reportó true/false.
- Conteo externo: no sabía que solo se suman pendientes; después predijo 1. Necesitó distinguir índice y total, quitar return fuera de función, conservar incremento fuera de if y pasar objeto sin comparación adicional. Conteo final revisado correcto. Solicitó explicación de true/false: se siguió llamada hasta return y condición del if; reconoció función reutilizada. Reportó casos 1 pendiente, ninguna (0) y todas (2). No ejecutados por asistente.
- Extracción: se perdió al pedir convertir a función; entendió después que listaTareas recibe array completo. Estructura y locales creadas paso a paso; primer intento reasignaba globales sin let, corregido. Añadió if/suma por iniciativa durante paso del incremento.
- Punto exacto al cerrar, archivo leído: función desde línea 128, locales con let, while(indiceTarea < listaTareas.length), if(estaPendiente(tareas[indiceTarea])), suma y avance. Falta usar listaTareas en if, una llave para cerrar función y return del total fuera del while. Archivo actual sintácticamente incompleto; no atribuir ejecución de esta versión ni función completada. Últimas correcciones solicitadas no guardadas al cierre.
- Ayuda: pistas, ejemplos mínimos y líneas explícitas cuando persistían dificultades; ejercicios escritos por alumno, sin edición del asistente. Archivos de práctica de juegos/comidas ya no presentes tras limpieza del alumno, conservada.
- Próximo paso: localizar cierres/array recibido, completar con ayuda progresiva; después return tras while y llamada. Verificar [] y arrays nuevos de estados distintos para detectar dependencia de tareas global. No añadir otro concepto antes de variación independiente. Mantener repaso de guardia Cancelar/cero pendiente y estimaciones de progreso sin incremento automático.

---

## 2026-12-13 — Continuación: contar, comparar y buscar tareas

- Estado: conteo y búsqueda guiados terminados; sesión 012 adaptada sigue en práctica. Objetivo original de protección con Cancelar/cero sin nueva demostración; diez sesiones numeradas completadas. Tiempo disponible y duración no confirmados.
- Recuperación de return: primero predijo 1 al terminar tras primera tarea completada; corrigió a entender retorno anticipado con ejemplo y predijo total 1 tras recorrido completo. Ubicación en código requirió varios intentos: dentro de if, antes de incremento y llave faltante. Final contarPendientes revisado correcto con parámetro/locales y return posterior al while.
- Pruebas reportadas de conteo: 2 con tareas y 0 con vacío; predijo 1/0 para llamadas separadas y 0 para tarea completada. Variación de tres objetos primero tenía dos true y propiedad estado_tarea_1; con pistas corrigió a una completada/dos pendientes y reportó 2. Reutilización lograda con corrección de datos, no variación enteramente autónoma.
- Explicación propia correcta: índice revisa tarea 0/1/2 y sin avanzar repetiría la misma. Se explicó riesgo de incremento condicionado al estado.
- coincideTitulo: primer intento if con dos puntos/||, después comparaciones contra texto fijo/true y if adicional. Tras pistas explícitas dejó return tarea.titulo === textoBuscado. Confundió inicialmente salida con título/estado; después predijo true/false. Llamadas correctas tras añadir log; reportó false/true. Comprendió objeto completo como argumento y conservación del título al comparar. Corrigió titulo[0] a tareas[0].
- buscarTarea: estructura vacía correcta, índice inicialmente externo y sin cambio guardado; movido al interior tras recordatorios. While inicialmente > sin llaves y con return en incremento; corregido paso a paso. If comparaba objeto/texto y controlaba incremento; recibió llamada explícita a coincideTitulo y corrigió paréntesis. Return objeto dentro de if y null tras while añadidos con guía.
- Llamada de búsqueda: primero texto sin array y coma final, luego dos textos; corrigió a tareas como primer argumento tras pistas. Resultado transcrito: {titulo: 'botar la basura', id: 2, estado_tarea: false}. Reportó null para título inexistente y para []. Para vacío respondió inicialmente que no se indicó tarea; se precisó array sin elementos, condición 0 < 0 falsa.
- Última revisión en disco: scripts.js 190 líneas, funciones completas; llamadas guardadas de conteo 1/vacío/tres objetos, coincidencia false/true y búsqueda inexistente/vacía. Búsqueda exitosa probada según transcripción, llamada luego sustituida. No ejecutado por asistente ni prueba automatizada; revisión estática no equivale a ejecución.
- Ayuda: preguntas, pistas y líneas explícitas ante dificultad persistente; alumno escribió ejercicios. Reforzar argumentos y tipos, variables locales, llaves, condición y avance siempre, comparación frente a asignación y retorno anticipado frente a acumulación.
- Avance comunicado: fundamentos etapa 3 alrededor del 45% (antes 40% orientativo en conversación); global alrededor del 20%. Estimaciones pedagógicas de cobertura/autonomía, no medidas precisas ni horas, no todo JavaScript. No aumento de sesiones por número de funciones.
- Próximo paso: recuperar diferencia de return en búsqueda/conteo y preguntar si filtrar dos pendientes debe producir número o array; pregunta de filtrado aún sin respuesta. Introducir acumulación en array y push con intento previo. Ruta posterior explicada: manipulación/métodos de arrays, DOM/eventos, JSON/localStorage/módulos, HTTP/asincronía y luego React/Node.js.

---

## 2026-12-14 — Filtrado, operaciones de tareas y métodos de arrays

- Estado: continuación de etapa 3 en práctica; introducción a DOM acordada como próximo objetivo. Diez sesiones numeradas completadas; guía 012 conserva repaso original pendiente y 013 queda preparada, pendiente. Disponibilidad y duración real no confirmadas.
- Reinicio: el alumno pidió explícitamente vaciar scripts.js por confusión con código acumulado. Se vació sin copia y se reconstruyó desde un array mínimo. No restaurar ejercicios anteriores como si siguieran en el archivo.
- Filtro manual: recuperó objeto/propiedad/índice, booleanos y push. Necesitó pistas sobre array frente a número, comparación de estado false, llaves, ; tras if, parámetro frente a global y avance fuera del if. Reportó resultados correctos para mezcla, todas completadas, una pendiente y vacío. filtrarPendientes final revisada; explicó que return dentro del if terminaría con la primera pendiente.
- Crear/añadir: crearTarea corrigió construcción de objeto tras ejemplo distinto; guardó resultado con guía sobre argumento/título. Intentó añadir texto a otro array, llamó al filtro con texto y luego invirtió objeto.push(array); corregido a tareas.push(nueva_tarea). Reportó nueva tarea añadida. Función actual no asigna id.
- Completar: asignación directa correcta. completarTarea inicial correcta con return de asignación (válido, devuelve true); luego confundió crear/modificar, duplicó nombre nueva_tarea y omitió llamada. Corrigió con orientación y reportó true. Explicación propia de mutación frente a crear objeto pendiente.
- Eliminar/id: splice(1,1) correcto; confundió conteo final e índices tras eliminar. Con tabla explicó desplazamiento a índice 1 y reportó dos tareas restantes. Añadió identificadores distintos 10/11/12 y explicó comparación de id inicial.
- Buscar por id: construida paso a paso; while(listaTareas.length) corregido a comparación con índice, retorno del array corregido al objeto y null añadido al final. Reportó objeto almorzar id 10 y null para 69. No nueva prueba de esta función con [] en esta práctica.
- for/for...of: confundió for con if y límite exclusivo; luego predijo 0/1. Cabecera de for correcta, corrigió ; y añadió bloque. for...of corrigió parámetro con mismo nombre del array, causante de ReferenceError. Reportó títulos restantes. Mensaje título/estado necesitó corregir || a +. Variación con if escrita correctamente sin corrección y explicó exclusión de estado false.
- find/filter: find correcto al primer intento con ejemplo previo; encontrado e inexistente reportados (undefined para ausente). filter correcto pero devolvía [] por mutaciones previas y splice; se siguió orden de ejecución y añadió estado false justo antes del filtro. Reportó array de una tarea. Confundió salidas find/filter/null, recibió tabla y luego explicó array de dos objetos cuando hay dos coincidencias.
- map: necesitó distinguir devolución de propiedad de objeto y quitar * 2 copiado del ejemplo numérico; reportó títulos. Variación a estados correcta sin corrección, reportó [false, true]. Reto integrado filter → map casi correcto: callback no seleccionaba el array fuente; tras una corrección de tareas.map a filter_map.map reportó ["almorzar"]. Versión final de 141 líneas revisada y conexión correcta.
- Ayuda: preguntas, pistas, ejemplos distintos y líneas explícitas ante dificultades persistentes. Código de ejercicios escrito por alumno. Mejoras puntuales de autonomía no equivalen a dominio general. Funciones flecha presentadas, sin intento guardado.
- Evidencia: revisión estática de scripts.js e index.html y resultados reportados por alumno. Asistente no ejecutó ejercicios ni verificó navegador. HTML conectado al JS, pero formulario/lista aún estáticos, sin DOM ni persistencia.
- Estimación actualizada: alrededor del 75% practicado de fundamentos etapa 3 y 25% global; aproximaciones pedagógicas por cobertura y autonomía, no medidas exactas, todo JavaScript ni tiempo restante. Etapa 3 sigue en práctica: faltan variación integrada, explicaciones, casos incorrectos y recuperación Cancelar/cero.
- Próxima acción: guía 013; responder qué etiqueta es encabezado visible y luego seleccionar/cambiar h1 con querySelector/textContent. Pregunta h1/title aún pendiente. Introducir DOM con un objetivo pequeño y seguir recuperando fundamentos.

---

## 2026-12-15 — Repaso de DOM y conexión inicial con datos

- Estado: etapa 4 en práctica; guía 013 actualizada como seguimiento, sin nueva sesión numerada completada. Duración/disponibilidad no registradas. Se registra hoy lo observado en esta continuación; no se atribuye una fecha exacta a cada paso previo de la conversación.
- Reinicio: alumno comunicó que vació scripts.js por confusión con código acumulado. Se reconstruyó paso a paso; renderizado practicado antes del reinicio permanece como antecedente, no como implementación actual.
- Práctica: selección de h1/input/form/ul, textContent, addEventListener con click/submit, value, preventDefault, createElement, appendChild, classList.toggle, botón/remove y stopPropagation. Vaciado del input después de usar el texto. Código escrito por alumno; ayuda frecuente mediante preguntas, pistas, ejemplos y correcciones explícitas.
- Errores guiados: Submit con mayúscula, appendChild fuera del callback, cierres faltantes, clase nombre-clase en lugar de completada, evento del botón asociado inicialmente al li, sintaxis de array y objeto, y while con datosTarea fuera de alcance para incrementar ids. No atribuir resolución autónoma de estos puntos.
- Resultados reportados: envío con botón y Enter sin recarga tras corrección, añadir tareas, tachar/desmarcar, eliminar una sin borrar la otra y campo vacío después de añadir. Capturas muestran tareas con botones y arrays de objetos en consola. Asistente no ejecutó el navegador ni tests.
- Validación: se revisó index.html tras captura del aviso nativo. required/minlength=5/pattern ya impiden vacío, texto corto y solo espacios; si el navegador bloquea, submit no se ejecuta. Se corrigió la atribución anterior del rechazo al if de JS. trim fue explicado, no implementado como requisito.
- Datos: tareas empieza vacío; cada submit válido crea datosTarea con titulo, completada:false e id:siguienteId; push y contador incremental. Alumno reportó ids 1/2 y explicó por qué no hace falta un bucle. Distinguió datos del objeto y clase CSS; última lectura confirma inversión de completada dentro del clic, sin prueba específica posterior del booleano.
- Versión actual revisada: scripts.js de 96 líneas; cuatro li originales siguen fuera del array. El botón elimina solo el li. Sin renderizado centralizado, filtros de interfaz, módulos, JSON ni localStorage. Cambiar clase/estado no añade persistencia.
- Comprensión expresada: entrada.value lee el input; primero copiar y luego vaciar; array organiza datos; objeto permite título/estado/id; toggle cambia apariencia y asignación cambia estado. Reforzar alcance, objeto frente a array y fuente de datos con variaciones pequeñas.
- Próximo paso: comprobar completada tras dos clics; después sincronizar eliminación con array mediante id. Pregunta pendiente: distinguir tareas con mismo título por titulo o id. Luego renderizado gradual. Mantener repaso Cancelar/cero y consolidación independiente de etapa 3 pendientes.

---

## 2026-12-15 — Cierre: eliminación sincronizada y renderizado

- Cierre solicitado por cansancio; tiempo real no registrado. Etapa 4 y guía 013 en práctica; diez sesiones numeradas completadas, sin nuevo porcentaje ni declaración de dominio independiente.
- Antes del renderizado, añadió findIndex y splice para quitar el objeto además del li. Necesitó correcciones de mayúscula, id fijo, console.log tras return y posición fija en splice. Capturas muestran primero eliminación de segunda tarea y después de primera: quedan objetos con ids 2/3 en posiciones 0/1 y sus filas visibles. Explicó diferencia id/índice y datos/HTML.
- Creó renderizarTareas(listadeTareas) con for...of, creación de li, textContent e inserción. Ayuda reiterada en definición/parámetro, sintaxis del bucle, lado de asignación, orden elemento.propiedad y propiedad frente a llamada. Código escrito por alumno; no variación autónoma completada.
- Submit ahora guarda objeto, llama renderizado, incrementa id, vacía campo y termina con return temporal. Bloque anterior preservado pero inalcanzable; editor oscurecido confundió al alumno. Se explicó y reportó que añadir sigue funcionando.
- Trasladó tachado al renderizado con ayuda. Reportó pérdida del tachado al añadir otra tarea; añadió if sobre completada y classList.add para restaurarlo desde datos, y reportó corrección. Última lectura de 126 líneas confirma implementación. Sin ejecución del asistente.
- Estado actual: renderizado crea filas con título y clic; no crea botones todavía. Eliminación está temporalmente desactivada aunque funcionó antes. Cuatro tareas originales están fuera del array y desaparecen al primer renderizado. No filtros de interfaz, módulos ni persistencia.
- Próximo paso pendiente: guía 014, recuperar botón y eliminación dentro del renderizado, en pasos pequeños usando bloque previo como referencia. Pedir tiempo disponible al retomar. No más código por hoy.

---

## 2026-12-16 — Eliminación renderizada, filtros y actualización centralizada

- Estado: etapa 4 en práctica. Guías 013/014 con funcionalidad ampliada, consolidación independiente pendiente; diez sesiones numeradas completadas. Alumno declaró varias horas disponibles; duración real no medida.
- Trasladó botón y eliminación al for de renderizarTareas. Corrigió mayúscula de document, textContent como asignación, variable en appendChild y cantidad de splice(posicion,1). stopPropagation, búsqueda por id y guardia posicion !== -1 presentes. Capturas muestran borrar tarea intermedia sin perder tachado de otra; variación con títulos repetidos e ids distintos practicada y diferencia id/índice explicada.
- Retiró cuatro tareas estáticas del ul dinámico, conservando lista de instrucciones. No restaurarlas ni plantear su integración como pendiente actual.
- Filtro: primer intento usaba listaTareas fuera de función, estado_tarea y datosTarea fuera de alcance. Con esqueletos, pistas y correcciones construyó filtrarPendientes(listaTareas), filter con callback tarea y return tarea.completada === false. Explicó booleano por comparación y array de objetos por filter.
- Evidencia en capturas: dos tareas originales, una completada; filtro devuelve una pendiente y origen conserva ambas. Escribió en consola const pendientes = filtrarPendientes(tareas) y renderizarTareas(pendientes); pantalla muestra solo pendiente. Comprendió que filtrar no elimina.
- UI: inputs type=button con ids ver-todas/ver-pendientes; corrigió name por value para texto. Selectores todas_tareas/pendientes_tareas y listeners. Calculó filtro inicialmente fuera del clic; se explicó que resultado no se actualiza solo.
- filtroActivo y actualizarVista construidos con ayuda. Dificultades: función exterior ausente, return fuera de función, variable no declarada/local fuera de alcance, filtroNoActivo innecesario y ambos botones asignando todas. Mensajes/capturas de ReferenceError pendientes is not defined y TypeError por elementoTarea.actualizarVista y tareas.splice.actualizarVista. Correcciones explícitas; no resolución enteramente autónoma.
- Último archivo revisado: 190 líneas. Botones asignan todas/pendientes y llaman actualizarVista; función filtra o renderiza array completo. Submit, completar y eliminar llaman actualizarVista. Eliminar conserva splice(posicion,1) y stopPropagation. Bloque anterior bajo return del submit sigue inalcanzable.
- Resultado reportado: filtros funcionales, mantenidos al añadir; completar en Pendientes oculta tarea que reaparece tachada en Todas; prueba final con tres tareas, una completada y otra eliminada, correcta según alumno. Código revisado estáticamente; capturas y resultados del alumno, sin ejecución del asistente.
- Comprensión: alumno distinguió ocultar y borrar, entendió elección del botón frente a función que actualiza vista y detectó que condición nunca pasaría si siempre se guarda todas. Reforzar alcance y llamada directa de función frente a método.
- Pendientes: organización/módulos, JSON/localStorage, recuperación de ids y reto integrado menos guiado; etapa 3 mantiene repaso Cancelar/cero. Sin nuevo porcentaje ni declaración de cierre por generar documentos.
- Próximo paso exacto: guía 015. Pregunta pendiente sobre límites del código antiguo bajo return y cierre de submit que debe conservarse. No se ha realizado limpieza ni implementado persistencia.

---

## 2026-12-16 — Continuación: limpieza y organización del gestor

- Guía 015 en práctica. Alumno explicó el efecto del return, respaldó bloque antiguo en ejercicios/001-mi-primera-pagina/respaldo-submit-antiguo.js y lo retiró del submit conservando cierres y guardia de entrada vacía. Archivos revisados; prueba integrada posterior reportada correcta.
- Movió estado y selectores con orientación. Tuvo dificultades repetidas al ubicar eventos de filtros al final; pidió expresamente al asistente terminar el arreglo.
- Asistente completó organización de scripts.js en datos, selectores, funciones y eventos principales; ajustó sangría y comentarios. No atribuir esta edición final a trabajo independiente del alumno.
- Comprobación: node --check proyectos/gestor-tareas/scripts.js terminó con código 0. Solo valida sintaxis, no funcionamiento en navegador. Prueba tras última edición pendiente.
- Próximo paso: explicar actualizarVista frente a renderizarTareas y comprobar página; continuar luego con módulos y persistencia. Sin aumento del conteo de sesiones completadas.

---

## 2026-12-16 — Cierre: módulos, JSON y persistencia inicial

- Usuario pidió terminar por hoy. Duración no medida; no sumar sesiones completadas por cada función. Etapa 4 y guía 015 en práctica; organización básica realizada con ayuda, siguiente guía 016 preparada pendiente.
- Módulos: alumno exportó filtrarPendientes desde filtros.js, importó en scripts.js y cambió script a type=module. Corrigió traslado accidental de actualizarVista. Captura confirma apertura con Live Server y pruebas de filtros reportadas correctas.
- Comprensión: filtrar oculta sin borrar; actualizarVista elige qué renderizar, no cambia estado. JSON.stringify convierte datos en texto y JSON.parse interpreta texto. Tras confundir objeto/array, reconoció false para objeto. Describió conversión como empaquetar/desempaquetar y dedujo que podía guardar las tareas reales con setItem.
- Práctica en consola: texto JSON con typeof string, array recuperado con Array.isArray true, prueba-tareas recuperada tras recarga reportada y mostrada. Array real recuperado mediante getItem/parse mostrado en captura. Distinción entre clave y contenido necesitó varias pistas. Asistente reconoció que mezclar instrucciones de consola y archivo contribuyó a confusión; indicar ubicación explícita al retomar.
- Código escrito con orientación: guardarTareas con stringify/setItem tras push; lectura inicial con array vacío si clave ausente, parse si existe y actualizarVista al final. Captura final muestra tarea estudiar modulos recuperada en pantalla. Import accidental de act desde react bloqueó ejecución; alumno lo retiró con indicación. Favicon 404 no era el bloqueo.
- Ids: tras recuperación, bucle calcula mayor id + 1. Intento omitía declaración y sumaba siguienteId en vez de tarea.id; corregido por alumno con solución guiada. Código final revisado correcto, sin prueba final reportada de añadir tras recarga y comprobar ids.
- Revisión final: completar y eliminar solo actualizan vista, aún no guardan; cambios pueden perderse al recargar. JSON inválido sin tratamiento. Persistencia integrada no completada ni autonomía demostrada; no ejecución del navegador por asistente.
- Próximo paso exacto: guía 016, prueba pendiente de ids y recarga con segunda tarea; luego guardar completar/eliminar, probar lista vacía y primera visita, y reto integrado con menos ayuda. Diez sesiones numeradas completadas; sin nuevo porcentaje.

---

## 2026-12-17 — Persistencia integrada, Git/GitHub y primeras consultas HTTP

- Cierre solicitado por alumno; tiempo real no medido. Guía 016 completada con ayuda por objetivo funcional, once sesiones numeradas completadas. Etapa 5 en práctica; etapa 4 funcional completada con ayuda, autonomía sigue en consolidación.
- Alumno conectó guardado a completar/eliminar con guía. Intentos: guardarEstado redundante, llamada residual que interrumpía submit, doble splice y botón pendientes_tareas invocado como función. Correcciones hechas por alumno tras revisión; incremento/vaciado retirados de eliminación.
- Pruebas reportadas: añadir/completar/eliminar sobreviven recarga, filtro Pendientes funciona; ids 1/2 tras recuperación y después [1,3,4,5] sin repetir; primera visita y lista vacía funcionan en normal/incógnito. No pruebas de navegador ejecutadas por asistente.
- Contador añadido con mucha ayuda: length usado como función o sobre función, falta de argumento, variables numéricas ejecutadas y ubicación errónea dentro de submit. Revisión de capturas y código corrigió aceptación prematura del asistente. Código final revisado: cálculo y textContent dentro de actualizarVista, guardado de array tras todas las mutaciones. Resultado corregido reportado; derivación desde completada explicada. Respondió 1 pendiente para 4 tareas/3 completadas y distinguió guardar estado/actualizar vista en términos generales.
- Git/GitHub: inicialmente equiparó Git con nube; tras explicación distinguió commit local de remoto y envío conjunto. Ejecutó init/status/add/commit/diff/log, corrigió --oneline y aprendió q para visor. Dos commits comprobados en historial local: 1d85b94 y ee53dae. Salida compartida confirma push a origin/main y seguimiento configurado, captura GitHub muestra dos commits y reporte final árbol limpio/sincronizado. Experiencia previa con GitHub reportada; ajustar ritmo mediante retos.
- Remoto del proyecto: https://github.com/elbryan123blxd-ai/practica-fullstack-desde-cero.git. No confundir repositorio remoto con despliegue ni localStorage con archivos versionados. Documentos de este cierre editados por asistente; sin commit/push automático.
- HTTP en consola: captura fetch /todos/1 con Promise fulfilled y Response 200/ok true. Transcribió await fetch y await respuesta.json; consultó propiedades tras pistas. Para /todos/2 escribió petición y lectura correctas, luego consultó title con orientación. Para /todos/3 mostró title = 'fugiat veniam minus'; no se transcribieron las dos instrucciones previas. Explicación de undefined tras declaración const.
- Comprensión de API: confundió enviar/crear datos con consultar; preguntó origen de títulos. Se aclaró que JSONPlaceholder ya contiene datos ficticios, GET pide información y .title lee el objeto local sin nueva petición. Cambió ruta /2 a /3 correctamente. await, promesas, Response frente al cuerpo y acceso a propiedades siguen en práctica; no declarar dominio independiente.
- Prueba propuesta /todos/999999 con status/ok NO realizada antes de parar. Próximo paso: guía 017, comparar éxito/404, comprobar ok y luego función async/manejo de error; carga/éxito/error e integración gradual pendientes. Sin cambios HTTP en archivos del gestor.
- Estimación solicitada: global alrededor del 35%, rango orientativo 30–40%, por funcionalidad DOM/persistencia y primeras evidencias Git/HTTP; no porcentaje exacto de dominio ni de tiempo. Etapas 6–9 aún pendientes de implementación.

---

## 2026-12-18 — Cierre de guía 017: carga HTTP en DOM y POST

- Usuario solicitó guardar estado y estimaciones. Fecha local comprobada con PowerShell; tiempo real no medido. Guía 017 completada con ayuda, doce sesiones numeradas completadas. Etapa 5 continúa en práctica, próxima 018 preparada pendiente.
- GET: comparó 200/true y 404/false; se autocorrigió al consultar respuesta anterior. Usó condición por status y después ok sin comparación redundante; predijo else para 500. Reconoce que leer title no repite petición.
- Await/promesas necesitaron explicación repetida: no guardar/iniciar sino esperar resultado; predijo que console.log(promesa) no espera. Async inicialmente escrito async() dentro de función; corregido. Distinguió declarar y llamar tras indicaciones.
- Errores corregidos con ayuda: variable sin const, respuesta.ok.json() sobre booleano, función indexada en vez de respuesta.status, fetch fuera de try, selector sin #, textContent llamado como función y variable del if usada desde else. Usuario escribió correcciones; asistente revisó archivos estáticamente. Intento antiguo preservado comentado, sin sobrescribir ejercicios.
- GET remoto con carga previa y título/error en párrafo añadido bajo h1. Alumno reportó éxito, 404 y fallo de red en DOM; captura previa muestra Response/título. No pruebas de navegador del asistente. Función cargarTarea(id) concatenada y llamada con 4 lograda con menos pistas; predicción correcta de mensaje para id inexistente con corrección del número exacto de URL.
- POST: relación explicada con SQL INSERT frente a HTTP POST y CREATE TABLE. Objeto newTask correcto tras orientación sobre completed:false y sintaxis objeto. Errores de await, application/json, paréntesis/opciones fetch, console.log en objeto y nombres corregidos con instrucciones explícitas.
- Captura confirma POST 201 y objeto {title:'Practicar POST', completed:false,id:201}. API aporta id; stringify convierte datos enviados, json interpreta respuesta. Diferencia necesitó aclaración y luego identificó segunda operación para lectura. newTask no consultable directamente en consola por ámbito de módulo; explicado.
- Else de POST implementado, sin prueba HTTP no exitosa. Try inicialmente excluía fetch; movido por alumno con guía. Reportó catch «No pudimos completar el envio» para .invalid y objeto creado después de restaurar URL. Archivo final revisado con URL válida, GET cargarTarea(4), POST con JSON y try/if/else/catch.
- JSONPlaceholder no persiste escritura real. POST muestra datos solo en consola; GET muestra título en párrafo. No se conectan respuestas con array local. LocalStorage de intento POST comentado, no equivale a persistencia del servidor. Se aclaró favicon 404 separado.
- Pendientes: PATCH, DELETE, .gitignore (no encontrado), reto breve de autonomía en parámetros/retorno/alcance/mutación/casos incorrectos y Cancelar/cero histórico. No hace falta reiniciar fundamentos ni declarar todo JavaScript dominado.
- Estimación pedagógica: alrededor del 40% global; alrededor del 85% de cobertura de base JavaScript previa a React (fundamentos + DOM/persistencia + asincronía), no todo lenguaje ni autonomía ni tiempo restante. Referencia anterior de solo etapa 3 tiene otro alcance.
- Documentos guardados localmente por asistente, sin commit/push; historial anterior conservado. Próximo primer paso: identificar actualización de completed en tarea existente y escribir intento PATCH según guía 018.

---

## Plantilla para copiar al terminar una práctica

```text
Fecha real:
Sesión:
Estado: pendiente / en práctica / completado / necesita repaso
Tiempo de práctica: reportado por el alumno / no registrado
Objetivo:
Archivos que escribí o modifiqué:
Qué pude hacer sin mirar:
Qué ayuda necesité:
Error que encontré y cómo lo corregí:
Qué entendí, explicado con mis palabras:
Evidencia: revisión de código / ejecución comprobada / resultado reportado
Resultado del reto:
Duda o concepto para repasar:
Siguiente paso concreto:
```
