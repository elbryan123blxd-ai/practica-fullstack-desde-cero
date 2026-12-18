# Sesión 017 — Respuestas HTTP y errores

**Estado:** completado con ayuda el 2026-12-18. Preparada el 2026-12-17; ampliada con función async, interfaz y POST durante la práctica.

## Objetivo observable

Distinguir una respuesta HTTP exitosa de un recurso inexistente consultando status y ok, y explicar por qué recibir una Response no garantiza encontrar los datos pedidos.

## Punto de partida

- Etapa 5 en práctica. DOM/persistencia funcional completado con ayuda, contador incluido.
- Git local y remoto practicados: dos commits y push exitoso reportado y mostrado. Experiencia previa GitHub reportada.
- GET /todos/1, /2 y título de /3 consultados en consola; await/json y propiedades aún necesitan consolidación.
- Lugar de trabajo inicial: consola del navegador, no scripts.js. Sin API integrada en el gestor.
- Tiempo disponible: preguntar al retomar; práctica anterior sin duración medida.

## 1. Recupera lo anterior

Pedir explicar qué devuelve fetch, qué hace respuesta.json() y de dónde viene el título. Preguntar si leer .title realiza otra petición; dar primero pista, luego ejemplo distinto si lo necesita.

## 2. Entiende un concepto

Separar fallo HTTP de fallo de red. Una respuesta 404 es una respuesta HTTP recibida; fetch no rechaza automáticamente por ese estado. status es código numérico; ok indica estados 200–299. No anticipar resultados como ya observados.

## 3. Escribe y prueba

1. Retomar prueba pendiente: en consola pedir https://jsonplaceholder.typicode.com/todos/999999 y consultar status/ok. Alumno escribe y comparte valores.
2. Comparar con /todos/1; relacionar valores con resultado esperado/real.
3. Pedir intento de comprobación con if antes de usar el cuerpo. Usar variables nuevas o recargar para evitar redeclaraciones const.
4. Si comprende y hay tiempo, introducir una función async pequeña y manejo de error con try/catch. Preferir ejercicio aparte o consola antes de integrar cambios en el gestor; alumno escribe código.

## 4. Resuelve una variación

Elegir otra tarea existente y otra ruta inexistente, predecir éxito/error y comprobarlo. Explicar por qué await fetch puede terminar sin rechazo aunque el recurso no exista.

## 5. Comprueba y explica

- [x] Comparó status/ok con resultados compartidos: 200/true, 404/false.
- [x] Distingue Response, JSON y objeto interpretado con orientación; retención por reforzar.
- [x] Explicó que consultar una propiedad no repite fetch.
- [x] Comprueba ok antes de tratar datos como éxito; predijo else para 500.
- [x] Variación con menos pistas: parámetro id, concatenación y llamada con 4. Ayuda registrada en diario.

## Cierre

Registrar solo resultados realmente observados/reportados y ayuda. Preparar después carga/éxito/error, función async y tratamiento de red según resultado; no marcar toda etapa 5 completada. Retención de fundamentos pendiente. Si se actualizan documentos, recordar que son cambios locales que el alumno puede revisar/versionar.

### Resultado real — 2026-12-18

- GET completado con async/await, if/else, try/catch y estados en #estado-carga. Tres escenarios reportados en página: título con /1 y otros ids, mensaje HTTP con id inexistente y mensaje catch con dominio .invalid. Archivo revisado, sin ejecución del asistente.
- Necesitó correcciones explícitas en sintaxis async, declaración/llamada, Response frente a ok booleano, ubicación del fetch dentro de try, alcance de variables y asignación de textContent. Variación parametrizada lograda con menos orientación; no dominio independiente de todo el bloque.
- POST añadido: JSON.stringify(newTask), headers, body, await, ok y json. Captura: 201 y {title:'Practicar POST', completed:false, id:201}. Alumno identificó API como origen de id; stringify frente a json necesitó aclaración. Fallo de red POST y recuperación con URL válida reportados. Else HTTP del POST escrito, sin prueba realizada.
- Datos remotos de práctica no añadidos a tareas/localStorage. Próxima guía 018 pendiente: PATCH. Después DELETE, .gitignore y consolidación antes de React. No sumar POST como otra sesión numerada.
