import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const statusConfig = {
  pending:   { label:'En attente',  color:'#92400E', bg:'#FEF3C7', border:'#FDE68A' },
  confirmed: { label:'Confirmé',    color:'#065F46', bg:'#D1FAE5', border:'#6EE7B7' },
  cancelled: { label:'Annulé',      color:'#991B1B', bg:'#FEE2E2', border:'#FCA5A5' },
  done:      { label:'Terminé',     color:'#1E40AF', bg:'#DBEAFE', border:'#93C5FD' },
};

export default function Dashboard() {
  const { user }                = useAuth();
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [tab, setTab]           = useState('bookings');

  useEffect(() => {
    if (!user) return;
    if (user.role === 'client') {
      api.get('/bookings/mine').then(r => setBookings(r.data.data));
    } else {
      api.get('/bookings/received').then(r => setBookings(r.data.data));
      api.get('/services').then(r =>
        setServices(r.data.data.filter(s =>
          s.provider?._id === user._id || s.provider === user._id
        ))
      );
    }
  }, [user]);

  const updateStatus = async (id, status) => {
    await api.patch(`/bookings/${id}/status`, { status });
    const res = await api.get('/bookings/received');
    setBookings(res.data.data);
  };

  const stats = [
    { label: user?.role === 'client' ? 'Réservations' : 'Demandes reçues', value: bookings.length },
    { label: 'En attente', value: bookings.filter(b => b.status === 'pending').length },
    { label: 'Confirmées', value: bookings.filter(b => b.status === 'confirmed').length },
    ...(user?.role === 'provider' ? [{ label: 'Mes services', value: services.length }] : []),
  ];

  return (
    <div style={{ paddingTop:'72px', minHeight:'100vh', background:'#F8F5F0' }}>
      {/* Header */}
      <div style={{ background:'linear-gradient(135deg,#1C1C1E,#2C2416)', padding:'3rem 2.5rem' }}>
        <div style={{ maxWidth:'1100px', margin:'0 auto' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'1rem', marginBottom:'2rem' }}>
            <div style={{
              width:56, height:56, borderRadius:'16px',
              background:'linear-gradient(135deg,#C8A96E,#8B6914)',
              display:'flex', alignItems:'center', justifyContent:'center',
              color:'#fff', fontFamily:'Playfair Display,serif',
              fontSize:'1.4rem', fontWeight:700,
            }}>{user?.name?.[0]?.toUpperCase()}</div>
            <div>
              <h1 style={{ fontFamily:'Playfair Display,serif', color:'#F8F5F0', fontSize:'1.75rem', fontWeight:600 }}>
                Bonjour, {user?.name?.split(' ')[0]} 👋
              </h1>
              <p style={{ color:'rgba(248,245,240,0.6)', fontSize:'0.9rem' }}>
                {user?.role === 'provider' ? '🛠 Prestataire' : '👤 Client'} · LocalDeal
              </p>
            </div>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:`repeat(${stats.length}, 1fr)`, gap:'1rem' }}>
            {stats.map(s => (
              <div key={s.label} style={{
                background:'rgba(248,245,240,0.08)', borderRadius:'16px',
                padding:'1.25rem', border:'1px solid rgba(248,245,240,0.1)',
              }}>
                <div style={{ color:'rgba(248,245,240,0.6)', fontSize:'0.8rem', textTransform:'uppercase', letterSpacing:'0.05em', fontWeight:600, marginBottom:'6px' }}>{s.label}</div>
                <div style={{ fontFamily:'Playfair Display,serif', color:'#C8A96E', fontSize:'2rem', fontWeight:600 }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:'1100px', margin:'0 auto', padding:'2.5rem', animation:'fadeUp 0.6s ease both' }}>

        {/* Tabs */}
        {user?.role === 'provider' && (
          <div style={{ display:'flex', gap:'0.5rem', marginBottom:'2rem' }}>
            {[
              { id:'bookings', label:'Demandes reçues' },
              { id:'services', label:'Mes services' },
            ].map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                padding:'8px 20px', borderRadius:'99px',
                border:'1.5px solid', cursor:'pointer',
                borderColor: tab === t.id ? '#1C1C1E' : '#E8E2D9',
                background: tab === t.id ? '#1C1C1E' : '#fff',
                color: tab === t.id ? '#fff' : '#1C1C1E',
                fontSize:'0.875rem', fontWeight:500, transition:'all 0.2s',
              }}>{t.label}</button>
            ))}
          </div>
        )}

        {/* Services tab */}
        {tab === 'services' && user?.role === 'provider' && (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:'1rem' }}>
            {services.length === 0 ? (
              <p style={{ color:'#6B6B6B', gridColumn:'1/-1', textAlign:'center', padding:'3rem' }}>
                Vous n'avez pas encore créé de service.
              </p>
            ) : services.map(s => (
              <div key={s._id} style={{
                background:'#fff', borderRadius:'20px',
                border:'1px solid #E8E2D9', padding:'1.5rem',
                boxShadow:'0 2px 16px rgba(28,28,30,0.06)',
              }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.75rem' }}>
                  <h3 style={{ fontFamily:'Playfair Display,serif', fontSize:'1.1rem', color:'#1C1C1E', lineHeight:1.3 }}>{s.title}</h3>
                  <div style={{
                    padding:'3px 10px', borderRadius:'99px', fontSize:'11px', fontWeight:600,
                    background:'rgba(200,169,110,0.15)', color:'#8B6914',
                  }}>{s.category}</div>
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ fontFamily:'Playfair Display,serif', color:'#C8A96E', fontWeight:600 }}>
                    {s.price?.toLocaleString()} FCFA
                  </span>
                  <span style={{ color:'#6B6B6B', fontSize:'0.85rem' }}>★ {s.avgRating?.toFixed(1)} ({s.reviewCount} avis)</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bookings tab */}
        {tab === 'bookings' && (
          <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
            {bookings.length === 0 ? (
              <div style={{ textAlign:'center', padding:'5rem', background:'#fff', borderRadius:'20px', border:'1px solid #E8E2D9' }}>
                <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>📋</div>
                <h3 style={{ fontFamily:'Playfair Display,serif', color:'#1C1C1E', marginBottom:'0.5rem' }}>Aucune réservation</h3>
                <p style={{ color:'#6B6B6B' }}>
                  {user?.role === 'client' ? 'Explorez les services disponibles !' : 'Vos demandes apparaîtront ici.'}
                </p>
              </div>
            ) : bookings.map(b => {
              const sc = statusConfig[b.status] || statusConfig.pending;
              return (
                <div key={b._id} style={{
                  background:'#fff', borderRadius:'20px',
                  border:'1px solid #E8E2D9', padding:'1.5rem',
                  boxShadow:'0 2px 16px rgba(28,28,30,0.06)',
                  display:'flex', justifyContent:'space-between',
                  alignItems:'center', gap:'1rem', flexWrap:'wrap',
                }}>
                  <div style={{ flex:1 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'6px' }}>
                      <h3 style={{ fontFamily:'Playfair Display,serif', fontSize:'1.05rem', color:'#1C1C1E' }}>{b.service?.title}</h3>
                      <span style={{
                        padding:'3px 12px', borderRadius:'99px', fontSize:'11px', fontWeight:700,
                        background:sc.bg, color:sc.color, border:`1px solid ${sc.border}`,
                      }}>{sc.label}</span>
                    </div>
                    <div style={{ color:'#6B6B6B', fontSize:'0.85rem', display:'flex', gap:'1rem', flexWrap:'wrap' }}>
                      {user?.role === 'provider' && <span>👤 {b.client?.name}</span>}
                      <span>📅 {new Date(b.date).toLocaleDateString('fr-FR', { day:'numeric', month:'long', year:'numeric' })}</span>
                      <span>💰 {b.service?.price?.toLocaleString()} FCFA</span>
                    </div>
                  </div>

                  {user?.role === 'provider' && (
                    <div style={{ display:'flex', gap:'0.5rem', flexShrink:0 }}>
                      {b.status === 'pending' && (
                        <>
                          <button onClick={() => updateStatus(b._id,'confirmed')} style={{
                            padding:'8px 16px', borderRadius:'10px', border:'none',
                            background:'#065F46', color:'#fff', fontSize:'0.85rem',
                            fontWeight:600, cursor:'pointer',
                          }}>Confirmer</button>
                          <button onClick={() => updateStatus(b._id,'cancelled')} style={{
                            padding:'8px 16px', borderRadius:'10px', border:'none',
                            background:'#FEE2E2', color:'#991B1B', fontSize:'0.85rem',
                            fontWeight:600, cursor:'pointer',
                          }}>Refuser</button>
                        </>
                      )}
                      {b.status === 'confirmed' && (
                        <button onClick={() => updateStatus(b._id,'done')} style={{
                          padding:'8px 16px', borderRadius:'10px', border:'none',
                          background:'#DBEAFE', color:'#1E40AF', fontSize:'0.85rem',
                          fontWeight:600, cursor:'pointer',
                        }}>Marquer terminé</button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
