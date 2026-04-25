import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Register() {
  const [form, setForm]       = useState({ name:'', email:'', password:'', role:'client' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { login }             = useAuth();
  const navigate              = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const getLocation = () => new Promise((res) => {
        navigator.geolocation.getCurrentPosition(
          p => res({ coordinates:[p.coords.longitude, p.coords.latitude], address:'Ma position' }),
          () => res({ coordinates:[-4.0167, 5.3364], address:'Abidjan' })
        );
      });
      const location = await getLocation();
      const { data } = await api.post('/auth/register', { ...form, location });
      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || "Erreur d'inscription");
    } finally { setLoading(false); }
  };

  return (
    <div style={{
      minHeight:'100vh', display:'grid',
      gridTemplateColumns:'1fr 1fr',
      background:'#F8F5F0',
    }}>
      {/* Left */}
      <div style={{
        background:'linear-gradient(160deg,#1C1C1E,#2C2416)',
        display:'flex', flexDirection:'column',
        justifyContent:'center', padding:'3rem',
        color:'#fff',
      }}>
        <h2 style={{
          fontFamily:'Playfair Display,serif',
          fontSize:'2.5rem', fontWeight:600,
          color:'#F8F5F0', marginBottom:'1rem', lineHeight:1.2,
        }}>
          Rejoignez la<br/>communauté<br/><em style={{color:'#C8A96E'}}>LocalDeal</em>
        </h2>
        <p style={{ color:'rgba(248,245,240,0.6)', lineHeight:1.8, maxWidth:'320px', marginBottom:'2.5rem' }}>
          Que vous cherchiez un service ou que vous en proposiez un, LocalDeal vous connecte avec les bonnes personnes.
        </p>
        <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
          {[
            { icon:'🔒', title:'100% sécurisé', desc:'Données chiffrées et protégées' },
            { icon:'⚡', title:'Rapide', desc:'Trouvez un prestataire en minutes' },
            { icon:'⭐', title:'Qualité garantie', desc:'Avis vérifiés après chaque service' },
          ].map(f => (
            <div key={f.title} style={{ display:'flex', gap:'12px', alignItems:'flex-start' }}>
              <div style={{ fontSize:'20px', marginTop:'2px' }}>{f.icon}</div>
              <div>
                <div style={{ fontWeight:600, color:'#F8F5F0', fontSize:'0.9rem' }}>{f.title}</div>
                <div style={{ color:'rgba(248,245,240,0.5)', fontSize:'0.8rem' }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right */}
      <div style={{
        display:'flex', flexDirection:'column',
        justifyContent:'center', alignItems:'center',
        padding:'3rem', animation:'fadeUp 0.6s ease both',
        overflowY:'auto',
      }}>
        <div style={{ width:'100%', maxWidth:'420px' }}>
          <h1 style={{
            fontFamily:'Playfair Display,serif',
            fontSize:'2rem', fontWeight:600,
            color:'#1C1C1E', marginBottom:'0.5rem',
          }}>Créer un compte</h1>
          <p style={{ color:'#6B6B6B', marginBottom:'2rem' }}>
            Déjà membre ? <Link to="/login" style={{ color:'#C8A96E', fontWeight:500 }}>Se connecter</Link>
          </p>

          {error && (
            <div style={{
              padding:'12px 16px', borderRadius:'10px',
              background:'rgba(220,38,38,0.06)',
              border:'1px solid rgba(220,38,38,0.2)',
              color:'#DC2626', fontSize:'0.875rem', marginBottom:'1.5rem',
            }}>{error}</div>
          )}

          {/* Role selector */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.75rem', marginBottom:'1.5rem' }}>
            {[
              { value:'client', label:'Client', icon:'👤', desc:'Je cherche des services' },
              { value:'provider', label:'Prestataire', icon:'🛠', desc:'Je propose des services' },
            ].map(r => (
              <div key={r.value} onClick={() => setForm({...form, role:r.value})} style={{
                padding:'1rem', borderRadius:'14px', cursor:'pointer',
                border:'2px solid', textAlign:'center',
                borderColor: form.role === r.value ? '#1C1C1E' : '#E8E2D9',
                background: form.role === r.value ? '#1C1C1E' : '#fff',
                color: form.role === r.value ? '#fff' : '#1C1C1E',
                transition:'all 0.2s',
              }}>
                <div style={{ fontSize:'1.5rem', marginBottom:'4px' }}>{r.icon}</div>
                <div style={{ fontWeight:600, fontSize:'0.9rem' }}>{r.label}</div>
                <div style={{ fontSize:'0.75rem', opacity:0.7, marginTop:'2px' }}>{r.desc}</div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
            {[
              { key:'name', label:'Nom complet', type:'text', ph:'Jean Kouassi' },
              { key:'email', label:'Email', type:'email', ph:'vous@exemple.com' },
              { key:'password', label:'Mot de passe', type:'password', ph:'••••••••' },
            ].map(f => (
              <div key={f.key}>
                <label style={{ fontSize:'0.8rem', fontWeight:600, color:'#6B6B6B', display:'block', marginBottom:'6px', letterSpacing:'0.05em', textTransform:'uppercase' }}>{f.label}</label>
                <input type={f.type} placeholder={f.ph}
                  value={form[f.key]} onChange={e => setForm({...form, [f.key]:e.target.value})} required />
              </div>
            ))}
            <button type="submit" disabled={loading} style={{
              marginTop:'0.5rem', padding:'1rem',
              background: loading ? '#E8E2D9' : '#1C1C1E',
              color: loading ? '#6B6B6B' : '#fff',
              border:'none', borderRadius:'12px',
              fontSize:'1rem', fontWeight:600,
              transition:'all 0.2s', cursor: loading ? 'not-allowed' : 'pointer',
            }}>
              {loading ? 'Création...' : "S'inscrire →"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
