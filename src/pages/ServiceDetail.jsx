import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function ServiceDetail() {
  const { id }                  = useParams();
  const { user }                = useAuth();
  const navigate                = useNavigate();
  const [service, setService]   = useState(null);
  const [reviews, setReviews]   = useState([]);
  const [date, setDate]         = useState('');
  const [message, setMessage]   = useState('');
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading]   = useState(false);

  useEffect(() => {
    api.get(`/services/${id}`).then(r => setService(r.data.data));
    api.get(`/reviews/service/${id}`).then(r => setReviews(r.data.data));
  }, [id]);

  const handleBooking = async () => {
    if (!date) { setFeedback('Veuillez choisir une date'); return; }
    setLoading(true);
    try {
      await api.post('/bookings', { serviceId:id, date, message });
      setFeedback('✓ Demande envoyée avec succès !');
    } catch (err) {
      setFeedback(err.response?.data?.message || 'Erreur');
    } finally { setLoading(false); }
  };

  if (!service) return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', paddingTop:'72px' }}>
      <div style={{ width:40, height:40, border:'3px solid #E8E2D9', borderTop:'3px solid #C8A96E', borderRadius:'50%', animation:'spin 0.8s linear infinite' }}/>
      <style>{`@keyframes spin { to { transform:rotate(360deg) } }`}</style>
    </div>
  );

  return (
    <div style={{ paddingTop:'72px', minHeight:'100vh', background:'#F8F5F0' }}>
      {/* Hero image */}
      <div style={{
        height:'380px', background: service.images?.[0]
          ? `url(${service.images[0]}) center/cover`
          : 'linear-gradient(135deg,#1C1C1E,#2C2416)',
        position:'relative',
      }}>
        <div style={{
          position:'absolute', inset:0,
          background:'linear-gradient(to bottom, transparent 40%, rgba(28,28,30,0.7))',
        }}/>
        <button onClick={() => navigate(-1)} style={{
          position:'absolute', top:'1.5rem', left:'1.5rem',
          width:40, height:40, borderRadius:'50%',
          background:'rgba(255,255,255,0.9)', border:'none',
          fontSize:'1.1rem', cursor:'pointer',
          display:'flex', alignItems:'center', justifyContent:'center',
        }}>←</button>
        <div style={{ position:'absolute', bottom:'1.5rem', left:'2rem', color:'#fff' }}>
          <div style={{
            display:'inline-block', padding:'4px 14px', borderRadius:'99px',
            background:'rgba(200,169,110,0.9)', fontSize:'11px',
            fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase',
            marginBottom:'0.75rem',
          }}>{service.category}</div>
          <h1 style={{
            fontFamily:'Playfair Display,serif',
            fontSize:'2rem', fontWeight:600, color:'#fff',
            maxWidth:'600px', lineHeight:1.2,
          }}>{service.title}</h1>
        </div>
      </div>

      <div style={{ maxWidth:'1100px', margin:'0 auto', padding:'2.5rem', display:'grid', gridTemplateColumns:'1fr 360px', gap:'2.5rem', alignItems:'start' }}>

        {/* Left */}
        <div style={{ animation:'fadeUp 0.6s ease both' }}>
          {/* Stats */}
          <div style={{ display:'flex', gap:'1.5rem', marginBottom:'2rem', flexWrap:'wrap' }}>
            {[
              { label:'Prix', value:`${service.price?.toLocaleString()} FCFA` },
              { label:'Note', value: service.avgRating > 0 ? `★ ${service.avgRating.toFixed(1)}` : 'Nouveau' },
              { label:'Avis', value: service.reviewCount },
              { label:'Localisation', value: service.location?.address },
            ].map(s => (
              <div key={s.label} style={{
                padding:'1rem 1.5rem', background:'#fff',
                borderRadius:'14px', border:'1px solid #E8E2D9',
              }}>
                <div style={{ fontSize:'0.75rem', color:'#6B6B6B', textTransform:'uppercase', letterSpacing:'0.05em', fontWeight:600, marginBottom:'4px' }}>{s.label}</div>
                <div style={{ fontFamily:'Playfair Display,serif', fontSize:'1.1rem', fontWeight:600, color:'#1C1C1E' }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div style={{ background:'#fff', borderRadius:'20px', padding:'2rem', border:'1px solid #E8E2D9', marginBottom:'1.5rem' }}>
            <h2 style={{ fontFamily:'Playfair Display,serif', fontSize:'1.4rem', marginBottom:'1rem', color:'#1C1C1E' }}>À propos de ce service</h2>
            <p style={{ color:'#444', lineHeight:1.8 }}>{service.description}</p>
          </div>

          {/* Provider */}
          <div style={{ background:'#fff', borderRadius:'20px', padding:'2rem', border:'1px solid #E8E2D9', marginBottom:'1.5rem' }}>
            <h2 style={{ fontFamily:'Playfair Display,serif', fontSize:'1.4rem', marginBottom:'1.25rem', color:'#1C1C1E' }}>Le prestataire</h2>
            <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
              <div style={{
                width:52, height:52, borderRadius:'50%',
                background:'linear-gradient(135deg,#C8A96E,#8B6914)',
                display:'flex', alignItems:'center', justifyContent:'center',
                color:'#fff', fontFamily:'Playfair Display,serif',
                fontSize:'1.2rem', fontWeight:600, flexShrink:0,
              }}>
                {service.provider?.name?.[0]?.toUpperCase()}
              </div>
              <div>
                <div style={{ fontWeight:600, color:'#1C1C1E', fontSize:'1rem' }}>{service.provider?.name}</div>
                {service.provider?.bio && (
                  <div style={{ color:'#6B6B6B', fontSize:'0.875rem', marginTop:'4px' }}>{service.provider.bio}</div>
                )}
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div style={{ background:'#fff', borderRadius:'20px', padding:'2rem', border:'1px solid #E8E2D9' }}>
            <h2 style={{ fontFamily:'Playfair Display,serif', fontSize:'1.4rem', marginBottom:'1.25rem', color:'#1C1C1E' }}>
              Avis clients {reviews.length > 0 && <span style={{ color:'#C8A96E' }}>({reviews.length})</span>}
            </h2>
            {reviews.length === 0 ? (
              <p style={{ color:'#6B6B6B', fontStyle:'italic' }}>Aucun avis pour l'instant — soyez le premier !</p>
            ) : reviews.map(r => (
              <div key={r._id} style={{ padding:'1.25rem 0', borderBottom:'1px solid #F0EBE3' }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'6px' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                    <div style={{
                      width:32, height:32, borderRadius:'50%',
                      background:'#1C1C1E', color:'#fff',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontSize:'12px', fontWeight:600,
                    }}>{r.author?.name?.[0]?.toUpperCase()}</div>
                    <span style={{ fontWeight:600, fontSize:'0.9rem' }}>{r.author?.name}</span>
                  </div>
                  <span style={{ color:'#C8A96E', fontSize:'0.9rem' }}>{'★'.repeat(r.rating)}</span>
                </div>
                <p style={{ color:'#444', fontSize:'0.9rem', lineHeight:1.6, paddingLeft:'40px' }}>{r.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Booking card */}
        <div style={{
          background:'#fff', borderRadius:'24px',
          border:'1px solid #E8E2D9', padding:'2rem',
          boxShadow:'0 8px 40px rgba(28,28,30,0.10)',
          position:'sticky', top:'96px',
          animation:'fadeUp 0.6s ease 0.1s both',
        }}>
          <div style={{ marginBottom:'1.5rem' }}>
            <span style={{ fontFamily:'Playfair Display,serif', fontSize:'1.8rem', fontWeight:600, color:'#C8A96E' }}>
              {service.price?.toLocaleString()}
            </span>
            <span style={{ color:'#6B6B6B', fontSize:'0.9rem', marginLeft:'4px' }}>FCFA</span>
          </div>

          {user && user.role === 'client' ? (
            <>
              <div style={{ marginBottom:'1rem' }}>
                <label style={{ fontSize:'0.8rem', fontWeight:600, color:'#6B6B6B', display:'block', marginBottom:'6px', letterSpacing:'0.05em', textTransform:'uppercase' }}>Date souhaitée</label>
                <input type="date" value={date} onChange={e => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]} />
              </div>
              <div style={{ marginBottom:'1.5rem' }}>
                <label style={{ fontSize:'0.8rem', fontWeight:600, color:'#6B6B6B', display:'block', marginBottom:'6px', letterSpacing:'0.05em', textTransform:'uppercase' }}>Message (optionnel)</label>
                <textarea rows={3} placeholder="Décrivez votre besoin..."
                  value={message} onChange={e => setMessage(e.target.value)}
                  style={{ resize:'vertical', minHeight:'80px' }}/>
              </div>
              <button onClick={handleBooking} disabled={loading} style={{
                width:'100%', padding:'1rem',
                background: loading ? '#E8E2D9' : '#1C1C1E',
                color: loading ? '#6B6B6B' : '#fff',
                border:'none', borderRadius:'12px',
                fontSize:'1rem', fontWeight:600,
                cursor: loading ? 'not-allowed' : 'pointer',
                transition:'all 0.2s',
              }}>
                {loading ? 'Envoi...' : 'Envoyer la demande →'}
              </button>
              {feedback && (
                <p style={{
                  textAlign:'center', marginTop:'1rem', fontSize:'0.875rem',
                  color: feedback.includes('✓') ? '#16A34A' : '#DC2626',
                  fontWeight:500,
                }}>{feedback}</p>
              )}
            </>
          ) : !user ? (
            <div style={{ textAlign:'center' }}>
              <p style={{ color:'#6B6B6B', marginBottom:'1rem', fontSize:'0.9rem' }}>
                Connectez-vous pour réserver ce service
              </p>
              <a href="/login" style={{
                display:'block', padding:'1rem',
                background:'#1C1C1E', color:'#fff',
                borderRadius:'12px', fontWeight:600,
                textAlign:'center',
              }}>Se connecter →</a>
            </div>
          ) : (
            <p style={{ color:'#6B6B6B', textAlign:'center', fontSize:'0.9rem' }}>
              Les prestataires ne peuvent pas réserver leurs propres services.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
