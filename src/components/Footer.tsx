import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--primary-color)',
      color: 'var(--text-light)',
      padding: '2rem 0',
      textAlign: 'center'
    }}>
      <div className="container">
        <div className="grid grid-4" style={{ marginBottom: '2rem' }}>
          <div>
            <h4>TEISCon 2024</h4>
            <p>IEEE Transportation Electrification and Intelligent Systems Conference</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <p>Coming Soon</p>
          </div>
          <div>
            <h4><a href="#contact" style={{ color: 'var(--text-light)', textDecoration: 'none' }}>Contact</a></h4>
            <p>Coming Soon</p>
          </div>
          <div>
            <h4>Follow Us</h4>
            <p>Coming Soon</p>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '1rem' }}>
          <p>&copy; 2024 TEISCon. All rights reserved. | Organized by IEEE and Silicon University</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
