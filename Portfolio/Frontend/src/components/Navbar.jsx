import { useState, useEffect } from 'react';
import { Brain, ExternalLink, Menu, X } from 'lucide-react';

function GithubIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
    </svg>
  );
}

const navLinks = [
  { href: '#problem', label: 'Problem' },
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#results', label: 'Results' },
  { href: '#howto', label: 'How to Use' },
  { href: '#stack', label: 'Tech Stack' },
  { href: '#future', label: 'Future Work' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map(l => l.href.replace('#', ''));
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          current = id;
        }
      }
      setActive(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}
          >
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 16px rgba(6,182,212,0.4)'
            }}>
              <Brain size={20} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#f1f5f9', lineHeight: 1.1 }}>
                AD-MRI Classifier
              </div>
              <div style={{ fontSize: '0.68rem', color: '#06b6d4', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.05em' }}>
                ML Research Project
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
                  fontSize: '0.88rem',
                  fontWeight: '500',
                  color: active === href.replace('#', '') ? '#06b6d4' : '#94a3b8',
                  background: active === href.replace('#', '') ? 'rgba(6,182,212,0.08)' : 'transparent',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => { e.target.style.color = '#06b6d4'; e.target.style.background = 'rgba(6,182,212,0.06)'; }}
                onMouseLeave={e => {
                  if (active !== href.replace('#', '')) {
                    e.target.style.color = '#94a3b8';
                    e.target.style.background = 'transparent';
                  }
                }}
              >
                {label}
              </a>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <a
              href="https://github.com/tanishqio/Alzheimer-s-Disease-Classification-using-Brain-MRI-ML"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
              style={{ padding: '8px 18px', fontSize: '0.85rem' }}
            >
              <GithubIcon size={15} />
              GitHub
            </a>
            <a
              href="#demo"
              onClick={(e) => { e.preventDefault(); handleNavClick('#howto'); }}
              className="btn-primary"
              style={{ padding: '8px 18px', fontSize: '0.85rem' }}
            >
              <ExternalLink size={15} />
              How to Use
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: 'none', background: 'transparent', border: 'none',
              color: '#94a3b8', cursor: 'pointer', padding: '8px'
            }}
            className="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingBottom: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}>
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                style={{
                  padding: '12px 16px',
                  color: '#94a3b8',
                  textDecoration: 'none',
                  fontSize: '0.95rem',
                  borderRadius: '8px',
                  transition: 'all 0.2s'
                }}
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
