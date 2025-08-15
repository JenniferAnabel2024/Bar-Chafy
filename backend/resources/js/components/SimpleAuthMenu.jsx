import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaUserCircle } from 'react-icons/fa';
import UserProfileModal from './UserProfileModal';


const SimpleAuthMenu = ({ onOpenRegisterModal, onOpenLoginModal }) => {
  const { user, isLogged, logout, login } = useAuth();
  const [showProfile, setShowProfile] = useState(false);
  const handleSaveProfile = (newData) => {
    const updatedUser = { ...user, ...newData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    login(localStorage.getItem('token'), updatedUser);
  };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <span onClick={()=>isLogged && setShowProfile(true)} style={{cursor:isLogged?'pointer':'default',display:'flex',alignItems:'center'}}>
        <FaUserCircle size={32} color="#ff9800" style={{ marginRight: 8 }} />
      </span>
      {isLogged ? (
        <>
          <span style={{ color: '#fff', fontWeight: 600, fontSize: '1.1rem', letterSpacing: '1px' }}>{user && (user.nombre || user.name) ? (user.nombre || user.name) : ''}</span>
          <button onClick={logout} style={{ marginLeft: 12, background: 'none', border: 'none', color: '#ff9800', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}>Cerrar sesión</button>
          <UserProfileModal open={showProfile} onClose={()=>setShowProfile(false)} user={user} onSave={handleSaveProfile} />
        </>
      ) : (
        <>
          <button onClick={onOpenLoginModal} style={{ background: 'none', border: '1px solid #ff9800', color: '#ff9800', fontWeight: 600, fontSize: '1rem', cursor: 'pointer', borderRadius: 6, padding: '4px 14px', marginRight: 8 }}>Iniciar sesión</button>
          <button onClick={onOpenRegisterModal} style={{ background: '#ff9800', border: 'none', color: '#181818', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', borderRadius: 6, padding: '4px 14px' }}>Registrarse</button>
        </>
      )}
    </div>
  );
};

export default SimpleAuthMenu;
