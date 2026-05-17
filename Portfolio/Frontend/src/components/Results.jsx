import { useRef, useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Trophy } from 'lucide-react';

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

// ─── Data ──────────────────────────────────────────────────────────────
const adni1 = [
  { model: 'SVM', kernel: 'RBF', acc: 0.4444, f1: 0.3683, precision: 0.3148, recall: 0.4444, roc: '—', best: true },
  { model: 'XGBoost', kernel: 'mlogloss', acc: 0.1667, f1: 0.1439, precision: 0.1333, recall: 0.1667, roc: '—', best: false },
  { model: 'Random Forest', kernel: 'balanced', acc: 0.1111, f1: 0.0702, precision: 0.0513, recall: 0.1111, roc: '—', best: false },
];

const adni3 = [
  { model: 'Random Forest', kernel: 'balanced', acc: 0.4050, f1: 0.3988, precision: 0.4121, recall: 0.4050, roc: 0.5776, best: true },
  { model: 'XGBoost', kernel: 'mlogloss', acc: 0.3650, f1: 0.3620, precision: 0.3614, recall: 0.3650, roc: 0.5620, best: false },
  { model: 'SVM', kernel: 'RBF', acc: 0.3233, f1: 0.3031, precision: 0.3117, recall: 0.3233, roc: 0.4319, best: false },
];

const adni1Perclass = {
  SVM: [
    { cls: 'AD', precision: 0.50, recall: 0.67, f1: 0.57, support: 6 },
    { cls: 'MCI', precision: 0.44, recall: 0.67, f1: 0.53, support: 6 },
    { cls: 'CN', precision: 0.00, recall: 0.00, f1: 0.00, support: 6 },
  ],
};

const adni3Perclass = {
  'Random Forest': [
    { cls: 'AD', precision: 0.38, recall: 0.55, f1: 0.45, support: 200 },
    { cls: 'CN', precision: 0.41, recall: 0.29, f1: 0.34, support: 200 },
    { cls: 'MCI', precision: 0.45, recall: 0.37, f1: 0.40, support: 200 },
  ],
};

// Confusion matrix data (ADNI3 RF, slice-level, 600 slices)
const confusionMatrix = {
  classes: ['AD', 'CN', 'MCI'],
  matrix: [
    [110, 30, 60],  // AD predicted as
    [60, 58, 82],   // CN predicted as
    [70, 56, 74],   // MCI predicted as
  ],
};

function MetricBar({ value, max = 1, color }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth((value / max) * 100), 300);
    return () => clearTimeout(t);
  }, [value, max]);

  const pct = typeof value === 'number' ? (value * 100).toFixed(1) + '%' : value;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div style={{ flex: 1, height: '5px', background: 'rgba(255,255,255,0.06)', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{ width: `${width}%`, height: '100%', background: color, borderRadius: '3px', transition: 'width 0.8s cubic-bezier(0.4,0,0.2,1)' }} />
      </div>
      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.82rem', color: '#94a3b8', minWidth: '52px', textAlign: 'right' }}>
        {pct}
      </span>
    </div>
  );
}

function ResultsTable({ data, showROC, expandedModel, onToggle, perclassData }) {
  const modelColors = { 'SVM': '#06b6d4', 'Random Forest': '#22c55e', 'XGBoost': '#f59e0b' };

  return (
    <div style={{ overflowX: 'auto', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
      <table className="data-table" style={{ minWidth: '700px' }}>
        <thead>
          <tr>
            <th>Model</th>
            <th>Accuracy</th>
            <th>F1 (weighted)</th>
            <th>Precision</th>
            <th>Recall</th>
            {showROC && <th>ROC-AUC</th>}
            <th style={{ textAlign: 'center' }}>Per-Class</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const color = modelColors[row.model] || '#06b6d4';
            const isExpanded = expandedModel === row.model;
            const perclass = perclassData?.[row.model];
            return (
              <>
                <tr key={row.model} style={{ cursor: perclass ? 'pointer' : 'default' }}
                  onClick={() => perclass && onToggle(row.model)}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {row.best && (
                        <Trophy size={14} color="#f59e0b" style={{ flexShrink: 0 }} />
                      )}
                      <div>
                        <div style={{
                          fontWeight: '600',
                          color: row.best ? color : '#f1f5f9',
                          fontSize: '0.9rem',
                          display: 'flex', alignItems: 'center', gap: '8px'
                        }}>
                          {row.model}
                          {row.best && (
                            <span style={{
                              background: `${color}18`,
                              border: `1px solid ${color}30`,
                              color,
                              fontSize: '0.65rem',
                              padding: '1px 6px',
                              borderRadius: '4px',
                              fontFamily: 'JetBrains Mono, monospace',
                              letterSpacing: '0.05em',
                            }}>BEST</span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>
                          {row.kernel}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <MetricBar value={row.acc} color={row.best ? color : '#475569'} />
                  </td>
                  <td>
                    <MetricBar value={row.f1} color={row.best ? color : '#475569'} />
                  </td>
                  <td>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem' }}>
                      {row.precision.toFixed(4)}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem' }}>
                      {row.recall.toFixed(4)}
                    </span>
                  </td>
                  {showROC && (
                    <td>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem' }}>
                        {typeof row.roc === 'number' ? row.roc.toFixed(4) : row.roc}
                      </span>
                    </td>
                  )}
                  <td style={{ textAlign: 'center' }}>
                    {perclass ? (
                      <button
                        onClick={(e) => { e.stopPropagation(); onToggle(row.model); }}
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '6px',
                          padding: '4px 10px',
                          color: '#94a3b8',
                          cursor: 'pointer',
                          fontSize: '0.78rem',
                          display: 'inline-flex', alignItems: 'center', gap: '4px',
                          transition: 'all 0.2s',
                        }}
                      >
                        {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                        {isExpanded ? 'Hide' : 'Expand'}
                      </button>
                    ) : '—'}
                  </td>
                </tr>
                {isExpanded && perclass && (
                  <tr key={`${row.model}-expand`}>
                    <td colSpan={showROC ? 7 : 6} style={{ padding: '0' }}>
                      <div style={{
                        background: 'rgba(255,255,255,0.02)',
                        borderTop: '1px solid rgba(255,255,255,0.04)',
                        padding: '16px 20px',
                      }}>
                        <div style={{ fontSize: '0.78rem', color: '#475569', marginBottom: '12px', fontFamily: 'JetBrains Mono, monospace' }}>
                          PER-CLASS BREAKDOWN — {row.model}
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                          {perclass.map(({ cls, precision, recall, f1, support }) => {
                            const clsColor = cls === 'AD' ? '#ef4444' : cls === 'MCI' ? '#f59e0b' : '#22c55e';
                            return (
                              <div key={cls} style={{
                                background: `${clsColor}08`,
                                border: `1px solid ${clsColor}20`,
                                borderRadius: '10px',
                                padding: '14px',
                              }}>
                                <div style={{ fontWeight: '700', color: clsColor, fontFamily: 'JetBrains Mono, monospace', marginBottom: '10px', fontSize: '1rem' }}>
                                  {cls}
                                </div>
                                {[
                                  { k: 'Precision', v: precision },
                                  { k: 'Recall', v: recall },
                                  { k: 'F1-Score', v: f1 },
                                ].map(({ k, v }) => (
                                  <div key={k} style={{ marginBottom: '6px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                                      <span style={{ fontSize: '0.75rem', color: '#475569' }}>{k}</span>
                                      <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontFamily: 'JetBrains Mono, monospace' }}>
                                        {v.toFixed(2)}
                                      </span>
                                    </div>
                                    <div style={{ height: '3px', background: 'rgba(255,255,255,0.04)', borderRadius: '2px' }}>
                                      <div style={{ width: `${v * 100}%`, height: '100%', background: clsColor, borderRadius: '2px', transition: 'width 0.8s ease' }} />
                                    </div>
                                  </div>
                                ))}
                                <div style={{ fontSize: '0.72rem', color: '#475569', marginTop: '8px' }}>
                                  Support: <span style={{ color: '#94a3b8', fontFamily: 'JetBrains Mono, monospace' }}>{support}</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ConfusionMatrix() {
  const { classes, matrix } = confusionMatrix;
  const rowMax = matrix.map(row => Math.max(...row));

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ fontSize: '0.78rem', color: '#475569', marginBottom: '16px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em' }}>
        CONFUSION MATRIX — ADNI3 RANDOM FOREST (slice-level, n=600)
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th style={{ padding: '8px 12px', fontSize: '0.75rem', color: '#475569', textAlign: 'left', fontWeight: '500' }}>
                True \ Pred
              </th>
              {classes.map(c => (
                <th key={c} style={{ padding: '8px 16px', fontSize: '0.82rem', fontWeight: '700', textAlign: 'center',
                  color: c === 'AD' ? '#ef4444' : c === 'MCI' ? '#f59e0b' : '#22c55e' }}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, ri) => (
              <tr key={ri}>
                <td style={{ padding: '8px 12px', fontSize: '0.82rem', fontWeight: '700',
                  color: classes[ri] === 'AD' ? '#ef4444' : classes[ri] === 'MCI' ? '#f59e0b' : '#22c55e' }}>
                  {classes[ri]}
                </td>
                {row.map((val, ci) => {
                  const intensity = val / rowMax[ri];
                  const isDiag = ri === ci;
                  return (
                    <td key={ci} style={{
                      padding: '12px 16px',
                      textAlign: 'center',
                      background: isDiag
                        ? `rgba(6,182,212,${0.1 + intensity * 0.25})`
                        : `rgba(239,68,68,${intensity * 0.12})`,
                      border: '1px solid rgba(255,255,255,0.04)',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '0.95rem',
                      fontWeight: isDiag ? '700' : '400',
                      color: isDiag ? '#06b6d4' : '#94a3b8',
                      transition: 'all 0.3s',
                    }}>
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ fontSize: '0.75rem', color: '#475569', marginTop: '12px', lineHeight: 1.5 }}>
        Diagonal = correct predictions · Off-diagonal = misclassifications · Row = true class · Column = predicted class
      </div>
    </div>
  );
}

export default function Results() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef);
  const [tab, setTab] = useState('adni3');
  const [expandedModel, setExpandedModel] = useState(null);
  const [showMatrix, setShowMatrix] = useState(false);

  const handleToggle = (model) => {
    setExpandedModel(prev => prev === model ? null : model);
  };

  const tabs = [
    { key: 'adni3', label: 'ADNI3 (Primary)', sub: '150 balanced · 3-class' },
    { key: 'adni1', label: 'ADNI1 (Baseline)', sub: '167 scans · small dataset' },
  ];

  return (
    <section id="results" ref={sectionRef} style={{ padding: '120px 24px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '48px', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: 'all 0.7s ease' }}>
        <div className="section-label" style={{ marginBottom: '16px' }}>03 · Results</div>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: '800', color: '#f1f5f9', lineHeight: 1.2, marginBottom: '16px' }}>
          Model Performance<br />
          <span className="gradient-text">Across Experiments</span>
        </h2>
        <p style={{ fontSize: '1.05rem', color: '#94a3b8', maxWidth: '600px', lineHeight: 1.7 }}>
          Rigorous evaluation of SVM, Random Forest, and XGBoost across two ADNI experiments with different dataset sizes and preprocessing strategies.
        </p>
      </div>

      {/* Context banner */}
      <div style={{
        background: 'rgba(245,158,11,0.07)',
        border: '1px solid rgba(245,158,11,0.2)',
        borderRadius: '12px',
        padding: '16px 20px',
        marginBottom: '32px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        opacity: inView ? 1 : 0,
        transition: 'all 0.7s 0.1s ease',
      }}>
        <span style={{ fontSize: '1.1rem' }}>⚠️</span>
        <div>
          <div style={{ fontWeight: '600', color: '#f59e0b', fontSize: '0.88rem', marginBottom: '4px' }}>
            Performance Context
          </div>
          <p style={{ fontSize: '0.83rem', color: '#94a3b8', lineHeight: 1.6 }}>
            Moderate accuracies (32–44%) are expected given the small dataset (150–167 scans), high-dimensional features (16,384/slice), and the inherent clinical ambiguity of MCI. These results validate the pipeline's feasibility, not a production-ready diagnostic tool.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', opacity: inView ? 1 : 0, transition: 'all 0.7s 0.15s ease' }}>
        {tabs.map(({ key, label, sub }) => (
          <button
            key={key}
            onClick={() => { setTab(key); setExpandedModel(null); }}
            style={{
              padding: '12px 20px',
              borderRadius: '10px',
              border: `1px solid ${tab === key ? 'rgba(6,182,212,0.4)' : 'rgba(255,255,255,0.08)'}`,
              background: tab === key ? 'rgba(6,182,212,0.08)' : 'transparent',
              color: tab === key ? '#06b6d4' : '#94a3b8',
              cursor: 'pointer',
              transition: 'all 0.2s',
              textAlign: 'left',
            }}
          >
            <div style={{ fontWeight: '600', fontSize: '0.88rem' }}>{label}</div>
            <div style={{ fontSize: '0.72rem', opacity: 0.7, fontFamily: 'JetBrains Mono, monospace', marginTop: '2px' }}>{sub}</div>
          </button>
        ))}
      </div>

      {/* Table */}
      <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(16px)', transition: 'all 0.7s 0.2s ease' }}>
        {tab === 'adni3' ? (
          <ResultsTable
            data={adni3}
            showROC
            expandedModel={expandedModel}
            onToggle={handleToggle}
            perclassData={adni3Perclass}
          />
        ) : (
          <ResultsTable
            data={adni1}
            showROC={false}
            expandedModel={expandedModel}
            onToggle={handleToggle}
            perclassData={adni1Perclass}
          />
        )}
      </div>

      {/* Confusion matrix toggle */}
      <div style={{ marginTop: '32px', opacity: inView ? 1 : 0, transition: 'all 0.7s 0.3s ease' }}>
        <button
          onClick={() => setShowMatrix(!showMatrix)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'transparent',
            border: '1px solid rgba(6,182,212,0.2)',
            borderRadius: '10px',
            padding: '10px 18px',
            color: '#06b6d4',
            cursor: 'pointer',
            fontSize: '0.85rem',
            fontWeight: '500',
            transition: 'all 0.2s',
          }}
        >
          {showMatrix ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          {showMatrix ? 'Hide' : 'Show'} Confusion Matrix (ADNI3 Random Forest)
        </button>

        {showMatrix && (
          <div style={{
            marginTop: '16px',
            background: 'var(--bg-card)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '14px',
            overflow: 'hidden',
          }}>
            <ConfusionMatrix />
          </div>
        )}
      </div>
    </section>
  );
}
