import React from 'react';

const CFP: React.FC = () => {
  return (
    <section style={{ backgroundColor: 'var(--primary-color)', color: 'var(--text-light)' }}>
      <div className="container text-center fade-in">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Call for Papers</h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Submit your research papers and contribute to the advancement of transportation electrification and intelligent systems.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{
            padding: '1rem 2rem',
            fontSize: '1.1rem',
            backgroundColor: 'var(--text-light)',
            color: 'var(--primary-color)',
            border: 'none'
          }}>
            Submit Paper
          </button>
          <button style={{
            padding: '1rem 2rem',
            fontSize: '1.1rem',
            backgroundColor: 'transparent',
            border: '2px solid var(--text-light)',
            color: 'var(--text-light)'
          }}>
            Download Guidelines
          </button>
        </div>
        <div style={{ marginTop: '2rem', opacity: 0.9 }}>
          <p>📅 Submission Deadline:To be declared</p>
          <p>📧 Contact:ccpis@silicon.ac.in</p>
        </div>
      </div>
    </section>
  );
};

export default CFP;
