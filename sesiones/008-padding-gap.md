# Sesión 008 — Espacio interior y separación entre controles

**Estado al pausar — 2026-12-09:** necesita repaso. Cambios de padding/gap y continuación de DevTools/Grid realizados con ayuda. Al cierre confundió selector con media query y grupo de formulario con lista; retomar con guía 009 antes de completar esta sesión.

**Actualización de cierre — 2026-12-10:** completado tras repaso con guía 009. Variaciones de padding/gap y alcance resueltas; reto integrado correcto tras corregir unidad ausente en gap móvil. Código final revisado, pruebas de tamaños y teclado reportadas. La guía 009 no suma una segunda sesión por este mismo repaso. Se conserva debajo el plan y registro de pendientes del día anterior como historia; evidencia actual en DIARIO.md.

## Objetivo observable

Elegir y modificar padding o gap según quiera espacio dentro del botón o entre los controles, explicando y comprobando dos cambios aislados.

## Punto de partida

- Etapa: 2 — CSS.
- Archivos: `proyectos/gestor-tareas/styles.css` y `index.html`.
- Requisito: foco y formulario adaptable practicados con ayuda.
- Dificultad observada: confunde padding/gap con outline/outline-offset.
- Tiempo disponible: preguntar; no asumir los 40 minutos anteriores.

## 1. Recupera lo anterior

En una ventana ancha, pedir que señale espacio dentro del botón y espacio entre campo/botón. Preguntar qué propiedad cambiaría para cada uno sin dar respuestas. Si se confunde, ofrecer primero dibujo o pista; evitar una cadena de preguntas abstractas.

## 2. Entiende un concepto

Padding es espacio interior del elemento. Gap separa elementos en un contenedor Flexbox. Outline dibuja contorno de foco; outline-offset lo separa del elemento. Usar su formulario y una sola comparación a la vez.

Ejemplo distinto, solo tras intento y pista:

```css
.aviso {
    padding: 10px;
}
.acciones {
    display: flex;
    gap: 6px;
}
```

## 3. Escribe y prueba

Pedir primero más espacio arriba/abajo del texto del botón conservando separación entre controles. Debe predecir, editar una sola declaración, guardar y observar. Después restaurar valor preferido.

Pedir luego más separación campo/botón solo en móvil conservando tamaño interior del botón. No proporcionar selector ni propiedad resueltos antes del intento. Revisar código y distinguir resultados reportados de ejecución propia.

## 4. Resuelve una variación

Elegir un requisito nuevo pequeño (menos espacio interior o menos separación exterior entre controles) y resolver sin copiar. Recuperar brevemente predicción a 600 y 601px. Si falla, mantener en práctica; no añadir nuevas propiedades.

## 5. Comprueba y explica

- [ ] Elige padding para interior sin respuesta previa.
- [ ] Elige gap para separación entre controles sin respuesta previa.
- [x] Realizó cambios de regla general/móvil y conservó otras propiedades en variaciones puntuales; necesitó correcciones de ubicación en otras.
- [ ] Predice límite inclusivo 600px y comprueba 600/601.
- [x] Explicó efecto visual y modificó valores de padding; ayuda y errores de selección documentados en DIARIO.md.

Los criterios independientes sin marcar siguen pendientes: acertó varias respuestas tras pistas, pero también volvió a confundir padding/contorno y 600 inclusive. No completar por cobertura de temas. DevTools y Grid se introdujeron en esta práctica; la siguiente se limitará a elegir contenedor y alcance.

## Cierre

Registrar evidencia, dificultades, ayuda y siguiente paso en MEMORIA.md y DIARIO.md. No introducir Grid o JavaScript para evitar el repaso. Preparar nueva sesión según resultados.

**Al retomar:** usar guía 009 para ubicar qué grupo quiere cambiar, seleccionar su clase y predecir alcance antes de editar.
