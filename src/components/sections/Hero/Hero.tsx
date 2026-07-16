'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import styles from './Hero.module.css';

const consoleLogs = [
  '> Initializing BPOptima Decision Engine v2.4.1...',
  '> Loading policy database: 847 active rules',
  '> Connecting to SAP S/4HANA integration layer',
  '> Engine ready. Awaiting decision requests.',
];

const policyChecks = [
  { icon: '✓', label: 'Procurement Policy v2.1', status: 'success' },
  { icon: '✓', label: 'Budget authorization: Within limit', status: 'success' },
  { icon: '✓', label: 'Vendor: GlobalChem — Approved', status: 'success' },
  { icon: '⚠', label: 'Risk flag: New contract terms', status: 'warning' },
  { icon: '✓', label: 'Risk override: Auto-approved (68)', status: 'success' },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.querySelectorAll('[data-hero-el]').forEach((e) => {
        (e as HTMLElement).style.opacity = '1';
        (e as HTMLElement).style.transform = 'none';
      });
      return;
    }

    // Sequence entrance animations
    const items = el.querySelectorAll('[data-hero-el]');
    items.forEach((item, i) => {
      const el = item as HTMLElement;
      const delay = parseInt(el.dataset.heroEl || '0');
      setTimeout(() => {
        el.classList.add(styles.revealed);
      }, delay);
    });
  }, []);

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      {/* Background Layers */}
      <div className={styles.bgGrid} aria-hidden="true" />
      <div className={styles.bgGlow} aria-hidden="true" />
      <div className={styles.bgNoise} aria-hidden="true" />

      <div className={styles.container} ref={containerRef}>
        {/* Text Block */}
        <div className={styles.textBlock}>
          <div
            className={styles.eyebrow}
            data-hero-el="0"
            style={{ opacity: 0, transform: 'translateY(12px)', transition: `opacity 600ms var(--ease-out-expo), transform 600ms var(--ease-out-expo)` }}
          >
            <span className={styles.eyebrowDot} aria-hidden="true" />
            Enterprise AI Decision Platform
          </div>

          <h1
            id="hero-heading"
            className={styles.heading}
            data-hero-el="100"
            style={{ opacity: 0, transform: 'translateY(32px)', transition: `opacity 900ms var(--ease-out-expo), transform 900ms var(--ease-out-expo)` }}
          >
            The Decision Layer
            <br />
            <span className={styles.headingAccent}>Your Operations Need</span>
          </h1>

          <p
            className={styles.sub}
            data-hero-el="300"
            style={{ opacity: 0, transform: 'translateY(24px)', transition: `opacity 700ms var(--ease-out-expo), transform 700ms var(--ease-out-expo)` }}
          >
            BPOptima automates procurement, compliance, and financial decisions
            in under 450ms — with a complete audit trail your legal team will love.
          </p>

          <div
            className={styles.ctaGroup}
            data-hero-el="500"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: `opacity 600ms var(--ease-out-expo), transform 600ms var(--ease-out-expo)` }}
          >
            <Link href="/demo" className={styles.primaryBtn}>
              Request a Demo
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="#workflow" className={styles.ghostBtn}>
              <Play size={15} fill="currentColor" aria-hidden="true" />
              See How It Works
            </Link>
          </div>

          <div
            className={styles.socialProof}
            data-hero-el="700"
            style={{ opacity: 0, transition: `opacity 500ms var(--ease-out-expo)` }}
          >
            <div className={styles.stars} aria-label="5 star rating">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#F5B942" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <span className={styles.proofText}>
              Trusted by <strong>127 enterprise teams</strong> across 14 industries
            </span>
          </div>
        </div>

        {/* Console Mockup */}
        <div
          className={styles.consoleWrap}
          data-hero-el="1000"
          style={{ opacity: 0, transform: 'translateY(48px)', transition: `opacity 900ms var(--ease-out-expo), transform 900ms var(--ease-out-expo)` }}
        >
          <div className={styles.console}>
            {/* Chrome Bar */}
            <div className={styles.consoleChromeBar}>
              <div className={styles.trafficLights} aria-hidden="true">
                <span style={{ background: '#EF4444' }} />
                <span style={{ background: '#F5B942' }} />
                <span style={{ background: '#00C26F' }} />
              </div>
              <span className={styles.consoleTitle}>BPOptima Decision Console — v2.4.1</span>
              <span className={styles.liveBadge}>
                <span className={styles.liveDot} aria-hidden="true" />
                LIVE
              </span>
            </div>

            {/* Console Content */}
            <div className={styles.consoleContent}>
              {/* Left Panel — Request */}
              <div className={styles.consoleLeft}>
                <div className={styles.panelHeader}>
                  <span className={styles.panelLabel}>INCOMING REQUEST</span>
                </div>
                <pre className={styles.jsonBlock}>{`{
  "type": "purchase_order",
  "vendor": "GlobalChem Industries",
  "amount": 847293.00,
  "currency": "USD",
  "requestor": "Sarah M. / Procurement",
  "department": "Manufacturing",
  "priority": "standard",
  "policy_version": "2.1"
}`}</pre>
              </div>

              {/* Right Panel — Decision */}
              <div className={styles.consoleRight}>
                <div className={styles.panelHeader}>
                  <span className={styles.panelLabel}>ANALYSIS RESULT</span>
                  <span className={styles.confidence}>98.3% confidence</span>
                </div>

                {/* Policy Checks */}
                <div className={styles.policyList}>
                  {policyChecks.map((check, i) => (
                    <div
                      key={i}
                      className={`${styles.policyRow} ${check.status === 'warning' ? styles.policyWarning : styles.policySuccess}`}
                    >
                      <span className={styles.policyIcon}>{check.icon}</span>
                      <span className={styles.policyLabel}>{check.label}</span>
                    </div>
                  ))}
                </div>

                {/* Decision */}
                <div className={styles.decisionResult}>
                  <div className={styles.approvedBadge}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5"/>
                    </svg>
                    APPROVED
                  </div>
                  <div className={styles.decisionMeta}>
                    <span><span className={styles.monoVal}>98.3%</span> confidence</span>
                    <span><span className={styles.monoVal}>312ms</span> latency</span>
                    <span className={styles.auditId}>BP-2024-001847-PROC</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
