import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAlbum } from '../context/AlbumContext';
import { useOrders } from '../context/OrdersContext';
import { FaTrash, FaMoneyBillWave, FaCreditCard, FaQrcode } from 'react-icons/fa';
import './Navbar.css';

const CartPagoModal = ({ open, onClose }) => {
  const { cart, removeFromCart, updateQty, clearCart } = useCart();
  const { addCard } = useAlbum();
  const { addOrder } = useOrders();
  const [step, setStep] = useState('carrito'); // 'carrito' | 'pago' | 'exito'
  const [metodo, setMetodo] = useState(null); // 'efectivo' | 'tarjeta' | 'mercadopago'
  const [tipoEntrega, setTipoEntrega] = useState('domicilio'); // 'domicilio' | 'recoger'
  const [form, setForm] = useState({ card: '', name: '', expiry: '', cvv: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [pedidoEnviado, setPedidoEnviado] = useState(false);

  if (!open) return null;
  const total = cart.reduce((sum, item) => sum + item.qty * (item.price || 0), 0);

  const handlePedido = () => {
    if (pedidoEnviado) return;
    setPedidoEnviado(true);
    addOrder({
      date: new Date().toISOString(),
      items: cart.map(item => ({ id: item.id, name: item.name, qty: item.qty, price: item.price })),
      total,
      formaPago: metodo,
      tipoEntrega
    });
    // Otorgar 1 carta por cada producto no-premio, sin importar la cantidad
    // Otorgar una carta por cada unidad de producto no-premio, según su categoría
    cart.forEach(item => {
      if (!item.premio) {
        for (let i = 0; i < item.qty; i++) {
          addCard(item.category);
        }
      }
    });
    clearCart();
    setStep('exito');
    setTimeout(() => {
      setStep('carrito');
      setMetodo(null);
      setPedidoEnviado(false); // Reactivar botones al cerrar
      onClose();
    }, 1800);
  };

  const handleCardPay = (e) => {
    e.preventDefault();
    if (!/^\d{16}$/.test(form.card)) return setError('Número de tarjeta inválido');
    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) return setError('Fecha inválida (MM/AA)');
    if (!/^\d{3}$/.test(form.cvv)) return setError('CVV inválido');
    if (!form.name.trim()) return setError('Nombre requerido');
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      handlePedido();
    }, 1200);
  };

  return (
    <div className="register-modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.5)', zIndex: 9999 }} onClick={onClose}>
      <div className="register-modal-content" style={{ maxWidth: 700, width: '95vw', margin: '6vh auto', background: 'linear-gradient(135deg, #232323 80%, #ff9800 100%)', borderRadius: 22, padding: 44, position: 'relative', minHeight: 480, boxShadow: '0 8px 48px #000a, 0 2px 12px #ff980033' }} onClick={e => e.stopPropagation()}>
        <h2 className="text-3xl font-bold mb-6 text-orange-500 text-center">Carrito</h2>
        {step === 'carrito' && (
          <>
            {cart.length === 0 ? (
              <div style={{ color: '#fff', textAlign: 'center', margin: '32px 0', fontSize: '1.2rem', fontWeight: 700, letterSpacing: 1 }}>El carrito está vacío.</div>
            ) : (
              <div style={{
                background: 'rgba(24,24,27,0.92)',
                borderRadius: 18,
                boxShadow: '0 2px 16px #0008',
                padding: '28px 24px 18px 24px',
                marginBottom: 18,
                marginTop: 8,
                maxHeight: 340,
                overflowY: 'auto',
                border: '2px solid #ff9800',
                position: 'relative',
                minHeight: 120
              }}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {cart.map(item => (
                    <li key={item.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: 16,
                      background: 'linear-gradient(90deg, #232323 60%, #ff9800 120%)',
                      borderRadius: 12,
                      padding: '14px 16px',
                      boxShadow: '0 1px 8px #0004',
                      border: '1.5px solid #ff9800',
                      position: 'relative',
                      transition: 'box-shadow 0.2s',
                    }}>
                      <span style={{ flex: 2, color: '#fff', fontWeight: 700, fontSize: '1.08rem', letterSpacing: 0.5 }}>{item.name}</span>
                      <input type="number" min={1} value={item.qty} onChange={e => updateQty(item.id, Number(e.target.value))} style={{ width: 44, margin: '0 12px', borderRadius: 6, border: '1.5px solid #ff9800', background: '#181818', color: '#fff', textAlign: 'center', fontWeight: 700, fontSize: '1.05rem', boxShadow: '0 1px 4px #0002' }} />
                      <span style={{ color: '#ff9800', fontWeight: 800, marginRight: 16, fontSize: '1.08rem', letterSpacing: 0.5 }}>
                        {item.premio ? 'Gratis' : `$${((item.price || 0) * item.qty).toFixed(2)}`}
                      </span>
                      <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#ff9800', cursor: 'pointer', fontSize: 22, marginLeft: 2, transition: 'color 0.2s' }} title="Eliminar"><FaTrash /></button>
                    </li>
                  ))}
                </ul>
                <div style={{
                  color: '#fff',
                  fontWeight: 900,
                  fontSize: '1.25rem',
                  textAlign: 'right',
                  margin: '18px 0 0 0',
                  letterSpacing: 1.2,
                  textShadow: '0 2px 8px #0008',
                  borderTop: '1.5px solid #ff9800',
                  paddingTop: 12
                }}>
                  Total: <span style={{ color: '#ff9800', fontWeight: 900, fontSize: '1.35rem', letterSpacing: 1.5 }}>${total.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 28, gap: 18 }}>
                  <button onClick={clearCart} style={{ background: 'none', color: '#ff9800', fontWeight: 800, border: '2px solid #ff9800', borderRadius: 8, padding: '10px 22px', fontSize: '1.08rem', cursor: 'pointer', transition: 'background 0.2s, color 0.2s', boxShadow: '0 1px 4px #0002' }}>Vaciar</button>
                  <button onClick={() => setStep('pago')} style={{ background: '#ff9800', color: '#232323', fontWeight: 900, border: 'none', borderRadius: 8, padding: '10px 28px', fontSize: '1.13rem', cursor: 'pointer', boxShadow: '0 1px 8px #ff980055', letterSpacing: 1 }}>Pagar</button>
                </div>
              </div>
            )}
          </>
        )}
        {step === 'pago' && (
          <>
            <h3 style={{ color: '#fff', textAlign: 'center', margin: '18px 0 24px 0', fontWeight: 700, fontSize: '1.2rem' }}>Selecciona tipo de entrega</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 24, flexWrap: 'wrap', width: '100%', maxWidth: 600, marginLeft: 'auto', marginRight: 'auto' }}>
              <button onClick={() => setTipoEntrega('domicilio')} style={{ background: tipoEntrega==='domicilio' ? '#ff9800' : '#181818', color: tipoEntrega==='domicilio' ? '#232323' : '#ff9800', border: '2px solid #ff9800', borderRadius: 10, padding: '14px 22px', fontWeight: 800, fontSize: '1.05rem', cursor: 'pointer', minWidth: 110 }}>Domicilio</button>
              <button onClick={() => setTipoEntrega('recoger')} style={{ background: tipoEntrega==='recoger' ? '#ff9800' : '#181818', color: tipoEntrega==='recoger' ? '#232323' : '#ff9800', border: '2px solid #ff9800', borderRadius: 10, padding: '14px 22px', fontWeight: 800, fontSize: '1.05rem', cursor: 'pointer', minWidth: 110 }}>Recoger en local</button>
            </div>
            <h3 style={{ color: '#fff', textAlign: 'center', margin: '18px 0 24px 0', fontWeight: 700, fontSize: '1.2rem' }}>Selecciona método de pago</h3>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 24,
              marginBottom: 24,
              flexWrap: 'wrap',
              width: '100%',
              maxWidth: 600,
              marginLeft: 'auto',
              marginRight: 'auto',
            }}>
              <button onClick={() => setMetodo('efectivo')} style={{ background: metodo==='efectivo' ? '#ff9800' : '#181818', color: metodo==='efectivo' ? '#232323' : '#ff9800', border: '2px solid #ff9800', borderRadius: 10, padding: '18px 24px', fontWeight: 800, fontSize: '1.1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer', minWidth: 110 }}><FaMoneyBillWave size={32} />Efectivo</button>
              <button onClick={() => setMetodo('tarjeta')} style={{ background: metodo==='tarjeta' ? '#ff9800' : '#181818', color: metodo==='tarjeta' ? '#232323' : '#ff9800', border: '2px solid #ff9800', borderRadius: 10, padding: '18px 24px', fontWeight: 800, fontSize: '1.1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer', minWidth: 110 }}><FaCreditCard size={32} />Tarjeta</button>
              <button onClick={() => setMetodo('mercadopago')} style={{ background: metodo==='mercadopago' ? '#ff9800' : '#181818', color: metodo==='mercadopago' ? '#232323' : '#ff9800', border: '2px solid #ff9800', borderRadius: 10, padding: '18px 24px', fontWeight: 800, fontSize: '1.1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer', minWidth: 110 }}><FaQrcode size={32} />MercadoPago</button>
            </div>
            {metodo === 'efectivo' && (
              <div style={{ color: '#fff', textAlign: 'center', margin: '18px 0 0 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <b style={{ marginBottom: 16 }}>Pagás en el local o en el domicilio que tienes registrado en esta web.</b>
                <button onClick={handlePedido} disabled={pedidoEnviado} style={{ background: '#ff9800', color: '#232323', fontWeight: 700, border: 'none', borderRadius: 8, padding: '10px 18px', fontSize: '1rem', cursor: pedidoEnviado ? 'not-allowed' : 'pointer', opacity: pedidoEnviado ? 0.6 : 1 }}>Confirmar pedido</button>
              </div>
            )}
            {metodo === 'tarjeta' && (
              <form onSubmit={handleCardPay} style={{ background: '#181818', borderRadius: 10, padding: 18, marginTop: 8, display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 340, marginLeft: 'auto', marginRight: 'auto' }}>
                <input type="text" placeholder="Número de tarjeta" maxLength={16} value={form.card} onChange={e=>setForm(f=>({...f,card:e.target.value.replace(/\D/g,'')}))} style={{ padding: 8, borderRadius: 6, border: '1px solid #888' }} />
                <input type="text" placeholder="Nombre en la tarjeta" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} style={{ padding: 8, borderRadius: 6, border: '1px solid #888' }} />
                <div style={{ display: 'flex', gap: 8 }}>
                  <input type="text" placeholder="MM/AA" maxLength={5} value={form.expiry} onChange={e=>setForm(f=>({...f,expiry:e.target.value.replace(/[^\d\/]/g,'')}))} style={{ flex: 1, padding: 8, borderRadius: 6, border: '1px solid #888' }} />
                  <input type="text" placeholder="CVV" maxLength={3} value={form.cvv} onChange={e=>setForm(f=>({...f,cvv:e.target.value.replace(/\D/g,'')}))} style={{ width: 48, minWidth: 36, padding: 8, borderRadius: 6, border: '1px solid #888', textAlign: 'center' }} />
                </div>
                {error && <div style={{ color: '#ff5252', fontWeight: 700 }}>{error}</div>}
                <button type="submit" disabled={loading} style={{ marginTop: 8, background: '#ff9800', color: '#232323', fontWeight: 700, border: 'none', borderRadius: 8, padding: '10px 18px', fontSize: '1rem', cursor: 'pointer', opacity: loading ? 0.7 : 1 }}>{loading ? 'Procesando...' : 'Pagar'}</button>
              </form>
            )}
            {metodo === 'mercadopago' && (
              <div style={{ color: '#fff', textAlign: 'center', margin: '18px 0 0 0' }}>
                <b>Escaneá el QR con MercadoPago y avísanos por WhatsApp.</b>
                <div style={{ margin: '18px auto', background: '#fff', borderRadius: 8, padding: 12, width: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src="/images/qr-mercadopago.png" alt="QR MercadoPago" style={{ width: 150, height: 150, objectFit: 'contain' }} />
                </div>
                <button onClick={handlePedido} disabled={pedidoEnviado} style={{ marginTop: 8, background: '#ff9800', color: '#232323', fontWeight: 700, border: 'none', borderRadius: 8, padding: '10px 18px', fontSize: '1rem', cursor: pedidoEnviado ? 'not-allowed' : 'pointer', opacity: pedidoEnviado ? 0.6 : 1 }}>Confirmar pago</button>
              </div>
            )}
            <button onClick={() => setStep('carrito')} style={{ marginTop: 24, background: 'none', color: '#ff9800', border: 'none', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}>Volver al carrito</button>
          </>
        )}
        {step === 'exito' && (
          <div style={{ color: '#ff9800', textAlign: 'center', margin: '64px 0', fontWeight: 800, fontSize: '1.5rem' }}>¡Pedido realizado con éxito!</div>
        )}
        <button onClick={onClose} style={{ position: 'absolute', top: 12, right: 18, background: 'none', border: 'none', color: '#ff9800', fontWeight: 700, fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
      </div>
    </div>
  );
};

export default CartPagoModal;
