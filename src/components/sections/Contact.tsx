const WHATSAPP_URL = 'https://wa.me/5554456 2179';

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function SpotifyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 14.5c2.5-1 5.5-.5 7.5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7.5 11.5c3-1.5 6.5-.5 9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7 8.5c3.5-1.5 7.5-.5 10.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 10v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 17v-4c0-1.5 1-2 2-2s2 .5 2 2v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="7" cy="7.5" r="1" fill="currentColor" />
      <path d="M12 10v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 9.5C8.5 9.5 9 11 10.5 12.5S13.5 14.5 13.5 14.5l1.5-1.5s.5-.5 1 0l1.5 1.5c.5.5 0 1 0 1S16 17 14.5 16.5C13 16 9 13 8 9.5 7.5 8 9 7 9 7l1.5 1.5c.5.5 0 1 0 1L8.5 9.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Contact() {
  const socials = [
    { Icon: InstagramIcon, href: '#', label: 'Instagram' },
    { Icon: SpotifyIcon, href: '#', label: 'Spotify' },
    { Icon: LinkedinIcon, href: '#', label: 'LinkedIn' },
  ];

  return (
    <section
      id="contacto"
      style={{
        backgroundColor: '#FBF9F6',
        padding: '120px 24px',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>
        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.15em',
            color: '#C05C46',
            textTransform: 'uppercase',
            marginBottom: '20px',
          }}
        >
          Trabajemos juntos
        </p>

        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(40px, 6vw, 72px)',
            fontWeight: 400,
            lineHeight: 1.05,
            color: '#1F2421',
            margin: '0 0 20px',
          }}
        >
          ¿Quieres trabajar conmigo?
        </h2>

        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '15px',
            fontWeight: 300,
            lineHeight: 1.7,
            color: '#1F2421',
            opacity: 0.65,
            marginBottom: '44px',
          }}
        >
          Me encantará conocer tu historia y explorar cómo puedo ayudarte.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '15px',
            fontWeight: 500,
            color: '#FBF9F6',
            backgroundColor: '#C05C46',
            padding: '16px 36px',
            borderRadius: '100px',
            textDecoration: 'none',
            transition: 'background-color 0.3s, box-shadow 0.3s',
            marginBottom: '48px',
            boxShadow: '0 4px 20px rgba(192,92,70,0.3)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#a84d3a';
            e.currentTarget.style.boxShadow = '0 8px 28px rgba(192,92,70,0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#C05C46';
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(192,92,70,0.3)';
          }}
        >
          <WhatsAppIcon />
          Escríbeme por WhatsApp: 55 4456 2179
        </a>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
          {socials.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '1.5px solid rgba(31,36,33,0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#1F2421',
                textDecoration: 'none',
                transition: 'border-color 0.3s, background-color 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#1F2421';
                e.currentTarget.style.backgroundColor = 'rgba(31,36,33,0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(31,36,33,0.18)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
