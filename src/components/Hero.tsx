import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" style={{
      background: 'linear-gradient(135deg, var(--primary-color) 0%, #003d82 100%)',
      color: 'var(--text-light)',
      padding: '8rem 2rem 4rem',
      textAlign: 'center',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div className="container fade-in">
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0,0,0,0.3)', letterSpacing: '1px', animation: 'textGlow 2s ease-in-out infinite alternate' }}>
          IEEE Transportation Electrification and Intelligent Systems Conference
        </h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem', opacity: 0.9, animation: 'fadeInUp 1.5s ease-out' }}>
          Shaping the Future of Transportation through Electrification and AI
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', animation: 'fadeInUp 2s ease-out' }}>
          <button style={{ padding: '1rem 2rem', fontSize: '1.1rem', transition: 'all 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}>Register Now</button>
          <button style={{
            padding: '1rem 2rem',
            fontSize: '1.1rem',
            backgroundColor: 'transparent',
            border: '2px solid var(--text-light)',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.backgroundColor = 'transparent'; }}>Learn More</button>
        </div>
        <div style={{ marginTop: '3rem', opacity: 0.8, animation: 'fadeIn 2.5s ease-out' }}>
          <p>Coming Soon</p>
        </div>
      </div>
      <style>{`
        @keyframes textGlow {
          from { text-shadow: 2px 2px 4px rgba(0,0,0,0.3); }
          to { text-shadow: 2px 2px 4px rgba(0,0,0,0.3), 0 0 10px rgba(255,255,255,0.5), 0 0 20px rgba(255,255,255,0.3); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
