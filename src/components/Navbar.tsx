import React, { useState } from 'react';
import ieeelogo from '../assets/ieeelogo.png';
import sulogo from '../assets/sulogo.png';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      backgroundColor: 'var(--secondary-color)',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      zIndex: 1000,
      padding: '1rem 0',
      animation: 'slideDown 0.5s ease-out'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', animation: 'fadeInLeft 0.8s ease-out' }}>
          <img src={ieeelogo} alt="IEEE Logo" style={{ width: '70px', height: '70px', transition: 'transform 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'} />
          <img src={sulogo} alt="Silicon University Logo" style={{ width: '70px', height: '70px', transition: 'transform 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'} />
          <h2 style={{ margin: 0, color: 'var(--primary-color)', animation: 'fadeInUp 1s ease-out' }}>TEISCon 2024</h2>
        </div>

        {/* Hamburger Menu Button */}
        <button
          onClick={toggleMenu}
          style={{
            display: 'none',
            flexDirection: 'column',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0.5rem',
            gap: '4px',
            zIndex: 1001
          }}
          className="hamburger-menu"
          aria-label="Toggle menu"
        >
          <span
            style={{
              width: '25px',
              height: '3px',
              backgroundColor: 'var(--primary-color)',
              transition: 'all 0.3s ease',
              transformOrigin: 'center',
              transform: isMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'
            }}
          ></span>
          <span
            style={{
              width: '25px',
              height: '3px',
              backgroundColor: 'var(--primary-color)',
              transition: 'all 0.3s ease',
              transformOrigin: 'center',
              opacity: isMenuOpen ? 0 : 1
            }}
          ></span>
          <span
            style={{
              width: '25px',
              height: '3px',
              backgroundColor: 'var(--primary-color)',
              transition: 'all 0.3s ease',
              transformOrigin: 'center',
              transform: isMenuOpen ? 'rotate(-45deg) translate(7px, -6px)' : 'none'
            }}
          ></span>
        </button>

        <ul style={{
          display: 'flex',
          listStyle: 'none',
          margin: 0,
          padding: 0,
          gap: '2rem',
          animation: 'fadeInRight 0.8s ease-out',
          position: 'relative'
        }}>
          <li><a href="#about" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: '500', transition: 'all 0.3s ease', position: 'relative' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#003d82'; e.currentTarget.style.transform = 'translateY(-2px)'; (e.currentTarget.querySelector('span') as HTMLElement).style.width = '100%'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--primary-color)'; e.currentTarget.style.transform = ''; (e.currentTarget.querySelector('span') as HTMLElement).style.width = '0'; }}>About<span style={{ position: 'absolute', bottom: '-5px', left: '0', width: '0', height: '2px', backgroundColor: 'var(--primary-color)', transition: 'width 0.3s ease' }}></span></a></li>
          <li><a href="#themes" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: '500', transition: 'all 0.3s ease', position: 'relative' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#003d82'; e.currentTarget.style.transform = 'translateY(-2px)'; (e.currentTarget.querySelector('span') as HTMLElement).style.width = '100%'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--primary-color)'; e.currentTarget.style.transform = ''; (e.currentTarget.querySelector('span') as HTMLElement).style.width = '0'; }}>Themes<span style={{ position: 'absolute', bottom: '-5px', left: '0', width: '0', height: '2px', backgroundColor: 'var(--primary-color)', transition: 'width 0.3s ease' }}></span></a></li>
          <li><a href="#speakers" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: '500', transition: 'all 0.3s ease', position: 'relative' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#003d82'; e.currentTarget.style.transform = 'translateY(-2px)'; (e.currentTarget.querySelector('span') as HTMLElement).style.width = '100%'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--primary-color)'; e.currentTarget.style.transform = ''; (e.currentTarget.querySelector('span') as HTMLElement).style.width = '0'; }}>Speakers<span style={{ position: 'absolute', bottom: '-5px', left: '0', width: '0', height: '2px', backgroundColor: 'var(--primary-color)', transition: 'width 0.3s ease' }}></span></a></li>
          <li><a href="#registration" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: '500', transition: 'all 0.3s ease', position: 'relative' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#003d82'; e.currentTarget.style.transform = 'translateY(-2px)'; (e.currentTarget.querySelector('span') as HTMLElement).style.width = '100%'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--primary-color)'; e.currentTarget.style.transform = ''; (e.currentTarget.querySelector('span') as HTMLElement).style.width = '0'; }}>Register<span style={{ position: 'absolute', bottom: '-5px', left: '0', width: '0', height: '2px', backgroundColor: 'var(--primary-color)', transition: 'width 0.3s ease' }}></span></a></li>
          <li><a href="#contact" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: '500', transition: 'all 0.3s ease', position: 'relative' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#003d82'; e.currentTarget.style.transform = 'translateY(-2px)'; (e.currentTarget.querySelector('span') as HTMLElement).style.width = '100%'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--primary-color)'; e.currentTarget.style.transform = ''; (e.currentTarget.querySelector('span') as HTMLElement).style.width = '0'; }}>Contact<span style={{ position: 'absolute', bottom: '-5px', left: '0', width: '0', height: '2px', backgroundColor: 'var(--primary-color)', transition: 'width 0.3s ease' }}></span></a></li>
        </ul>
      </div>

      {/* Mobile Menu Overlay */}
      <div style={{
        position: 'absolute',
        top: '100%',
        left: 0,
        width: '100%',
        backgroundColor: 'var(--secondary-color)',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        transform: isMenuOpen ? 'translateY(0)' : 'translateY(-100%)',
        opacity: isMenuOpen ? 1 : 0,
        visibility: isMenuOpen ? 'visible' : 'hidden',
        transition: 'all 0.3s ease',
        zIndex: 999
      }}>
        <ul style={{
          listStyle: 'none',
          margin: 0,
          padding: '1rem',
          textAlign: 'center'
        }}>
          <li style={{ marginBottom: '1rem' }}><a href="#about" style={{ display: 'block', padding: '0.5rem', transition: 'color 0.3s ease', color: 'var(--primary-color)' }} onClick={() => setIsMenuOpen(false)}>About</a></li>
          <li style={{ marginBottom: '1rem' }}><a href="#themes" style={{ display: 'block', padding: '0.5rem', transition: 'color 0.3s ease', color: 'var(--primary-color)' }} onClick={() => setIsMenuOpen(false)}>Themes</a></li>
          <li style={{ marginBottom: '1rem' }}><a href="#speakers" style={{ display: 'block', padding: '0.5rem', transition: 'color 0.3s ease', color: 'var(--primary-color)' }} onClick={() => setIsMenuOpen(false)}>Speakers</a></li>
          <li style={{ marginBottom: '1rem' }}><a href="#registration" style={{ display: 'block', padding: '0.5rem', transition: 'color 0.3s ease', color: 'var(--primary-color)' }} onClick={() => setIsMenuOpen(false)}>Register</a></li>
          <li><a href="#contact" style={{ display: 'block', padding: '0.5rem', transition: 'color 0.3s ease', color: 'var(--primary-color)' }} onClick={() => setIsMenuOpen(false)}>Contact</a></li>
        </ul>
      </div>

      <style>{`
        @keyframes slideDown {
          from { transform: translateY(-100%); }
          to { transform: translateY(0); }
        }
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .hamburger-menu {
            display: flex !important;
          }

          nav ul {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
