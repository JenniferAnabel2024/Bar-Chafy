# Problema de márgenes laterales y scroll horizontal en el footer

## Descripción
Al intentar que el footer ocupe el 100% del ancho de la página, pegado a los bordes visuales, sin márgenes laterales ni scroll horizontal, se presentan dos limitaciones típicas de CSS:

- Si se usa `width: 100vw` en el footer, el fondo llega a los bordes pero aparece scroll horizontal, porque `100vw` incluye el ancho del scrollbar.
- Si se usa `width: 100%`, el fondo del footer respeta el padding del body/contenedor, por lo que visualmente queda un pequeño margen lateral.
- Si se elimina el padding lateral, el contenido del footer se pega al borde, pero pierde alineación con el resto del contenido de la página (navbar, bloques internos, etc.).

## Solución estándar
- Usar `width: 100%` en el footer.
- Mantener el padding lateral solo en el contenido interno del footer (no en el bloque exterior).
- Aceptar el pequeño margen visual como estándar web, igual que la mayoría de sitios profesionales.
- Usar `overflow-x: hidden` en body/html para evitar scroll horizontal accidental.

## Alternativas
- Si se desea el footer exactamente como Google (sin margen ni padding lateral), eliminar el padding lateral del contenido y alinear todo a la izquierda, pero esto rompe la alineación visual con el resto del sitio.
- Si se fuerza `width: 100vw` y se centra con transform, siempre aparecerá scroll horizontal.

## Conclusión
No es un bug, sino una limitación inherente al modelo de cajas de CSS. La solución implementada es la más profesional y estándar, y es la que usan la mayoría de los sitios modernos.

---

**Este documento resume el problema y las decisiones tomadas para futuras referencias y para discutirlo con otros miembros del equipo.**
