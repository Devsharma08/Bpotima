'use client';

import { useEffect, useRef } from 'react';
import { Shield, Zap, FileText, Plug, TrendingUp, CheckSquare } from 'lucide-react';
import styles from './Capabilities.module.css';

const capabilities = [
  {
    id: 'engine',
    icon: Zap,
    title: 'AI Decision Engine',
    description:
      'Our proprietary decision engine processes complex business rules, policy constraints, and risk signals in milliseconds. Every decision is explainable, auditable, and reversible.',
    metric: '<450ms average',
    link: 'Explore the engine →',
    size: 'hero',
  },
  {
    id: 'policy',
    icon: Shield,
    title: 'Policy Engine',
    description: 'Define, version, and enforce 847+ organizational policies across all decision types without code changes.',
    link: 'See policy management →',
    size: 'side',
  },
  {
    id: 'audit',
    icon: FileText,
    title: 'Audit Intelligence',
    description: 'Immutable, tamper-proof decision logs with full reasoning chains. Compliance-ready out of the box.',
    link: 'View audit trail →',
    size: 'side',
  },
  {
    id: 'integrations',
    icon: Plug,
    title: 'Enterprise Integrations',
    description: '200+ native connectors. Works inside your existing stack without ripping and replacing anything.',
    link: 'Browse integrations →',
    size: 'standard',
  },
  {
    id: 'risk',
    icon: TrendingUp,
    title: 'Risk Scoring',
    description: 'Real-time vendor, financial, and compliance risk scoring powered by live data signals.',
    link: 'Learn about risk →',
    size: 'standard',
  },
  {
    id: 'compliance',
    icon: CheckSquare,
    title: 'Compliance Automation',
    description: 'HIPAA, SOX, GDPR, FedRAMP — automatically route decisions through the right compliance frameworks.',
    link: 'See compliance →',
    size: 'standard',
  },
];

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const cards = section.querySelectorAll('[data-cap-card]');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.classList.add(styles.visible);
            setTimeout(() => {
              target.style.transitionDelay = '';
            }, 600);
            obs.unobserve(target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.section} ref={sectionRef} id="capabilities" aria-labelledby="cap-heading">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.eyebrow}>Capabilities</div>
          <h2 id="cap-heading" className={styles.heading}>Every Decision. Automated.</h2>
          <p className={styles.desc}>
            From procurement to compliance, BPOptima handles the decisions that slow your operations —
            automatically, accurately, and with a complete explanation.
          </p>
        </div>

        {/* Bento Grid */}
        <div className={styles.bento}>
          {/* Card 1: Hero */}
          {(() => {
            const cap = capabilities[0];
            const Icon = cap.icon;
            return (
              <div className={`${styles.card} ${styles.heroCard}`} data-cap-card style={{ transitionDelay: '0ms' }}>
                <div className={styles.iconWrap}><Icon size={24} aria-hidden="true" /></div>
                <h3 className={styles.heroTitle}>{cap.title}</h3>
                <p className={styles.heroDesc}>{cap.description}</p>
                <div className={styles.heroMetric}>{cap.metric}</div>
                <div className={styles.miniViz} aria-hidden="true">
                  <div className={styles.vizBar} />
                  <div className={styles.vizBar} style={{ opacity: 0.7 }} />
                  <div className={styles.vizBar} style={{ opacity: 0.4 }} />
                </div>
                <a href="#" className={styles.cardLink}>{cap.link}</a>
              </div>
            );
          })()}

          {/* Card 2: Policy Engine (Side Top) */}
          {(() => {
            const cap = capabilities[1];
            const Icon = cap.icon;
            return (
              <div className={`${styles.card} ${styles.sideCardTop}`} data-cap-card style={{ transitionDelay: '80ms' }}>
                <div className={styles.iconWrap}><Icon size={22} aria-hidden="true" /></div>
                <h3 className={styles.cardTitle}>{cap.title}</h3>
                <p className={styles.cardDesc}>{cap.description}</p>
                <a href="#" className={styles.cardLink}>{cap.link}</a>
              </div>
            );
          })()}

          {/* Card 3: Audit Intelligence (Side Bottom) */}
          {(() => {
            const cap = capabilities[2];
            const Icon = cap.icon;
            return (
              <div className={`${styles.card} ${styles.sideCardBottom}`} data-cap-card style={{ transitionDelay: '160ms' }}>
                <div className={styles.iconWrap}><Icon size={22} aria-hidden="true" /></div>
                <h3 className={styles.cardTitle}>{cap.title}</h3>
                <p className={styles.cardDesc}>{cap.description}</p>
                <a href="#" className={styles.cardLink}>{cap.link}</a>
              </div>
            );
          })()}

          {/* Cards 4, 5, 6: Bottom row */}
          {capabilities.slice(3).map((cap, i) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.id}
                className={`${styles.card} ${styles.standardCard}`}
                data-cap-card
                style={{ transitionDelay: `${(i + 3) * 80}ms` }}
              >
                <div className={styles.iconWrap}><Icon size={22} aria-hidden="true" /></div>
                <h3 className={styles.cardTitle}>{cap.title}</h3>
                <p className={styles.cardDesc}>{cap.description}</p>
                <a href="#" className={styles.cardLink}>{cap.link}</a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
