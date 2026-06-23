import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/5554456 2179';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Comunidad', href: '#comunidad' },
  ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: scrolled ? 'rgba(251,249,246,0.92)' : '#FBF9F6',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(31,36,33,0.08)' : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}
    >
      <nav
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <a
          href="#"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '20px',
            fontWeight: 500,
            color: '#1F2421',
            textDecoration: 'none',
            letterSpacing: '0.02em',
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
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '14px',
                fontWeight: 400,
                color: '#1F2421',
                textDecoration: 'none',
                opacity: 0.75,
                transition: 'opacity 0.3s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.75')}
            >
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px',
              fontWeight: 500,
              color: '#FBF9F6',
              backgroundColor: '#C05C46',
              padding: '8px 20px',
              borderRadius: '100px',
              textDecoration: 'none',
              transition: 'background-color 0.3s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#a84d3a')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#C05C46')}
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="nav-mobile"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#1F2421',
            padding: '4px',
          }}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          className="nav-mobile"
          style={{
            backgroundColor: '#FBF9F6',
            borderTop: '1px solid rgba(31,36,33,0.08)',
            padding: '16px 24px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '16px',
                color: '#1F2421',
                textDecoration: 'none',
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '14px',
              fontWeight: 500,
              color: '#FBF9F6',
              backgroundColor: '#C05C46',
              padding: '12px 20px',
              borderRadius: '100px',
              textDecoration: 'none',
              textAlign: 'center',
            }}
          >
            WhatsApp
          </a>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .nav-mobile { display: none !important; }
        }
        @media (max-width: 767px) {
          .nav-desktop { display: none !important; }
        }
      `}</style>
    </header>
  );
}
