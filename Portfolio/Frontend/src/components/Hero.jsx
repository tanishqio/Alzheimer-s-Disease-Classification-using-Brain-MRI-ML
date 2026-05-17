import { useEffect, useRef } from 'react';
import { ExternalLink, ChevronDown, Brain } from 'lucide-react';

function GithubIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
    </svg>
  );
}

// Animated neural network SVG background
function NeuralNetworkSVG() {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const nodes = svg.querySelectorAll('.nn-node');
    const edges = svg.querySelectorAll('.nn-edge');

    // Stagger node pulse animations
    nodes.forEach((node, i) => {
      node.style.animationDelay = `${i * 0.3}s`;
    });

    // Animate edges with flowing dashoffset
    edges.forEach((edge, i) => {
      const len = edge.getTotalLength ? edge.getTotalLength() : 200;
      edge.style.strokeDasharray = len;
      edge.style.strokeDashoffset = len;
      edge.style.animation = `drawEdge 2s ${i * 0.15}s ease forwards, edgeFlow 3s ${i * 0.2 + 2}s ease-in-out infinite`;
    });
  }, []);

  // Neural network layout: input → hidden1 → hidden2 → output
  const layers = [
    { x: 120, nodes: [100, 180, 260, 340, 420] },
    { x: 280, nodes: [120, 200, 280, 360, 440] },
    { x: 440, nodes: [140, 240, 340] },
    { x: 600, nodes: [200, 290, 380] },
    { x: 700, nodes: [245, 320] },
  ];

  const edges = [];
  for (let l = 0; l < layers.length - 1; l++) {
    for (const y1 of layers[l].nodes) {
      for (const y2 of layers[l + 1].nodes) {
        edges.push({ x1: layers[l].x, y1, x2: layers[l + 1].x, y2 });
      }
    }
  }

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 800 540"
      style={{ width: '100%', height: '100%', position: 'absolute', inset: 0, opacity: 0.22 }}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0891b2" stopOpacity="0.4" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <style>{`
        @keyframes drawEdge {
          to { stroke-dashoffset: 0; }
        }
        @keyframes edgeFlow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }
        @keyframes nodeGlow {
          0%, 100% { opacity: 0.5; r: 4; }
          50% { opacity: 1; r: 6; }
        }
        .nn-edge {
          stroke: #06b6d4;
          stroke-width: 0.8;
          fill: none;
        }
        .nn-node {
          fill: url(#nodeGrad);
          filter: url(#glow);
          animation: nodeGlow 3s ease-in-out infinite;
        }
      `}</style>

      {/* Edges */}
      {edges.map((e, i) => (
        <line
          key={i}
          className="nn-edge"
          x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
        />
      ))}

      {/* Nodes */}
      {layers.map((layer, li) =>
        layer.nodes.map((y, ni) => (
          <circle
            key={`${li}-${ni}`}
            className="nn-node"
            cx={layer.x}
            cy={y}
            r={5}
          />
        ))
      )}
    </svg>
  );
}

export default function Hero() {
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="grid-bg"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px',
      }}
    >
      {/* Neural network background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <NeuralNetworkSVG />
      </div>

      {/* Radial glow */}
      <div style={{
        position: 'absolute',
        top: '30%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '900px',
        height: '500px',
        background: 'radial-gradient(ellipse, rgba(6,182,212,0.08) 0%, rgba(139,92,246,0.04) 50%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 1,
      }} />

      {/* Content */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px',
        position: 'relative',
        zIndex: 2,
        width: '100%',
      }}>
        <div style={{ maxWidth: '780px' }}>
          {/* Eyebrow */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(6,182,212,0.08)',
            border: '1px solid rgba(6,182,212,0.2)',
            borderRadius: '100px',
            padding: '6px 16px',
            marginBottom: '32px',
            animation: 'fadeInUp 0.6s ease forwards',
          }}>
            <div style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: '#06b6d4',
              boxShadow: '0 0 8px #06b6d4',
              animation: 'nodeGlow 2s ease-in-out infinite',
            }} />
            <span style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.72rem',
              color: '#06b6d4',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}>
              Machine Learning Research · ADNI Dataset
            </span>
          </div>

          {/* Main heading */}
          <h1 style={{
            fontSize: 'clamp(2.4rem, 5vw, 4rem)',
            fontWeight: '800',
            lineHeight: '1.1',
            letterSpacing: '-0.02em',
            marginBottom: '24px',
            animation: 'fadeInUp 0.6s 0.1s ease both',
          }}>
            <span style={{ color: '#f1f5f9' }}>Alzheimer's Disease</span>
            <br />
            <span className="gradient-text">Classification</span>
            <br />
            <span style={{ color: '#f1f5f9' }}>via 3D Brain MRI</span>
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: '1.15rem',
            color: '#94a3b8',
            lineHeight: '1.7',
            marginBottom: '16px',
            maxWidth: '600px',
            animation: 'fadeInUp 0.6s 0.2s ease both',
          }}>
            A machine learning pipeline for 3-class classification of{' '}
            <span style={{ color: '#f1f5f9', fontWeight: '500' }}>Alzheimer's Disease (AD)</span>,{' '}
            <span style={{ color: '#f1f5f9', fontWeight: '500' }}>Mild Cognitive Impairment (MCI)</span>, and{' '}
            <span style={{ color: '#f1f5f9', fontWeight: '500' }}>Cognitively Normal (CN)</span>{' '}
            subjects using structural NIfTI MRI data.
          </p>

          {/* Stats row */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '40px',
            animation: 'fadeInUp 0.6s 0.3s ease both',
          }}>
            {[
              { val: '317', label: 'MRI Scans', unit: '' },
              { val: '3', label: 'Classes', unit: '' },
              { val: '16,384', label: 'Features / Slice', unit: '' },
              { val: '10', label: 'Axial Slices', unit: '' },
            ].map(({ val, label }) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{
                  fontSize: '1.6rem',
                  fontWeight: '700',
                  color: '#06b6d4',
                  fontFamily: 'JetBrains Mono, monospace',
                  lineHeight: 1,
                }}>
                  {val}
                </span>
                <span style={{ fontSize: '0.78rem', color: '#475569', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '14px',
            animation: 'fadeInUp 0.6s 0.4s ease both',
          }}>
            <a
              href="https://github.com/tanishqio/Alzheimer-s-Disease-Classification-using-Brain-MRI-ML"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              <GithubIcon size={18} color="currentColor" />
              View on GitHub
            </a>
            <button
              onClick={() => handleScroll('howto')}
              className="btn-primary"
            >
              <Brain size={18} />
              How to Use
            </button>
          </div>

          {/* Class badges */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            marginTop: '40px',
            animation: 'fadeInUp 0.6s 0.5s ease both',
          }}>
            {[
              { label: 'AD', desc: "Alzheimer's Disease", color: '#ef4444' },
              { label: 'MCI', desc: 'Mild Cognitive Impairment', color: '#f59e0b' },
              { label: 'CN', desc: 'Cognitively Normal', color: '#22c55e' },
            ].map(({ label, desc, color }) => (
              <div key={label} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '8px',
                padding: '8px 16px',
              }}>
                <div style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: color, boxShadow: `0 0 8px ${color}`,
                }} />
                <span style={{ fontWeight: '700', color: '#f1f5f9', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.88rem' }}>
                  {label}
                </span>
                <span style={{ color: '#475569', fontSize: '0.82rem' }}>·</span>
                <span style={{ color: '#94a3b8', fontSize: '0.82rem' }}>{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{
        position: 'absolute',
        bottom: '32px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px',
        zIndex: 2,
        animation: 'fadeIn 1s 1s ease both',
        cursor: 'pointer',
      }}
        onClick={() => handleScroll('problem')}
      >
        <span style={{ fontSize: '0.72rem', color: '#475569', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Scroll
        </span>
        <ChevronDown size={18} color="#06b6d4" style={{ animation: 'float 2s ease-in-out infinite' }} />
      </div>

      <style>{`
        @keyframes nodeGlow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; box-shadow: 0 0 12px #06b6d4; }
        }
      `}</style>
    </section>
  );
}
