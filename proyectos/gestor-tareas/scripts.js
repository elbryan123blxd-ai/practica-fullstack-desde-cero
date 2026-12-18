// --------------------------------- METODO DOM --------------------------------------------
import { filtrarPendientes } from "./filtros.js";
// 1. DATOS Y ESTADO
const textoGuardado = localStorage.getItem("gestor-tareas");
let tareas = [];



if (textoGuardado !== null) {
    tareas = JSON.parse(textoGuardado);
}
//  Calcula el próximo id a partir de las tareas recuperadas.
let siguienteId = 1;
for (const tarea of tareas) {
    if (tarea.id >= siguienteId) {
        siguienteId = tarea.id + 1;
    }
}
let filtroActivo = "todas";
// 2. SELECCIÓN DE ELEMENTOS HTML
const estadoCarga = document.querySelector("#estado-carga")
const titulo = document.querySelector("h1");
const entrada = document.querySelector("#texto-tarea");
const formulario = document.querySelector("form");
const lista = document.querySelector(".lista-tareas");
const todas_tareas = document.querySelector("#ver-todas");
const pendientes_tareas = document.querySelector("#ver-pendientes");

titulo.textContent = "Mi gestor de tareas";
console.log(titulo);
console.log(entrada);

// 3. FUNCIONES

// Reconstruye la lista visible a partir del array recibido.
function renderizarTareas(listadeTareas) {
    lista.textContent = "";

    for (const tarea of listadeTareas) {
        console.log(tarea.titulo);

        const elementoTarea = document.createElement("li");
        elementoTarea.textContent = tarea.titulo;

        // Recupera el tachado desde el estado guardado en el objeto.
        if (tarea.completada === true) {
            elementoTarea.classList.add("completada");
        }

        // Cambia el estado y vuelve a aplicar el filtro activo.
        elementoTarea.addEventListener("click", function() {
            tarea.completada = !tarea.completada;
            guardarTareas();
            actualizarVista();
        });

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "eliminar";
        elementoTarea.appendChild(botonEliminar);

        botonEliminar.addEventListener("click", function(evento) {
            // Evita que el clic llegue también al evento del li.
            evento.stopPropagation();

            // Busca en el array completo, aunque la vista esté filtrada.
            const posicion = tareas.findIndex(function(TareaActual) {
                return TareaActual.id === tarea.id;
            });
            console.log("Id:", tarea.id, "Posición:", posicion);

            if (posicion !== -1) {
                tareas.splice(posicion, 1);
                guardarTareas()
                actualizarVista();
            }
        });

        lista.appendChild(elementoTarea);
    }
}
// Decide qué tareas mostrar según el filtro elegido.
function actualizarVista() {
    const cantidadpendientes = filtrarPendientes(tareas).length;
    titulo.textContent = "Mi gestor de tareas — Pendientes: " + cantidadpendientes;
    if (filtroActivo === "pendientes") {
        const pendientes = filtrarPendientes(tareas);
        renderizarTareas(pendientes);
    } else {
        renderizarTareas(tareas);
    }
}

// 4. EVENTOS PRINCIPALES

function guardarTareas(){
    const guardar = JSON.stringify(tareas);
    localStorage.setItem("gestor-tareas", guardar);
}

//almacenar estado de la tarea



// Crea una tarea al enviar el formulario, sin navegar ni recargar.
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    // Termina este envío si el campo está vacío.

    if (entrada.value === "") {
        return;
    }

    const datosTarea = {
        titulo: entrada.value,
        completada: false,
        id: siguienteId
    };

    tareas.push(datosTarea);
    guardarTareas();
    actualizarVista();

    siguienteId = siguienteId + 1;
    console.log(tareas);
    entrada.value = "";
});

todas_tareas.addEventListener("click", function() {
    filtroActivo = "todas";
    actualizarVista();
});

pendientes_tareas.addEventListener("click", function() {
    filtroActivo = "pendientes";
    actualizarVista();
});

actualizarVista();

// FUNCIONES HTTP
/*
const respuestaValida = await fetch("https://jsonplaceholder.typicode.com/todos/1");

if (respuestaValida.ok === true) {
    const datosTarea = await respuestaValida.json();
    console.log(datosTarea.title);
} else {
    console.log("La petición no fue exitosa");

    
} 
*/ 
async function cargarTarea(id) {
    try{
        estadoCarga.textContent = "cargando....."
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/todos/" + (id));
        console.log(respuesta.status);
        if(respuesta.ok){
            const datos_tarea = await respuesta.json();
            console.log(datos_tarea.title);
            console.log(estadoCarga.textContent = datos_tarea.title)

        } else {
            estadoCarga.textContent = "No pudimos cargar la tarea";
        }
    } catch(error){
        estadoCarga.textContent = "No pudimos completar la carga";
    }
}
cargarTarea(4)


const newTask = {
    title: "Practicar POST",
    completed: false
};
try {
const respuestaCreacion = await fetch(
    "https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    headers: {
        "Content-type": "application/json"
    },
    body: JSON.stringify(newTask)

    } 
);
console.log(respuestaCreacion.status);
// localStorage.setItem("datosTask", newTask)
    if(respuestaCreacion.ok){
        const tareaCreada = await respuestaCreacion.json();
        console.log(tareaCreada);   
    } else {
        console.log("No pudimos crear la tarea");
    }
} catch {
    console.log("No pudimos completar el envio");   
}

// solicitar una actualizacion al status de la tarea 4
const cambiodeTarea = {
    title: "mira mi nuevo titulo"
};
try{
const respuestaActualizada = await fetch(
    "https://jsonplaceholder.typicode.com/todos/4", {
        method: "PATCH",
        headers: {
            "Content-type" : "application/json"
        },
        body: JSON.stringify(cambiodeTarea)
    }
);
console.log(respuestaActualizada.status)
    if(respuestaActualizada.ok) {
        const tareaActualizada = await respuestaActualizada.json()
        console.log (tareaActualizada)
    } else {
        console.log("no pudimos cargar su tareiña :C")
    }
} catch {
    console.log("No pudimos completar la actualización");
}



try{
const respuestaEliminacion = await fetch(
    "https://jsonplaceholder.typicode.com/todos/4", {
        method: "DELETE",
    }
);
console.log("ESTADO DELETE: " + respuestaEliminacion.status)
    if(respuestaEliminacion.ok) {
        console.log ("Solicitud de eliminación exitosa")
    } else {
        console.log("No pudimos completar la eliminación")
    }
} catch {
    console.log("No pudimos completar la eliminacion");
}

