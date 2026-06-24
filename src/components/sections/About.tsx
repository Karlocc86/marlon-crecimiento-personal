import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function About() {
  const photoRef = useScrollReveal<HTMLDivElement>();
  const textRef  = useScrollReveal<HTMLDivElement>();

  return (
    <>
      <div style={{
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(192,92,70,0.22), transparent)',
        margin: '0 8%',
      }} />

      <section id="sobre-mi" style={{ background: 'linear-gradient(180deg, #FBF9F6 0%, #F6F2EE 100%)', padding: '140px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="about-grid">

            {/* LEFT: figure — pushed to the left edge */}
            <div ref={photoRef} className="reveal-scale" style={{ position: 'relative', display: 'flex', justifyContent: 'flex-start' }}>
              {/* Contenedor que mantiene la foto en su lugar y añade un frame desplazable */}
              <div style={{
                width: '100%',
                maxWidth: '400px',
                display: 'block',
                position: 'relative',
                borderRadius: '22px',
                overflow: 'visible',
                flexShrink: 0,
              }}>
                {/* Imagen (sin moverse) */}
                <img
                  src="/assets/about.png"
                  alt="Marlon Tuñón"
                  style={{
                    width: '100%',
                    maxWidth: '400px',
                    height: 'auto',
                    display: 'block',
                    transform: 'scaleX(-1) translateX(36px)',
                    position: 'relative',
                    zIndex: 5,
                    borderRadius: '22px',
                    overflow: 'visible',
                  }}
                />

                {/* Frame dibujado como elemento absoluto y desplazado hacia la izquierda */}
                <div style={{
                  position: 'absolute',
                  top: '40px',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  borderRadius: '22px',
                  boxSizing: 'border-box',
                  border: '2.5px solid #1F2421',
                  transform: 'translateX(-20px)',
                  zIndex: 2,
                  pointerEvents: 'none',
                }} />
              </div>
              {/* Badge oliva */}
              <div style={{
                position: 'absolute',
                bottom: '20px',
                right: '0',
                backgroundColor: '#4A5343',
                color: '#FBF9F6',
                padding: '10px 18px',
                borderRadius: '10px',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}>
                <div style={{ fontSize: '26px', fontWeight: 600, lineHeight: 1 }}>+10</div>
                <div style={{ fontSize: '10px', fontWeight: 400, opacity: 0.78, marginTop: '4px', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
                  años explorando
                </div>
              </div>
            </div>

            {/* RIGHT: text con jerarquía tipográfica mejorada */}
            <div
              ref={textRef}
              className="reveal about-text-col"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '48px' }}
            >
              {/* Eyebrow */}
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.18em',
                color: '#C05C46',
                textTransform: 'uppercase',
                marginBottom: '20px',
              }}>
                ¿Quién soy?
              </p>

              {/* Heading en dos tiempos — statement ligero + punchline fuerte */}
              <div style={{ marginBottom: '36px' }}>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(26px, 3vw, 40px)',
                  fontWeight: 300,
                  fontStyle: 'italic',
                  lineHeight: 1.2,
                  color: 'rgba(31,36,33,0.46)',
                  margin: '0 0 10px',
                }}>
                  No vendo soluciones rápidas.
                </p>
                <h2 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(46px, 5.6vw, 76px)',
                  fontWeight: 600,
                  lineHeight: 1.02,
                  color: '#0B0C0B',
                  margin: 0,
                  letterSpacing: '-0.02em',
                  textShadow: '0 1px 0 rgba(0,0,0,0.03)'
                }}>
                  Construyo sistemas que perduran.
                </h2>
              </div>

              {/* Divider */}
              <div style={{ width: '36px', height: '2px', backgroundColor: '#C05C46', marginBottom: '36px', opacity: 0.9, boxShadow: '0 1px 0 rgba(192,92,70,0.08)' }} />

              {/* Lead paragraph */}
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: 1.75,
                color: '#222222',
                opacity: 0.95,
                marginBottom: '18px',
              }}>
                Soy una persona profundamente curiosa y apasionada por el potencial humano. Durante más de 10 años he explorado la educación, el movimiento funcional y los hábitos conscientes.
              </p>

              {/* Body */}
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '16px',
                fontWeight: 300,
                lineHeight: 1.85,
                color: '#1F2421',
                opacity: 0.78,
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
            gap: 64px;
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
