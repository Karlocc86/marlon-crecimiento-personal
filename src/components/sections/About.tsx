import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function About() {
  const photoRef  = useScrollReveal<HTMLDivElement>();
  const textRef   = useScrollReveal<HTMLDivElement>();

  return (
    <>
      {/* Hairline terracota sutil entre Hero y About */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(192,92,70,0.22), transparent)',
        margin: '0 8%',
      }} />

      <section
        id="sobre-mi"
        style={{ backgroundColor: '#FBF9F6', padding: '120px 0' }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="about-grid">

            {/* LEFT: photo */}
            <div ref={photoRef} className="reveal-scale" style={{ position: 'relative' }}>
              {/* Warm container so white photo bg blends with sand section */}
              <div style={{
                backgroundColor: '#EDE9E3',
                borderRadius: '200px 200px 20px 20px',
                overflow: 'hidden',
                height: 'clamp(420px, 58vh, 620px)',
              }}>
                <img
                  src="/assets/about.png"
                  alt="Marlon Tuñón"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 10%',
                    display: 'block',
                    transform: 'scaleX(-1)',
                  }}
                />
              </div>

              {/* Badge en oliva — armoniza con la paleta */}
              <div style={{
                position: 'absolute',
                bottom: '24px',
                left: '24px',
                backgroundColor: '#4A5343',
                color: '#FBF9F6',
                padding: '12px 20px',
                borderRadius: '12px',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}>
                <div style={{ fontSize: '28px', fontWeight: 600, lineHeight: 1 }}>+10</div>
                <div style={{ fontSize: '11px', fontWeight: 400, opacity: 0.8, marginTop: '4px', letterSpacing: '0.06em' }}>
                  años explorando
                </div>
              </div>
            </div>

            {/* RIGHT: text */}
            <div
              ref={textRef}
              className="reveal about-text-col"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '56px' }}
            >
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.15em',
                color: '#C05C46',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}>
                ¿Quién soy?
              </p>

              <h2 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(34px, 4vw, 54px)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#1F2421',
                margin: '0 0 28px',
              }}>
                No vendo soluciones rápidas. Construyo sistemas que perduran.
              </h2>

              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '15px',
                fontWeight: 300,
                lineHeight: 1.8,
                color: '#1F2421',
                opacity: 0.72,
                marginBottom: '16px',
              }}>
                Soy una persona profundamente curiosa y apasionada por el potencial humano. Durante más de 10 años he explorado la educación, el movimiento funcional y los hábitos conscientes.
              </p>
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '15px',
                fontWeight: 300,
                lineHeight: 1.8,
                color: '#1F2421',
                opacity: 0.72,
              }}>
                Mi propósito no es darte soluciones rápidas, sino ayudarte a construir el sistema que te permita vivir con{' '}
                <strong style={{ fontWeight: 500, color: '#1F2421', opacity: 1 }}>claridad y propósito</strong>.
              </p>
            </div>

          </div>
        </div>

        <style>{`
          .about-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 72px;
            align-items: center;
          }
          @media (max-width: 900px) {
            .about-grid { grid-template-columns: 1fr; gap: 40px; }
            .about-text-col { padding-left: 0 !important; }
          }
        `}</style>
      </section>
    </>
  );
}
