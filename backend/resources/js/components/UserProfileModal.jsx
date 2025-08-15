import React, { useState } from 'react';
import { FaUserCircle, FaEnvelope, FaHome, FaPhone, FaStar } from 'react-icons/fa';

export default function UserProfileModal({ open, onClose, user, onSave }) {
  const [form, setForm] = useState(() => ({
    nombre: user?.nombre || user?.name || '',
    apellidos: user?.apellidos || '',
    email: user?.email || '',
    domicilio: user?.domicilio || '',
    telefono: user?.telefono || '',
    platoFavorito: user?.platoFavorito || '',
    registradoDesde: user?.registradoDesde || user?.createdAt || '',
  }));

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  if (!open) return null;
  return (
    <div style={{position:'fixed',top:0,left:0,width:'100vw',height:'100vh',background:'rgba(0,0,0,0.7)',zIndex:2000,display:'flex',alignItems:'center',justifyContent:'center'}} onClick={onClose}>
      <div style={{background:'#232323',borderRadius:18,padding:'2.2rem 2.2rem 1.5rem 2.2rem',minWidth:340,maxWidth:400,width:'90vw',boxShadow:'0 4px 24px #0008',color:'#fff',position:'relative'}} onClick={e=>e.stopPropagation()}>
        <button onClick={onClose} style={{position:'absolute',top:14,right:14,background:'none',border:'none',color:'#ff9800',fontSize:28,cursor:'pointer',fontWeight:700}}>×</button>
        <div style={{display:'flex',flexDirection:'column',alignItems:'center',marginBottom:18}}>
          <FaUserCircle size={64} color="#ff9800" style={{marginBottom:8}} />
          <div style={{fontWeight:800,fontSize:'1.3rem',color:'#ff9800',marginBottom:2}}>{form.nombre} {form.apellidos}</div>
          <div style={{fontSize:'0.98rem',color:'#aaa',marginBottom:6}}>{form.email}</div>
          <div style={{fontSize:13,color:'#aaa'}}>Registrado desde: {form.registradoDesde ? new Date(form.registradoDesde).toLocaleDateString() : '-'}</div>
        </div>
        <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:14}}>
          <label style={{display:'flex',alignItems:'center',gap:8}}><FaUserCircle color="#ff9800"/> <input name="nombre" value={form.nombre} onChange={handleChange} placeholder="Nombre" style={inputStyle} /></label>
          <label style={{display:'flex',alignItems:'center',gap:8}}><FaUserCircle color="#ff9800"/> <input name="apellidos" value={form.apellidos} onChange={handleChange} placeholder="Apellidos" style={inputStyle} /></label>
          <label style={{display:'flex',alignItems:'center',gap:8}}><FaEnvelope color="#ff9800"/> <input name="email" value={form.email} onChange={handleChange} placeholder="Email" style={inputStyle} type="email" /></label>
          <label style={{display:'flex',alignItems:'center',gap:8}}><FaHome color="#ff9800"/> <input name="domicilio" value={form.domicilio} onChange={handleChange} placeholder="Domicilio" style={inputStyle} /></label>
          <label style={{display:'flex',alignItems:'center',gap:8}}><FaPhone color="#ff9800"/> <input name="telefono" value={form.telefono} onChange={handleChange} placeholder="Teléfono" style={inputStyle} /></label>
          <label style={{display:'flex',alignItems:'center',gap:8}}><FaStar color="#ff9800"/> <input name="platoFavorito" value={form.platoFavorito} onChange={handleChange} placeholder="Plato favorito" style={inputStyle} /></label>
          <button type="submit" style={{marginTop:10,background:'#ff9800',color:'#18120a',border:'none',borderRadius:8,padding:'10px 0',fontWeight:800,fontSize:'1.08rem',cursor:'pointer'}}>Guardar</button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  flex:1,
  padding:'7px 10px',
  borderRadius:6,
  border:'1px solid #444',
  background:'#18120a',
  color:'#fff',
  fontSize:'1rem',
  fontWeight:600
};
