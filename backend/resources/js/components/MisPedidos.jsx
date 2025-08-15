import React, { useState, useEffect } from 'react';
import { useOrders } from '../context/OrdersContext';


const MisPedidos = () => {
  const { orders } = useOrders();
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    // Guardar el fondo y estilos anteriores
    const prevBg = document.body.style.background;
    const prevMargin = document.body.style.margin;
    const prevOverflowX = document.body.style.overflowX;
    // Aplicar el fondo deseado y estilos anti-scroll
    document.body.style.background = "url('/images/imagenpedidos.jpg') no-repeat center center fixed";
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

  if (orders.length === 0) {
    return (
      <div
        style={{
          color: '#fff',
          padding: '2rem',
          minHeight: '100vh',
        }}
      >
        Aún no has realizado ningún pedido.
      </div>
    );
  }

  return (
    <div
      style={{
        width: '100%',
        margin: 0,
        padding: '2rem 0',
        paddingTop: '120px', // Más espacio para evitar que la navbar pise el grid
        color: '#fff',
        minHeight: '100vh',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          justifyContent: 'center',
          maxWidth: 1100,
          margin: '48px auto 0 auto', // margen superior para evitar que la navbar lo pise
        }}
      >
        {orders.map(order => (
          <div
            key={order.id}
            style={{
              background: 'rgba(35,35,35,0.8)', // Igual que bloques de eventos
              borderRadius: 16,
              boxShadow: '0 2px 12px #0003',
              padding: '1.5rem 1.2rem',
              minHeight: '120px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              transition: 'transform 0.15s',
              border: selected === order.id ? '2px solid #ff9800' : '2px solid transparent',
              overflow: 'hidden',
            }}
          >
            <div style={{width:'100%',display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
              <div>
                <b>Fecha:</b> {new Date(order.date).toLocaleString()}<br/>
                <b>Total:</b> ${order.total.toFixed(2)}
              </div>
              <button onClick={()=>setSelected(selected===order.id?null:order.id)} style={{background:'#ff9800',color:'#232323',border:'none',borderRadius:8,padding:'8px 18px',fontWeight:700,cursor:'pointer',boxShadow:'0 1px 4px #ff980055'}}>Ver recibo</button>
            </div>
            <div style={{
              maxHeight: selected===order.id ? 500 : 0,
              opacity: selected===order.id ? 1 : 0,
              transition: 'max-height 0.35s cubic-bezier(.4,2,.6,1), opacity 0.2s',
              overflow: 'hidden',
              width:'100%'
            }}>
              {selected===order.id && (
                <div style={{marginTop:12,background:'#181818',borderRadius:8,padding:16,width:'100%'}}>
                  <b>Productos:</b>
                  <ul style={{margin:'8px 0 0 0',padding:0}}>
                    {order.items.map((item,i)=>(
                      <li key={i} style={{marginBottom:4}}>
                        {item.qty} x {item.name} <span style={{color:'#ff9800'}}>${(item.price*item.qty).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                  <div style={{marginTop:12}}><b>Total pagado:</b> ${order.total.toFixed(2)}</div>
                  <div style={{marginTop:8}}><b>Forma de pago:</b> {order.formaPago === 'efectivo' ? 'Efectivo' : order.formaPago === 'tarjeta' ? 'Tarjeta' : order.formaPago === 'mercadopago' ? 'MercadoPago' : 'No especificada'}</div>
                  <div style={{marginTop:8}}><b>Tipo de entrega:</b> {order.tipoEntrega === 'recoger' ? 'Recoger en local' : order.tipoEntrega === 'domicilio' ? 'Domicilio' : 'No especificado'}</div>
                  <div style={{marginTop:4,fontSize:13,color:'#aaa'}}>ID pedido: {order.id}</div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MisPedidos;
