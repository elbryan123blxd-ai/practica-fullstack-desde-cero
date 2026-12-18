# Sesión 016 — Consolidar persistencia

**Estado:** completado con ayuda el 2026-12-17 por su objetivo funcional. Preparada el 2026-12-16. Autonomía pendiente de consolidación transversal.

## Objetivo observable

Conservar tareas, estados y eliminaciones tras recargar sin duplicar ids de las tareas existentes.

## Punto de partida

- Etapa 4 en práctica. Organización y módulo básico realizados con ayuda.
- Archivo: proyectos/gestor-tareas/scripts.js; leer versión guardada al retomar.
- Guardado al añadir y recuperación/renderizado inicial implementados; captura muestra una tarea recuperada.
- Cálculo mayor id + 1 revisado estáticamente, prueba final pendiente.
- Tiempo disponible: preguntar al retomar; duración anterior no medida.

## 1. Recupera lo anterior

Pedir explicar stringify, setItem, getItem y parse con sus palabras. Distinguir consola del navegador y archivo antes de cada instrucción.

## 2. Entiende un concepto

Guardar una copia del estado después de cada cambio de datos. Renderizar y filtrar no guardan automáticamente. Próximo id supera los ids existentes, no depende de la cantidad de tareas.

## 3. Escribe y prueba

1. Prueba pendiente: recargar, añadir una segunda tarea, consultar JSON.parse(localStorage.getItem("gestor-tareas")), revisar ids y recargar otra vez. Pedir resultado antes de concluir.
2. Preguntar dónde llamar guardarTareas para conservar completada y eliminación. Alumno intenta antes de dar solución.
3. Completar una tarea y recargar; eliminar otra y recargar; comparar esperado/real.
4. Eliminar todas y recargar. Comprobar primera visita sin clave conservando antes los datos existentes. No borrar intentos o almacenamiento del usuario sin explicación.

## 4. Resuelve una variación

Crear varias tareas, dejar huecos eliminando una, recargar y añadir otra. Explicar por qué el nuevo id no coincide con ninguno existente. Usar filtro Pendientes durante cambios y verificar luego Todas.

## 5. Comprueba y explica

- [ ] Añadir y recuperar demostrado o reportado con precisión.
- [ ] Completar y eliminar persisten tras recarga.
- [ ] Ids sin repetición entre tareas existentes tras recargar.
- [ ] Lista vacía y ausencia de clave funcionan.
- [ ] Explica recorrido dato → texto → almacenamiento → dato → DOM.
- [ ] Variación con menos pistas; ayuda registrada.

## Cierre

Código revisado al cierre: guardado tras añadir/completar/eliminar; recuperación inicial, ids desde máximo existente y contador derivado dentro de actualizarVista. Alumno reportó persistencia de cambios y filtros, ids [1,3,4,5] sin duplicados y pruebas de primera visita/lista vacía en normal/incógnito. No ejecución del asistente.

Variación del contador completada con orientación detallada, no independiente. Dificultades y ayuda: función guardarEstado redundante/llamada residual, doble splice, llamada a botón como función, confusión propiedad length/función, argumento omitido, contador dentro de submit antes de push. Corrigió personalmente con indicaciones y ejemplos explícitos. Asistente corrigió valoración prematura al ver capturas con contador desfasado. Tras explicación de datos derivados predijo correctamente 1 pendiente para 4 tareas/3 completadas.

Etapa 4 cerrada por entrega funcional con ayuda; parámetros, ubicación de instrucciones, retornos, propiedades y diferencia datos/vista/almacenamiento seguirán en consolidación. Mantener repaso de etapa 3. Se inició Git y HTTP el mismo día; no atribuirles sesiones independientes completadas. Continuar con guía 017, pendiente.
