import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { FaMusic, FaPizzaSlice, FaGlassCheers, FaUsers } from 'react-icons/fa';


function getEventosFromStorage() {
  try {
    const stored = JSON.parse(localStorage.getItem('admin_events')) || [];
    return stored.map(ev => {
      const imagenes = Array.isArray(ev.imagenes) ? ev.imagenes : (ev.image ? [ev.image] : ['/images/banner2.jpg']);
      const mini = typeof ev.miniatura === 'number' && imagenes[ev.miniatura] ? ev.miniatura : 0;
      return {
        ...ev,
        titulo: ev.title,
        fecha: ev.date,
        descripcion: ev.description,
        galeriaTexto: ev.galeriaTexto || '',
        imagenes,
        miniatura: mini
      };
    });
  } catch {
    return [];
  }
}

const eventos = getEventosFromStorage();

function getDiasMes(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

const Eventos = () => {
  useEffect(() => {
    // Guardar el fondo y estilos anteriores
    const prevBg = document.body.style.background;
    const prevMargin = document.body.style.margin;
    const prevOverflowX = document.body.style.overflowX;
    // Aplicar el fondo deseado y estilos anti-scroll
    document.body.style.background = "url('/images/imageneventos.jpg') no-repeat center center fixed";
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
  const hoy = new Date();
  const [mes, setMes] = useState(hoy.getMonth());
  const [anio, setAnio] = useState(hoy.getFullYear());
  const diasMes = getDiasMes(anio, mes);
  const primerDia = new Date(anio, mes, 1).getDay();
  const eventosMes = eventos.filter(e => new Date(e.fecha).getMonth() === mes && new Date(e.fecha).getFullYear() === anio);
  const diasEvento = eventosMes.map(e => new Date(e.fecha).getDate());
  const [diaSel, setDiaSel] = useState(null);
  const eventosDia = diaSel ? eventosMes.filter(e => new Date(e.fecha).getDate() === diaSel) : [];
  const meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

  // Estado para el tab activo: 'proximos' o 'anteriores'
  const [tab, setTab] = useState('proximos');
  const hoySinHora = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  const eventosProximos = eventos.filter(e => new Date(e.fecha) >= hoySinHora);
  const eventosAnteriores = eventos.filter(e => new Date(e.fecha) < hoySinHora);

  // Modal de galería
  const [modalEvento, setModalEvento] = useState(null);

  return (
    <>
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        background: '#181818',
        backgroundImage: `linear-gradient(rgba(24,24,24,0.45), rgba(24,24,24,0.55)), url(/images/imageneventos.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }} />
      <div
        style={{
          padding:'2.5em 0',
          minHeight:'100vh',
          width:'100vw',
          boxSizing:'border-box',
        }}
      >
        <h2 style={{color:'#ff9800', fontSize:'2.2rem', fontWeight:800, marginBottom:8, textAlign:'center', letterSpacing:1}}>Eventos</h2>
        <p style={{color:'#fff', textAlign:'center', marginBottom:32, fontSize:'1.1rem'}}>¡No te pierdas nuestros próximos eventos! Música, comida, fiestas y mucho más en Bar Chafy.</p>
        {/* Modal de galería */}
        {modalEvento && (
          <div style={{position:'fixed',top:0,left:0,width:'100vw',height:'100vh',background:'rgba(0,0,0,0.85)',zIndex:1000,display:'flex',alignItems:'center',justifyContent:'center'}} onClick={()=>setModalEvento(null)}>
            <div style={{background:'#232323',borderRadius:16,padding:24,maxWidth:420,width:'90vw',boxShadow:'0 2px 16px #0008',position:'relative',overflow:'hidden'}} onClick={e=>e.stopPropagation()}>
              <button onClick={()=>setModalEvento(null)} style={{position:'absolute',top:12,right:12,background:'rgba(35,35,35,0.9)',border:'none',color:'#ff9800',fontSize:28,cursor:'pointer',fontWeight:700,zIndex:2,padding:'0 10px',borderRadius:8}}>×</button>
              <div style={{position:'relative',zIndex:1}}>
                <Swiper
                  spaceBetween={10}
                  slidesPerView={1}
                  navigation
                  pagination={{ clickable: true }}
                  modules={[Navigation, Pagination]}
                  style={{marginBottom:16}}
                >
                  {modalEvento && Array.isArray(modalEvento.imagenes) && modalEvento.imagenes.filter((_,i)=>i!==modalEvento.miniatura).map((img,i)=>(
                    <SwiperSlide key={i}>
                      <img src={img} alt={modalEvento.titulo} style={{width:'100%',borderRadius:10,maxHeight:260,objectFit:'cover',display:'block',margin:'0 auto'}} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
              <div style={{color:'#ff9800',fontWeight:700,fontSize:'1.2rem',marginBottom:8}}>{modalEvento.titulo}</div>
              <div style={{color:'#fff',fontSize:'1rem',marginBottom:8}}>{modalEvento.galeriaTexto && modalEvento.galeriaTexto.trim() ? modalEvento.galeriaTexto : modalEvento.descripcion}</div>
            </div>
          </div>
        )}
        <div style={{display:'flex', flexWrap:'wrap', gap:48, justifyContent:'center'}}>
          {/* Calendario */}
          <div style={{background:'rgba(35,35,35,0.8)', borderRadius:16, padding:'2em', minWidth:320, boxShadow:'0 2px 12px #0003'}}>
            <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18}}>
              <button onClick={()=>setMes(m=>m===0?11:m-1)} style={{background:'none',border:'none',color:'#ff9800',fontSize:22,cursor:'pointer'}}>&lt;</button>
              <span style={{color:'#ff9800',fontWeight:700,fontSize:'1.2rem'}}>{meses[mes]} {anio}</span>
              <button onClick={()=>setMes(m=>m===11?0:m+1)} style={{background:'none',border:'none',color:'#ff9800',fontSize:22,cursor:'pointer'}}>&gt;</button>
            </div>
            <table style={{width:'100%',borderCollapse:'collapse',color:'#fff',fontWeight:600}}>
              <thead>
                <tr style={{color:'#ff9800'}}>
                  <th>Lun</th><th>Mar</th><th>Mié</th><th>Jue</th><th>Vie</th><th>Sáb</th><th>Dom</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({length: Math.ceil((diasMes+primerDia)/7)}).map((_,sem)=>
                  <tr key={sem}>
                    {Array.from({length:7}).map((_,d)=>{
                      const dia = sem*7+d-primerDia+1;
                      const esEvento = diasEvento.includes(dia);
                      return (
                        <td key={d} style={{padding:6,textAlign:'center',cursor:dia>0&&dia<=diasMes?'pointer':'default',background:esEvento?'#ff9800':'none',color:esEvento?'#232323':'#fff',borderRadius:esEvento?8:0}} onClick={()=>dia>0&&dia<=diasMes?setDiaSel(dia):null}>
                          {dia>0&&dia<=diasMes?dia:''}
                        </td>
                      )
                    })}
                  </tr>
                )}
              </tbody>
            </table>
            {diaSel && eventosDia.length>0 && (
              <div style={{marginTop:18,background:'rgba(24,24,24,0.8)',borderRadius:8,padding:16}}>
                <b style={{color:'#ff9800'}}>Eventos del {diaSel} de {meses[mes]}</b>
                <ul style={{margin:'8px 0 0 0',padding:0}}>
                  {eventosDia.map(ev=>(
                    <li key={ev.id} style={{marginBottom:8,display:'flex',alignItems:'center',gap:8}}>
                      {ev.icon}
                      <span style={{fontWeight:700}}>{ev.titulo}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {/* Tabs de eventos como fichas/miniaturas */}
          <div style={{flex:1,minWidth:320}}>
            <div style={{display:'flex',gap:12,marginBottom:18}}>
              <button
                onClick={()=>setTab('proximos')}
                style={{
                  background: tab==='proximos' ? '#ff9800' : 'none',
                  color: tab==='proximos' ? '#232323' : '#ff9800',
                  border:'none',
                  borderRadius:8,
                  fontWeight:700,
                  fontSize:'1.1rem',
                  padding:'8px 18px',
                  cursor:'pointer',
                  transition:'all .2s'
                }}
              >Próximos eventos</button>
              <button
                onClick={()=>setTab('anteriores')}
                style={{
                  background: tab==='anteriores' ? '#ff9800' : 'none',
                  color: tab==='anteriores' ? '#232323' : '#ff9800',
                  border:'none',
                  borderRadius:8,
                  fontWeight:700,
                  fontSize:'1.1rem',
                  padding:'8px 18px',
                  cursor:'pointer',
                  transition:'all .2s'
                }}
              >Eventos anteriores</button>
            </div>
            <div style={{display:'flex',flexWrap:'wrap',gap:18}}>
              {tab==='proximos' && eventosProximos.length === 0 && (
                <div style={{color:'#fff'}}>No hay próximos eventos.</div>
              )}
              {tab==='anteriores' && eventosAnteriores.length === 0 && (
                <div style={{color:'#fff'}}>No hay eventos anteriores.</div>
              )}
              {tab==='proximos' && eventosProximos.map(ev=>(
                <div key={ev.id} onClick={()=>setModalEvento(ev)} style={{background:'rgba(35,35,35,0.8)',borderRadius:14,padding:0,boxShadow:'0 2px 8px #0002',display:'flex',flexDirection:'column',alignItems:'center',gap:0,cursor:'pointer',width:180,overflow:'hidden',transition:'transform .15s',border:'2px solid transparent'}} onMouseOver={e=>e.currentTarget.style.border='2px solid #ff9800'} onMouseOut={e=>e.currentTarget.style.border='2px solid transparent'}>
                  <img src={ev.imagenes[ev.miniatura||0]} alt={ev.titulo} style={{width:'100%',height:110,objectFit:'cover'}} />
                  <div style={{padding:'1em',width:'100%',textAlign:'center'}}>
                    <div style={{fontWeight:700,color:'#ff9800',fontSize:'1.1rem'}}>{ev.titulo}</div>
                    <div style={{color:'#aaa',fontSize:13,marginTop:4}}>
                      {new Date(ev.fecha).getDate()} de {['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'][new Date(ev.fecha).getMonth()]}
                    </div>
                  </div>
                </div>
              ))}
              {tab==='anteriores' && eventosAnteriores.map(ev=>(
                <div key={ev.id} onClick={()=>setModalEvento(ev)} style={{background:'rgba(35,35,35,0.8)',borderRadius:14,padding:0,boxShadow:'0 2px 8px #0002',display:'flex',flexDirection:'column',alignItems:'center',gap:0,cursor:'pointer',width:180,overflow:'hidden',opacity:0.7,transition:'transform .15s',border:'2px solid transparent'}} onMouseOver={e=>e.currentTarget.style.border='2px solid #ff9800'} onMouseOut={e=>e.currentTarget.style.border='2px solid transparent'}>
                  <img src={ev.imagenes[ev.miniatura||0]} alt={ev.titulo} style={{width:'100%',height:110,objectFit:'cover'}} />
                  <div style={{padding:'1em',width:'100%',textAlign:'center'}}>
                    <div style={{fontWeight:700,color:'#ff9800',fontSize:'1.1rem'}}>{ev.titulo}</div>
                    <div style={{color:'#aaa',fontSize:13,marginTop:4}}>
                      {new Date(ev.fecha).getDate()} de {['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'][new Date(ev.fecha).getMonth()]}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Eventos;
