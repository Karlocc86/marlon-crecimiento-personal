import { Lightbulb, PersonStanding, Compass } from 'lucide-react';

const pillars = [
  {
    Icon: Lightbulb,
    title: 'Aula Viva',
    category: 'Mente & Lógica',
    description:
      'Matemáticas aplicadas para aprender a pensar, resolver problemas y desarrollar pensamiento crítico y creatividad.',
    tags: ['Aceleración Matemática', 'Math Lab'],
    iconBg: '#f0ece8',
    iconColor: '#C05C46',
  },
  {
    Icon: PersonStanding,
    title: 'Entrena para la Vida',
    category: 'Cuerpo',
    description:
      'Movimiento funcional enfocado en fuerza, movilidad y longevidad. Entrenar para vivir mejor, no para competir.',
    tags: ['Fuerza', 'Movilidad', 'Longevidad'],
    iconBg: '#f5ecea',
    iconColor: '#C05C46',
  },
  {
    Icon: Compass,
    title: 'Coaching Personal',
    category: 'Hábitos & Propósito',
    description:
      'Sesiones personalizadas para romper el estancamiento, diseñar tu organización y construir disciplina sostenible.',
    tags: ['Sesiones 1:1', 'Disciplina'],
    iconBg: '#f0ece8',
    iconColor: '#C05C46',
  },
];

export default function Services() {
  return (
    <section
      id="servicios"
      style={{
        backgroundColor: '#FBF9F6',
        padding: '120px 0',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
        }}
      >
        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.15em',
            color: '#C05C46',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}
        >
          Los tres pilares
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(40px, 5vw, 64px)',
            fontWeight: 400,
            lineHeight: 1.08,
            color: '#1F2421',
            margin: '0 0 64px',
            maxWidth: '640px',
          }}
        >
          Mente, cuerpo y propósito como un solo sistema.
        </h2>

        <div className="services-grid">
          {pillars.map(({ Icon, title, category, description, tags, iconBg, iconColor }) => (
            <div
              key={title}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
                padding: '36px 32px',
                boxShadow: '0 2px 16px rgba(31,36,33,0.06)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(31,36,33,0.10)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 16px rgba(31,36,33,0.06)';
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  backgroundColor: iconBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px',
                }}
              >
                <Icon size={22} color={iconColor} strokeWidth={1.5} />
              </div>

              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '28px',
                  fontWeight: 500,
                  color: '#1F2421',
                  margin: '0 0 6px',
                }}
              >
                {title}
              </h3>

              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  color: '#C05C46',
                  textTransform: 'uppercase',
                  margin: '0 0 16px',
                }}
              >
                {category}
              </p>

              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '14px',
                  fontWeight: 300,
                  lineHeight: 1.75,
                  color: '#1F2421',
                  opacity: 0.75,
                  margin: '0 0 24px',
                }}
              >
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
                      border: '1px solid rgba(31,36,33,0.2)',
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
        @media (max-width: 900px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (min-width: 600px) and (max-width: 900px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
