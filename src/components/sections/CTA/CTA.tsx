'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import styles from './CTA.module.css';

export default function CTA() {
  const lineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          line.classList.add(styles.lineActive);
          obs.unobserve(section);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.section} ref={sectionRef} aria-labelledby="cta-heading">
      {/* Background */}
      <div className={styles.bgGlow} aria-hidden="true" />
      <div className={styles.bgGrid} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.eyebrow}>Ready to Transform Your Operations?</div>

        <h2 id="cta-heading" className={styles.heading}>
          Automate Your Decision
          <br />
          Infrastructure Today
        </h2>

        {/* Decision Flow Completion Line */}
        <div className={styles.line} ref={lineRef} aria-hidden="true" />

        <p className={styles.desc}>
          Join 127 enterprise teams that have eliminated manual decision bottlenecks.
          Your first automated decision happens in week one.
        </p>

        <div className={styles.ctaGroup}>
          <Link href="/demo" className={styles.primaryBtn}>
            Request a Demo
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link href="/contact" className={styles.ghostBtn}>
            <Phone size={15} aria-hidden="true" />
            Talk to Sales
          </Link>
        </div>

        <p className={styles.trust}>
          No commitment · 30-minute session · ROI guarantee
        </p>

        {/* Security Badges */}
        <div className={styles.badges}>
          {['SOC 2 Type II', 'ISO 27001', 'HIPAA', 'FedRAMP Ready', 'GDPR Compliant'].map((b) => (
            <span key={b} className={styles.badge}>{b}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
