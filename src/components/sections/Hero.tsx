const WHATSAPP_URL = 'https://wa.me/5554456 2179';

export default function Hero() {
  return (
    <section
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: '640px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Full-bleed background photo — mirrored so shirt text reads correctly */}
      <img
        src="/assets/HeroCompleto.png"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 20%',
          transform: 'scaleX(-1)',
        }}
      />

      {/* Left-to-right gradient for text legibility */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(100deg, rgba(12,18,15,0.90) 0%, rgba(12,18,15,0.72) 38%, rgba(12,18,15,0.28) 65%, transparent 100%)',
        }}
      />

      {/* Bottom fade so the next section blends cleanly */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '160px',
          background: 'linear-gradient(to top, rgba(12,18,15,0.45), transparent)',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 32px',
          width: '100%',
          paddingTop: '64px',
        }}
      >
        <div style={{ maxWidth: '620px' }}>

          {/* Eyebrow */}
          <p
            className="hero-eyebrow"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.20em',
              color: 'rgba(251,249,246,0.55)',
              textTransform: 'uppercase',
              marginBottom: '32px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span style={{ display: 'inline-block', width: '20px', height: '1px', backgroundColor: 'rgba(251,249,246,0.4)' }} />
            Todos Santos, BCS
          </p>

          {/* H1 — big, white, bold */}
          <h1
            className="hero-h1"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(54px, 6.8vw, 96px)',
              fontWeight: 500,
              lineHeight: 1.03,
              color: '#FFFFFF',
              margin: '0 0 28px',
              letterSpacing: '-0.015em',
            }}
          >
            Construye tu mejor versión.{' '}
            <em
              style={{
                color: '#D4744A',
                fontStyle: 'italic',
                fontWeight: 400,
              }}
            >
              Con intención,
            </em>{' '}
            ciencia y consistencia.
          </h1>

          {/* Subtitle */}
          <p
            className="hero-sub"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '16px',
              fontWeight: 300,
              lineHeight: 1.78,
              color: 'rgba(255,255,255,0.65)',
              marginBottom: '48px',
              maxWidth: '400px',
            }}
          >
            Crecimiento personal, movimiento funcional y el arte de aprender a pensar.
          </p>

          {/* CTAs */}
          <div className="hero-ctas" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <a
              href="#servicios"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '14px',
                fontWeight: 500,
                color: '#1F2421',
                backgroundColor: '#FFFFFF',
                padding: '15px 34px',
                borderRadius: '100px',
                textDecoration: 'none',
                transition: 'all 0.3s',
                display: 'inline-block',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#D4744A';
                e.currentTarget.style.color = '#FFFFFF';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FFFFFF';
                e.currentTarget.style.color = '#1F2421';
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
                color: '#FFFFFF',
                backgroundColor: 'transparent',
                padding: '14px 34px',
                borderRadius: '100px',
                border: '1.5px solid rgba(255,255,255,0.42)',
                textDecoration: 'none',
                transition: 'all 0.3s',
                display: 'inline-block',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.85)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.10)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.42)';
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Hablemos por WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Olive ribbon tag — bottom-left, arrow points right into the photo */}
      <div
        className="hero-ribbon"
        style={{
          position: 'absolute',
          bottom: '44px',
          left: 0,
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: '#4A5343',
            padding: '10px 24px 10px 32px',
            whiteSpace: 'nowrap',
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.14em',
              color: 'rgba(251,249,246,0.85)',
              textTransform: 'uppercase',
            }}
          >
            Todos Santos, BCS
          </span>
        </div>
        {/* Arrow pointing right */}
        <div
          style={{
            width: 0,
            height: 0,
            borderTop: '21px solid transparent',
            borderBottom: '21px solid transparent',
            borderLeft: '18px solid #4A5343',
          }}
        />
      </div>

      <style>{`
        @media (max-width: 640px) {
          .hero-ribbon { display: none; }
        }
      `}</style>
    </section>
  );
}
