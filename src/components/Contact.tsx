import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" style={{ backgroundColor: 'var(--accent-color)' }}>
      <div className="container fade-in">
        <div className="text-center mb-8">
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary-color)' }}>Contact Us</h2>
        </div>
        <div className="grid grid-2">
          <div className="card text-center">
            <div style={{
              width: '100px',
              height: '100px',
              backgroundColor: '#ccc',
              borderRadius: '50%',
              margin: '0 auto 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              Photo
            </div>
            <h3 style={{ color: 'var(--primary-color)' }}>Dr. Pratap Ranjan Mohanty</h3>
            <p style={{ fontWeight: '500', marginBottom: '0.5rem' }}>Organizing Chair, CCPIS 2025</p>
            <p>Dept. of Electrical & Electronics Engineering</p>
            <p>+91 94385 26974</p>
            <p>support.ccpis@silicon.ac.in</p>
          </div>
          <div className="card text-center">
            <div style={{
              width: '100px',
              height: '100px',
              backgroundColor: '#ccc',
              borderRadius: '50%',
              margin: '0 auto 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              Photo
            </div>
            <h3 style={{ color: 'var(--primary-color)' }}>Dr. Tapas Kumar Maji</h3>
            <p style={{ fontWeight: '500', marginBottom: '0.5rem' }}>Organizing Chair, CCPIS 2025</p>
            <p>Dept. of Electrical & Electronics Engineering</p>
            <p>+91 91265 07481</p>
            <p>ccpis@silicon.ac.in</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
