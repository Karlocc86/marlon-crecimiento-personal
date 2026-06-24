import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/5215544562179';
const INSTAGRAM_URL = 'https://www.instagram.com/marlon_tunon/';

function InstagramIconSmall() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 5);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const textColor   = scrolled ? '#1F2421' : '#FFFFFF';
  const linkOpacity = scrolled ? '0.72'    : '0.80';

  const links = [
    { label: 'Sobre mí',  href: '#sobre-mi'  },
    { label: 'Servicios', href: '#servicios'  },
    { label: 'Comunidad', href: '#comunidad'  },
  ];

  return (
    <header
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        backgroundColor: scrolled
          ? 'rgba(251,249,246,0.95)'
          : 'rgba(251,249,246,0)',
        backdropFilter:       scrolled ? 'blur(12px)' : 'blur(0px)',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'blur(0px)',
        borderBottom: scrolled
          ? '1px solid rgba(31,36,33,0.08)'
          : '1px solid rgba(31,36,33,0)',
        transition: [
          'background-color 0.55s ease',
          'backdrop-filter 0.55s ease',
          '-webkit-backdrop-filter 0.55s ease',
          'border-color 0.55s ease',
        ].join(', '),
      }}
    >
      <nav
        style={{
          maxWidth: '1200px', margin: '0 auto', padding: '0 8px',
          height: '68px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '20px', fontWeight: 500,
            color: textColor, textDecoration: 'none',
            letterSpacing: '0.02em',
            transition: 'color 0.55s ease',
          }}
        >
          Marlon Tuñón
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="nav-desktop">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '14px', fontWeight: 400,
                color: textColor, textDecoration: 'none',
                opacity: linkOpacity,
                transition: 'color 0.55s ease, opacity 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = linkOpacity)}
            >
              {l.label}
            </a>
          ))}

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              width: '40px', height: '40px', borderRadius: '10px',
              border: '1px solid rgba(31,36,33,0.08)', color: textColor, textDecoration: 'none',
              transition: 'transform 0.15s ease, background-color 0.15s ease'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <InstagramIconSmall />
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px', fontWeight: 500,
              color: '#FFFFFF',
              backgroundColor: scrolled ? '#C05C46' : 'transparent',
              border: scrolled ? '1.5px solid transparent' : '1.5px solid rgba(255,255,255,0.55)',
              padding: '8px 20px', borderRadius: '100px',
              textDecoration: 'none',
              transition: 'background-color 0.55s ease, border-color 0.55s ease, transform 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#a84d3a';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = scrolled ? '#C05C46' : 'transparent';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="nav-mobile"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: textColor, padding: '4px',
            transition: 'color 0.55s ease',
          }}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="nav-mobile" style={{
          backgroundColor: '#FBF9F6',
          borderTop: '1px solid rgba(31,36,33,0.07)',
          padding: '16px 24px 24px',
          display: 'flex', flexDirection: 'column', gap: '20px',
        }}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '16px', color: '#1F2421', textDecoration: 'none' }}
            >
              {l.label}
            </a>
          ))}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#1F2421', textDecoration: 'none' }}
          >
            <InstagramIconSmall /> Instagram
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '14px', fontWeight: 500,
              color: '#FBF9F6', backgroundColor: '#C05C46',
              padding: '12px 20px', borderRadius: '100px',
              textDecoration: 'none', textAlign: 'center',
            }}
          >
            WhatsApp
          </a>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) { .nav-mobile  { display: none !important; } }
        @media (max-width: 767px) { .nav-desktop { display: none !important; } }
        .nav-link::after { background: ${scrolled ? '#C05C46' : 'rgba(255,255,255,0.7)'}; }
      `}</style>
    </header>
  );
}
