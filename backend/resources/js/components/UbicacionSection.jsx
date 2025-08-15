import React from 'react';
import './UbicacionSection.css';
import './panel-block.css';

export default function UbicacionSection() {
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
    background: 'radial-gradient(circle at 50% 50%, rgba(233,30,99,0.13) 0%, rgba(24,24,27,0.80) 55%, rgba(24,24,27,0.0) 100%)',
    boxShadow: '0 4px 24px #0006, 0 2px 12px #ff980033',
    fontFamily: "'Montserrat', 'Roboto', sans-serif",
    padding: '2.5rem 1.5rem 2rem 1.5rem',
  };
  return (
    <section className="ubicacion-section panel-block" style={sectionStyle}>
      <h2 className="ubicacion-title" style={{marginTop: 0, paddingTop: 0}}>Buscanos aquí</h2>
      <div className="ubicacion-mapa-container">
        <iframe
          title="Ubicación Bar Chafy"
          src="https://www.google.com/maps?q=aristides+villanueva+500,+mendoza&output=embed"
          width="100%"
          height="240"
          style={{ border: 0, borderRadius: '12px', minHeight: '180px' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
      <div className="ubicacion-direccion">
        Aristides Villanueva 500, Ciudad de Mendoza
      </div>
    </section>
  );
}
