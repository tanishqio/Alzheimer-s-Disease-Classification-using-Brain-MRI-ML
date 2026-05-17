import { useRef, useState, useEffect } from 'react';
import {
  FileType, Scissors, Maximize2, GitBranch,
  BarChart2, Vote, CheckCircle2, ArrowRight
} from 'lucide-react';

function useInView(ref, options = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.1, ...options }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

const steps = [
  {
    icon: FileType,
    label: '3D NIfTI MRI',
    sublabel: '.nii / .nii.gz',
    detail: 'Structural brain MRI scans from ADNI database. N3 bias correction, gradient warping and B1 correction pre-applied.',
    color: '#8b5cf6',
  },
  {
    icon: Scissors,
    label: 'Axial Slice Extraction',
    sublabel: '10 hippocampal slices',
    detail: 'Extract 10 axial slices centered at z_mid = shape[2] // 2 using nibabel. Targets the hippocampal region — first affected by AD.',
    color: '#06b6d4',
  },
  {
    icon: Maximize2,
    label: '128 × 128 Resize',
    sublabel: 'cv2.INTER_AREA',
    detail: 'Bilinear interpolation resize to 128×128 pixels using OpenCV. Standardises resolution across scanners and sessions.',
    color: '#14b8a6',
  },
  {
    icon: GitBranch,
    label: 'Flatten + Feature Select',
    sublabel: '16,384 → PCA / LASSO',
    detail: 'Each slice flattened to 16,384-dim vector. PCA (95% variance) or RFE+LASSO reduces to compact, discriminative features.',
    color: '#f59e0b',
  },
  {
    icon: BarChart2,
    label: 'StandardScaler',
    sublabel: 'Zero-mean unit-variance',
    detail: 'StandardScaler fitted on training set only. Applied to all slices at inference time. Critical for SVM convergence.',
    color: '#ec4899',
  },
  {
    icon: Vote,
    label: 'Majority Vote',
    sublabel: '10-slice consensus',
    detail: 'Each of 10 slices yields an independent class prediction. Majority vote across all 10 determines the final scan-level label.',
    color: '#06b6d4',
  },
  {
    icon: CheckCircle2,
    label: 'Prediction',
    sublabel: 'AD / MCI / CN',
    detail: 'Final 3-class output: Alzheimer\'s Disease, Mild Cognitive Impairment, or Cognitively Normal. Probabilities returned for all classes.',
    color: '#22c55e',
  },
];

function StepCard({ step, index, inView, isActive, onClick }) {
  const { icon: Icon, label, sublabel, detail, color } = step;

  return (
    <div
      onClick={onClick}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(20px)',
        transition: `all 0.5s ${index * 0.08}s ease`,
        cursor: 'pointer',
      }}
    >
      <div
        style={{
          background: isActive ? `${color}12` : 'var(--bg-card)',
          border: `1px solid ${isActive ? `${color}40` : 'rgba(255,255,255,0.06)'}`,
          borderRadius: '14px',
          padding: '18px 20px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '14px',
          transition: 'all 0.3s ease',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {isActive && (
          <div style={{
            position: 'absolute',
            left: 0, top: 0, bottom: 0,
            width: '3px',
            background: color,
            borderRadius: '3px 0 0 3px',
          }} />
        )}
        <div style={{
          width: '38px', height: '38px', borderRadius: '10px', flexShrink: 0,
          background: `${color}18`,
          border: `1px solid ${color}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={18} color={color} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: '4px',
          }}>
            <span style={{ fontWeight: '600', color: '#f1f5f9', fontSize: '0.9rem' }}>{label}</span>
            <span style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.7rem',
              color: '#475569',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '4px',
              padding: '2px 8px',
              whiteSpace: 'nowrap',
            }}>
              {index + 1} / {steps.length}
            </span>
          </div>
          <div style={{ fontSize: '0.78rem', color, fontFamily: 'JetBrains Mono, monospace', marginBottom: '6px' }}>
            {sublabel}
          </div>
          {isActive && (
            <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.6, marginTop: '8px' }}>
              {detail}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function PipelineDiagram({ activeStep }) {
  const { icon: Icon, label, sublabel, detail, color } = steps[activeStep];
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '20px',
      padding: '40px',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      minHeight: '360px',
    }}>
      {/* Background ring */}
      <div style={{
        position: 'absolute',
        width: '300px', height: '300px',
        borderRadius: '50%',
        border: `1px solid ${color}15`,
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
      }} />
      <div style={{
        position: 'absolute',
        width: '220px', height: '220px',
        borderRadius: '50%',
        border: `1px solid ${color}25`,
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
      }} />

      {/* Step icon */}
      <div style={{
        width: '80px', height: '80px', borderRadius: '22px',
        background: `${color}18`,
        border: `1px solid ${color}40`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 0 30px ${color}30`,
        marginBottom: '24px',
        position: 'relative',
        zIndex: 1,
        transition: 'all 0.4s ease',
      }}>
        <Icon size={36} color={color} />
      </div>

      <div style={{ textAlign: 'center', position: 'relative', zIndex: 1, maxWidth: '320px' }}>
        <div style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.72rem',
          color,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginBottom: '8px',
        }}>
          Step {activeStep + 1} of {steps.length}
        </div>
        <h3 style={{ fontSize: '1.3rem', fontWeight: '700', color: '#f1f5f9', marginBottom: '8px' }}>
          {label}
        </h3>
        <div style={{ fontSize: '0.82rem', color, fontFamily: 'JetBrains Mono, monospace', marginBottom: '16px' }}>
          {sublabel}
        </div>
        <p style={{ fontSize: '0.88rem', color: '#94a3b8', lineHeight: 1.65 }}>
          {detail}
        </p>
      </div>

      {/* Step dots */}
      <div style={{ display: 'flex', gap: '8px', marginTop: '32px', position: 'relative', zIndex: 1 }}>
        {steps.map((s, i) => (
          <div key={i} style={{
            width: i === activeStep ? '24px' : '6px',
            height: '6px',
            borderRadius: '3px',
            background: i === activeStep ? s.color : 'rgba(255,255,255,0.12)',
            transition: 'all 0.3s ease',
          }} />
        ))}
      </div>
    </div>
  );
}

export default function Pipeline() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef);
  const [activeStep, setActiveStep] = useState(0);

  // Auto-advance
  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <section
      id="pipeline"
      ref={sectionRef}
      style={{
        padding: '120px 24px',
        background: 'linear-gradient(180deg, transparent 0%, rgba(6,182,212,0.02) 50%, transparent 100%)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '60px', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: 'all 0.7s ease' }}>
          <div className="section-label" style={{ marginBottom: '16px' }}>02 · Pipeline</div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: '800', color: '#f1f5f9', lineHeight: 1.2, marginBottom: '16px' }}>
            3D NIfTI → Feature Vector<br />
            <span className="gradient-text">Step-by-Step Pipeline</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#94a3b8', maxWidth: '580px', lineHeight: 1.7 }}>
            Converting volumetric 3D MRI brain scans into compact, discriminative feature vectors suitable for classical ML classifiers.
          </p>
        </div>

        {/* Content grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '32px',
          alignItems: 'start',
        }}>
          {/* Left: step list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {steps.map((step, i) => (
              <StepCard
                key={i}
                step={step}
                index={i}
                inView={inView}
                isActive={i === activeStep}
                onClick={() => setActiveStep(i)}
              />
            ))}
          </div>

          {/* Right: diagram */}
          <div style={{ position: 'sticky', top: '100px' }}>
            <PipelineDiagram activeStep={activeStep} />

            {/* Feature selection note */}
            <div style={{
              background: 'rgba(245,158,11,0.06)',
              border: '1px solid rgba(245,158,11,0.2)',
              borderRadius: '12px',
              padding: '20px',
              marginTop: '16px',
            }}>
              <div style={{ fontWeight: '600', color: '#f59e0b', fontSize: '0.85rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>⚡</span> Feature Reduction Strategies
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  { name: 'PCA', desc: 'Retains 95% variance — fast, unsupervised dimensionality reduction', color: '#8b5cf6' },
                  { name: 'RFE + LASSO', desc: 'Recursive elimination + L1 regularization → 200–500 features', color: '#f59e0b' },
                ].map(({ name, desc, color }) => (
                  <div key={name} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                    <span style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '0.72rem',
                      color,
                      background: `${color}18`,
                      border: `1px solid ${color}30`,
                      borderRadius: '4px',
                      padding: '2px 8px',
                      flexShrink: 0,
                      marginTop: '1px',
                    }}>{name}</span>
                    <span style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.5 }}>{desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #pipeline > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
