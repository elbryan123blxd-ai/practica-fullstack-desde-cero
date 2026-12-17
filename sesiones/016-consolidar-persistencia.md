# Sesión 016 — Consolidar persistencia

**Estado:** pendiente. Preparada el 2026-12-16 al cierre; no equivale a práctica realizada.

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

Actualizar memoria y diario según evidencia. No cerrar etapa 4 hasta verificar persistencia integrada y consolidación; revisar criterios de la ruta. Mantener repaso pendiente de etapa 3.
