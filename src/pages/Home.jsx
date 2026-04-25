import { useState, useEffect } from 'react';
import api from '../api/axios';
import ServiceCard from '../components/ServiceCard';

const CATEGORIES = [
  { id:'tous', label:'Tous', icon:'✦' },
  { id:'cours', label:'Cours', icon:'📚' },
  { id:'bricolage', label:'Bricolage', icon:'🔧' },
  { id:'livraison', label:'Livraison', icon:'🚚' },
  { id:'garde', label:'Garde', icon:'🐾' },
  { id:'autre', label:'Autre', icon:'✨' },
];

export default function Home() {
  const [services, setServices] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [category, setCategory] = useState('tous');
  const [maxPrice, setMaxPrice] = useState(100000);
  const [sort, setSort]         = useState('newest');
  const [nearby, setNearby]     = useState(false);
  const [userPos, setUserPos]   = useState(null);
  const [search, setSearch]     = useState('');

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      pos => setUserPos({ lng: pos.coords.longitude, lat: pos.coords.latitude }),
      ()  => {}
    );
  }, []);

  useEffect(() => {
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        let data;
        if (nearby && userPos) {
          const res = await api.get('/services/nearby', {
            params: { lng: userPos.lng, lat: userPos.lat, radius: 10000,
              ...(category !== 'tous' && { category }) },
          });
          data = res.data.data;
        } else {
          const res = await api.get('/services', {
            params: {
              ...(category !== 'tous' && { category }),
              maxPrice, sort, limit: 20,
              ...(search && { search }),
            },
          });
          data = res.data.data;
        }
        setServices(data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    }, 300);
    return () => clearTimeout(t);
  }, [category, maxPrice, sort, nearby, userPos, search]);

  return (
    <div style={{ minHeight:'100vh', background:'#F8F5F0' }}>

      {/* Hero */}
      <div style={{
        paddingTop: '140px', paddingBottom: '80px',
        paddingLeft: '2.5rem', paddingRight: '2.5rem',
        maxWidth: '900px', margin: '0 auto',
        textAlign: 'center',
        animation: 'fadeUp 0.7s ease both',
      }}>
        <div style={{
          display:'inline-block', padding:'6px 16px', borderRadius:'99px',
          background:'rgba(200,169,110,0.15)', color:'#8B6914',
          fontSize:'0.8rem', fontWeight:600, letterSpacing:'0.08em',
          textTransform:'uppercase', marginBottom:'1.5rem',
        }}>
          ✦ Services locaux de confiance
        </div>
        <h1 style={{
          fontFamily:'Playfair Display, serif',
          fontSize:'clamp(2.5rem, 6vw, 4rem)',
          fontWeight:600, lineHeight:1.15,
          color:'#1C1C1E', marginBottom:'1.25rem',
        }}>
          Trouvez le service
          <br />
          <em style={{ color:'#C8A96E', fontStyle:'italic' }}>parfait</em> près de vous
        </h1>
        <p style={{
          fontSize:'1.1rem', color:'#6B6B6B', maxWidth:'500px',
          margin:'0 auto 2.5rem', lineHeight:1.7,
        }}>
          Cours, bricolage, livraison, garde d'animaux — des prestataires de qualité à portée de main.
        </p>

        {/* Search bar */}
        <div style={{
          display:'flex', alignItems:'center', gap:'0',
          background:'#fff', borderRadius:'16px',
          border:'1.5px solid #E8E2D9',
          boxShadow:'0 8px 40px rgba(28,28,30,0.10)',
          overflow:'hidden', maxWidth:'600px', margin:'0 auto',
          transition:'box-shadow 0.2s',
        }}>
          <span style={{ padding:'0 1rem', fontSize:'1.1rem', color:'#6B6B6B' }}>🔍</span>
          <input
            type="text" placeholder="Rechercher un service..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{
              border:'none', flex:1, padding:'1rem 0',
              fontSize:'1rem', background:'transparent',
              outline:'none',
            }}
          />
          {userPos && (
            <button onClick={() => setNearby(!nearby)} style={{
              margin:'8px', padding:'8px 16px', borderRadius:'10px',
              border:'none', fontSize:'0.8rem', fontWeight:600,
              background: nearby ? '#1C1C1E' : 'rgba(200,169,110,0.15)',
              color: nearby ? '#fff' : '#8B6914',
              transition:'all 0.2s', whiteSpace:'nowrap',
            }}>
              📍 {nearby ? 'À proximité' : 'Tous'}
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div style={{
        maxWidth:'1200px', margin:'0 auto',
        padding:'0 2.5rem 2rem',
      }}>
        <div style={{
          display:'flex', gap:'0.5rem', flexWrap:'wrap',
          justifyContent:'center', marginBottom:'1.5rem',
        }}>
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => setCategory(c.id)} style={{
              display:'flex', alignItems:'center', gap:'6px',
              padding:'8px 20px', borderRadius:'99px',
              border:'1.5px solid',
              borderColor: category === c.id ? '#1C1C1E' : '#E8E2D9',
              background: category === c.id ? '#1C1C1E' : '#fff',
              color: category === c.id ? '#fff' : '#1C1C1E',
              fontSize:'0.875rem', fontWeight:500,
              transition:'all 0.2s', cursor:'pointer',
            }}>
              <span style={{ fontSize:'14px' }}>{c.icon}</span> {c.label}
            </button>
          ))}
        </div>

        <div style={{
          display:'flex', alignItems:'center', gap:'1rem',
          background:'#fff', borderRadius:'14px',
          border:'1px solid #E8E2D9', padding:'0.875rem 1.5rem',
          marginBottom:'2rem', flexWrap:'wrap',
        }}>
          <span style={{ fontSize:'0.85rem', color:'#6B6B6B', whiteSpace:'nowrap' }}>
            Prix max : <strong style={{ color:'#1C1C1E' }}>{maxPrice.toLocaleString()} FCFA</strong>
          </span>
          <input type="range" min="1000" max="100000" step="1000"
            value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}
            style={{
              flex:1, minWidth:'120px', accentColor:'#C8A96E',
              border:'none', background:'transparent', padding:0,
            }}
          />
          <select value={sort} onChange={e => setSort(e.target.value)} style={{
            border:'1.5px solid #E8E2D9', borderRadius:'10px',
            padding:'6px 12px', fontSize:'0.85rem', minWidth:'140px',
            background:'#F8F5F0', color:'#1C1C1E', cursor:'pointer',
          }}>
            <option value="newest">Plus récents</option>
            <option value="price_asc">Prix croissant</option>
            <option value="price_desc">Prix décroissant</option>
            <option value="rating">Mieux notés</option>
          </select>
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ textAlign:'center', padding:'5rem', color:'#6B6B6B' }}>
            <div style={{
              width:40, height:40, border:'3px solid #E8E2D9',
              borderTop:'3px solid #C8A96E', borderRadius:'50%',
              animation:'spin 0.8s linear infinite',
              margin:'0 auto 1rem',
            }}/>
            <p>Chargement des services...</p>
            <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
          </div>
        ) : services.length === 0 ? (
          <div style={{ textAlign:'center', padding:'5rem' }}>
            <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>🔍</div>
            <h3 style={{ fontFamily:'Playfair Display, serif', color:'#1C1C1E', marginBottom:'0.5rem' }}>
              Aucun service trouvé
            </h3>
            <p style={{ color:'#6B6B6B' }}>Essayez d'autres filtres</p>
          </div>
        ) : (
          <div style={{
            display:'grid',
            gridTemplateColumns:'repeat(auto-fill, minmax(290px, 1fr))',
            gap:'1.5rem',
          }}>
            {services.map((s, i) => <ServiceCard key={s._id} service={s} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}
