import React from 'react';
import { FaStar } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './Resenas.css';

const resenas = [
  {
    nombre: 'Lucas M.',
    texto: '¡El mejor bar de la zona! La atención y la comida son excelentes.',
    estrellas: 5,
    fecha: '2025-07-01'
  },
  {
    nombre: 'Marina S.',
    texto: 'Ambiente cálido y tragos de autor increíbles. ¡Volveré pronto!',
    estrellas: 5,
    fecha: '2025-06-28'
  },
  {
    nombre: 'Ezequiel R.',
    texto: 'Muy buena música y variedad de cervezas. Recomendado.',
    estrellas: 4,
    fecha: '2025-06-20'
  },
  {
    nombre: 'Flor M.',
    texto: 'La pizza y las hamburguesas son un 10. Ideal para ir con amigos.',
    estrellas: 5,
    fecha: '2025-06-15'
  },
];

export default function Resenas() {
  // Estilo robusto para ocupar 100% celda y depuración visual
  const sectionStyle = {
    width: '100%',
    height: '100%',
    minHeight: 0,
    minWidth: 0,
    boxSizing: 'border-box',
    overflow: 'hidden',
    border: 'none',
    borderRadius: '24px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'radial-gradient(circle at 50% 50%, rgba(255,152,0,0.16) 0%, rgba(24,24,27,0.80) 55%, rgba(24,24,27,0.0) 100%)',
    boxShadow: '0 4px 24px #0006, 0 2px 12px #ff980033',
    fontFamily: "'Montserrat', 'Roboto', sans-serif",
    padding: '2.5rem 1.5rem 2rem 1.5rem',
    margin: 0,
    marginTop: 0
  };
  return (
    <section className="resenas-section" style={sectionStyle}>
      <h2 className="resenas-title" style={{marginTop: 0, paddingTop: 0}}>Reseñas de clientes</h2>
      <div className="resenas-list">
        <Swiper
          modules={[Pagination, Navigation]}
          pagination={{ clickable: true }}
          navigation
          spaceBetween={30}
          slidesPerView={1}
          style={{ paddingBottom: '2.5rem' }}
        >
          {resenas.map((r, i) => (
            <SwiperSlide key={i}>
              <div className="resena-card">
                <div className="resena-estrellas">
                  {[...Array(r.estrellas)].map((_, idx) => (
                    <FaStar key={idx} color="#FFD700" size={18} />
                  ))}
                </div>
                <p className="resena-texto">{r.texto}</p>
                <span className="resena-nombre">- {r.nombre}</span>
                <span className="resena-fecha">{r.fecha}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
