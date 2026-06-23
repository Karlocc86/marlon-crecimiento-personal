const WHATSAPP_URL = 'https://wa.me/5554456 2179';

export default function Hero() {
  return (
    <section
      style={{
        backgroundColor: '#FBF9F6',
        paddingTop: '64px',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
        }}
      >
        <div className="hero-grid">

          {/* LEFT: text column */}
          <div className="hero-text-col" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingRight: '56px' }}>
            <p className="hero-eyebrow" style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.16em',
              color: '#C05C46',
              textTransform: 'uppercase',
              marginBottom: '32px',
            }}>
              — Todos Santos, BCS
            </p>

            <h1 className="hero-h1" style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(46px, 5.5vw, 76px)',
              fontWeight: 400,
              lineHeight: 1.06,
              color: '#1F2421',
              margin: '0 0 28px',
              letterSpacing: '-0.01em',
            }}>
              Construye tu mejor versión.{' '}
              <em style={{ color: '#C05C46', fontStyle: 'italic' }}>
                Con intención,
              </em>{' '}
              ciencia y consistencia.
            </h1>

            <p className="hero-sub" style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '16px',
              fontWeight: 300,
              lineHeight: 1.75,
              color: '#1F2421',
              opacity: 0.65,
              marginBottom: '44px',
              maxWidth: '420px',
            }}>
              Crecimiento personal, movimiento funcional y el arte de aprender a pensar.
            </p>

            <div className="hero-ctas" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <a
                href="#servicios"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#FBF9F6',
                  backgroundColor: '#1F2421',
                  padding: '14px 32px',
                  borderRadius: '100px',
                  textDecoration: 'none',
                  transition: 'background-color 0.3s, transform 0.2s',
                  display: 'inline-block',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#C05C46';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#1F2421';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Explorar Servicios
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#1F2421',
                  backgroundColor: 'transparent',
                  padding: '13px 32px',
                  borderRadius: '100px',
                  border: '1.5px solid rgba(31,36,33,0.3)',
                  textDecoration: 'none',
                  transition: 'all 0.3s',
                  display: 'inline-block',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#1F2421';
                  e.currentTarget.style.backgroundColor = 'rgba(31,36,33,0.06)';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(31,36,33,0.3)';
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Hablemos por WhatsApp
              </a>
            </div>
          </div>

          {/* RIGHT: photo + ribbon */}
          <div className="hero-photo-col" style={{ position: 'relative', display: 'flex', alignItems: 'stretch' }}>

            {/* Olive ribbon tag — behind the photo */}
            <div
              className="hero-ribbon"
              style={{
                position: 'absolute',
                right: '52%',
                top: '58%',
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div style={{
                width: 0, height: 0,
                borderTop: '22px solid transparent',
                borderBottom: '22px solid transparent',
                borderRight: '20px solid #4A5343',
                flexShrink: 0,
              }} />
              <div style={{ backgroundColor: '#4A5343', padding: '8px 22px 8px 10px', whiteSpace: 'nowrap' }}>
                <span style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.13em',
                  color: 'rgba(251,249,246,0.88)',
                  textTransform: 'uppercase',
                }}>
                  Todos Santos, BCS
                </span>
              </div>
            </div>

            {/* Photo wrapper */}
            <div
              className="hero-photo"
              style={{
                position: 'relative',
                zIndex: 1,
                width: '100%',
                flex: 1,
              }}
            >
              <img
                src="/assets/marlon-hero.jpg"
                alt="Marlon Tuñón"
                style={{
                  width: '100%',
                  height: '100%',
                  minHeight: 'clamp(560px, 85vh, 880px)',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  borderRadius: '260px 260px 28px 28px',
                  display: 'block',
                  transform: 'scaleX(-1)',
                }}
              />
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          align-items: stretch;
          min-height: calc(100vh - 64px);
        }
        .hero-text-col {
          padding-top: 80px;
          padding-bottom: 80px;
        }
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr;
            min-height: auto;
          }
          .hero-photo-col { order: -1; }
          .hero-text-col {
            padding-right: 0 !important;
            padding-top: 40px;
            padding-bottom: 60px;
          }
        }
      `}</style>
    </section>
  );
}
