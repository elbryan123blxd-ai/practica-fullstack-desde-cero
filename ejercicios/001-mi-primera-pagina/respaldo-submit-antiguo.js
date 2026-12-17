// CREAR EL ELEMENTO HTML NUEVO en li
    const nuevaTarea = document.createElement("li") // creamos el elemento dentro del LI
    nuevaTarea.textContent = entrada.value //  crea la nueva tarea con el valor del entrada.value

// INSERTARLO EN LA LISTA ul
    lista.appendChild(nuevaTarea) //appendchild agrega un elemento al final de la lista


// TACHAR TAREAS TERMINADAS
    nuevaTarea.addEventListener("click" , function(){
    datosTarea.completada = !datosTarea.completada      // datos 
    nuevaTarea.classList.toggle("completada");          //apariencia
    });
// CREAR UN NUEVO BOTON DE ELIMINAR
    const botonEliminar = document.createElement("button")
    botonEliminar.textContent = "eliminar"

// INSERTAREMOS EL BOTON DENTRO DE CADA TAREA
    nuevaTarea.appendChild(botonEliminar);

// VACIAR EL CAMPO DESPUES DE AGREGAR UNA TAREA
    entrada.value = ("");

// ELIMINAR TAREA CON METODO REMOVE
    botonEliminar.addEventListener("click" , function(evento){    
    evento.stopPropagation();
// ENCONTRAR LA TAREA CON UN ID
    const posicion = tareas.findIndex(function(tarea){
        return tarea.id === datosTarea.id

    })
        console.log(posicion)
// ELIMINA LA TAREA DESDE EL ARRAY OSEA , LA SACA DE LA RAIZ
        tareas.splice(posicion , 1)
        nuevaTarea.remove()
    })


