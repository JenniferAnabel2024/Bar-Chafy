import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './AdminDashboard.css';
import './panel-block.css';

const AdminDashboard = () => {
  const [msg, setMsg] = useState('');
  const showMsg = (txt) => {
    setMsg(txt);
    setTimeout(() => setMsg(''), 1800);
  };
  return (
    <div className="admin-dashboard-bg" style={{ minHeight: '100vh', width: '100vw', background: 'radial-gradient(circle at 50% 50%, rgba(255,152,0,0.10) 0%, rgba(24,24,27,0.90) 60%, rgba(24,24,27,0.0) 100%)', fontFamily: "'Montserrat', 'Roboto', sans-serif" }}>
      <nav className="navbar">
        <div className="navbar-logo">
          <Link to="/">
            <img src="/images/logo-bar-chafy.svg" alt="Bar Chafy" style={{ height: '48px', width: 'auto', display: 'block' }} />
          </Link>
        </div>
        <ul className="navbar-links">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/menu">Menú</Link></li>
          <li><Link to="/eventos">Eventos</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
          <li><Link to="/admin">Dashboard</Link></li>
        </ul>
        <div className="navbar-actions" style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <span style={{ color: '#ff9800', fontWeight: 700 }}>Admin</span>
        </div>
      </nav>
      <main className="admin-dashboard-content panel-block" style={{ maxWidth: 900, margin: '48px auto', background: 'rgba(35,35,35,0.95)', borderRadius: 18, boxShadow: '0 4px 24px #0006', padding: '2.5rem 2rem' }}>
        <h2 style={{ color: '#ff9800', fontWeight: 800, fontSize: '2.2rem', marginBottom: 24 }}>Panel de Administración</h2>
        <p style={{ color: '#fff', fontSize: '1.1rem', marginBottom: 32 }}>
          Bienvenido, admin. Desde aquí puedes gestionar los <b>eventos</b> de la web, añadir o quitar fotos del slider, y actualizar el calendario.
        </p>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <Link to="/admin/eventos" className="admin-btn">Gestionar eventos</Link>
          <button type="button" className="admin-btn" onClick={()=>showMsg('Herramienta en desarrollo')} style={{background:'#18120a',color:'#ff9800',border:'2px solid #ff9800',borderRadius:10,padding:'10px 22px',fontWeight:800,cursor:'pointer',fontSize:'1.08rem',boxShadow:'0 2px 12px #0008',transition:'all .2s'}}>Gestión de menú</button>
          <button type="button" className="admin-btn" onClick={()=>showMsg('Herramienta en desarrollo')} style={{background:'#18120a',color:'#ff9800',border:'2px solid #ff9800',borderRadius:10,padding:'10px 22px',fontWeight:800,cursor:'pointer',fontSize:'1.08rem',boxShadow:'0 2px 12px #0008',transition:'all .2s'}}>Gestión de reseñas</button>
          {msg && (
            <div style={{
              position:'fixed',
              top:90,
              left:'50%',
              transform:'translateX(-50%)',
              background:'#232323',
              color:'#ff9800',
              padding:'10px 28px',
              borderRadius:10,
              fontWeight:800,
              fontSize:'1.08rem',
              boxShadow:'0 2px 12px #0008',
              zIndex:9999,
              pointerEvents:'none',
              opacity:0.97
            }}>{msg}</div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
