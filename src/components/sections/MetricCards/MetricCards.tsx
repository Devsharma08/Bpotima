'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './MetricCards.module.css';

interface MetricCardProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  trend?: { direction: 'up' | 'down'; value: string };
  description: string;
}

function MetricCard({ value, prefix = '', suffix = '', decimals = 0, label, trend, description }: MetricCardProps) {
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.unobserve(el); } },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();
    const easeOutExpo = (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

    const raf = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      setCount(parseFloat((value * easeOutExpo(progress)).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [inView, value, decimals]);

  return (
    <div className={styles.card} ref={ref} data-reveal>
      <div className={styles.accentBar} aria-hidden="true" />
      <div
        className={styles.value}
        aria-label={`${prefix}${value}${suffix}`}
      >
        {prefix}<span className={styles.number}>{decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString()}</span>{suffix}
      </div>
      <div className={styles.label}>{label}</div>
      <p className={styles.description}>{description}</p>
      {trend && (
        <div className={`${styles.trend} ${trend.direction === 'up' ? styles.trendUp : styles.trendDown}`}>
          {trend.direction === 'up' ? '↑' : '↓'} {trend.value}
        </div>
      )}
    </div>
  );
}

const metrics: MetricCardProps[] = [
  {
    value: 450,
    suffix: 'M+',
    label: 'Decisions Processed',
    description: 'Automated decisions across procurement, compliance, and finance globally.',
    trend: { direction: 'up', value: '32% YoY' },
  },
  {
    value: 98.7,
    suffix: '%',
    decimals: 1,
    label: 'AI Accuracy Rate',
    description: 'Decision precision validated against human expert review across all verticals.',
    trend: { direction: 'up', value: '2.1% MoM' },
  },
  {
    value: 450,
    prefix: '<',
    suffix: 'ms',
    label: 'Average Latency (P99)',
    description: 'End-to-end decision time from request submission to audit-logged outcome.',
  },
];

export default function MetricCards() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const cards = section.querySelectorAll('[data-reveal]');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealed);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -80px 0px' }
    );
    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.section} ref={sectionRef} aria-label="Key metrics">
      <div className={styles.container}>
        <div className={styles.grid} data-stagger>
          {metrics.map((m) => (
            <MetricCard key={m.label} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}
