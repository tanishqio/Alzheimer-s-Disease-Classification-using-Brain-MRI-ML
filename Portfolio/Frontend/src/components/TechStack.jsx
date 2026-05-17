import { useRef, useState, useEffect } from 'react';

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

const techStack = [
  {
    category: 'Machine Learning',
    color: '#8b5cf6',
    items: [
      { name: 'scikit-learn', desc: 'SVM, Random Forest, PCA, StandardScaler, RFE', icon: '🔬' },
      { name: 'XGBoost', desc: 'Gradient boosted trees with softmax multiclass loss', icon: '⚡' },
      { name: 'joblib', desc: 'Model serialization and parallel computing', icon: '💾' },
    ],
  },
  {
    category: 'MRI Processing',
    color: '#06b6d4',
    items: [
      { name: 'nibabel', desc: 'Loading and parsing 3D NIfTI MRI scan files', icon: '🧠' },
      { name: 'OpenCV', desc: 'Image resizing with bilinear interpolation (cv2.INTER_AREA)', icon: '📷' },
      { name: 'NumPy', desc: 'Volumetric array manipulation and feature extraction', icon: '🔢' },
      { name: 'SciPy', desc: 'Scientific computing and zoom-based interpolation', icon: '📐' },
    ],
  },
  {
    category: 'Data & Analysis',
    color: '#14b8a6',
    items: [
      { name: 'Pandas', desc: 'Subject metadata management and label organization', icon: '📊' },
      { name: 'Matplotlib', desc: 'Result visualization, slice plotting, metric curves', icon: '📈' },
      { name: 'ADNI Database', desc: 'Alzheimer\'s Disease Neuroimaging Initiative dataset', icon: '🏥' },
      { name: 'OASIS', desc: 'Open Access Series of Imaging Studies (2D slices)', icon: '🔍' },
    ],
  },
  {
    category: 'Backend & API',
    color: '#f59e0b',
    items: [
      { name: 'FastAPI', desc: 'Async Python REST API with automatic OpenAPI docs', icon: '🚀' },
      { name: 'Python 3.10+', desc: 'Core language with type hints and async/await', icon: '🐍' },
      { name: 'Uvicorn', desc: 'ASGI server for production FastAPI deployment', icon: '⚙️' },
    ],
  },
  {
    category: 'Frontend',
    color: '#ec4899',
    items: [
      { name: 'React 18', desc: 'Component-based UI with hooks and concurrent features', icon: '⚛️' },
      { name: 'Vite 6', desc: 'Ultra-fast HMR build tooling and module bundler', icon: '⚡' },
      { name: 'Tailwind CSS v4', desc: 'Utility-first CSS with the new Vite plugin', icon: '🎨' },
    ],
  },
  {
    category: 'Infrastructure',
    color: '#22c55e',
    items: [
      { name: 'Vercel', desc: 'Zero-config React frontend deployment with global CDN', icon: '▲' },
      { name: 'Render', desc: 'FastAPI backend hosting with autoscale and health checks', icon: '🌐' },
      { name: 'GitHub', desc: 'Version control, CI/CD triggers, and project documentation', icon: '🐙' },
    ],
  },
];

function TechCard({ item, color, index, inView }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? `${color}0a` : 'rgba(255,255,255,0.02)',
        border: `1px solid ${hover ? `${color}30` : 'rgba(255,255,255,0.06)'}`,
        borderRadius: '12px',
        padding: '16px',
        transition: 'all 0.25s ease',
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(12px)',
        transitionDelay: `${index * 0.05}s`,
        cursor: 'default',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
        <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
        <span style={{ fontWeight: '600', color: '#f1f5f9', fontSize: '0.9rem' }}>{item.name}</span>
      </div>
      <p style={{ fontSize: '0.78rem', color: '#475569', lineHeight: 1.5 }}>
        {item.desc}
      </p>
    </div>
  );
}

export default function TechStack() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef);

  return (
    <section
      id="stack"
      ref={sectionRef}
      style={{ padding: '120px 24px', maxWidth: '1200px', margin: '0 auto' }}
    >
      {/* Header */}
      <div style={{ marginBottom: '64px', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: 'all 0.7s ease' }}>
        <div className="section-label" style={{ marginBottom: '16px' }}>05 · Tech Stack</div>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: '800', color: '#f1f5f9', lineHeight: 1.2, marginBottom: '16px' }}>
          Built With<br />
          <span className="gradient-text">Production-Grade Tools</span>
        </h2>
        <p style={{ fontSize: '1.05rem', color: '#94a3b8', maxWidth: '560px', lineHeight: 1.7 }}>
          A carefully selected stack spanning neuroimaging, classical ML, REST APIs, and modern frontend tooling.
        </p>
      </div>

      {/* Stack grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        {techStack.map(({ category, color, items }, ci) => (
          <div key={category} style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: `all 0.6s ${ci * 0.1}s ease` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: color, boxShadow: `0 0 10px ${color}` }} />
              <span style={{ fontWeight: '700', color: '#f1f5f9', fontSize: '0.95rem' }}>{category}</span>
              <div style={{ flex: 1, height: '1px', background: `linear-gradient(90deg, ${color}30, transparent)` }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px' }}>
              {items.map((item, ii) => (
                <TechCard key={item.name} item={item} color={color} index={ii} inView={inView} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Architecture diagram */}
      <div style={{
        marginTop: '64px',
        background: 'var(--bg-card)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '20px',
        padding: '36px',
        opacity: inView ? 1 : 0,
        transition: 'all 0.7s 0.4s ease',
      }}>
        <div style={{ fontSize: '0.78rem', color: '#475569', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em', marginBottom: '24px' }}>
          SYSTEM ARCHITECTURE
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '0' }}>
          {[
            { label: 'React + Vite', sub: 'Vercel CDN', color: '#ec4899', icon: '⚛️' },
            { arrow: true, label: 'HTTPS POST /predict', sub: 'multipart/form-data' },
            { label: 'FastAPI', sub: 'Render · Uvicorn', color: '#f59e0b', icon: '🚀' },
            { arrow: true, label: 'joblib.load()', sub: 'model artifacts' },
            { label: 'SVM Model', sub: 'scikit-learn', color: '#8b5cf6', icon: '🔬' },
          ].map((item, i) =>
            item.arrow ? (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 8px' }}>
                <div style={{ fontSize: '0.68rem', color: '#475569', fontFamily: 'JetBrains Mono, monospace', marginBottom: '4px', whiteSpace: 'nowrap' }}>
                  {item.label}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2px', color: '#06b6d4' }}>
                  <div style={{ width: '40px', height: '1px', background: '#06b6d4' }} />
                  <span style={{ fontSize: '10px' }}>▶</span>
                </div>
                <div style={{ fontSize: '0.65rem', color: '#475569', fontFamily: 'JetBrains Mono, monospace', marginTop: '4px', whiteSpace: 'nowrap' }}>
                  {item.sub}
                </div>
              </div>
            ) : (
              <div key={i} style={{
                background: `${item.color}12`,
                border: `1px solid ${item.color}25`,
                borderRadius: '12px',
                padding: '16px 20px',
                textAlign: 'center',
                minWidth: '130px',
              }}>
                <div style={{ fontSize: '1.4rem', marginBottom: '6px' }}>{item.icon}</div>
                <div style={{ fontWeight: '700', color: '#f1f5f9', fontSize: '0.88rem' }}>{item.label}</div>
                <div style={{ fontSize: '0.72rem', color: item.color, fontFamily: 'JetBrains Mono, monospace', marginTop: '2px' }}>{item.sub}</div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
