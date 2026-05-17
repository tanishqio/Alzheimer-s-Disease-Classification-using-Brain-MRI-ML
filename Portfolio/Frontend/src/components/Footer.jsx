import { Heart, ExternalLink, Mail } from 'lucide-react';

function GithubIcon({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.06)',
      background: 'rgba(0,0,0,0.2)',
      padding: '60px 24px 40px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Top row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr',
          gap: '48px',
          marginBottom: '48px',
        }}>
          {/* Left: project info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '8px',
                background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontSize: '16px' }}>🧠</span>
              </div>
              <span style={{ fontWeight: '700', color: '#f1f5f9', fontSize: '0.95rem' }}>
                AD-MRI Classifier
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.7, maxWidth: '360px', marginBottom: '20px' }}>
              A machine learning pipeline for automated 3-class classification of Alzheimer's Disease, MCI, and Cognitively Normal subjects from structural 3D MRI brain scans.
            </p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {['ADNI Dataset', 'scikit-learn', 'FastAPI', 'React'].map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <div style={{ fontWeight: '600', color: '#f1f5f9', fontSize: '0.85rem', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Navigate
            </div>
            {[
              { label: 'Problem Statement', href: '#problem' },
              { label: 'Pipeline', href: '#pipeline' },
              { label: 'Results', href: '#results' },
              { label: 'How to Use', href: '#howto' },
              { label: 'Tech Stack', href: '#stack' },
              { label: 'Future Work', href: '#future' },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                }}
                style={{
                  display: 'block',
                  fontSize: '0.85rem',
                  color: '#475569',
                  textDecoration: 'none',
                  padding: '4px 0',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.target.style.color = '#06b6d4'}
                onMouseLeave={e => e.target.style.color = '#475569'}
              >
                {label}
              </a>
            ))}
          </div>

          {/* Resources */}
          <div>
            <div style={{ fontWeight: '600', color: '#f1f5f9', fontSize: '0.85rem', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Resources
            </div>
            {[
              { label: 'GitHub Repository', href: 'https://github.com/tanishqio/Alzheimer-s-Disease-Classification-using-Brain-MRI-ML', icon: GithubIcon },
              { label: 'ADNI Database', href: 'https://adni.loni.usc.edu', icon: ExternalLink },
              { label: 'OASIS Dataset', href: 'https://www.oasis-brains.org', icon: ExternalLink },
              { label: 'Contact via GitHub', href: 'https://github.com/tanishqio/Alzheimer-s-Disease-Classification-using-Brain-MRI-ML/issues', icon: Mail },
            ].map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.85rem',
                  color: '#475569',
                  textDecoration: 'none',
                  padding: '4px 0',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = '#06b6d4'; }}
                onMouseLeave={e => { e.currentTarget.style.color = '#475569'; }}
              >
                <Icon size={13} />
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Acknowledgement */}
        <div style={{
          background: 'rgba(6,182,212,0.04)',
          border: '1px solid rgba(6,182,212,0.1)',
          borderRadius: '12px',
          padding: '20px 24px',
          marginBottom: '32px',
          fontSize: '0.8rem',
          color: '#475569',
          lineHeight: 1.6,
        }}>
          <strong style={{ color: '#94a3b8' }}>Data Acknowledgement:</strong> Data used in preparation of this project were obtained from the Alzheimer's Disease Neuroimaging Initiative (ADNI) database (adni.loni.usc.edu). As such, the investigators within the ADNI contributed to the design and implementation of ADNI and/or provided data but did not participate in analysis or writing of this project. OASIS data provided by the Open Access Series of Imaging Studies project.
        </div>

        {/* Bottom row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          paddingTop: '24px',
          borderTop: '1px solid rgba(255,255,255,0.04)',
        }}>
          <span style={{ fontSize: '0.8rem', color: '#475569' }}>
            © {currentYear} Alzheimer's MRI Classification Project · MIT License
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#475569' }}>
            <span>Built with</span>
            <Heart size={13} color="#ef4444" fill="#ef4444" />
            <span>for neuroimaging research</span>
          </div>
          <a
            href="https://github.com/tanishqio/Alzheimer-s-Disease-Classification-using-Brain-MRI-ML"
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: '#94a3b8',
              textDecoration: 'none',
              fontSize: '0.8rem',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#06b6d4'}
            onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
          >
            <GithubIcon size={14} />
            View Source
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
