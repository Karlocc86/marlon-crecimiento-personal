const WHATSAPP_URL = 'https://wa.me/5554456 2179';

export default function Hero() {
  return (
    <section
      style={{
        minHeight: '100vh',
        backgroundColor: '#FBF9F6',
        paddingTop: '80px',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          width: '100%',
        }}
      >
        <div className="hero-grid">
          {/* LEFT: text */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              paddingRight: '48px',
            }}
            className="hero-text-col"
          >
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.15em',
                color: '#C05C46',
                textTransform: 'uppercase',
                marginBottom: '28px',
              }}
            >
              — Todos Santos, BCS
            </p>

            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(44px, 6vw, 72px)',
                fontWeight: 400,
                lineHeight: 1.08,
                color: '#1F2421',
                margin: '0 0 28px',
              }}
            >
              Construye tu mejor versión.{' '}
              <em
                style={{
                  color: '#C05C46',
                  fontStyle: 'italic',
                }}
              >
                Con intención,
              </em>{' '}
              ciencia y consistencia.
            </h1>

            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '16px',
                fontWeight: 300,
                lineHeight: 1.7,
                color: '#1F2421',
                opacity: 0.7,
                marginBottom: '40px',
                maxWidth: '440px',
              }}
            >
              Crecimiento personal, movimiento funcional y el arte de aprender a pensar.
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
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
                  transition: 'background-color 0.3s',
                  display: 'inline-block',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#C05C46')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#1F2421')}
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
                  border: '1.5px solid rgba(31,36,33,0.35)',
                  textDecoration: 'none',
                  transition: 'all 0.3s',
                  display: 'inline-block',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#1F2421';
                  e.currentTarget.style.backgroundColor = 'rgba(31,36,33,0.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(31,36,33,0.35)';
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                Hablemos por WhatsApp
              </a>
            </div>
          </div>

          {/* RIGHT: photo + ribbon tag */}
          <div
            style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
            className="hero-photo-col"
          >
            {/* Olive ribbon tag — sits behind the photo, extends left */}
            <div
              style={{
                position: 'absolute',
                right: '58%',
                top: '62%',
                zIndex: 0,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {/* Triangle arrow pointing left */}
              <div
                style={{
                  width: 0,
                  height: 0,
                  borderTop: '22px solid transparent',
                  borderBottom: '22px solid transparent',
                  borderRight: '20px solid #4A5343',
                  flexShrink: 0,
                }}
              />
              {/* Tag body */}
              <div
                style={{
                  backgroundColor: '#4A5343',
                  padding: '8px 20px 8px 10px',
                  whiteSpace: 'nowrap',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    color: 'rgba(251,249,246,0.85)',
                    textTransform: 'uppercase',
                  }}
                >
                  Todos Santos, BCS
                </span>
              </div>
            </div>

            {/* Photo */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                width: '100%',
                maxWidth: '480px',
              }}
            >
              <img
                src="/assets/marlon-hero.jpg"
                alt="Marlon Tuñón"
                style={{
                  width: '100%',
                  height: 'clamp(420px, 65vh, 600px)',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  borderRadius: '240px 240px 32px 32px',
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
          gap: 48px;
          align-items: center;
          min-height: calc(100vh - 80px);
          padding: 48px 0;
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr;
            min-height: auto;
            padding: 32px 0 48px;
          }
          .hero-photo-col {
            order: -1;
          }
          .hero-text-col {
            padding-right: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
