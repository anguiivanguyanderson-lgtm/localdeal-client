import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const categoryIcons = {
  cours: '📚', bricolage: '🔧', livraison: '🚚', garde: '🐾', autre: '✨'
};

export default function ServiceCard({ service, index = 0 }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => navigate(`/services/${service._id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff',
        borderRadius: '20px',
        overflow: 'hidden',
        cursor: 'pointer',
        border: '1px solid #E8E2D9',
        transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 20px 60px rgba(28,28,30,0.15)'
          : '0 2px 16px rgba(28,28,30,0.06)',
        animation: `fadeUp 0.5s ease ${index * 0.08}s both`,
      }}
    >
      <div style={{
        height: '200px',
        background: service.images?.[0]
          ? `url(${service.images[0]}) center/cover`
          : 'linear-gradient(135deg, #F8F0E3 0%, #EDD9A3 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '3.5rem',
        position: 'relative', overflow: 'hidden',
      }}>
        {!service.images?.[0] && <span>{categoryIcons[service.category] || '✨'}</span>}
        <div style={{
          position:'absolute', top:12, left:12,
          background:'rgba(255,255,255,0.92)',
          backdropFilter:'blur(8px)',
          padding:'4px 12px', borderRadius:'99px',
          fontSize:'11px', fontWeight:600, letterSpacing:'0.05em',
          color:'#8B6914', textTransform:'uppercase',
        }}>
          {service.category}
        </div>
        {service.avgRating > 0 && (
          <div style={{
            position:'absolute', top:12, right:12,
            background:'rgba(255,255,255,0.92)', backdropFilter:'blur(8px)',
            padding:'4px 10px', borderRadius:'99px',
            fontSize:'12px', fontWeight:600, color:'#1C1C1E',
            display:'flex', alignItems:'center', gap:'4px',
          }}>
            ★ {service.avgRating.toFixed(1)}
          </div>
        )}
      </div>

      <div style={{ padding:'1.25rem' }}>
        <h3 style={{
          fontFamily:'Playfair Display, serif',
          fontSize:'1.1rem', fontWeight:600, color:'#1C1C1E',
          margin:'0 0 6px', lineHeight:1.3,
        }}>{service.title}</h3>
        <p style={{
          fontSize:'0.8rem', color:'#6B6B6B',
          margin:'0 0 1rem',
          display:'flex', alignItems:'center', gap:'4px',
        }}>
          <span>📍</span> {service.location?.address}
        </p>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div>
            <span style={{
              fontFamily:'Playfair Display, serif',
              fontSize:'1.2rem', fontWeight:600, color:'#C8A96E',
            }}>
              {service.price?.toLocaleString()}
            </span>
            <span style={{ fontSize:'0.75rem', color:'#6B6B6B', marginLeft:'4px' }}>FCFA</span>
          </div>
          <div style={{
            fontSize:'0.75rem', color:'#6B6B6B',
            display:'flex', alignItems:'center', gap:'4px',
          }}>
            {service.reviewCount > 0 ? `${service.reviewCount} avis` : 'Nouveau'}
          </div>
        </div>
      </div>
    </div>
  );
}
