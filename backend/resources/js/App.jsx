import { createRoot } from 'react-dom/client';
import { useEffect } from 'react';
import React from 'react';
import GanadorasComentarios from './components/GanadorasComentarios.jsx';
import Resenas from './components/Resenas.jsx';
import UbicacionSection from './components/UbicacionSection.jsx';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { AlbumProvider } from './context/AlbumContext';
import { OrdersProvider } from './context/OrdersContext';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Modal from './components/Modal';
import RegisterForm from './components/RegisterForm';

import Banner from './components/Banner.jsx';
import CartasSection from './components/CartasSectionModern.jsx';
import ComentariosSection from './components/ComentariosSection.jsx';
import Footer from './components/Footer.jsx';
import Menu from './components/menu.jsx';
import MenuData from './components/MenuData.jsx';
import MiAlbum from './components/MiAlbum.jsx';
import MisPedidos from './components/MisPedidos.jsx';
import Eventos from './components/Eventos.jsx';
import Contacto from './components/contacto.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';
import AdminEventosTool from './components/AdminEventosTool.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import AuthForm from './components/AuthForm.jsx';
import CocktailsList from './components/CocktailsList.jsx';
import NuestrasBebidas from './components/NuestrasBebidas.jsx';


function App() {
  // Fondo artístico nacarado/dorado para la página de entrada (body)
  useEffect(() => {
    const prevBg = document.body.style.background;
    const prevMargin = document.body.style.margin;
    const prevOverflowX = document.body.style.overflowX;
    document.body.style.background = '#18120a';
    document.body.style.backgroundColor = '#18120a';
    document.body.style.backgroundAttachment = 'fixed';
    document.body.style.minHeight = '100vh';

    let overlay = document.getElementById('background-worms');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'background-worms';
      overlay.style.position = 'fixed';
      overlay.style.top = 0;
      overlay.style.left = 0;
      overlay.style.width = '100vw';
      overlay.style.height = '100vh';
      overlay.style.pointerEvents = 'none';
      overlay.style.zIndex = -1;
      document.body.style.position = 'relative';
      const root = document.getElementById('root');
      if (root) root.style.position = 'relative';
      overlay.innerHTML = `
        <svg width="100%" height="100%" viewBox="0 0 1920 1080" fill="none" xmlns="http://www.w3.org/2000/svg" style="opacity:0.22;">
          <path d="M100 900 Q400 700 700 900 T1300 900 T1800 800" stroke="#ff9800" stroke-width="18" fill="none" stroke-linecap="round"/>
          <path d="M200 200 Q600 400 1000 200 T1800 300" stroke="#ffd700" stroke-width="10" fill="none" stroke-linecap="round"/>
          <path d="M300 1000 Q800 800 1200 1000 T1700 950" stroke="#ffb347" stroke-width="8" fill="none" stroke-linecap="round"/>
          <path d="M400 400 Q900 600 1400 400 T1800 500" stroke="#ff9800" stroke-width="12" fill="none" stroke-linecap="round"/>
        </svg>
      `;
      document.body.appendChild(overlay);
    }
    document.body.style.margin = '0';
    document.body.style.overflowX = 'hidden';
    return () => {
      document.body.style.background = prevBg;
      document.body.style.margin = prevMargin;
      document.body.style.overflowX = prevOverflowX;
      document.body.style.position = '';
      const root = document.getElementById('root');
      if (root) root.style.position = '';
      const overlay = document.getElementById('background-worms');
      if (overlay) overlay.remove();
    };
  }, []);
  const [showRegisterModal, setShowRegisterModal] = React.useState(false);
  const [showLoginModal, setShowLoginModal] = React.useState(false);
  // useEffect eliminado: sin overlay ni manipulación de fondo
  return (
    <AuthProvider>
      <CartProvider>
        <AlbumProvider>
          <OrdersProvider>
            <BrowserRouter>
              <div className="flex flex-col min-h-screen">
                <Navbar 
                  onOpenRegisterModal={() => setShowRegisterModal(true)}
                  onOpenLoginModal={() => setShowLoginModal(true)}
                />
                <Routes>
                <Route path="/" element={
                  <>
                    <Banner />
                    <div style={{
                      width: '100%',
                      maxWidth: '900px',
                      margin: '0 auto 32px auto',
                      textAlign: 'center',
                      padding: '0 1rem',
                    }}>
                      <div style={{
                        background: 'radial-gradient(ellipse at 50% 50%, rgba(40,40,40,0.78) 60%, rgba(40,40,40,0.38) 85%, rgba(40,40,40,0.0) 100%)',
                        borderRadius: '100px/60px',
                        boxShadow: '0 8px 40px 0 #000a, 0 2px 16px #ff980033',
                        padding: '2.5rem 2.7rem 2.1rem 2.7rem',
                        margin: '0 auto',
                        display: 'inline-block',
                        maxWidth: '100%',
                        border: 'none',
                        position: 'relative',
                        zIndex: 2,
                        transition: 'box-shadow 0.3s',
                        backdropFilter: 'blur(1.5px)',
                        overflow: 'visible'
                      }}>
                        <span style={{
                          content: '""',
                          position: 'absolute',
                          top: '-28%',
                          left: '-18%',
                          width: '140%',
                          height: '160%',
                          pointerEvents: 'none',
                          zIndex: 1,
                          borderRadius: '100px/60px',
                          background: 'radial-gradient(ellipse at 50% 50%, rgba(40,40,40,0.13) 55%, rgba(40,40,40,0.06) 80%, rgba(40,40,40,0.0) 100%)',
                          filter: 'blur(32px)',
                          display: 'block',
                        }} />
                        <h1 style={{
                          color: '#ff9800',
                          fontFamily: "'Montserrat', 'Roboto', sans-serif",
                          fontWeight: 900,
                          fontSize: '2.3rem',
                          letterSpacing: '1.5px',
                          textShadow: '0 2px 16px #000a, 0 2px 8px #ff980033',
                          marginBottom: '0.5rem',
                          marginTop: 0
                        }}>
                          ¡Bienvenido a Bar Chafy!
                        </h1>
                        <p style={{
                          color: '#fff',
                          fontFamily: "'Montserrat', 'Roboto', sans-serif",
                          fontWeight: 400,
                          fontSize: '1.25rem',
                          textShadow: '0 2px 8px #0008',
                          margin: 0,
                          opacity: 0.92,
                          marginBottom: '0.5rem'
                        }}>
                          Disfrutá la mejor experiencia, sabores únicos y la mejor compañía en Mendoza.<br/>
                          <a href="/contacto" style={{color:'#ff9800', fontWeight:700, textDecoration:'underline', cursor:'pointer'}}>¡Reservá tu mesa!</a> Organizamos cumpleaños, despedidas, after office y todo tipo de eventos.<br/>
                          Más de 10 años de experiencia haciendo de cada encuentro un momento inolvidable.
                        </p>
                      </div>
                    </div>
                    <div className="w-full max-w-6xl mx-auto py-8" style={{background: 'transparent'}}>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gridTemplateRows: '1fr 1fr',
                          gap: '8px',
                          margin: '40px',
                          background: 'transparent',
                          borderRadius: '16px',
                          padding: '32px',
                          boxShadow: '0 2px 16px #0008, 0 2px 12px #ff980033'
                        }}
                      >
                        <div style={{
                          border: 'none',
                          borderRadius: '24px',
                          padding: 0,
                          width: '100%',
                          maxHeight: '420px',
                          height: '100%',
                          boxSizing: 'border-box',
                          overflow: 'hidden',
                          display: 'flex',
                          alignItems: 'stretch',
                          justifyContent: 'stretch'
                        }}>
                          <CartasSection />
                        </div>
                        <div style={{
                          border: 'none',
                          borderRadius: '24px',
                          padding: '0',
                          width: '100%',
                          maxHeight: '420px',
                          height: '100%',
                          boxSizing: 'border-box',
                          overflow: 'hidden',
                          display: 'flex',
                          alignItems: 'stretch',
                          justifyContent: 'stretch'
                        }}>
                          <GanadorasComentarios />
                        </div>
                        <div style={{
                          border: 'none',
                          borderRadius: '24px',
                          padding: 0,
                          width: '100%',
                          maxHeight: '380px',
                          height: '100%',
                          minHeight: 0,
                          minWidth: 0,
                          boxSizing: 'border-box',
                          overflow: 'hidden',
                          display: 'flex',
                          flex: 1,
                          alignItems: 'stretch',
                          justifyContent: 'stretch',
                          margin: 0
                        }}>
                          <Resenas />
                        </div>
                        <div style={{
                          border: 'none',
                          borderRadius: '24px',
                          padding: 0,
                          width: '100%',
                          maxHeight: '380px',
                          height: '100%',
                          minHeight: 0,
                          minWidth: 0,
                          boxSizing: 'border-box',
                          overflow: 'hidden',
                          display: 'flex',
                          flex: 1,
                          alignItems: 'stretch',
                          justifyContent: 'stretch',
                          margin: 0
                        }}>
                          <UbicacionSection />
                        </div>
                      </div>
                    </div>
                  </>
                } />
                <Route path="/menu" element={<MenuData />} />
                <Route path="/album" element={<MiAlbum />} />
                <Route path="/eventos" element={<Eventos />} />
                <Route path="/pedidos" element={<MisPedidos />} />
                <Route path="/contacto" element={<Contacto />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/eventos" element={<AdminEventosTool />} />
                <Route path="/copas" element={<CocktailsList />} />
                <Route path="/bebidas" element={<NuestrasBebidas />} />
                <Route path="/admin" element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                } />
              </Routes>
              <main className="flex-1 bg-gray-50"></main>
              <Footer />
              {showRegisterModal && (
                <RegisterForm onClose={() => setShowRegisterModal(false)} />
              )}
              {showLoginModal && (
                <AuthForm onClose={() => setShowLoginModal(false)} />
              )}
            </div>
          </BrowserRouter>
        </OrdersProvider>
      </AlbumProvider>
      </CartProvider>
    </AuthProvider>
  );
}

createRoot(document.getElementById('root')).render(<App />);
