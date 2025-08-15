# Patrón useEffect para fondos estáticos en React

Este patrón permite aplicar un fondo estático a cualquier página o componente de React, asegurando que el fondo ocupe el 100% del ancho de la pantalla, sin márgenes laterales ni scroll horizontal innecesario. Es reutilizable y fácil de implementar en cualquier componente de página.

## Ejemplo de implementación

```jsx
import { useEffect } from 'react';

function MiComponente() {
  useEffect(() => {
    // Guardar el fondo anterior
    const prevBg = document.body.style.background;
    // Aplicar el fondo deseado
    document.body.style.background = "url('/ruta/a/tu/fondo.jpg') no-repeat center center fixed";
    document.body.style.backgroundSize = 'cover';
    document.body.style.margin = '0';
    document.body.style.overflowX = 'hidden';
    // Limpiar al desmontar
    return () => {
      document.body.style.background = prevBg;
      document.body.style.margin = '';
      document.body.style.overflowX = '';
    };
  }, []);

  return (
    <div className="contenedor-interno">
      {/* ...contenido... */}
    </div>
  );
}
```

## Notas importantes
- Elimina márgenes laterales y scroll horizontal.
- El fondo se expande al 100% del ancho de la pantalla.
- El fondo se limpia automáticamente al desmontar el componente.
- Puedes personalizar la URL y los estilos del fondo según la página.

## Recomendaciones
- Usa este patrón en cada página que requiera un fondo estático personalizado.
- Mantén los bloques internos centrados usando contenedores con `max-width` y `margin: 0 auto` si es necesario.
- Si usas Tailwind, puedes combinar este patrón con clases utilitarias para los bloques internos, pero el fondo del body se controla con este useEffect.

---

**Este patrón fue documentado a pedido del usuario para futuras referencias y reutilización en el proyecto.**
