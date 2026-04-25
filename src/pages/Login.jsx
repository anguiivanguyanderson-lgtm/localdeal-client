import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Login() {
  const [form, setForm]     = useState({ email:'', password:'' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const { login }           = useAuth();
  const navigate            = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur de connexion');
    } finally { setLoading(false); }
  };

  return (
    <div style={{
      minHeight:'100vh', display:'grid',
      gridTemplateColumns:'1fr 1fr',
      background:'#F8F5F0',
    }}>
      {/* Left panel */}
      <div style={{
        background:'linear-gradient(160deg, #1C1C1E 0%, #2C2416 100%)',
        display:'flex', flexDirection:'column',
        justifyContent:'center', alignItems:'center',
        padding:'3rem', color:'#fff', textAlign:'center',
      }}>
        <div style={{
          width:56, height:56, borderRadius:'16px',
          background:'linear-gradient(135deg,#C8A96E,#8B6914)',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:'24px', marginBottom:'2rem',
          fontFamily:'Playfair Display,serif', fontWeight:700,
        }}>L</div>
        <h2 style={{
          fontFamily:'Playfair Display,serif', fontSize:'2rem',
          fontWeight:600, marginBottom:'1rem', color:'#F8F5F0',
        }}>
          Bon retour<br/>parmi nous
        </h2>
        <p style={{ color:'rgba(248,245,240,0.6)', lineHeight:1.7, maxWidth:'280px' }}>
          Accédez à des centaines de services locaux de qualité en un clic.
        </p>
        <div style={{
          marginTop:'3rem', padding:'1.5rem',
          background:'rgba(200,169,110,0.12)', borderRadius:'16px',
          border:'1px solid rgba(200,169,110,0.2)',
          maxWidth:'280px',
        }}>
          <p style={{ color:'rgba(248,245,240,0.8)', fontSize:'0.9rem', lineHeight:1.6, fontStyle:'italic' }}>
            "LocalDeal m'a permis de trouver un prof de JS en 5 minutes !"
          </p>
          <p style={{ color:'#C8A96E', fontSize:'0.8rem', marginTop:'0.75rem', fontWeight:500 }}>
            — Amani S., Cliente
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div style={{
        display:'flex', flexDirection:'column',
        justifyContent:'center', alignItems:'center',
        padding:'3rem', animation:'fadeUp 0.6s ease both',
      }}>
        <div style={{ width:'100%', maxWidth:'400px' }}>
          <h1 style={{
            fontFamily:'Playfair Display,serif',
            fontSize:'2rem', fontWeight:600,
            color:'#1C1C1E', marginBottom:'0.5rem',
          }}>Connexion</h1>
          <p style={{ color:'#6B6B6B', marginBottom:'2rem' }}>
            Pas encore inscrit ? <Link to="/register" style={{ color:'#C8A96E', fontWeight:500 }}>Créer un compte</Link>
          </p>

          {error && (
            <div style={{
              padding:'12px 16px', borderRadius:'10px',
              background:'rgba(220,38,38,0.06)',
              border:'1px solid rgba(220,38,38,0.2)',
              color:'#DC2626', fontSize:'0.875rem', marginBottom:'1.5rem',
            }}>{error}</div>
          )}

          <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
            <div>
              <label style={{ fontSize:'0.8rem', fontWeight:600, color:'#6B6B6B', display:'block', marginBottom:'6px', letterSpacing:'0.05em', textTransform:'uppercase' }}>Email</label>
              <input type="email" placeholder="vous@exemple.com"
                value={form.email} onChange={e => setForm({...form, email:e.target.value})} required />
            </div>
            <div>
              <label style={{ fontSize:'0.8rem', fontWeight:600, color:'#6B6B6B', display:'block', marginBottom:'6px', letterSpacing:'0.05em', textTransform:'uppercase' }}>Mot de passe</label>
              <input type="password" placeholder="••••••••"
                value={form.password} onChange={e => setForm({...form, password:e.target.value})} required />
            </div>
            <button type="submit" disabled={loading} style={{
              marginTop:'0.5rem', padding:'1rem',
              background: loading ? '#E8E2D9' : '#1C1C1E',
              color: loading ? '#6B6B6B' : '#fff',
              border:'none', borderRadius:'12px',
              fontSize:'1rem', fontWeight:600,
              transition:'all 0.2s', cursor: loading ? 'not-allowed' : 'pointer',
            }}>
              {loading ? 'Connexion...' : 'Se connecter →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
