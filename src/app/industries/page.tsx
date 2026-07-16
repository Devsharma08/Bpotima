'use client';

import Navbar from '@/components/layout/Navbar/Navbar';
import Footer from '@/components/layout/Footer/Footer';
import Link from 'next/link';
import { useState } from 'react';
import { Heart, Landmark, Factory, ShoppingBag, Landmark as GovtIcon, Shield, ArrowRight } from 'lucide-react';
import styles from './Industries.module.css';

const industries = [
  {
    id: 'healthcare',
    icon: Heart,
    name: 'Healthcare & Life Sciences',
    headline: 'Patient-First Prior Authorization & Medical Billing',
    problem: 'Healthcare providers lose millions annually due to prior authorization delays and claims processing friction.',
    solution: 'BPOptima automates coverage checks and prior authorizations instantly, ensuring clinical decisions align with insurance rules.',
    bullets: [
      'Prior authorizations resolved in under 4 minutes',
      'Instant insurance coverage checks on patient onboarding',
      'Automated medical billing policy checks before claim submission',
      '100% HIPAA compliance and full audit trail for medical reviews',
    ],
    regulations: 'HIPAA, SOC 2, HITRUST ready',
    metrics: [
      { label: 'Prior Auth Latency', val: '<4m' },
      { label: 'Policy Compliance', val: '99.99%' },
      { label: 'Average Savings/Yr', val: '$2.8M' },
    ],
  },
  {
    id: 'financial',
    icon: Landmark,
    name: 'Financial Services & Banking',
    headline: 'High-Throughput Loan Approvals & KYC Risk Scoring',
    problem: 'Manual underwriting processes introduce latency, inconsistency, and compliance risks.',
    solution: 'BPOptima evaluates loan requests, risk metrics, and KYC verification points deterministically in real-time.',
    bullets: [
      'Personal loan applications scored in under 800ms',
      'Automated KYC & AML compliance checks on user onboarding',
      'Custom risk weight configuration matrix',
      'Audit log sealed for SEC, FINRA, and OCC review compliance',
    ],
    regulations: 'SOC 2 Type II, SEC 17a-4, GDPR',
    metrics: [
      { label: 'Decision Latency', val: '<800ms' },
      { label: 'Audit Compliance', val: '100%' },
      { label: 'Underwriting Cost', val: '-40%' },
    ],
  },
  {
    id: 'manufacturing',
    icon: Factory,
    name: 'Manufacturing & Supply Chain',
    headline: 'Procurement Automation & Vendor Risk Scoring',
    problem: 'Supply chains are bottlenecked by slow manual vendor onboarding and invoice approval cycles.',
    solution: 'Automate high-volume inventory ordering, purchase order matching, and risk evaluation workflows.',
    bullets: [
      'Auto-approve standard vendor invoices under budget thresholds',
      'Real-time supplier rating and vendor risk profile analysis',
      'Direct integration with SAP S/4HANA, Oracle ERP, and NetSuite',
      'Outlier detection and intelligent routing for exception approvals',
    ],
    regulations: 'SOX compliance, ISO 9001 logic support',
    metrics: [
      { label: 'PO Approval Cycle', val: '<4 hrs' },
      { label: 'Auto-Approval Rate', val: '86%' },
      { label: 'Annual Admin Savings', val: '$1.4M' },
    ],
  },
  {
    id: 'retail',
    icon: ShoppingBag,
    name: 'Retail & Consumer Goods',
    headline: 'Vendor Onboarding & Automated Price Optimization',
    problem: 'Dynamic pricing policies and catalog audits suffer from processing latency.',
    solution: 'Deploy instant vendor profile auditing and automated policy enforcement for pricing overrides.',
    bullets: [
      'Catalog validation in real-time on merchant updates',
      'Auto-evaluate discount thresholds against regional policies',
      'Optimize supplier onboarding pipelines with automated logic',
    ],
    regulations: 'GDPR, CCPA, SOC 2 compliant',
    metrics: [
      { label: 'Onboarding Cycle', val: '-70%' },
      { label: 'Override Latency', val: '<120ms' },
      { label: 'Catalog Accuracy', val: '99.9%' },
    ],
  },
];

export default function IndustriesPage() {
  const [activeTab, setActiveTab] = useState('healthcare');
  const activeInd = industries.find((i) => i.id === activeTab) || industries[0];
  const ActiveIcon = activeInd.icon;

  return (
    <>
      <Navbar />
      <main id="main">
        {/* Hero */}
        <section className={styles.hero} aria-labelledby="ind-title">
          <div className={styles.bgGrid} />
          <div className={styles.bgGlow} />
          <div className={styles.heroContainer}>
            <div className={styles.eyebrow}>VERTICAL SOLUTIONS</div>
            <h1 id="ind-title" className={styles.title}>
              Built for the
              <br />
              <span className={styles.titleAccent}>Industry You Are In</span>
            </h1>
            <p className={styles.sub}>
              Corporate processes require specialized compliance rules and domain knowledge.
              BPOptima is purpose-built for highly regulated sectors.
            </p>
          </div>
        </section>

        {/* Tab Selection */}
        <section className={styles.tabSection} aria-label="Select your industry">
          <div className={styles.container}>
            <div className={styles.tabBar} role="tablist">
              {industries.map((ind) => {
                const Icon = ind.icon;
                return (
                  <button
                    key={ind.id}
                    role="tab"
                    aria-selected={activeTab === ind.id}
                    className={`${styles.tabBtn} ${activeTab === ind.id ? styles.tabBtnActive : ''}`}
                    onClick={() => setActiveTab(ind.id)}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{ind.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Panel Content */}
            <div className={styles.tabPanel} role="tabpanel" key={activeTab}>
              <div className={styles.panelLeft}>
                <div className={styles.panelHeader}>
                  <div className={styles.panelIconWrap}>
                    <ActiveIcon size={24} aria-hidden="true" />
                  </div>
                  <span className={styles.panelEyebrow}>{activeInd.name}</span>
                </div>

                <h2 className={styles.panelHeading}>{activeInd.headline}</h2>
                <p className={styles.panelProblem}>
                  <strong>The Challenge:</strong> {activeInd.problem}
                </p>
                <p className={styles.panelSolution}>
                  <strong>The Solution:</strong> {activeInd.solution}
                </p>

                <ul className={styles.bullets} role="list">
                  {activeInd.bullets.map((bullet, idx) => (
                    <li key={idx} className={styles.bulletItem}>
                      <span className={styles.bulletCheck} aria-hidden="true">✓</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.regsBadge}>
                  <Shield size={14} className={styles.regsIcon} aria-hidden="true" />
                  <span>Regulations: {activeInd.regulations}</span>
                </div>

                <Link href="/demo" className={styles.panelCta}>
                  Request {activeInd.name} Demo <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              <div className={styles.panelRight}>
                <div className={styles.metricsHeader}>TARGETED OUTCOMES</div>
                <div className={styles.metricsGrid}>
                  {activeInd.metrics.map((m, idx) => (
                    <div key={idx} className={styles.metricCard}>
                      <div className={styles.metricVal}>{m.val}</div>
                      <div className={styles.metricLabel}>{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global stats banner */}
        <section className={styles.statsBanner} aria-label="Performance stats">
          <div className={styles.container}>
            <div className={styles.bannerGrid}>
              <div className={styles.bannerItem}>
                <div className={styles.bannerVal}>14 Days</div>
                <div className={styles.bannerLabel}>Average deployment time</div>
              </div>
              <div className={styles.bannerItem}>
                <div className={styles.bannerVal}>127</div>
                <div className={styles.bannerLabel}>Enterprise clients live</div>
              </div>
              <div className={styles.bannerItem}>
                <div className={styles.bannerVal}>98.7%</div>
                <div className={styles.bannerLabel}>AI decision accuracy</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
