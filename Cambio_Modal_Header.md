# Cambio de altura de imagen de modal de cabecera

## Resumen
Reemplazamos las clases Tailwind `h-40 md:h-48` (no compiladas) por una clase CSS dedicada `.ceap-modal-header` con `height: clamp(150px, 30vh, 230px)`, para dar a la imagen de la cabecera del modal de detalle del curso una altura fija y predecible.

## Archivos modificados

### 1. `js/app.js`
- **Qué cambió**: En la función `openCourseModal`, el contenedor de la imagen de cabecera.
- **Línea sustituida**:
  - `old`: `<div class="relative h-40 md:h-48 overflow-hidden shrink-0">`
  - `new`: `<div class="relative ceap-modal-header overflow-hidden shrink-0">`

### 2. `css/ceap.css`
- **Qué cambió**: Se añadieron reglas CSS al final del archivo.
- **Nuevas reglas**:
  ```css
  /* Cabecera del modal de curso: altura fluida, sin depender de clases Tailwind no compiladas. */
  .ceap-modal-header {
    height: clamp(150px, 30vh, 230px);
    flex: none;
  }
  .ceap-modal-header img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  ```

## Resultado esperado
- La imagen de cabecera ocupa entre 150 y 230 px de alto, sin deformarse (`object-fit: cover`).
- La descripción, las pastillas ("16 Semanas", "4 Módulos", "100% Virtual") y "PROGRAMA ACADÉMICO" tienen espacio suficiente y, en escritorio (1590 px), **no aparece barra de desplazamiento** en la parte general del curso.
- La barra inferior con "INVERSIÓN ÚNICA", el precio y "Inscribirse Ahora" sigue visible.
- Las etiquetas y títulos sobre la imagen siguen dentro del área visible.
- La proporción de la imagen se mantiene en escritorio, laptop (1366 px) y móvil.

## Verificación
- ✅ Suite `ceap-verify10.js`: **0 errores**, todos los checks verdes.
- ✅ Modal se abre y cierra correctamente con X, Escape y clic fuera.
- ✅ Sin cambios en el tamaño del modal, colores, textos, pastillas, imágenes, fuentes ni iconos.
- ✅ Comportamiento responsive en móvil y tablet preservado.