// Devuelve un nuevo array con las pendientes sin borrar del original.
export function filtrarPendientes(listaTareas) {
    return listaTareas.filter(function(tarea) {
        return tarea.completada === false;
    });
}


