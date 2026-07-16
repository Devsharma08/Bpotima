'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Workflow.module.css';

const steps = [
  {
    num: '01',
    title: 'Data Ingestion',
    desc: 'Procurement request received and parsed in real-time from any source — ERP, email, API, or web form.',
    detail: {
      label: 'INCOMING REQUEST',
      content: `{
  "type": "purchase_order",
  "vendor": "GlobalChem Industries",
  "amount": 847293.00,
  "department": "Manufacturing"
}`,
    },
  },
  {
    num: '02',
    title: 'Policy Matching',
    desc: 'Cross-referenced against 847 active organizational policies, including budget thresholds, vendor approval lists, and compliance requirements.',
    detail: {
      label: 'POLICY CHECK',
      checks: [
        { ok: true, text: 'Procurement Policy v2.1' },
        { ok: true, text: 'Budget authorization confirmed' },
        { ok: false, text: 'Vendor tier review required', warn: true },
        { ok: true, text: 'Override applied — authorized' },
      ],
    },
  },
  {
    num: '03',
    title: 'Risk Assessment',
    desc: 'Vendor risk, financial exposure, and compliance posture scored in real-time using live data signals and historical patterns.',
    detail: {
      label: 'RISK SCORE',
      score: 68,
      scoreLabel: 'Moderate Risk',
      factors: ['New contract terms', 'First-time amount > $500K', 'Q4 budget pressure'],
    },
  },
  {
    num: '04',
    title: 'AI Decision',
    desc: 'Confidence-weighted decision rendered in milliseconds. Every decision includes full reasoning, policy references, and evidence.',
    detail: {
      label: 'DECISION RESULT',
      verdict: 'APPROVED',
      confidence: 98.3,
      latency: '312ms',
    },
  },
  {
    num: '05',
    title: 'Audit & Route',
    desc: 'Decision logged immutably, routed to downstream systems, and notified across all stakeholder channels simultaneously.',
    detail: {
      label: 'ROUTING',
      destinations: ['SAP S/4HANA Workflow', 'Slack #procurement', 'Email to requestor', 'Audit log sealed'],
    },
  },
];

export default function Workflow() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    stepRefs.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveStep(i); },
        { threshold: 0.5 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const step = steps[activeStep];

  return (
    <section className={styles.section} id="workflow" ref={sectionRef} aria-labelledby="wf-heading">
      {/* Background */}
      <div className={styles.bgGlow} aria-hidden="true" />

      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.eyebrow}>How It Works</div>
          <h2 id="wf-heading" className={styles.heading}>
            From Request to Decision.
            <br />
            <span className={styles.headingMuted}>Under One Second.</span>
          </h2>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {/* Steps Column */}
          <div className={styles.stepsColumn}>
            {steps.map((s, i) => (
              <div
                key={s.num}
                className={`${styles.step} ${activeStep === i ? styles.stepActive : ''}`}
                ref={(el) => { stepRefs.current[i] = el; }}
                onClick={() => setActiveStep(i)}
              >
                <div className={styles.stepNum}>{s.num}</div>
                <div className={styles.stepBody}>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                  <p className={styles.stepDesc}>{s.desc}</p>
                </div>
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className={`${styles.connector} ${activeStep > i ? styles.connectorActive : ''}`} aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          {/* Detail Panel */}
          <div className={styles.panel} key={activeStep}>
            <div className={styles.panelHeader}>
              <span className={styles.panelLabel}>{step.detail.label}</span>
              {step.detail.verdict && (
                <span className={styles.verdictBadge}>{step.detail.verdict}</span>
              )}
            </div>

            {step.detail.content && (
              <pre className={styles.jsonBlock}>{step.detail.content}</pre>
            )}

            {step.detail.checks && (
              <div className={styles.checkList}>
                {step.detail.checks.map((c, i) => (
                  <div key={i} className={`${styles.checkRow} ${c.warn ? styles.checkWarn : c.ok ? styles.checkOk : styles.checkFail}`}>
                    <span className={styles.checkIcon}>{c.warn ? '⚠' : c.ok ? '✓' : '✗'}</span>
                    <span>{c.text}</span>
                  </div>
                ))}
              </div>
            )}

            {step.detail.score !== undefined && (
              <div className={styles.riskBlock}>
                <div className={styles.riskMeter}>
                  <div className={styles.riskFill} style={{ width: `${step.detail.score}%` }} />
                </div>
                <div className={styles.riskInfo}>
                  <span className={styles.riskScore}>{step.detail.score}/100</span>
                  <span className={styles.riskLabel}>{step.detail.scoreLabel}</span>
                </div>
                {step.detail.factors && (
                  <div className={styles.factors}>
                    {step.detail.factors.map((f, i) => (
                      <span key={i} className={styles.factor}>{f}</span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {step.detail.confidence !== undefined && (
              <div className={styles.decisionBlock}>
                <div className={styles.decisionMeta}>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Confidence</span>
                    <span className={styles.metaVal}>{step.detail.confidence}%</span>
                  </div>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>Latency</span>
                    <span className={styles.metaVal}>{step.detail.latency}</span>
                  </div>
                </div>
                <div className={styles.confBar}>
                  <div className={styles.confFill} style={{ width: `${step.detail.confidence}%` }} />
                </div>
              </div>
            )}

            {step.detail.destinations && (
              <div className={styles.destinations}>
                {step.detail.destinations.map((d, i) => (
                  <div key={i} className={styles.destination}>
                    <span className={styles.destIcon}>→</span>
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
