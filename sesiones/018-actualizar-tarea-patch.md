# Sesión 018 — Actualizar una tarea con PATCH

**Estado:** pendiente. Preparada el 2026-12-18; no representa práctica realizada.

## Objetivo observable

Solicitar un cambio parcial de una tarea existente con PATCH y comprobar el objeto devuelto, distinguiendo actualizar de crear.

## Punto de partida

- Etapa 5 en práctica; guía 017 completada con ayuda.
- GET parametrizado y carga/éxito/error en DOM; POST JSON con respuesta 201 y catch de red reportados. Autonomía por consolidar.
- Archivo de trabajo: proyectos/gestor-tareas/scripts.js. Revisar antes de proponer cambios; preservar intentos. API de práctica JSONPlaceholder, sin sincronización con tareas locales.
- Tiempo disponible: preguntar al retomar; duración anterior no medida.

## 1. Recupera lo anterior

Preguntar diferencia GET/POST y stringify/json. Primer reto conceptual: cambiar completed de una tarea existente, ¿es consultar, crear, actualizar o eliminar? Esta pregunta se planteó antes del cierre, sin respuesta aún.

## 2. Entiende un concepto

PATCH solicita una actualización parcial de un recurso existente. Se dirige a /todos/4, no solo /todos. Enviar solo el campo a modificar. JSONPlaceholder simula cambios, no los persiste para futuras consultas. No enseñar framework nuevo.

## 3. Escribe y prueba

1. Alumno prepara objeto con completed:true para la tarea 4.
2. Pide intento de fetch PATCH con headers/body; puede apoyarse en POST, pero escribe él. Indicar explícitamente scripts.js, no consola ni PowerShell.
3. Incluir await, comprobación ok, lectura JSON y try/catch con mensajes precisos. Preguntar primero qué espera y luego resultado real/mensaje exacto ante error.
4. Compartir status y objeto devuelto; no dar por ejecutado por revisión estática. Evitar mezclar objeto remoto con persistencia local.

## 4. Resuelve una variación

Elegir otro id y modificar solo title. Predecir qué ocurre con completed y comparar con respuesta. No incluir solución completa; pregunta orientadora, pista, ejemplo distinto si hace falta.

## 5. Comprueba y explica

- [ ] Distingue creación y actualización parcial.
- [ ] Dirige petición al recurso elegido mediante id.
- [ ] Envía JSON e interpreta respuesta comprobando ok.
- [ ] Explica body, headers, stringify y json.
- [ ] Resultado compartido e independencia/ayuda registradas.

## Cierre

Actualizar memoria y diario con evidencia real. Después DELETE, .gitignore según necesidades y reto breve de consolidación antes de React. No completar etapas por preparar archivos. Mantener pendientes de parámetros/retorno/alcance, entradas incorrectas y repaso Cancelar/cero según diagnóstico.
