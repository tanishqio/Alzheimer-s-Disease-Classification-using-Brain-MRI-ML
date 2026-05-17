import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Users, Brain, Activity } from 'lucide-react';

function useInView(ref, options = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.15, ...options }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

const cards = [
  {
    icon: AlertTriangle,
    color: '#ef4444',
    title: "Global Epidemic",
    body: "Over 55 million people worldwide live with dementia, with Alzheimer's Disease accounting for 60–70% of cases. A new diagnosis occurs every 3 seconds globally.",
  },
  {
    icon: Activity,
    color: '#f59e0b',
    title: "The Diagnostic Gap",
    body: "Current diagnosis relies on expensive PET imaging, lumbar punctures, and time-intensive clinical assessments. Structural MRI-based ML offers a scalable, cost-effective alternative.",
  },
  {
    icon: Brain,
    color: '#8b5cf6',
    title: "Why the Hippocampus?",
    body: "The hippocampus is the first brain region devastated by Alzheimer's. Volumetric atrophy in this region begins years before clinical symptoms — making it the ideal biomarker.",
  },
  {
    icon: Users,
    color: '#06b6d4',
    title: "Why 3-Class Classification?",
    body: "Separating MCI from both AD and CN is clinically critical. MCI patients who convert to AD within 18 months represent a high-priority intervention window for disease-modifying therapies.",
  },
];

const classDetails = [
  {
    code: 'AD',
    name: "Alzheimer's Disease",
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.08)',
    border: 'rgba(239,68,68,0.2)',
    description: "End-stage neurodegenerative dementia. Characterised by significant hippocampal atrophy, amyloid-β plaques, and neurofibrillary tau tangles. Patients exhibit severe memory loss and cognitive decline.",
    hallmarks: ['Severe hippocampal atrophy', 'Amyloid-β plaques', 'Neurofibrillary tangles', 'Progressive memory loss'],
  },
  {
    code: 'MCI',
    name: "Mild Cognitive Impairment",
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.08)',
    border: 'rgba(245,158,11,0.2)',
    description: "An intermediate stage between normal aging and dementia. MCI patients show measurable cognitive decline beyond age-related norms but maintain functional independence. ~15% convert to AD annually.",
    hallmarks: ['Mild memory complaints', 'Preserved daily function', 'High AD conversion risk', 'Clinically ambiguous'],
  },
  {
    code: 'CN',
    name: "Cognitively Normal",
    color: '#22c55e',
    bg: 'rgba(34,197,94,0.08)',
    border: 'rgba(34,197,94,0.2)',
    description: "Healthy control subjects matched for age and sex. Serve as the normative baseline for identifying pathological deviations in brain morphology and cognitive function.",
    hallmarks: ['Normal hippocampal volume', 'Intact cognitive function', 'Age-matched controls', 'Study baseline'],
  },
];

export default function ProblemStatement() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef);

  return (
    <section id="problem" ref={sectionRef} style={{ padding: '120px 24px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '64px', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transition: 'all 0.7s ease' }}>
        <div className="section-label" style={{ marginBottom: '16px' }}>01 · Problem Statement</div>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: '800', color: '#f1f5f9', lineHeight: 1.2, marginBottom: '16px' }}>
          Automating Early Alzheimer's Detection<br />
          <span className="gradient-text">with Structural MRI</span>
        </h2>
        <p style={{ fontSize: '1.05rem', color: '#94a3b8', maxWidth: '640px', lineHeight: 1.7 }}>
          The clinical challenge of distinguishing AD from MCI from normal aging using accessible neuroimaging data, without expensive PET tracers or invasive procedures.
        </p>
      </div>

      {/* Feature cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '20px',
        marginBottom: '72px',
      }}>
        {cards.map(({ icon: Icon, color, title, body }, i) => (
          <div
            key={title}
            className="card"
            style={{
              padding: '28px',
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateY(24px)',
              transition: `all 0.6s ${i * 0.1}s ease`,
            }}
          >
            <div style={{
              width: '44px', height: '44px', borderRadius: '12px',
              background: `${color}18`,
              border: `1px solid ${color}30`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '16px',
            }}>
              <Icon size={20} color={color} />
            </div>
            <h3 style={{ fontWeight: '700', color: '#f1f5f9', fontSize: '1rem', marginBottom: '10px' }}>
              {title}
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.65 }}>
              {body}
            </p>
          </div>
        ))}
      </div>

      {/* Class definitions */}
      <div style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(20px)',
        transition: 'all 0.7s 0.3s ease',
      }}>
        <h3 style={{ fontWeight: '700', color: '#f1f5f9', fontSize: '1.2rem', marginBottom: '24px' }}>
          Understanding the Three Classes
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {classDetails.map(({ code, name, color, bg, border, description, hallmarks }) => (
            <div
              key={code}
              style={{
                background: bg,
                border: `1px solid ${border}`,
                borderRadius: '16px',
                padding: '28px',
                display: 'grid',
                gridTemplateColumns: '1fr 2fr auto',
                gap: '24px',
                alignItems: 'start',
              }}
            >
              <div>
                <div style={{
                  display: 'inline-block',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontWeight: '800',
                  fontSize: '2rem',
                  color,
                  lineHeight: 1,
                  marginBottom: '8px',
                }}>
                  {code}
                </div>
                <div style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: 1.4 }}>
                  {name}
                </div>
              </div>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.65 }}>
                {description}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '200px' }}>
                {hallmarks.map(h => (
                  <div key={h} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.8rem',
                    color: '#94a3b8',
                  }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: color, flexShrink: 0 }} />
                    {h}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .class-card { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
