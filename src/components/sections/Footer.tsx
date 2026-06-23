export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: '#FBF9F6',
        borderTop: '1px solid rgba(31,36,33,0.08)',
        padding: '28px 24px',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '13px',
            fontWeight: 300,
            color: '#1F2421',
            opacity: 0.5,
            margin: 0,
          }}
        >
          © 2026 Marlon Tuñón. Desarrollado con intención. Todos Santos, BCS.
        </p>

        <div style={{ display: 'flex', gap: '24px' }}>
          {['Aviso de Privacidad', 'Términos'].map((label) => (
            <a
              key={label}
              href="#"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '13px',
                fontWeight: 300,
                color: '#1F2421',
                opacity: 0.5,
                textDecoration: 'none',
                transition: 'opacity 0.3s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.5')}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
