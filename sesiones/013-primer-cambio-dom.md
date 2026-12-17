# Sesión 013 — Primer cambio con DOM

**Estado:** en práctica. Preparada el 2026-12-14; seguimiento actualizado el 2026-12-16. Objetivo inicial realizado con ayuda; no se cuenta todavía como sesión completada con variación independiente. Los apartados fechados conservan el estado histórico.

## Objetivo observable

Seleccionar el encabezado principal del gestor desde JavaScript y cambiar su texto con `textContent`.

## Punto de partida

- Etapa: introducción a 4 — navegador y DOM; fundamentos de etapa 3 siguen en consolidación.
- Requisito practicado: objetos/arrays/funciones y reto filter → map con una corrección; código revisado y ejecución reportada.
- Archivos: `proyectos/gestor-tareas/index.html` y `scripts.js`. Leer versión guardada antes de revisar.
- HTML actual: h1 dentro de header; script antes de cerrar body. Formulario y lista estáticos.
- Tiempo disponible: preguntar al retomar; duración anterior no registrada.

## 1. Recupera lo anterior

Pregunta pendiente: ¿qué etiqueta contiene el título principal visible de la página? Distinguir h1 de title. Después pedir diferencia entre un array de tareas y el elemento HTML que muestra información.

## 2. Entiende un concepto

Definir DOM como representación de la página en objetos que JavaScript puede consultar/modificar. Introducir `document.querySelector()` para seleccionar un elemento y `textContent` para leer/cambiar su texto. Dar un ejemplo mínimo con una etiqueta distinta del h1 solo si hace falta.

## 3. Escribe y prueba

Pedir al alumno guardar la selección del h1 en una constante y asignar un texto propio a textContent. Conservar sus ejercicios. Alumno guarda y recarga; comparar pestaña y encabezado visible. Registrar resultado reportado o comprobado con precisión.

## 4. Resuelve una variación

Pedir cambiar otro encabezado elegido por el alumno con una selección nueva; que explique qué elemento seleccionó y por qué. No dar el selector resuelto antes de su intento. Si la selección no existe, observar el valor devuelto y el mensaje exacto antes de corregir.

## 5. Comprueba y explica

- [ ] Selecciona el elemento correcto y reporta/comprueba cambio visible.
- [ ] Distingue seleccionar un elemento de modificar su contenido.
- [ ] Explica por qué cambia el encabezado y no el título de la pestaña.
- [ ] Resuelve una variación pequeña sin copiar la solución completa.

## Seguimiento del repaso — registrado el 2026-12-15

- El alumno vació scripts.js por su cuenta para reducir confusión y reconstruyó la interacción. Conservar su implementación actual; no restaurar el código retirado.
- Selección de h1 y cambio de texto revisados; resultado visible reportado. También practicó selección por id/clase, eventos y formulario. Checklist anterior conserva criterios de autonomía pendientes, no indica ausencia de práctica.
- Añadir/tachar/desmarcar/eliminar tareas nuevas y vaciar input reportados funcionales. Código revisado y capturas compartidas; sin ejecución del asistente.
- Array tareas, objeto datosTarea y contador id ya implementados con ayuda. Último código invierte completada y alterna clase al pulsar el li; falta comprobar específicamente el booleano tras dos clics.
- HTML valida con required, minlength y pattern antes del submit. No atribuir rechazo nativo al if de JS.
- Eliminar aún borra solo HTML. Las cuatro tareas originales no están en el array. Función de renderizado anterior fue retirada durante el reinicio; actualmente no hay filtros, módulos ni persistencia.

## Próximo objetivo pequeño

Sincronizar eliminación con datos mediante id. Primero preguntar qué propiedad distingue dos tareas con el mismo título y pedir un intento del alumno antes de dar la solución. Comprobar que desaparece el objeto y su li y que permanece la otra tarea. Después preparar renderizado unificado desde el array, un paso por vez; no acumular ejercicios en paralelo.

## Resultado al cierre del 2026-12-15

- Objetivo anterior practicado con ayuda: findIndex por id y splice(posicion,1), con capturas de eliminación y explicación de id frente a índice.
- Renderizado implementado y revisado: vacía ul, recorre array, crea li con título, aplica clase desde estado y añade clic que actualiza estado/clase. Añadir, tachar/desmarcar y conservar tachado al añadir reportados funcionales.
- Eliminación anterior queda debajo de return temporal en submit; no se ejecuta. Falta trasladar botón y comportamiento a renderizado. Estado actual no incluye eliminación funcional.
- Guía sigue en práctica por consolidación y variación con menos pistas pendientes. Cierre pedido por cansancio, duración desconocida. Próximo objetivo preparado en [014 — Eliminar desde el renderizado](014-eliminar-desde-renderizado.md).

## Actualización — 2026-12-16

- Eliminación dentro del renderizado implementada; tareas estáticas retiradas por alumno. Array como fuente de datos, botones y búsqueda por id presentes.
- Filtros Todas/Pendientes implementados con ayuda. Capturas muestran filter conservando array original y renderizado del subconjunto. Alumno explicó comparación booleana frente a resultado array y ocultar frente a borrar.
- actualizarVista usa filtroActivo; submit, clic de completar y eliminar ya llaman a esa función. Pruebas de mantenimiento del filtro y conservación de tachado reportadas correctas; sin ejecución del asistente.
- Dificultades y correcciones registradas en DIARIO.md del 2026-12-16. Sin módulos, JSON ni persistencia; consolidación independiente pendiente.
- Próximo objetivo actual: [015 — Organizar antes de persistir](015-organizar-antes-de-persistir.md). La eliminación que figura pendiente en el cierre anterior ya está implementada.

## Cierre

Actualizar MEMORIA.md y DIARIO.md con evidencia y ayuda real. No marcar completada por generar esta guía. Próximo objetivo posible: un evento de clic, según resultados. Recuperar fundamentos con retos breves; 012 y cierre de etapa 3 siguen pendientes.
