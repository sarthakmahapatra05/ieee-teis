import React from 'react';

const Venue: React.FC = () => {
  return (
    <section style={{ backgroundColor: 'var(--accent-color)' }}>
      <div className="container fade-in">
        <div className="text-center">
          <h2 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>Venue</h2>
          <p style={{ fontSize: '1.2rem' }}>Coming Soon</p>
        </div>
      </div>
    </section>
  );
};

export default Venue;
