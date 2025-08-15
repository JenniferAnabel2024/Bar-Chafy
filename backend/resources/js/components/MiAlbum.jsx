


import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import CanjeModal from './CanjeModal';
import { useCart } from '../context/CartContext';
import { useAlbum } from '../context/AlbumContext';










const categoriaImg = {
  'Hamburguesas': '/images/CartaAlbumburguer.png',
  'Pizzas': '/images/pizzaalbum.png',
  'Salchichas': '/images/Vienesaalbum.png',
  'Ensaladas': '/images/ensaladaalbum.png',
  'Entrantes': '/images/entrantesalbum.png',
  'Bebidas': '/images/vinoalbum.png',
};

const MiAlbum = () => {
  const { album, hasReward, resetCategoria } = useAlbum();
  const { addToCart } = useCart();
  const [canjeCat, setCanjeCat] = useState(null);
  const [celebrando, setCelebrando] = useState({});

  const handleCanjear = (cat) => {
    setCanjeCat(cat);
  };

  // Al seleccionar producto gratis
  const handleCanjeProducto = (producto) => {
    // Añadir al carrito con precio 0 y marca de premio
    addToCart({ ...producto, price: 0, premio: true });
    // Resetear solo la categoría canjeada usando el contexto
    resetCategoria(canjeCat);
    setCanjeCat(null);
    setCelebrando(prev => ({ ...prev, [canjeCat]: true }));
    setTimeout(() => setCelebrando(prev => ({ ...prev, [canjeCat]: false })), 1800);
  };
  const categorias = Object.keys(album);

  if (categorias.length === 0) {
    return <div style={{color:'#fff', padding:'2rem'}}>Aún no tienes cartas en tu álbum. ¡Compra productos para coleccionar!</div>;
  }

  useEffect(() => {
    // Guardar el fondo y estilos anteriores
    const prevBg = document.body.style.background;
    const prevMargin = document.body.style.margin;
    const prevOverflowX = document.body.style.overflowX;
    // Aplicar el fondo deseado y estilos anti-scroll
    document.body.style.background = "url('/images/fondoalbum.jpg') no-repeat center center fixed";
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

  return (
    <div style={{
      width: '100%',
      margin: 0,
      padding: '2.5em 0',
      minHeight: '100vh',
      color: '#fff',
      boxSizing: 'border-box',
      background: `linear-gradient(rgba(35,35,35,0.72), rgba(35,35,35,0.82)), url(/images/fondoalbum.jpg) center/cover no-repeat fixed`,
    }}>
      <h2 style={{color:'#ff9800', fontSize:'2.2rem', fontWeight:800, marginBottom:8, textAlign:'center', letterSpacing:1}}>Mi Álbum Coleccionable</h2>
      <p style={{color:'#fff', textAlign:'center', marginBottom:32, fontSize:'1.1rem'}}>¡Colecciona productos de cada categoría y desbloquea recompensas!</p>
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        style={{ width: '100%', maxWidth: 900, minHeight: 700, borderRadius: 32, background: 'rgba(35,35,35,0.88)', boxShadow: '0 8px 48px #0008', padding: '3.5em 0' }}
      >
        {categorias.map(cat => (
          <SwiperSlide key={cat}>
            <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',height:'100%'}}>
              <span style={{fontSize:'2rem', fontWeight:900, color:'#ff9800', marginBottom:18, letterSpacing:2}}>{cat}</span>
              <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:48,marginBottom:32,marginTop:18}}>
                {[0,1,2,3].map(i => (
                  <div key={i} style={{
                    width:260,
                    height:340,
                    borderRadius:28,
                    background: album[cat]>i ? '#fff' : 'rgba(255,255,255,0.08)',
                    boxShadow: album[cat]>i ? '0 4px 24px #ff980055' : '0 2px 8px #0002',
                    border: album[cat]>i ? '3px solid #ff9800' : '2px dashed #ff9800',
                    display:'flex',alignItems:'center',justifyContent:'center',
                    overflow:'hidden',
                    position:'relative',
                    transition:'all 0.2s',
                  }}>
                    {album[cat]>i ? (
                      <img src={categoriaImg[cat] || '/images/vinoalbum.png'} alt={cat} style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:16,boxShadow:'0 2px 12px #ff980055'}} />
                    ) : (
                      <span style={{color:'#ff9800',fontSize:'2.8rem',fontWeight:900,opacity:0.25}}>?</span>
                    )}
                    {album[cat]>i && <span style={{position:'absolute',top:8,right:14,fontSize:22,color:'#ff9800'}}>★</span>}
                  </div>
                ))}
              </div>
              {hasReward(cat) && (
                <>
                  <div style={{color:'#ff9800',fontWeight:900,fontSize:'1.1rem',marginTop:8,marginBottom:8}}>¡Recompensa lista!</div>
                  <button
                    onClick={() => handleCanjear(cat)}
                    style={{
                      background:'#ff9800',
                      color:'#232323',
                      fontWeight:900,
                      border:'none',
                      borderRadius:8,
                      padding:'12px 24px',
                      fontSize:'1.1rem',
                      cursor:'pointer',
                      boxShadow:'0 2px 8px #ff980055',
                      marginBottom:6,
                      transition:'all 0.18s',
                      outline:'none',
                      animation: celebrando[cat] ? 'boton-pop 1.2s' : 'none',
                    }}
                    disabled={celebrando[cat]}
                  >
                    {hasReward(cat) ? (celebrando[cat] ? '¡Premio canjeado!' : 'Canjear recompensa 🎉') : 'Canjear recompensa 🎉'}
                  </button>
                  {hasReward(cat) && (
                    <div style={{display:'flex',justifyContent:'center',gap:16,marginTop:10,marginBottom:8}}>
                      {/* Facebook */}
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=https://barchafy.com&quote=¡Acabo de canjear un premio en el álbum de Bar Chafy! #BarChafy`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{background:'#4267B2',color:'#fff',borderRadius:8,padding:'8px 16px',fontWeight:700,textDecoration:'none',fontSize:'1rem',display:'flex',alignItems:'center',gap:8}}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22.675 0h-21.35c-.733 0-1.325.592-1.325 1.326v21.348c0 .733.592 1.326 1.325 1.326h11.495v-9.294h-3.128v-3.622h3.128v-2.672c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12v9.294h6.116c.73 0 1.323-.593 1.323-1.326v-21.349c0-.734-.593-1.326-1.324-1.326z"/></svg>
                        Compartir en Facebook
                      </a>
                      {/* WhatsApp */}
                      <a
                        href={`https://wa.me/?text=¡Acabo de canjear un premio en el álbum de Bar Chafy!%20https://barchafy.com`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{background:'#25D366',color:'#fff',borderRadius:8,padding:'8px 16px',fontWeight:700,textDecoration:'none',fontSize:'1rem',display:'flex',alignItems:'center',gap:8}}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.77 11.77 0 0 0 12 0C5.37 0 0 5.37 0 12a11.93 11.93 0 0 0 1.64 6.06L0 24l6.31-1.65A11.93 11.93 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.19-1.24-6.19-3.48-8.52zM12 22a9.93 9.93 0 0 1-5.09-1.39l-.36-.21-3.75.98.99-3.65-.23-.37A9.93 9.93 0 1 1 12 22zm5.47-7.14c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.5-.5-.67-.5-.17 0-.37-.02-.57-.02-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.08 2.9 1.23 3.1.15.2 2.13 3.25 5.17 4.42.72.25 1.28.4 1.72.51.72.18 1.38.15 1.9.09.58-.07 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.08-.12-.28-.2-.58-.35z"/></svg>
                        Compartir en WhatsApp
                      </a>
                      {/* Instagram (solo link a perfil, no compartir directo) */}
                      <a
                        href={`https://instagram.com/barchafy`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{background:'#E1306C',color:'#fff',borderRadius:8,padding:'8px 16px',fontWeight:700,textDecoration:'none',fontSize:'1rem',display:'flex',alignItems:'center',gap:8}}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.584.012 4.85.07 1.17.056 1.97.24 2.43.41.59.22 1.01.48 1.45.92.44.44.7.86.92 1.45.17.46.354 1.26.41 2.43.058 1.266.07 1.65.07 4.85s-.012 3.584-.07 4.85c-.056 1.17-.24 1.97-.41 2.43-.22.59-.48 1.01-.92 1.45-.44.44-.86.7-1.45.92-.46.17-1.26.354-2.43.41-1.266.058-1.65.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.97-.24-2.43-.41-.59-.22-1.01-.48-1.45-.92-.44-.44-.7-.86-.92-1.45-.17-.46-.354-1.26-.41-2.43C2.212 15.784 2.2 15.4 2.2 12s.012-3.584.07-4.85c.056-1.17.24-1.97.41-2.43.22-.59.48-1.01.92-1.45.44-.44.86-.7 1.45-.92.46-.17 1.26-.354 2.43-.41C8.416 2.212 8.8 2.2 12 2.2zm0-2.2C8.736 0 8.332.012 7.052.07c-1.28.058-2.15.25-2.91.54-.8.31-1.48.72-2.16 1.4-.68.68-1.09 1.36-1.4 2.16-.29.76-.482 1.63-.54 2.91C.012 8.332 0 8.736 0 12c0 3.264.012 3.668.07 4.948.058 1.28.25 2.15.54 2.91.31.8.72 1.48 1.4 2.16.68.68 1.36 1.09 2.16 1.4.76.29 1.63.482 2.91.54C8.332 23.988 8.736 24 12 24s3.668-.012 4.948-.07c1.28-.058 2.15-.25 2.91-.54.8-.31 1.48-.72 2.16-1.4.68-.68 1.09-1.36 1.4-2.16.29-.76.482-1.63.54-2.91.058-1.28.07-1.684.07-4.948s-.012-3.668-.07-4.948c-.058-1.28-.25-2.15-.54-2.91-.31-.8-.72-1.48-1.4-2.16-.68-.68-1.36-1.09-2.16-1.4-.76-.29-1.63-.482-2.91-.54C15.668.012 15.264 0 12 0zm0 5.838A6.162 6.162 0 0 0 5.838 12 6.162 6.162 0 0 0 12 18.162 6.162 6.162 0 0 0 18.162 12 6.162 6.162 0 0 0 12 5.838zm0 10.162A4 4 0 1 1 12 8a4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z"/></svg>
                        Instagram
                      </a>
                    </div>
                  )}
                  {/* Modal de canje integrado en la página actual del slider */}
                  {canjeCat===cat && (
                    <div style={{
                      position:'absolute',
                      inset:0,
                      zIndex:99,
                      display:'flex',
                      alignItems:'center',
                      justifyContent:'center',
                      background:'rgba(35,35,35,0.72)'
                    }}>
                      <CanjeModal open={true} categoria={cat} onClose={()=>setCanjeCat(null)} onCanjear={handleCanjeProducto} />
                    </div>
                  )}
                </>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <style>{`
        @keyframes boton-pop {
          0% { transform: scale(1); }
          30% { transform: scale(1.12); }
          60% { transform: scale(0.96); }
          100% { transform: scale(1); }
        }
        @keyframes confeti-fall {
          0% { opacity:1; transform: translateY(-20px) rotate(0deg); }
          100% { opacity:0; transform: translateY(60px) rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default MiAlbum;
