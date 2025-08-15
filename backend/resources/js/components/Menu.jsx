
import React, { useContext, useEffect } from 'react';
import menuData from './MenuData';
import { CartContext } from './CartContext';
// import './CartasSection.css';

const Menu = () => {
  useEffect(() => {
    // Guardar el fondo y estilos anteriores
    const prevBg = document.body.style.background;
    const prevMargin = document.body.style.margin;
    const prevOverflowX = document.body.style.overflowX;
    // Aplicar el fondo deseado y estilos anti-scroll
    document.body.style.background = "url('/images/fondomenu.jpg') no-repeat center center fixed";
    document.body.style.backgroundSize = 'cover';
    document.body.style.margin = '0';
    document.body.style.overflowX = 'hidden';
    // Limpiar al desmontar
    return () => {
      document.body.style.background = prevBg;
      document.body.style.margin = prevMargin;
      document.body.style.overflowX = prevOverflowX;
    };
  }, []);
  const { addToCart } = useContext(CartContext);

  return (
    <div className="menu-list">
      <h2>Menú</h2>
      <div className="menu-items">
        {menuData.map((item) => (
          <div key={item.id} className="menu-item">
            <img src={item.image} alt={item.name} style={{ width: '120px', height: '80px' }} />
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <span>{item.price.toFixed(2)} €</span>
            <button onClick={() => addToCart(item)}>Añadir al carrito</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
