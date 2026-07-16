'use client';

import Navbar from '@/components/layout/Navbar/Navbar';
import Footer from '@/components/layout/Footer/Footer';
import Link from 'next/link';
import { useState } from 'react';
import { Shield, Lock, FileCheck, Eye, ChevronDown, CheckCircle2 } from 'lucide-react';
import styles from './Security.module.css';

const certifications = [
  { name: 'SOC 2 Type II', desc: 'Audited annually by independent CPA. Evaluated on security, availability, and confidentiality.' },
  { name: 'ISO 27001', desc: 'Global security standard certification validating our information security management system.' },
  { name: 'HIPAA Compliant', desc: 'Meets all administrative, physical, and technical safeguard specifications for PHI.' },
  { name: 'GDPR / CCPA', desc: 'Strict data protection controls ensuring personal data rights and region-specific residency.' },
];

const layers = [
  {
    id: 'network',
    icon: Shield,
    title: 'Network & Infrastructure Security',
    desc: 'Fully isolated VPC architecture running behind cloud enterprise firewalls with continuous DDoS mitigation (WAF). All public endpoints route through global CDN traffic filtering.',
  },
  {
    id: 'application',
    icon: CpuIcon, // Wait, CPU isn't imported, let's use standard Lock or Eye
    title: 'Application & Access Governance',
    desc: 'Support for SAML SSO, strict multi-factor authentication (MFA), role-based access control (RBAC), and session timeouts. Endpoints protected against OWASP Top 10 vulnerabilities.',
  },
  {
    id: 'data',
    icon: Lock,
    title: 'Data Protection & Residency',
    desc: 'All customer data encrypted at rest using AES-256 and in transit with TLS 1.3. Databases are isolated per tenant with options for US, EU, or APAC regional data residency.',
  },
  {
    id: 'audit',
    icon: FileCheck,
    title: 'Continuous Monitoring & Audit Log',
    desc: 'Every configuration change, login event, and policy execution is immutably logged. Continuous automated compliance checks run against our codebase.',
  },
];

// Helper to pass simple component
function CpuIcon() {
  return <span style={{ fontStyle: 'normal' }}>⚡</span>;
}

export default function SecurityPage() {
  const [openLayer, setOpenLayer] = useState<string | null>('network');

  return (
    <>
      <Navbar />
      <main id="main">
        {/* Hero */}
        <section className={styles.hero} aria-labelledby="sec-title">
          <div className={styles.bgGrid} />
          <div className={styles.bgGlow} />
          <div className={styles.heroContainer}>
            <div className={styles.eyebrow}>TRUST & SECURITY</div>
            <h1 id="sec-title" className={styles.title}>
              Enterprise Security
              <br />
              <span className={styles.titleAccent}>By Design</span>
            </h1>
            <p className={styles.sub}>
              BPOptima maintains rigorous security standards to protect your operational data.
              SOC 2 Type II certified, fully encrypted, and built for strict compliance.
            </p>
            <div className={styles.heroCta}>
              <Link href="/demo" className={styles.primaryBtn}>
                Download Security Whitepaper
              </Link>
            </div>
          </div>
        </section>

        {/* Certifications Grid */}
        <section className={styles.certSection} aria-label="Security Certifications">
          <div className={styles.container}>
            <div className={styles.certGrid}>
              {certifications.map((cert) => (
                <div key={cert.name} className={styles.certCard}>
                  <div className={styles.certIcon}>✓</div>
                  <h3 className={styles.certName}>{cert.name}</h3>
                  <p className={styles.certDesc}>{cert.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Security Architecture (Accordion) */}
        <section className={styles.archSection} aria-labelledby="arch-heading">
          <div className={styles.container}>
            <div className={styles.archLayout}>
              {/* Left Column */}
              <div className={styles.archLeft}>
                <h2 id="arch-heading" className={styles.archHeading}>
                  Defense in Depth
                </h2>
                <p className={styles.archText}>
                  We protect your corporate infrastructure at every layer. Expand the sections to review
                  our structural security protocols.
                </p>

                <div className={styles.accordion}>
                  {layers.map((layer) => {
                    const Icon = layer.icon;
                    const isOpen = openLayer === layer.id;
                    return (
                      <div key={layer.id} className={`${styles.accordionItem} ${isOpen ? styles.itemOpen : ''}`}>
                        <button
                          className={styles.accordionHeader}
                          onClick={() => setOpenLayer(isOpen ? null : layer.id)}
                          aria-expanded={isOpen}
                        >
                          <div className={styles.headerTitleWrap}>
                            <Icon />
                            <span>{layer.title}</span>
                          </div>
                          <ChevronDown size={16} className={styles.chevron} aria-hidden="true" />
                        </button>
                        {isOpen && (
                          <div className={styles.accordionBody}>
                            <p>{layer.desc}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column (Visual placeholder card) */}
              <div className={styles.archRight}>
                <div className={styles.securityBox}>
                  <div className={styles.securityHeader}>
                    <Lock size={14} className={styles.securityIcon} aria-hidden="true" />
                    <span>ENCRYPTION SYSTEM</span>
                  </div>
                  <ul className={styles.securityList} role="list">
                    <li>
                      <CheckCircle2 size={16} className={styles.checkIcon} aria-hidden="true" />
                      <div>
                        <strong>AES-256 Storage</strong>
                        <p>Database and backup levels encrypted at rest</p>
                      </div>
                    </li>
                    <li>
                      <CheckCircle2 size={16} className={styles.checkIcon} aria-hidden="true" />
                      <div>
                        <strong>TLS 1.3 Transport</strong>
                        <p>All client API connection requests force SSL/TLS</p>
                      </div>
                    </li>
                    <li>
                      <CheckCircle2 size={16} className={styles.checkIcon} aria-hidden="true" />
                      <div>
                        <strong>Continuous Scans</strong>
                        <p>Weekly penetration checks by external security teams</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Data Privacy Section */}
        <section className={styles.privacySection} aria-labelledby="privacy-heading">
          <div className={styles.container}>
            <div className={styles.privacyContent}>
              <h2 id="privacy-heading" className={styles.privacyHeading}>
                Your Data Is Yours. Period.
              </h2>
              <p className={styles.privacyText}>
                We do not train our machine learning models on your proprietary business decisions or data payloads.
                Our architecture guarantees absolute data isolation per client tenant.
              </p>
              <div className={styles.privacyGrid}>
                <div className={styles.privacyItem}>
                  <strong>Zero Training Use</strong>
                  <p>Client operational data remains private and excluded from global model training pipelines.</p>
                </div>
                <div className={styles.privacyItem}>
                  <strong>Tenant Isolation</strong>
                  <p>Logical database isolation ensures your operational queries never cross boundaries.</p>
                </div>
                <div className={styles.privacyItem}>
                  <strong>Right to Deletion</strong>
                  <p>Request data purge at any time. We support compliance audits for data disposal logs.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
