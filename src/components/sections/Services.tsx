import { Lightbulb, PersonStanding, Compass } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const pillars = [
  {
    Icon: Lightbulb,
    title: 'Aula Viva',
    category: 'Mente & Lógica',
    description:
      'Matemáticas aplicadas para aprender a pensar, resolver problemas y desarrollar pensamiento crítico y creatividad.',
    tags: ['Aceleración Matemática', 'Math Lab'],
    iconBg: '#ede9e4',
    iconColor: '#C05C46',
    delay: 'd1',
  },
  {
    Icon: PersonStanding,
    title: 'Entrena para la Vida',
    category: 'Cuerpo',
    description:
      'Movimiento funcional enfocado en fuerza, movilidad y longevidad. Entrenar para vivir mejor, no para competir.',
    tags: ['Fuerza', 'Movilidad', 'Longevidad'],
    iconBg: '#f0e9e7',
    iconColor: '#C05C46',
    delay: 'd2',
  },
  {
    Icon: Compass,
    title: 'Coaching Personal',
    category: 'Hábitos & Propósito',
    description:
      'Sesiones personalizadas para romper el estancamiento, diseñar tu organización y construir disciplina sostenible.',
    tags: ['Sesiones 1:1', 'Disciplina'],
    iconBg: '#ede9e4',
    iconColor: '#C05C46',
    delay: 'd3',
  },
];

export default function Services() {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const gridRef   = useScrollReveal<HTMLDivElement>();

  return (
    <>
      {/* Separator */}
      <div style={{ height: '1px', margin: '0 5%' }} />

      <section
        id="servicios"
        style={{ backgroundColor: '#0B0B0B', padding: '120px 0', color: '#F7F7F7' }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

          <div ref={headerRef} className="reveal" style={{ marginBottom: '64px' }}>
            {/* Decorative accent */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ width: '28px', height: '3px', backgroundColor: '#C05C46', borderRadius: '2px' }} />
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.14em',
                color: '#F6EDEB',
                textTransform: 'uppercase',
                margin: 0,
              }}>
                Los tres pilares
              </p>
            </div>

            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(38px, 5vw, 62px)',
              fontWeight: 400,
              lineHeight: 1.08,
              color: '#FFFFFF',
              margin: 0,
              maxWidth: '620px',
            }}>
              Mente, cuerpo y propósito como un solo sistema.
            </h2>
          </div>

          <div ref={gridRef} className="services-grid">
            {pillars.map(({ Icon, title, category, description, tags, iconBg, iconColor, delay }, idx) => (
              <div
                key={title}
                className={`reveal ${delay}`}
                style={{
                  backgroundColor: 'transparent',
                  borderRadius: '12px',
                  padding: '20px',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                  cursor: 'default',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '28px',
                  width: '100%',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                {/* Left: photo / image */}
                <div style={{
                  minWidth: 220,
                  height: 160,
                  borderRadius: 14,
                  overflow: 'hidden',
                  background: iconBg || '#111',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
                  flexShrink: 0,
                }}>
                  {title === 'Aula Viva' ? (
                    <img src="/assets/mates.webp" alt="Aula Viva" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  ) : (
                    <Icon size={48} color={iconColor} strokeWidth={1.6} />
                  )}
                </div>

                {/* Right: text + button */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '28px',
                    fontWeight: 500,
                    color: '#FFFFFF',
                    margin: '0 0 6px',
                  }}>{title}</h3>

                  <p style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    color: '#E6B8AE',
                    textTransform: 'uppercase',
                    margin: '0 0 12px',
                  }}>{category}</p>

                  <p style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: '15px',
                    fontWeight: 300,
                    lineHeight: 1.8,
                    color: '#DDE3DE',
                    margin: 0,
                    marginBottom: 16,
                  }}>{description}</p>

                  <div>
                    <a href="#contact" style={{
                      display: 'inline-block',
                      background: '#C05C46',
                      color: '#fff',
                      padding: '10px 18px',
                      borderRadius: 10,
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 700,
                      textDecoration: 'none',
                    }}>Conoce más</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          .services-grid {
            display: flex;
            flex-direction: column;
            gap: 36px;
            align-items: center;
          }
          @media (min-width: 1000px) {
            .services-grid { max-width: 900px; margin: 0 auto; }
          }
          @media (max-width: 760px) {
            .services-grid .reveal {
              flex-direction: column !important;
              align-items: center !important;
              text-align: center;
            }
            .services-grid .reveal img {
              width: 100% !important;
              height: auto !important;
            }
          }
        `}</style>
      </section>
    </>
  );
}
