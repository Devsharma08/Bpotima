'use client';

import { useEffect, useRef } from 'react';
import styles from './LogoBar.module.css';

const logos = [
  { name: 'SAP', svg: `<svg viewBox="0 0 80 28" fill="currentColor"><text x="0" y="22" font-family="Arial" font-weight="800" font-size="26">SAP</text></svg>` },
  { name: 'Oracle', svg: `<svg viewBox="0 0 110 28" fill="currentColor"><text x="0" y="22" font-family="Arial" font-weight="700" font-size="22">ORACLE</text></svg>` },
  { name: 'Microsoft', svg: `<svg viewBox="0 0 140 28" fill="currentColor"><text x="0" y="22" font-family="Arial" font-weight="400" font-size="20">Microsoft</text></svg>` },
  { name: 'Salesforce', svg: `<svg viewBox="0 0 140 28" fill="currentColor"><text x="0" y="22" font-family="Arial" font-weight="600" font-size="20">Salesforce</text></svg>` },
  { name: 'Workday', svg: `<svg viewBox="0 0 120 28" fill="currentColor"><text x="0" y="22" font-family="Arial" font-weight="500" font-size="20">Workday</text></svg>` },
  { name: 'ServiceNow', svg: `<svg viewBox="0 0 150 28" fill="currentColor"><text x="0" y="22" font-family="Arial" font-weight="600" font-size="20">ServiceNow</text></svg>` },
  { name: 'Siemens', svg: `<svg viewBox="0 0 120 28" fill="currentColor"><text x="0" y="22" font-family="Arial" font-weight="400" font-size="20">Siemens</text></svg>` },
];

export default function LogoBar() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add(styles.visible); obs.unobserve(el); } },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className={styles.logoBar} aria-label="Trusted by leading enterprises">
      <div className={styles.inner}>
        <p className={styles.label}>Trusted by leading enterprises worldwide</p>
        <div className={styles.logos} ref={ref} data-stagger>
          {logos.map((logo) => (
            <div
              key={logo.name}
              className={styles.logoItem}
              title={logo.name}
              aria-label={logo.name}
              dangerouslySetInnerHTML={{ __html: logo.svg }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
