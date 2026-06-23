const WHATSAPP_URL = 'https://wa.me/5554456 2179';

export default function Hero() {
  return (
    <section
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: '680px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Full-bleed background photo */}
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
        }}
      />

      {/* Left-to-right gradient for text legibility */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(105deg, rgba(12,18,15,0.92) 0%, rgba(12,18,15,0.74) 40%, rgba(12,18,15,0.22) 68%, transparent 100%)',
        }}
      />

      {/* Bottom fade */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '140px',
          background: 'linear-gradient(to top, rgba(12,18,15,0.40), transparent)',
        }}
      />

      {/* Content — same container as navbar so logo aligns */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '96px 64px 72px',
          boxSizing: 'border-box',
        }}
      >
      <div style={{ maxWidth: '680px' }}>
        {/* Eyebrow */}
        <p
          className="hero-eyebrow"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.20em',
            color: 'rgba(251,249,246,0.52)',
            textTransform: 'uppercase',
            marginBottom: '28px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <span style={{ display: 'inline-block', width: '18px', height: '1px', backgroundColor: 'rgba(251,249,246,0.38)' }} />
          Todos Santos, BCS
        </p>

        {/* H1 */}
        <h1
          className="hero-h1"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(48px, 6.2vw, 88px)',
            fontWeight: 500,
            lineHeight: 1.04,
            color: '#FFFFFF',
            margin: '0 0 24px',
            letterSpacing: '-0.015em',
          }}
        >
          Construye tu mejor versión.{' '}
          <em style={{ color: '#D4744A', fontStyle: 'italic', fontWeight: 400 }}>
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
            lineHeight: 1.75,
            color: 'rgba(255,255,255,0.62)',
            marginBottom: '40px',
            maxWidth: '420px',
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
              padding: '14px 32px',
              borderRadius: '100px',
              textDecoration: 'none',
              transition: 'all 0.3s',
              display: 'inline-block',
              whiteSpace: 'nowrap',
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
              padding: '13px 32px',
              borderRadius: '100px',
              border: '1.5px solid rgba(255,255,255,0.40)',
              textDecoration: 'none',
              transition: 'all 0.3s',
              display: 'inline-block',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.85)';
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.10)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.40)';
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Hablemos por WhatsApp
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}
