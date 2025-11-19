import React from 'react';

const Themes: React.FC = () => {
  return (
    <section id="themes" style={{ backgroundColor: 'var(--accent-color)' }}>
      <div className="container fade-in">
        <div className="text-center mb-8">
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary-color)' }}>Conference Themes</h2>
          <p style={{ fontSize: '1.2rem' }}>Coming Soon</p>
        </div>
      </div>
    </section>
  );
};

export default Themes;
