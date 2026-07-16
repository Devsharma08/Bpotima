'use client';

import Navbar from '@/components/layout/Navbar/Navbar';
import Footer from '@/components/layout/Footer/Footer';
import Link from 'next/link';
import styles from './Pricing.module.css';

const plans = [
  {
    name: 'Growth',
    price: '$2,400',
    period: '/month',
    desc: 'For small operations scaling automated compliance & billing checks.',
    features: [
      'Up to 100,000 decisions / month',
      'Policy Engine configuration board',
      'Shared tenant architecture',
      '20+ out-of-the-box integrations',
      'Email and chat support (24h)',
    ],
    cta: 'Start Growth Tier',
    primary: false,
  },
  {
    name: 'Enterprise Scale',
    price: '$8,500',
    period: '/month',
    desc: 'Our signature tier for multi-region high-throughput organizations.',
    features: [
      'Up to 1,000,000 decisions / month',
      'Deterministic latency guarantee (<450ms P99)',
      'Isolated private tenant / regional residency',
      '200+ native ERP & custom API integrations',
      'Dedicated solutions engineer support (SLA)',
      'SOC 2 audits & custom policy matrix audits',
    ],
    cta: 'Talk to Solutions Architect',
    primary: true,
  },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        {/* Hero */}
        <section className={styles.hero} aria-labelledby="pricing-title">
          <div className={styles.bgGrid} />
          <div className={styles.bgGlow} />
          <div className={styles.heroContainer}>
            <div className={styles.eyebrow}>TRANSPARENT PRICING</div>
            <h1 id="pricing-title" className={styles.title}>
              Deterministic Plans
              <br />
              <span className={styles.titleAccent}>For Your Operations</span>
            </h1>
            <p className={styles.sub}>
              Simple pricing structures aligned directly to decision volumes and latency SLAs.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className={styles.cardsSection} aria-label="Available plans">
          <div className={styles.container}>
            <div className={styles.grid}>
              {plans.map((plan) => (
                <div key={plan.name} className={`${styles.card} ${plan.primary ? styles.cardPrimary : ''}`}>
                  {plan.primary && <div className={styles.popularBadge}>RECOMMENDED FOR ENTERPRISE</div>}
                  <h3 className={styles.planName}>{plan.name}</h3>
                  <div className={styles.priceRow}>
                    <span className={styles.price}>{plan.price}</span>
                    <span className={styles.period}>{plan.period}</span>
                  </div>
                  <p className={styles.planDesc}>{plan.desc}</p>
                  <div className={styles.divider} aria-hidden="true" />
                  <ul className={styles.features} role="list">
                    {plan.features.map((f, idx) => (
                      <li key={idx} className={styles.featureItem}>
                        <span className={styles.checkIcon} aria-hidden="true">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className={`${styles.ctaBtn} ${plan.primary ? styles.ctaPrimary : styles.ctaGhost}`}>
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
