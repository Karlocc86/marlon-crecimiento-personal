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
      {/* Sutil hairline entre About y Services */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(31,36,33,0.08), transparent)',
        margin: '0 5%',
      }} />

      <section
        id="servicios"
        style={{ backgroundColor: '#F3F0EB', padding: '120px 0' }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

          <div ref={headerRef} className="reveal" style={{ marginBottom: '64px' }}>
            {/* Decorative accent */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ width: '28px', height: '1.5px', backgroundColor: '#C05C46' }} />
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.16em',
                color: '#C05C46',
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
              color: '#1F2421',
              margin: 0,
              maxWidth: '620px',
            }}>
              Mente, cuerpo y propósito como un solo sistema.
            </h2>
          </div>

          <div ref={gridRef} className="services-grid">
            {pillars.map(({ Icon, title, category, description, tags, iconBg, iconColor, delay }) => (
              <div
                key={title}
                className={`reveal ${delay}`}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '40px 34px',
                  boxShadow: '0 2px 16px rgba(31,36,33,0.05)',
                  transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(31,36,33,0.10)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 16px rgba(31,36,33,0.05)';
                }}
              >
                {/* Icon with independent hover scale */}
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '14px',
                    backgroundColor: iconBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '28px',
                    transition: 'transform 0.3s cubic-bezier(0.22,1,0.36,1)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.12)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                >
                  <Icon size={22} color={iconColor} strokeWidth={1.5} />
                </div>

                <h3 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '28px',
                  fontWeight: 500,
                  color: '#1F2421',
                  margin: '0 0 6px',
                }}>
                  {title}
                </h3>

                <p style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  color: '#C05C46',
                  textTransform: 'uppercase',
                  margin: '0 0 18px',
                }}>
                  {category}
                </p>

                <p style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '14px',
                  fontWeight: 300,
                  lineHeight: 1.8,
                  color: '#1F2421',
                  opacity: 0.72,
                  margin: '0 0 28px',
                }}>
                  {description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: '12px',
                        fontWeight: 400,
                        color: '#1F2421',
                        border: '1px solid rgba(31,36,33,0.18)',
                        borderRadius: '100px',
                        padding: '4px 14px',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          .services-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 24px;
          }
          @media (max-width: 960px) {
            .services-grid { grid-template-columns: repeat(2, 1fr); }
          }
          @media (max-width: 600px) {
            .services-grid { grid-template-columns: 1fr; }
          }
        `}</style>
      </section>
    </>
  );
}
