# Sesión 011 — Repaso de decisiones y entradas

**Estado:** completado con ayuda el 2026-12-11. Objetivo de variaciones realizado; continuación de while y && en práctica. Flujo de protección necesita repaso en guía 012. Preparada según dificultades de sesión 010; no atribuir dominio independiente de toda la validación.

## Objetivo observable

Explicar la ruta de una entrada y resolver una variación pequeña de la cadena de validación sin copiar una solución.

## Punto de partida

- Etapa: 3 — JavaScript en práctica.
- Requisito: archivo conectado, consola y cadena de validación practicados con ayuda.
- Archivo: `proyectos/gestor-tareas/scripts.js`. Leer versión real antes de valorar.
- Tiempo disponible: preguntar; no asumir disponibilidad anterior.
- Dificultades: null/vacío, significado de isNaN/isInteger, comparación de booleanos y alcance de ramas. Preferir un paso por vez.

## 1. Recupera lo anterior

Pedir predecir por separado prompt cancelado, espacios, decimal y cero. Preguntar por qué null se comprueba antes de trim. No repetir opciones resueltas antes del intento.

## 2. Entiende un concepto

Revisar la primera rama coincidente y distinguir fin de cadena de fin de programa. Si necesita ayuda, usar un ejemplo distinto con temperatura, tras pregunta orientadora y pista. No presentar más operadores todavía.

## 3. Escribe y prueba

Variación: distinguir exactamente una tarea de varias en los mensajes, conservando todas las validaciones actuales. Pedir propuesta de condición/ubicación antes de editar. El alumno escribe el código; no reemplazar su archivo por un modelo.

Probar 1, 2, 0 y una entrada inválida. Pedir resultado esperado/real/error exacto ante fallo; registrar si resultados son reportados o comprobados.

## 4. Resuelve una variación

Pedir un segundo cambio pequeño de mensaje o umbral con requisito distinto, sin propiedades nuevas. Pedir explicación de qué rama gana y por qué; elegir reto según primer intento.

## 5. Comprueba y explica

- [ ] Distingue null de vacío/espacios sin ejemplo resuelto.
- [ ] Explica isNaN/isInteger y orden de las condiciones.
- [ ] Resuelve variación sin copiar código completo.
- [ ] Prueba dato válido e inválido y explica resultados.
- [ ] Distingue código guardado de estado temporal al recargar.

## Cierre

### Resultado observado — 2026-12-11

- Rama singular guiada y rama > 10 propuesta por el alumno; corrigió >= tras indicación. Pruebas 1/2/10/11 reportadas. Explicó prioridad de entero antes de umbral.
- Recuperación de null/vacío y trim necesitó ejemplos; comparación isInteger con false correcta. Las casillas de autonomía anteriores no se marcan en bloque por terminar ejercicios.
- Continuación: cuenta regresiva independiente correcta; while con if/else guiado, error de bucle infinito por falta de decremento y corrección con guía. Conectó contador al prompt en primer intento revisado.
- Añadió guardia con && tras ejemplo distinto; corrigió límite positivo, felicitación y else redundante con ayuda. Archivo final revisado, salidas transcritas/reportadas, sin ejecución del asistente.
- Cancelar: última predicción de felicitación incorrecta, explicación recibida; retención pendiente. Preparada guía 012 para seguir flujo antes de ampliar conceptos. Detalle en DIARIO.md.

Actualizar MEMORIA.md y DIARIO.md con ayuda real. Si logra variación y explicación, preparar introducción pequeña a bucles para repetir una pregunta; de lo contrario mantener repaso. No introducir a la vez bucles, funciones y DOM.

**Primera acción:** preguntar tiempo disponible y predecir qué devuelve prompt al cancelar y al aceptar vacío.
