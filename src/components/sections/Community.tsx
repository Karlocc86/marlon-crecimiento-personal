import { useState } from 'react';

function BrandIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', maxWidth: '380px' }}
    >
      {/* Dark background card */}
      <rect width="400" height="300" rx="16" fill="#1a1f1c" />

      {/* Mountain/growth line chart */}
      <polyline
        points="40,240 100,180 160,210 220,140 280,160 340,80"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.7"
      />

      {/* Baseline */}
      <line x1="40" y1="248" x2="360" y2="248" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

      {/* Sun / circle accent */}
      <circle cx="300" cy="100" r="36" stroke="#C05C46" strokeWidth="2" fill="none" opacity="0.8" />
      <circle cx="300" cy="100" r="24" fill="#C05C46" opacity="0.9" />

      {/* Small decorative lines */}
      <line x1="300" y1="58" x2="300" y2="48" stroke="#C05C46" strokeWidth="2" opacity="0.5" />
      <line x1="338" y1="100" x2="348" y2="100" stroke="#C05C46" strokeWidth="2" opacity="0.5" />
      <line x1="262" y1="100" x2="252" y2="100" stroke="#C05C46" strokeWidth="2" opacity="0.5" />
      <line x1="326" y1="74" x2="333" y2="67" stroke="#C05C46" strokeWidth="2" opacity="0.5" />

      {/* Subtle grid dots */}
      {[80, 160, 240, 320].map((x) =>
        [80, 160, 240].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" fill="rgba(255,255,255,0.1)" />
        ))
      )}
    </svg>
  );
}

export default function Community() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="comunidad"
      style={{ padding: '80px 24px', backgroundColor: '#FBF9F6' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div
          style={{
            backgroundColor: '#4A5343',
            borderRadius: '24px',
            padding: '64px 56px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '48px',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
          className="community-inner"
        >
          {/* Terracotta accent blob top-right */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '180px',
              height: '180px',
              backgroundColor: '#C05C46',
              borderRadius: '0 24px 0 180px',
              opacity: 0.15,
            }}
          />

          {/* LEFT: text + form */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.15em',
                color: 'rgba(251,249,246,0.6)',
                textTransform: 'uppercase',
                marginBottom: '20px',
              }}
            >
              La Comunidad
            </p>

            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(34px, 4vw, 52px)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#FBF9F6',
                margin: '0 0 20px',
              }}
            >
              La consistencia empieza con un pensamiento.
            </h2>

            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '14px',
                fontWeight: 300,
                lineHeight: 1.75,
                color: 'rgba(251,249,246,0.75)',
                marginBottom: '32px',
              }}
            >
              Únete a mi comunidad y recibe herramientas prácticas sobre hábitos, mentalidad y bienestar integral directamente en tu correo.
            </p>

            {status === 'success' ? (
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '15px',
                  fontWeight: 500,
                  color: '#FBF9F6',
                  backgroundColor: 'rgba(251,249,246,0.15)',
                  padding: '16px 24px',
                  borderRadius: '12px',
                }}
              >
                Bienvenido a la comunidad. Revisa tu correo.
              </p>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  required
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: '14px',
                    flex: '1 1 220px',
                    padding: '14px 20px',
                    borderRadius: '100px',
                    border: 'none',
                    backgroundColor: '#FBF9F6',
                    color: '#1F2421',
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: '14px',
                    fontWeight: 500,
                    color: '#FBF9F6',
                    backgroundColor: '#C05C46',
                    padding: '14px 28px',
                    borderRadius: '100px',
                    border: 'none',
                    cursor: status === 'loading' ? 'wait' : 'pointer',
                    transition: 'background-color 0.3s',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#a84d3a')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#C05C46')}
                >
                  {status === 'loading' ? 'Enviando...' : 'Unirse'}
                </button>
                {status === 'error' && (
                  <p
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: '13px',
                      color: '#ffb3a0',
                      width: '100%',
                      margin: '4px 0 0',
                    }}
                  >
                    Algo salió mal. Intenta de nuevo.
                  </p>
                )}
              </form>
            )}
          </div>

          {/* RIGHT: illustration */}
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              justifyContent: 'center',
            }}
            className="community-illustration"
          >
            <BrandIllustration />
          </div>
        </div>
      </div>

      <style>{`
        .community-inner {
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 768px) {
          .community-inner {
            grid-template-columns: 1fr !important;
            padding: 40px 28px !important;
          }
          .community-illustration {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
