import { useRef, useState, useEffect } from 'react';
import { Terminal, Copy, CheckCheck, ExternalLink, GitFork, BookOpen, Play } from 'lucide-react';

function GithubIcon({ size = 20, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
    </svg>
  );
}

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

function CodeBlock({ code, language = 'bash' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{
      background: 'rgba(0,0,0,0.4)',
      border: '1px solid rgba(6,182,212,0.15)',
      borderRadius: '12px',
      overflow: 'hidden',
      marginTop: '12px',
    }}>
      {/* Header bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 16px',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(255,255,255,0.02)',
      }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444', opacity: 0.7 }} />
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b', opacity: 0.7 }} />
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e', opacity: 0.7 }} />
        </div>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#475569' }}>
          {language}
        </span>
        <button
          onClick={handleCopy}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            color: copied ? '#22c55e' : '#475569',
            fontSize: '0.75rem',
            transition: 'color 0.2s',
            padding: '2px 4px',
          }}
        >
          {copied ? <CheckCheck size={13} /> : <Copy size={13} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      {/* Code */}
      <pre style={{
        margin: 0,
        padding: '16px',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.82rem',
        color: '#e2e8f0',
        lineHeight: 1.7,
        overflowX: 'auto',
        whiteSpace: 'pre',
      }}>
        {code.trim().split('\n').map((line, i) => {
          const isComment = line.trim().startsWith('#');
          const isPrompt = line.startsWith('$') || line.startsWith('>');
          return (
            <div key={i}>
              <span style={{
                color: isComment ? '#475569' : isPrompt ? '#06b6d4' : '#e2e8f0',
              }}>
                {line}
              </span>
            </div>
          );
        })}
      </pre>
    </div>
  );
}

const GITHUB_URL = 'https://github.com/tanishqio/Alzheimer-s-Disease-Classification-using-Brain-MRI-ML';

const steps = [
  {
    number: '01',
    icon: GitFork,
    color: '#8b5cf6',
    title: 'Clone the Repository',
    desc: 'Clone the project to your local machine using Git.',
    code: `$ git clone https://github.com/tanishqio/Alzheimer-s-Disease-Classification-using-Brain-MRI-ML.git
$ cd Alzheimer-MRI-Classification`,
  },
  {
    number: '02',
    icon: Terminal,
    color: '#06b6d4',
    title: 'Set Up a Virtual Environment',
    desc: 'Create and activate a Python virtual environment to keep dependencies isolated.',
    code: `# Create virtual environment
$ python -m venv venv

# Activate it — Windows
$ venv\\Scripts\\activate

# Activate it — macOS / Linux
$ source venv/bin/activate`,
  },
  {
    number: '03',
    icon: BookOpen,
    color: '#14b8a6',
    title: 'Install Dependencies',
    desc: 'Install all required Python packages from the requirements file.',
    code: `$ pip install -r requirements.txt

# Key packages installed:
# numpy, pandas, scikit-learn, xgboost
# nibabel, opencv-python, joblib, scipy`,
  },
  {
    number: '04',
    icon: Play,
    color: '#f59e0b',
    title: 'Obtain ADNI Data',
    desc: 'Request access to the ADNI dataset and organise it as shown. Raw MRI data is not included due to size and data agreements.',
    code: `# Request ADNI access at: adni.loni.usc.edu
# Then organise the downloaded NIfTI scans:

data/
├── ADNI3/
│   ├── train/
│   │   ├── AD/     ← .nii files
│   │   ├── MCI/    ← .nii files
│   │   └── CN/     ← .nii files
│   └── test/
│       ├── AD/
│       ├── MCI/
│       └── CN/`,
    language: 'text',
  },
  {
    number: '05',
    icon: Play,
    color: '#22c55e',
    title: 'Train the Models',
    desc: 'Run the training scripts for ADNI3 (recommended — balanced dataset, with PCA dimensionality reduction).',
    code: `# ADNI3 with PCA — recommended
$ python src/adni_pipeline/train_model_pca.py

# ADNI3 with LASSO + RFE
$ python src/adni_pipeline/train_model_lasso_rfe.py

# ADNI1 baseline (smaller dataset)
$ python src/adni_pipeline/train_model.py`,
  },
  {
    number: '06',
    icon: Play,
    color: '#ec4899',
    title: 'Evaluate on Test Set',
    desc: 'Run evaluation on the held-out test set to reproduce the reported metrics.',
    code: `# Evaluate saved models on test data
$ python src/adni_pipeline/test_model.py

# Expected output:
# Accuracy, F1, Precision, Recall per model
# Confusion matrix
# Per-class breakdown (AD / MCI / CN)`,
  },
  {
    number: '07',
    icon: Play,
    color: '#06b6d4',
    title: 'Predict on New Scans',
    desc: 'Run the prediction script on any new unseen NIfTI MRI scan to get an AD/MCI/CN classification.',
    code: `# Predict on a new .nii scan
$ python src/adni_pipeline/predict.py --input path/to/scan.nii

# Pipeline steps (automated):
# 1. Load 3D NIfTI → extract 10 axial slices
# 2. Resize each to 128×128 → flatten (16,384 features)
# 3. StandardScaler → PCA → SVM predict
# 4. Majority vote → final AD / MCI / CN label`,
  },
];

export default function HowToUse() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef);
  const [activeStep, setActiveStep] = useState(null);

  return (
    <section
      id="howto"
      ref={sectionRef}
      style={{
        padding: '120px 24px',
        background: 'linear-gradient(180deg, transparent 0%, rgba(6,182,212,0.02) 50%, transparent 100%)',
      }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          marginBottom: '56px',
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(20px)',
          transition: 'all 0.7s ease',
        }}>
          <div className="section-label" style={{ marginBottom: '16px' }}>04 · How to Use</div>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
            fontWeight: '800',
            color: '#f1f5f9',
            lineHeight: 1.2,
            marginBottom: '16px',
          }}>
            Run It Yourself<br />
            <span className="gradient-text">From GitHub</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#94a3b8', maxWidth: '560px', lineHeight: 1.7 }}>
            The full pipeline — from raw 3D NIfTI MRI scans to AD/MCI/CN predictions — is open source and reproducible. Follow these steps to set it up locally.
          </p>
        </div>

        {/* GitHub CTA banner */}
        <div style={{
          background: 'rgba(139,92,246,0.07)',
          border: '1px solid rgba(139,92,246,0.2)',
          borderRadius: '16px',
          padding: '24px 28px',
          marginBottom: '48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          opacity: inView ? 1 : 0,
          transition: 'all 0.7s 0.05s ease',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '14px',
              background: 'rgba(139,92,246,0.15)',
              border: '1px solid rgba(139,92,246,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <GithubIcon size={24} color="#8b5cf6" />
            </div>
            <div>
              <div style={{ fontWeight: '700', color: '#f1f5f9', fontSize: '1rem', marginBottom: '2px' }}>
                tanishqio / Alzheimer-s-Disease-Classification
              </div>
              <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                Full source code · Training scripts · Notebooks · Documentation
              </div>
            </div>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
            style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', flexShrink: 0 }}
          >
            <GithubIcon size={16} color="#fff" />
            View on GitHub
          </a>
        </div>

        {/* Requirements note */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '12px',
          marginBottom: '48px',
          opacity: inView ? 1 : 0,
          transition: 'all 0.7s 0.1s ease',
        }}>
          {[
            { icon: '🐍', label: 'Python 3.8+', color: '#f59e0b' },
            { icon: '📦', label: 'pip / venv', color: '#06b6d4' },
            { icon: '🏥', label: 'ADNI Access', color: '#ef4444' },
            { icon: '💾', label: '~10 GB disk', color: '#8b5cf6' },
            { icon: '🧠', label: '8 GB RAM+', color: '#22c55e' },
          ].map(({ icon, label, color }) => (
            <div key={label} style={{
              background: 'var(--bg-card)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '10px',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}>
              <span style={{ fontSize: '1.1rem' }}>{icon}</span>
              <span style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: '500' }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {steps.map((step, i) => {
            const { icon: Icon, color, title, desc, code, language = 'bash', number } = step;
            const isOpen = activeStep === i;

            return (
              <div
                key={i}
                style={{
                  background: isOpen ? `${color}08` : 'var(--bg-card)',
                  border: `1px solid ${isOpen ? `${color}30` : 'rgba(255,255,255,0.06)'}`,
                  borderRadius: '16px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(16px)',
                  transitionDelay: `${i * 0.07}s`,
                }}
              >
                {/* Step header — clickable */}
                <div
                  onClick={() => setActiveStep(isOpen ? null : i)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '20px 24px',
                    cursor: 'pointer',
                    userSelect: 'none',
                  }}
                >
                  {/* Number */}
                  <div style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.72rem',
                    color: isOpen ? color : '#475569',
                    fontWeight: '700',
                    letterSpacing: '0.05em',
                    minWidth: '24px',
                    transition: 'color 0.3s',
                  }}>
                    {number}
                  </div>

                  {/* Icon */}
                  <div style={{
                    width: '38px', height: '38px', borderRadius: '10px', flexShrink: 0,
                    background: isOpen ? `${color}18` : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${isOpen ? `${color}30` : 'rgba(255,255,255,0.06)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.3s',
                  }}>
                    <Icon size={17} color={isOpen ? color : '#475569'} />
                  </div>

                  {/* Title + desc */}
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontWeight: '600',
                      color: isOpen ? '#f1f5f9' : '#94a3b8',
                      fontSize: '0.95rem',
                      marginBottom: '2px',
                      transition: 'color 0.3s',
                    }}>
                      {title}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#475569' }}>{desc}</div>
                  </div>

                  {/* Expand chevron */}
                  <div style={{
                    color: isOpen ? color : '#475569',
                    transition: 'all 0.3s',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    flexShrink: 0,
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6"/>
                    </svg>
                  </div>
                </div>

                {/* Expanded code block */}
                {isOpen && (
                  <div style={{
                    padding: '0 24px 20px',
                    borderTop: '1px solid rgba(255,255,255,0.04)',
                  }}>
                    <CodeBlock code={code} language={language} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Notebooks note */}
        <div style={{
          marginTop: '40px',
          background: 'rgba(6,182,212,0.05)',
          border: '1px solid rgba(6,182,212,0.15)',
          borderRadius: '14px',
          padding: '24px 28px',
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start',
          opacity: inView ? 1 : 0,
          transition: 'all 0.7s 0.5s ease',
        }}>
          <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>📓</span>
          <div>
            <div style={{ fontWeight: '700', color: '#f1f5f9', fontSize: '0.95rem', marginBottom: '8px' }}>
              Prefer Jupyter Notebooks?
            </div>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.65, marginBottom: '12px' }}>
              The <code style={{ fontFamily: 'JetBrains Mono, monospace', color: '#06b6d4', background: 'rgba(6,182,212,0.1)', padding: '1px 6px', borderRadius: '4px' }}>notebooks/</code> directory contains interactive Jupyter notebooks for every experiment — including data exploration, training, and evaluation for both ADNI1 and ADNI3 datasets.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {[
                'ADNI_analysis.ipynb',
                'ADNI1_training.ipynb',
                'ADNI3_training.ipynb',
                'ADNI3_testing.ipynb',
                'ADNI3_training_lasso_rfe.ipynb',
              ].map(nb => (
                <span key={nb} style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.72rem',
                  color: '#06b6d4',
                  background: 'rgba(6,182,212,0.08)',
                  border: '1px solid rgba(6,182,212,0.2)',
                  borderRadius: '6px',
                  padding: '4px 10px',
                }}>
                  {nb}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Data access note */}
        <div style={{
          marginTop: '16px',
          background: 'rgba(245,158,11,0.05)',
          border: '1px solid rgba(245,158,11,0.15)',
          borderRadius: '14px',
          padding: '20px 24px',
          display: 'flex',
          gap: '12px',
          alignItems: 'flex-start',
          opacity: inView ? 1 : 0,
          transition: 'all 0.7s 0.55s ease',
        }}>
          <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>⚠️</span>
          <div>
            <div style={{ fontWeight: '700', color: '#f59e0b', fontSize: '0.88rem', marginBottom: '4px' }}>
              ADNI Data Access Required
            </div>
            <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.6 }}>
              Raw MRI scans are not included in the repository due to size constraints and ADNI data usage agreements. You must independently request access at{' '}
              <a
                href="https://adni.loni.usc.edu"
                target="_blank"
                rel="noreferrer"
                style={{ color: '#06b6d4', textDecoration: 'none' }}
              >
                adni.loni.usc.edu
              </a>
              . OASIS 2D slices can be downloaded freely from{' '}
              <a
                href="https://www.oasis-brains.org"
                target="_blank"
                rel="noreferrer"
                style={{ color: '#06b6d4', textDecoration: 'none' }}
              >
                oasis-brains.org
              </a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
