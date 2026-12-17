# Sesión 014 — Eliminar desde el renderizado

**Estado:** en práctica. Preparada el 2026-12-15; actualizada el 2026-12-16. Funcionalidad implementada con ayuda y variación practicada; consolidación con menos pistas pendiente. No suma una sesión completada. Punto de partida y pasos siguientes conservados como consigna original.

## Objetivo observable

Eliminar una tarea desde el botón de su fila renderizada, quitando su objeto del array y manteniendo las demás tareas y sus estados.

## Punto de partida

- Etapa 4 en práctica; guía 013 con consolidación pendiente.
- scripts.js actual: renderizado y tachado funcionales reportados; eliminación previa conservada debajo de return en submit, actualmente inalcanzable.
- Archivo: proyectos/gestor-tareas/scripts.js. Leer versión guardada antes de revisar; conservar intentos.
- Tiempo disponible: preguntar al retomar. No asumir duración a partir de plantilla.

## 1. Recupera lo anterior

Preguntar por qué una tarea con id 2 puede estar en índice 0 y por qué no se ejecuta el bloque después de return. Explicar con sus palabras qué hacen array y li.

## 2. Entiende un concepto

Cada vuelta del renderizado tiene un objeto tarea y un elementoTarea. El botón de esa fila necesita actuar sobre ese objeto; usar bloque anterior como referencia, adaptando nombres, sin copiar una solución completa por defecto.

## 3. Escribe y prueba

1. Primer intento pendiente: dentro del for crear button, asignar texto e insertarlo en elementoTarea. Revisar antes de continuar.
2. Añadir clic al botón; detener propagación. Buscar posición por tarea.id y borrar un objeto del array. Preguntar qué significa -1 y evitar borrar otra tarea si no se encuentra.
3. Actualizar pantalla desde renderizarTareas tras borrar. Pedir intento antes de mostrar líneas resueltas.
4. Probar dos tareas: tachar una, borrar la otra y comprobar que la restante conserva su estado. Distinguir resultado reportado de ejecución comprobada.

## 4. Resuelve una variación

Crear dos tareas con el mismo título y distintos ids. Eliminar solo una y explicar por qué el título no sirve como identificador único.

## 5. Comprueba y explica

- [ ] Botones visibles y clic de eliminar sin activar tachado.
- [ ] Desaparece el objeto correcto y se actualiza la lista.
- [ ] Otra tarea conserva su estado tras renderizar.
- [ ] Explica id/índice y objeto/elemento con menos ayuda.
- [ ] Variación con títulos repetidos realizada, ayuda registrada.

## Resultado — 2026-12-16

- Botón dentro del renderizado, stopPropagation, findIndex por id, guardia -1 y splice(posicion,1) presentes en código. Correcciones de sintaxis/API con ayuda explícita.
- Capturas muestran eliminar tarea intermedia conservando tachado de otra; variación con títulos repetidos practicada y alumno explicó ids frente a índices. No inferir conservación de tachado de la captura específica de títulos repetidos.
- Luego integró filtros y actualizarVista. Último código de eliminar llama actualizarVista tras splice. Prueba final de eliminación desde Pendientes y regreso a Todas reportada correcta. Asistente no ejecutó navegador.
- Código escrito por alumno con ayuda frecuente; variación integrada con menos pistas pendiente. Diez sesiones numeradas completadas se mantienen.
- Ya no hay tareas estáticas por integrar: alumno retiró li originales. Pendientes organización/módulos, JSON/localStorage y consolidación. Siguiente: [015 — Organizar antes de persistir](015-organizar-antes-de-persistir.md).

## Cierre

Actualizar MEMORIA.md y DIARIO.md con evidencia real. No cerrar etapa 4 por este objetivo: aún faltan integración de tareas iniciales, filtros, organización/módulos, JSON/localStorage y comprobación independiente. Revisar limpieza del bloque inalcanzable solo cuando su comportamiento esté trasladado y probado, conservando intentos sin borrado automático.
