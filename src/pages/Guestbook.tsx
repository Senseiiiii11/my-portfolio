import { useState } from 'react';

function Guestbook() {
  const [waves, setWaves] = useState(0);
  const [visitorName, setVisitorName] = useState('Stephen Kyle');

  return (
    <div className="page-width inner-page">
      <section className="page-heading">
        <p className="eyebrow"><span className="eyebrow-line" /> VISITOR GUESTBOOK</p>
        <h1>Leave a <span className="gradient-text">wave.</span></h1>
        <p>Type your name below and send a wave while exploring my portfolio.</p>
      </section>

      <section
        className="section-card"
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.75rem',
        }}
      >
        <div>
          <p className="eyebrow" style={{ marginTop: 0 }}>LIVE GREETING</p>
          <h2 style={{ margin: '0.35rem 0 0' }}>
            Hi, {visitorName.trim() || 'Stephen Kyle'}! Thanks for visiting 👋
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
            alignItems: 'end',
          }}
        >
          <div>
            <label
              htmlFor="visitor-name"
              className="eyebrow"
              style={{ display: 'block', marginBottom: '0.5rem' }}
            >
              YOUR NAME
            </label>
            <input
              id="visitor-name"
              type="text"
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
              placeholder="Enter your name"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '0.7rem 0.95rem',
                borderRadius: '10px',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                background: 'rgba(255, 255, 255, 0.04)',
                color: 'inherit',
                fontSize: '1rem',
              }}
            />
          </div>

          <div>
            <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>SAY HELLO</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setWaves((prev) => prev + 1)}
                style={{
                  padding: '0.7rem 1.3rem',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: 'inherit',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 600,
                }}
              >
                👋 Wave ({waves})
              </button>
              <span>
                Waves sent: <strong>{waves}</strong>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Guestbook;