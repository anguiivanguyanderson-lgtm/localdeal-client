import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '0 2.5rem',
      height: '72px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(248,245,240,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(232,226,217,0.8)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <Link to="/" style={{ display:'flex', alignItems:'center', gap:'10px' }}>
        <div style={{
          width: 36, height: 36, borderRadius: '10px',
          background: 'linear-gradient(135deg, #C8A96E, #8B6914)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontWeight: 700, fontSize: '14px',
          fontFamily: 'Playfair Display, serif',
        }}>L</div>
        <span style={{ fontFamily:'Playfair Display, serif', fontSize:'1.25rem', fontWeight:600, color:'#1C1C1E' }}>
          LocalDeal
        </span>
      </Link>

      <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
        {user ? (
          <>
            <div style={{
              display:'flex', alignItems:'center', gap:'8px',
              padding:'6px 14px', borderRadius:'99px',
              background:'rgba(200,169,110,0.12)',
              fontSize:'0.875rem', color:'#8B6914', fontWeight:500,
            }}>
              <div style={{ width:24, height:24, borderRadius:'50%', background:'linear-gradient(135deg,#C8A96E,#8B6914)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'11px', fontWeight:700 }}>
                {user.name[0].toUpperCase()}
              </div>
              {user.name.split(' ')[0]}
            </div>
            <Link to="/dashboard" style={{
              padding:'8px 18px', borderRadius:'99px', fontSize:'0.875rem', fontWeight:500,
              color: location.pathname === '/dashboard' ? '#fff' : '#1C1C1E',
              background: location.pathname === '/dashboard' ? '#1C1C1E' : 'transparent',
              border:'1.5px solid #1C1C1E', transition:'all 0.2s',
            }}>Dashboard</Link>
            <button onClick={handleLogout} style={{
              padding:'8px 18px', borderRadius:'99px', fontSize:'0.875rem', fontWeight:500,
              color:'#6B6B6B', background:'transparent', border:'1.5px solid #E8E2D9',
              transition:'all 0.2s',
            }}>Déconnexion</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{
              padding:'8px 20px', borderRadius:'99px', fontSize:'0.875rem', fontWeight:500,
              color:'#1C1C1E', background:'transparent', border:'1.5px solid #E8E2D9',
              transition:'all 0.2s',
            }}>Connexion</Link>
            <Link to="/register" style={{
              padding:'8px 20px', borderRadius:'99px', fontSize:'0.875rem', fontWeight:500,
              color:'#fff', background:'#1C1C1E', border:'1.5px solid #1C1C1E',
              transition:'all 0.2s',
            }}>Inscription</Link>
          </>
        )}
      </div>
    </nav>
  );
}
