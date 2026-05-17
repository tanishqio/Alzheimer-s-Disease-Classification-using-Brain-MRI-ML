import { useRef, useState, useEffect } from 'react';
import { AlertTriangle, Lightbulb, Clock, Database, Cpu, Eye } from 'lucide-react';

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

const limitations = [
  {
    icon: Database,
    color: '#ef4444',
    title: 'Small Dataset',
    desc: 'ADNI access restrictions limit training to 150–167 scans across 3 classes. Classical ML models are data-hungry; performance will improve significantly with 1,000+ scans per class.',
  },
  {
    icon: Cpu,
    color: '#f59e0b',
    title: 'High-Dimensional Features',
    desc: '16,384 raw pixel features per slice with only ~100–150 training samples creates a severe curse of dimensionality. PCA and LASSO mitigate this, but deep features would be far superior.',
  },
  {
    icon: AlertTriangle,
    color: '#8b5cf6',
    title: 'MCI Clinical Ambiguity',
    desc: 'MCI is inherently heterogeneous — even expert neurologists disagree on MCI diagnoses. This inter-rater variability directly propagates into training label noise, making it the hardest class to learn.',
  },
  {
    icon: Clock,
    color: '#06b6d4',
    title: 'Single Train/Test Split',
    desc: 'Models are evaluated on a single held-out test set. Without k-fold cross-validation, performance estimates have high variance. This is a priority fix before any production deployment.',
  },
];

const futureWork = [
  {
    icon: '🧬',
    priority: 'High',
    priorityColor: '#ef4444',
    title: 'Convolutional Neural Networks',
    desc: '2D CNNs (ResNet-18, EfficientNet-B3) will automatically learn discriminative neuroimaging features from raw pixels — eliminating manual feature engineering entirely.',
    status: 'Planned',
  },
  {
    icon: '🔮',
    priority: 'High',
    priorityColor: '#ef4444',
    title: '3D-CNNs for Volumetric Analysis',
    desc: 'Process the full 3D NIfTI volume in a single forward pass. 3D-CNNs can capture inter-slice spatial relationships that are lost in the current per-slice approach.',
    status: 'Planned',
  },
  {
    icon: '👁️',
    priority: 'Medium',
    priorityColor: '#f59e0b',
    title: 'Grad-CAM Interpretability',
    desc: 'Class Activation Mapping overlaid on MRI slices to highlight which brain regions drive each prediction — critical for clinical trust and neurological validation.',
    status: 'Planned',
  },
  {
    icon: '🔭',
    priority: 'Medium',
    priorityColor: '#f59e0b',
    title: 'Vision Transformers (ViT)',
    desc: 'Self-attention mechanisms are well-suited for long-range spatial dependencies in brain MRI. ViT-Base pretrained on ImageNet could achieve state-of-the-art transfer learning results.',
    status: 'Research',
  },
  {
    icon: '📊',
    priority: 'Medium',
    priorityColor: '#f59e0b',
    title: 'k-Fold Cross-Validation',
    desc: 'Replace single train/test splits with stratified k-fold CV to obtain statistically reliable performance estimates and reduce variance in reported metrics.',
    status: 'Next',
  },
  {
    icon: '🗺️',
    priority: 'Low',
    priorityColor: '#22c55e',
    title: 'Brain Atlas Registration',
    desc: 'Register all scans to MNI152 standard space using ANTs or FSL. This enables anatomically meaningful voxel-level comparisons and region-of-interest (ROI) feature extraction.',
    status: 'Research',
  },
  {
    icon: '📅',
    priority: 'Low',
    priorityColor: '#22c55e',
    title: 'Longitudinal Analysis',
    desc: 'Track MCI-to-AD progression over time using repeated scans per subject. Temporal delta features could dramatically improve early detection and MCI conversion prediction.',
    status: 'Research',
  },
  {
    icon: '🔄',
    priority: 'Medium',
    priorityColor: '#f59e0b',
    title: 'Data Augmentation',
    desc: 'Apply MRI-appropriate augmentations: random flipping, small rotations (±10°), intensity jitter, elastic deformations. Can effectively double or triple the usable training data.',
    status: 'Next',
  },
];

export default function FutureWork() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef);

  return (
    <section id="future" ref={sectionRef} style={{ padding: '120px 24px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '64px', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: 'all 0.7s ease' }}>
        <div className="section-label" style={{ marginBottom: '16px' }}>06 · Limitations & Future Work</div>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: '800', color: '#f1f5f9', lineHeight: 1.2, marginBottom: '16px' }}>
          Honest Assessment &<br />
          <span className="gradient-text">Research Roadmap</span>
        </h2>
        <p style={{ fontSize: '1.05rem', color: '#94a3b8', maxWidth: '600px', lineHeight: 1.7 }}>
          Every honest ML project starts with a clear-eyed view of its limitations. Here's what constrains the current system and where the research goes next.
        </p>
      </div>

      {/* Limitations */}
      <div style={{ marginBottom: '72px' }}>
        <h3 style={{
          fontWeight: '700', color: '#f1f5f9', fontSize: '1.1rem',
          marginBottom: '24px',
          opacity: inView ? 1 : 0,
          transition: 'all 0.7s 0.05s ease',
          display: 'flex', alignItems: 'center', gap: '10px',
        }}>
          <AlertTriangle size={18} color="#ef4444" />
          Current Limitations
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          {limitations.map(({ icon: Icon, color, title, desc }, i) => (
            <div
              key={title}
              className="card"
              style={{
                padding: '24px',
                borderLeft: `3px solid ${color}`,
                borderRadius: '0 14px 14px 0',
                borderTopLeftRadius: '0',
                borderBottomLeftRadius: '0',
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(16px)',
                transition: `all 0.5s ${i * 0.1}s ease`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <Icon size={18} color={color} />
                <span style={{ fontWeight: '700', color: '#f1f5f9', fontSize: '0.92rem' }}>{title}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.65 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Future work */}
      <div>
        <h3 style={{
          fontWeight: '700', color: '#f1f5f9', fontSize: '1.1rem',
          marginBottom: '24px',
          opacity: inView ? 1 : 0,
          transition: 'all 0.7s 0.2s ease',
          display: 'flex', alignItems: 'center', gap: '10px',
        }}>
          <Lightbulb size={18} color="#22c55e" />
          Research Roadmap
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
          {futureWork.map(({ icon, priority, priorityColor, title, desc, status }, i) => (
            <div
              key={title}
              className="card"
              style={{
                padding: '24px',
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(16px)',
                transition: `all 0.5s ${i * 0.07 + 0.2}s ease`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.2rem' }}>{icon}</span>
                  <span style={{ fontWeight: '600', color: '#f1f5f9', fontSize: '0.9rem' }}>{title}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', flexShrink: 0, marginLeft: '8px' }}>
                  <span style={{
                    fontSize: '0.65rem',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    background: `${priorityColor}18`,
                    border: `1px solid ${priorityColor}30`,
                    color: priorityColor,
                    fontFamily: 'JetBrains Mono, monospace',
                    letterSpacing: '0.05em',
                  }}>
                    {priority}
                  </span>
                  <span style={{
                    fontSize: '0.65rem',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#475569',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}>
                    {status}
                  </span>
                </div>
              </div>
              <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.65 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
