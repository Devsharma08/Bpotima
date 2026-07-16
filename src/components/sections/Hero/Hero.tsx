'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [animationStep, setAnimationStep] = useState(0); // 0: ingesting, 1: evaluating, 2: decided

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

  // Animation cycle loop
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationStep((s) => (s + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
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
              Book Workflow Session
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="#workflow" className={styles.ghostBtn}>
              <Play size={15} fill="currentColor" aria-hidden="true" />
              Watch Decision Flow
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
                  <span className={styles.panelLabel}>INCOMING EVIDENCE</span>
                </div>
                {animationStep === 0 ? (
                  <div className={styles.evidenceStream}>
                    <div className={styles.loadingPulse}>Reading unstructured data...</div>
                    <pre className={styles.streamText}>
                      {`> Ingesting PDF file...
> OCR parsing invoice...
> Table columns matching...`}
                    </pre>
                  </div>
                ) : (
                  <pre className={styles.jsonBlock}>{`{
  "type": "purchase_order",
  "vendor": "GlobalChem Industries",
  "amount": 847293.00,
  "currency": "USD",
  "requestor": "Sarah M.",
  "department": "Manufacturing"
}`}</pre>
                )}
              </div>

              {/* Right Panel — Decision */}
              <div className={styles.consoleRight}>
                <div className={styles.panelHeader}>
                  <span className={styles.panelLabel}>DECISION WORKFLOW</span>
                  {animationStep === 2 && (
                    <span className={styles.confidence}>98.3% confidence</span>
                  )}
                </div>

                {/* Policy Checks */}
                <div className={styles.policyList}>
                  {/* Step 1 */}
                  <div className={`${styles.policyRow} ${
                    animationStep === 0 ? styles.policyInactive :
                    animationStep === 1 ? styles.policyProcessing : styles.policySuccess
                  }`}>
                    <span className={styles.policyIcon}>
                      {animationStep === 0 ? '○' : animationStep === 1 ? '●' : '✓'}
                    </span>
                    <span className={styles.policyLabel}>Procurement Policy Validation</span>
                  </div>

                  {/* Step 2 */}
                  <div className={`${styles.policyRow} ${
                    animationStep === 0 ? styles.policyInactive :
                    animationStep === 1 ? styles.policyProcessing : styles.policySuccess
                  }`}>
                    <span className={styles.policyIcon}>
                      {animationStep === 0 ? '○' : animationStep === 1 ? '●' : '✓'}
                    </span>
                    <span className={styles.policyLabel}>Budget Authorization Thresholds</span>
                  </div>

                  {/* Step 3 */}
                  <div className={`${styles.policyRow} ${
                    animationStep === 0 ? styles.policyInactive :
                    animationStep === 1 ? styles.policyInactive : styles.policyWarning
                  }`}>
                    <span className={styles.policyIcon}>
                      {animationStep === 2 ? '⚠' : '○'}
                    </span>
                    <span className={styles.policyLabel}>Vendor Risk Assessment Profile</span>
                  </div>
                </div>

                {/* Decision Badge & Outcome */}
                <div className={styles.decisionResult}>
                  {animationStep === 0 ? (
                    <div className={styles.badgeInactive}>WAITING</div>
                  ) : animationStep === 1 ? (
                    <div className={styles.badgeProcessing}>PROCESSING...</div>
                  ) : (
                    <>
                      <div className={styles.badgeApproved}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                          <path d="M20 6 9 17l-5-5"/>
                        </svg>
                        APPROVED
                      </div>
                      <div className={styles.businessOutcome}>
                        <div className={styles.outcomeLine}>✓ ERP updated: SAP S/4HANA entry recorded</div>
                        <div className={styles.outcomeLine}>✓ Audit Sealed: Token BP-2024-PROC</div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
