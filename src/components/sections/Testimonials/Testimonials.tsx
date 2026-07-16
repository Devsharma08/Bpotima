'use client';

import { useEffect, useRef } from 'react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote:
      "BPOptima reduced our procurement cycle from 11 days to under 4 hours. It's not automation — it's decision infrastructure. Every CFO should be asking why they don't have this already.",
    name: 'Sarah Chen',
    title: 'VP of Procurement',
    company: 'Fortune 100 Manufacturer',
    size: 'featured',
  },
  {
    quote:
      "The audit trail alone justified the investment. Our compliance team now has a complete record of every risk decision with full reasoning attached. Regulators love it.",
    name: 'Marcus Liu',
    title: 'Head of Risk',
    company: 'Global Financial Institution',
    size: 'standard',
  },
  {
    quote:
      "Prior authorization approvals that took 3 days now happen in 4 minutes. That's not incremental improvement — that's transformational. Our patients notice.",
    name: 'Priya Sharma',
    title: 'Chief Operating Officer',
    company: 'Regional Health System',
    size: 'standard',
  },
];

const stats = [
  { value: '11 days', arrow: '4 hours', label: 'Procurement cycle time' },
  { value: '3 days', arrow: '4 minutes', label: 'Healthcare prior auth' },
  { value: '94%', label: 'Customer retention rate' },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const cards = section.querySelectorAll('[data-t-card]');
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
      { threshold: 0.1 }
    );
    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.section} ref={sectionRef} aria-labelledby="test-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.eyebrow}>Customer Stories</div>
          <h2 id="test-heading" className={styles.heading}>
            What Changes When Decisions Are Automatic
          </h2>
        </div>

        {/* Stats row */}
        <div className={styles.statsRow}>
          {stats.map((s, i) => (
            <div key={i} className={styles.statItem}>
              <div className={styles.statValues}>
                {s.arrow ? (
                  <>
                    <span className={styles.statBefore}>{s.value}</span>
                    <span className={styles.statArrow}>→</span>
                    <span className={styles.statAfter}>{s.arrow}</span>
                  </>
                ) : (
                  <span className={styles.statAfter}>{s.value}</span>
                )}
              </div>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Testimonial Cards */}
        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <blockquote
              key={t.name}
              className={`${styles.card} ${t.size === 'featured' ? styles.cardFeatured : ''}`}
              data-t-card
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className={styles.accentBar} aria-hidden="true" />
              <div className={styles.quoteIcon} aria-hidden="true">&ldquo;</div>
              <p className={styles.quote}>{t.quote}</p>
              <footer className={styles.attribution}>
                <div className={styles.avatar} aria-hidden="true">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className={styles.person}>
                  <cite className={styles.name}>{t.name}</cite>
                  <span className={styles.role}>{t.title}, {t.company}</span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
