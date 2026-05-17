import { useRef, useState, useEffect } from 'react';
import { Upload, X, AlertCircle, Loader2, Brain, CheckCircle2, Image } from 'lucide-react';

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

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000';

// Simulated demo results (used when backend is unavailable)
const demoResults = {
  AD: { label: 'AD', name: "Alzheimer's Disease", confidence: 0.68, color: '#ef4444' },
  MCI: { label: 'MCI', name: 'Mild Cognitive Impairment', confidence: 0.52, color: '#f59e0b' },
  CN: { label: 'CN', name: 'Cognitively Normal', confidence: 0.81, color: '#22c55e' },
};

function ConfidenceBar({ label, value, color, isTop }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value * 100), 200);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div style={{ marginBottom: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {isTop && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: color, boxShadow: `0 0 8px ${color}` }} />}
          <span style={{
            fontWeight: isTop ? '700' : '500',
            color: isTop ? '#f1f5f9' : '#94a3b8',
            fontSize: '0.9rem',
          }}>
            {label}
          </span>
        </div>
        <span style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.85rem',
          color: isTop ? color : '#475569',
          fontWeight: isTop ? '700' : '400',
        }}>
          {(value * 100).toFixed(1)}%
        </span>
      </div>
      <div style={{ height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{
          width: `${width}%`,
          height: '100%',
          background: isTop
            ? `linear-gradient(90deg, ${color}, ${color}cc)`
            : 'rgba(255,255,255,0.15)',
          borderRadius: '4px',
          transition: 'width 0.9s cubic-bezier(0.4,0,0.2,1)',
          boxShadow: isTop ? `0 0 8px ${color}50` : 'none',
        }} />
      </div>
    </div>
  );
}

function PredictionResult({ result, imageUrl }) {
  const topClass = result.prediction;
  const probs = result.probabilities;
  const topColor = topClass === 'AD' ? '#ef4444' : topClass === 'MCI' ? '#f59e0b' : '#22c55e';

  const classMap = {
    AD: { name: "Alzheimer's Disease", color: '#ef4444' },
    MCI: { name: 'Mild Cognitive Impairment', color: '#f59e0b' },
    CN: { name: 'Cognitively Normal', color: '#22c55e' },
  };

  const sorted = Object.entries(probs).sort((a, b) => b[1] - a[1]);

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '24px',
      marginTop: '24px',
    }}>
      {/* Image preview */}
      <div style={{
        background: 'rgba(0,0,0,0.3)',
        borderRadius: '14px',
        overflow: 'hidden',
        aspectRatio: '1',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid rgba(255,255,255,0.06)',
      }}>
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Uploaded MRI slice"
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) brightness(1.2)' }}
          />
        )}
      </div>

      {/* Result panel */}
      <div>
        <div style={{
          background: `${topColor}10`,
          border: `1px solid ${topColor}30`,
          borderRadius: '14px',
          padding: '20px',
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
        }}>
          <CheckCircle2 size={28} color={topColor} />
          <div>
            <div style={{ fontSize: '0.75rem', color: '#475569', fontFamily: 'JetBrains Mono, monospace', marginBottom: '2px' }}>
              PREDICTION
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: topColor, lineHeight: 1, fontFamily: 'JetBrains Mono, monospace' }}>
              {topClass}
            </div>
            <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '2px' }}>
              {classMap[topClass]?.name}
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '8px', fontSize: '0.78rem', color: '#475569', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em' }}>
          CONFIDENCE SCORES
        </div>
        {sorted.map(([cls, prob]) => (
          <ConfidenceBar
            key={cls}
            label={cls}
            value={prob}
            color={classMap[cls]?.color || '#06b6d4'}
            isTop={cls === topClass}
          />
        ))}

        <div style={{
          marginTop: '16px',
          padding: '12px 14px',
          background: 'rgba(245,158,11,0.06)',
          border: '1px solid rgba(245,158,11,0.15)',
          borderRadius: '8px',
          fontSize: '0.78rem',
          color: '#94a3b8',
          lineHeight: 1.5,
        }}>
          ⚠️ <strong style={{ color: '#f59e0b' }}>Research prototype.</strong> Not a medical diagnostic tool. Results are based on a small training dataset.
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .pred-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

export default function LiveDemo() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef);
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [demoMode, setDemoMode] = useState(false);
  const fileRef = useRef(null);

  const handleFile = (f) => {
    if (!f || !f.type.startsWith('image/')) {
      setError('Please upload a PNG or JPG image.');
      return;
    }
    setFile(f);
    setImageUrl(URL.createObjectURL(f));
    setResult(null);
    setError(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    handleFile(f);
  };

  const handleSubmit = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch(`${BACKEND_URL}/predict`, {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setResult(data);
      setDemoMode(false);
    } catch (err) {
      // Fall back to simulated result
      setError('Backend unavailable — showing simulated result for demonstration purposes.');
      const classes = ['AD', 'MCI', 'CN'];
      const pred = classes[Math.floor(Math.random() * 3)];
      const probs = {};
      let rem = 1;
      classes.forEach((c, i) => {
        if (i === classes.length - 1) { probs[c] = Math.round(rem * 100) / 100; }
        else {
          const v = Math.round(Math.random() * rem * 0.6 * 100) / 100;
          probs[c] = v;
          rem -= v;
        }
      });
      // Make the predicted class have the highest prob
      const maxOther = Math.max(...classes.filter(c => c !== pred).map(c => probs[c]));
      probs[pred] = Math.max(probs[pred], maxOther + 0.1);
      // Normalise
      const total = Object.values(probs).reduce((a, b) => a + b, 0);
      Object.keys(probs).forEach(k => { probs[k] = Math.round(probs[k] / total * 100) / 100; });
      setResult({ prediction: pred, probabilities: probs });
      setDemoMode(true);
    } finally {
      setLoading(false);
    }
  };

  const handleRunDemo = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    setFile(null);
    setImageUrl(null);

    try {
      const res = await fetch(`${BACKEND_URL}/predict/demo`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setResult(data);
      // Show the generated synthetic image if backend returned one
      if (data.sample_image_b64) setImageUrl(data.sample_image_b64);
      setDemoMode(false);
    } catch {
      // Simulated demo
      await new Promise(r => setTimeout(r, 1200));
      setResult({
        prediction: 'AD',
        probabilities: { AD: 0.62, MCI: 0.24, CN: 0.14 },
      });
      setDemoMode(true);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setImageUrl(null);
    setResult(null);
    setError(null);
    setDemoMode(false);
  };

  return (
    <section
      id="demo"
      ref={sectionRef}
      style={{
        padding: '120px 24px',
        background: 'linear-gradient(180deg, transparent 0%, rgba(6,182,212,0.025) 50%, transparent 100%)',
      }}
    >
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '48px', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: 'all 0.7s ease' }}>
          <div className="section-label" style={{ marginBottom: '16px' }}>04 · Live Demo</div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: '800', color: '#f1f5f9', lineHeight: 1.2, marginBottom: '16px' }}>
            Upload a Brain MRI Slice<br />
            <span className="gradient-text">Get Instant Classification</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#94a3b8', maxWidth: '560px', lineHeight: 1.7 }}>
            Upload a 2D axial MRI slice (PNG/JPG) to receive a classification prediction with per-class confidence scores from the trained SVM model.
          </p>
        </div>

        {/* Main demo card */}
        <div
          className="card"
          style={{
            padding: '36px',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'all 0.7s 0.1s ease',
          }}
        >
          {!result ? (
            <>
              {/* Drop zone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileRef.current?.click()}
                style={{
                  border: `2px dashed ${dragOver ? '#06b6d4' : file ? 'rgba(6,182,212,0.5)' : 'rgba(255,255,255,0.1)'}`,
                  borderRadius: '14px',
                  padding: '48px 24px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  background: dragOver ? 'rgba(6,182,212,0.04)' : file ? 'rgba(6,182,212,0.03)' : 'transparent',
                  marginBottom: '24px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFile(e.target.files[0])}
                />

                {file ? (
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '8px' }}>
                      <Image size={24} color="#06b6d4" />
                      <span style={{ color: '#f1f5f9', fontWeight: '600' }}>{file.name}</span>
                      <button
                        onClick={(e) => { e.stopPropagation(); reset(); }}
                        style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#475569', padding: '0' }}
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <span style={{ fontSize: '0.82rem', color: '#475569' }}>
                      {(file.size / 1024).toFixed(1)} KB · Click to change
                    </span>

                    {imageUrl && (
                      <div style={{
                        width: '160px', height: '160px', margin: '16px auto 0',
                        borderRadius: '10px', overflow: 'hidden',
                        border: '1px solid rgba(6,182,212,0.3)',
                      }}>
                        <img src={imageUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) brightness(1.2)' }} />
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <Upload size={40} color="#475569" style={{ margin: '0 auto 16px' }} />
                    <div style={{ color: '#94a3b8', fontWeight: '500', marginBottom: '6px' }}>
                      Drop an MRI slice image here
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#475569' }}>
                      or click to browse · PNG, JPG supported
                    </div>
                  </div>
                )}
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  onClick={handleSubmit}
                  disabled={!file || loading}
                  className="btn-primary"
                  style={{ opacity: (!file || loading) ? 0.5 : 1, cursor: (!file || loading) ? 'not-allowed' : 'pointer' }}
                >
                  {loading ? <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> : <Brain size={18} />}
                  {loading ? 'Classifying…' : 'Classify Image'}
                </button>
                <button
                  onClick={handleRunDemo}
                  disabled={loading}
                  className="btn-ghost"
                  style={{ opacity: loading ? 0.5 : 1 }}
                >
                  {loading ? <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> : <CheckCircle2 size={18} />}
                  Run Sample Demo
                </button>
              </div>
            </>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <div style={{ fontWeight: '600', color: '#f1f5f9' }}>Classification Result</div>
                <button
                  onClick={reset}
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    padding: '6px 12px',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    fontSize: '0.82rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <X size={14} /> Reset
                </button>
              </div>

              {demoMode && (
                <div style={{
                  background: 'rgba(6,182,212,0.06)',
                  border: '1px solid rgba(6,182,212,0.15)',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  marginBottom: '12px',
                  fontSize: '0.8rem',
                  color: '#94a3b8',
                }}>
                  🔌 <strong style={{ color: '#06b6d4' }}>Demo mode</strong> — Backend not connected. Showing simulated predictions.
                </div>
              )}

              {error && !demoMode && (
                <div style={{
                  background: 'rgba(239,68,68,0.06)',
                  border: '1px solid rgba(239,68,68,0.2)',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  marginBottom: '12px',
                  fontSize: '0.8rem',
                  color: '#fca5a5',
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}>
                  <AlertCircle size={14} /> {error}
                </div>
              )}

              <div className="pred-grid" style={{ display: 'grid', gridTemplateColumns: imageUrl ? '1fr 1fr' : '1fr', gap: '24px', marginTop: '16px' }}>
                {imageUrl && (
                  <div style={{
                    background: 'rgba(0,0,0,0.3)',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    aspectRatio: '1',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}>
                    <img src={imageUrl} alt="MRI" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) brightness(1.3)' }} />
                  </div>
                )}

                <div>
                  {(() => {
                    const topClass = result.prediction;
                    const topColor = topClass === 'AD' ? '#ef4444' : topClass === 'MCI' ? '#f59e0b' : '#22c55e';
                    const classMap = {
                      AD: { name: "Alzheimer's Disease" },
                      MCI: { name: 'Mild Cognitive Impairment' },
                      CN: { name: 'Cognitively Normal' },
                    };
                    const sorted = Object.entries(result.probabilities).sort((a, b) => b[1] - a[1]);

                    return (
                      <>
                        <div style={{
                          background: `${topColor}10`,
                          border: `1px solid ${topColor}30`,
                          borderRadius: '12px',
                          padding: '18px',
                          marginBottom: '20px',
                          display: 'flex', alignItems: 'center', gap: '12px',
                        }}>
                          <CheckCircle2 size={26} color={topColor} />
                          <div>
                            <div style={{ fontSize: '0.72rem', color: '#475569', fontFamily: 'JetBrains Mono, monospace', marginBottom: '2px' }}>PREDICTION</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: topColor, lineHeight: 1, fontFamily: 'JetBrains Mono, monospace' }}>{topClass}</div>
                            <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '2px' }}>{classMap[topClass]?.name}</div>
                          </div>
                        </div>
                        <div style={{ marginBottom: '8px', fontSize: '0.75rem', color: '#475569', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em' }}>CONFIDENCE SCORES</div>
                        {sorted.map(([cls, prob]) => {
                          const clsColor = cls === 'AD' ? '#ef4444' : cls === 'MCI' ? '#f59e0b' : '#22c55e';
                          return <ConfidenceBar key={cls} label={cls} value={prob} color={clsColor} isTop={cls === topClass} />;
                        })}
                        <div style={{ marginTop: '16px', padding: '10px 12px', background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)', borderRadius: '8px', fontSize: '0.76rem', color: '#94a3b8', lineHeight: 1.5 }}>
                          ⚠️ <strong style={{ color: '#f59e0b' }}>Research prototype.</strong> Not a medical diagnostic tool.
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Info row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          marginTop: '24px',
          opacity: inView ? 1 : 0,
          transition: 'all 0.7s 0.25s ease',
        }}>
          {[
            { icon: '🧠', label: 'Model', val: 'SVM (RBF kernel)' },
            { icon: '📐', label: 'Input', val: '128 × 128 grayscale' },
            { icon: '🎯', label: 'Classes', val: 'AD · MCI · CN' },
          ].map(({ icon, label, val }) => (
            <div key={label} style={{
              background: 'var(--bg-card)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '12px',
              padding: '16px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '1.3rem', marginBottom: '4px' }}>{icon}</div>
              <div style={{ fontSize: '0.72rem', color: '#475569', fontFamily: 'JetBrains Mono, monospace', marginBottom: '4px' }}>{label}</div>
              <div style={{ fontSize: '0.85rem', color: '#f1f5f9', fontWeight: '500' }}>{val}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 640px) {
          .pred-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
