# Sesión 015 — Organizar antes de persistir

**Estado:** en práctica. Preparada y actualizada el 2026-12-16. Limpieza realizada por alumno y orden final aplicado por asistente a petición expresa; explicación independiente y prueba tras último cambio pendientes. El punto de partida siguiente conserva la consigna original.

## Objetivo observable

Identificar el código inalcanzable del submit y organizar el flujo actual sin perder añadir, completar, eliminar ni filtros.

## Punto de partida

- Etapa 4 en práctica. Filtros y actualización tras cambios funcionales según pruebas del alumno; código revisado estáticamente.
- Archivo: proyectos/gestor-tareas/scripts.js, 190 líneas en última revisión. Releer antes de valorar nuevos cambios.
- Bloque antiguo entre comentario CREAR EL ELEMENTO HTML NUEVO y cierre del submit permanece debajo de return. No borrarlo automáticamente; conservar intento antes de retirarlo con el alumno.
- Tiempo: declaró varias horas el 2026-12-16; duración no medida. Confirmar disponibilidad si se retoma otro día.

## 1. Recupera lo anterior

Pregunta pendiente: ¿hasta dónde llega el bloque antiguo después del return y qué cierre pertenece al addEventListener del formulario? Después explicar diferencia entre actualizarVista y renderizarTareas.

## 2. Entiende un concepto

Código inalcanzable: instrucciones que no pueden ejecutarse en ese flujo. Separar datos/estado, selección de elementos, funciones y eventos por su responsabilidad. Ordenar antes de añadir otra funcionalidad; no introducir cambios de sintaxis innecesarios.

## 3. Escribe y prueba

1. Alumno identifica límites del bloque antiguo y cierre que conservará. Revisar antes de retirar nada.
2. Conservar copia del intento y guiar retirada del bloque duplicado y return temporal si ya no cumple una función. Alumno realiza cambios.
3. Ordenar funciones y eventos en pasos pequeños. Explicar declaración de función frente a inicialización de variables, sin atribuir hoisting de function a let/const.
4. Probar añadir, completar, alternar filtros y eliminar manteniendo filtro y estados; registrar reportado o comprobado.

## 4. Resuelve una variación

Pedir que elija y mejore un comentario que explique el propósito de una función, y que describa sin copiar el recorrido desde clic hasta pantalla. No resolver por adelantado.

## 5. Comprueba y explica

- [ ] Identifica bloque inalcanzable y conserva cierres necesarios.
- [ ] Distingue mutar datos, elegir subconjunto y renderizar.
- [ ] Funcionalidad conservada, evidencia y ayuda registradas.
- [ ] Explica una decisión con menos pistas.

## Cierre y siguiente paso

Actualización al cierre del 2026-12-16: organización funcional según prueba reportada; primer módulo filtros.js conectado con export/import y type=module. Captura de Live Server y prueba de filtros reportada correcta. Alumno identificó que filtrarPendientes trabaja solo con el array; necesitó corregir traslado accidental de actualizarVista. Comprensión de actualizarVista precisada: elige datos según filtro, no cambia estado. Organización básica realizada con ayuda; no bloquear avance por más movimientos de formato. Variación independiente sigue pendiente. Persistencia inicial ya practicada después; continuar con [016 — Consolidar persistencia](016-consolidar-persistencia.md).

Seguimiento 2026-12-16: alumno explicó que return impide ejecutar el bloque posterior, conservó respaldo y retiró código antiguo sin perder cierre del formulario. Reportó prueba integrada correcta tras limpieza. Necesitó indicaciones repetidas para mover eventos y finalmente pidió al asistente arreglar el archivo. Asistente completó orden, sangría y comentarios; comprobación sintáctica con node --check correcta. Sin prueba de navegador del asistente ni nueva prueba del alumno tras edición final. No marcar autonomía demostrada.

Actualizar memoria/diario con lo realmente realizado. Después preparar práctica pequeña de módulos según resultados, seguida de JSON y localStorage: guardar array completo, recuperar estados, ids únicos y comprobar recarga y lista vacía. No declarar organización ni persistencia completadas por esta guía.
