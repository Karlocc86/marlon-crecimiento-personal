import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/5554456 2179';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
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
        backgroundColor: scrolled ? 'rgba(251,249,246,0.94)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(31,36,33,0.08)' : '1px solid transparent',
        transition: 'background-color 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease',
      }}
    >
      <nav
        style={{
          maxWidth: '1200px', margin: '0 auto', padding: '0 24px',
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
            transition: 'color 0.4s ease',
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
                transition: 'color 0.4s ease, opacity 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = linkOpacity)}
            >
              {l.label}
            </a>
          ))}

          {/* WhatsApp CTA — outline style when transparent, filled when scrolled */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px', fontWeight: 500,
              color: scrolled ? '#FBF9F6' : '#FFFFFF',
              backgroundColor: scrolled ? '#C05C46' : 'transparent',
              border: scrolled ? 'none' : '1.5px solid rgba(255,255,255,0.55)',
              padding: '8px 20px', borderRadius: '100px',
              textDecoration: 'none',
              transition: 'all 0.4s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#a84d3a';
              e.currentTarget.style.borderColor = 'transparent';
              e.currentTarget.style.color = '#FBF9F6';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = scrolled ? '#C05C46' : 'transparent';
              e.currentTarget.style.borderColor = scrolled ? 'transparent' : 'rgba(255,255,255,0.55)';
              e.currentTarget.style.color = '#FFFFFF';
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
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: textColor, padding: '4px', transition: 'color 0.4s ease' }}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile dropdown — always opaque */}
      {open && (
        <div
          className="nav-mobile"
          style={{
            backgroundColor: '#FBF9F6',
            borderTop: '1px solid rgba(31,36,33,0.07)',
            padding: '16px 24px 24px',
            display: 'flex', flexDirection: 'column', gap: '20px',
          }}
        >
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
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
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
