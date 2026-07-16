'use client';

import Navbar from '@/components/layout/Navbar/Navbar';
import Footer from '@/components/layout/Footer/Footer';
import Link from 'next/link';
import { Database, ShieldAlert, Cpu, GitBranch, ArrowRight, Settings } from 'lucide-react';
import styles from './Platform.module.css';

const capabilities = [
  {
    icon: Cpu,
    title: 'Decision Engine',
    metric: '<450ms P99 latency',
    desc: 'BPOptima parses complex business rules, policy constraints, and real-time data signals in milliseconds. Every decision is fully traceable and explainable.',
  },
  {
    icon: Database,
    title: 'Policy Engine',
    metric: '847 policy dimensions, real-time',
    desc: 'Define, version, and enforce corporate compliance rules. Modify policy configurations instantly in production without deploying any new code.',
  },
  {
    icon: ShieldAlert,
    title: 'Audit Intelligence',
    metric: '100% traceable, immutable log',
    desc: 'Tamper-proof, cryptographically sealed ledger logs every decision request, parameter, rule evaluation, and final routing action.',
  },
  {
    icon: GitBranch,
    title: 'Process Orchestration',
    metric: 'End-to-end workflow automation',
    desc: 'Seamlessly orchestrate complex workflows across multiple divisions. Automatically flag outliers and route exceptions to human-in-the-loop reviewers.',
  },
];

const specifications = [
  { label: 'Latency (P99)', val: '<450ms' },
  { label: 'Uptime SLA', val: '99.99%' },
  { label: 'Data Encryption (At Rest)', val: 'AES-256' },
  { label: 'Data Encryption (In Transit)', val: 'TLS 1.3' },
  { label: 'Audit Log Storage', val: 'Immutable' },
];

const apiCode = `POST /api/v1/decisions
Host: api.bpoptima.com
Authorization: Bearer bp_live_...

{
  "engine_id": "eng_procure_v2",
  "payload": {
    "purchase_amount_usd": 847293,
    "requestor_role": "Procurement Director",
    "vendor": "GlobalChem Industries"
  }
}

----------------------------------------
RESPONSE: 200 OK
{
  "decision_id": "BP-2024-001847-PROC",
  "verdict": "APPROVED",
  "confidence_score": 0.983,
  "execution_time_ms": 312,
  "matched_policies": [
    "pol_procurement_v2.1",
    "pol_budget_limit"
  ]
}`;

export default function PlatformPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        {/* Hero */}
        <section className={styles.hero} aria-labelledby="platform-title">
          <div className={styles.bgGrid} />
          <div className={styles.bgGlow} />
          <div className={styles.heroContainer}>
            <div className={styles.eyebrow}>PLATFORM ARCHITECTURE</div>
            <h1 id="platform-title" className={styles.title}>
              The Infrastructure
              <br />
              <span className={styles.titleAccent}>Behind Every Decision</span>
            </h1>
            <p className={styles.sub}>
              Built for high-volume corporate operations. SOC 2 compliant,
              cryptographically auditable, and running on sub-450ms latency.
            </p>
            <div className={styles.heroCta}>
              <Link href="/docs" className={styles.primaryBtn}>
                API Documentation
              </Link>
              <Link href="#architecture" className={styles.ghostBtn}>
                Architecture Details
              </Link>
            </div>
          </div>
        </section>

        {/* Platform Capabilities */}
        <section className={styles.capabilitiesSection} aria-label="Core platform capabilities">
          <div className={styles.container}>
            <div className={styles.capabilitiesGrid}>
              {capabilities.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div key={cap.title} className={styles.capCard}>
                    <div className={styles.iconWrap}>
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <h3 className={styles.capTitle}>{cap.title}</h3>
                    <div className={styles.capMetric}>{cap.metric}</div>
                    <p className={styles.capDesc}>{cap.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Architecture Specs */}
        <section id="architecture" className={styles.specsSection} aria-labelledby="specs-heading">
          <div className={styles.container}>
            <div className={styles.specsLayout}>
              {/* Left Column — Specs Info */}
              <div className={styles.specsLeft}>
                <h2 id="specs-heading" className={styles.specsHeading}>
                  Engineered for High-Stakes Operations
                </h2>
                <p className={styles.specsText}>
                  Our architecture guarantees deterministic executions. We combine high-throughput AI models
                  with strict policy guards to render decisions that always align with your compliance frameworks.
                </p>
                <div className={styles.specTable}>
                  {specifications.map((spec) => (
                    <div key={spec.label} className={styles.specRow}>
                      <span className={styles.specLabel}>{spec.label}</span>
                      <span className={styles.specVal}>{spec.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column — Diagram Box */}
              <div className={styles.specsRight}>
                <div className={styles.diagramBox}>
                  <div className={styles.diagramHeader}>
                    <Settings size={14} className={styles.diagramIcon} aria-hidden="true" />
                    <span>SYSTEM INTERNALS</span>
                  </div>
                  <div className={styles.diagramBody} aria-label="Architecture diagram flowchart">
                    <div className={styles.node}>Data Ingestion Layer</div>
                    <div className={styles.nodeLine} />
                    <div className={styles.nodeAccent}>BPOptima Policy & Risk Engine</div>
                    <div className={styles.nodeLine} />
                    <div className={styles.node}>Immutable Ledger / Audit Log</div>
                    <div className={styles.nodeLine} />
                    <div className={styles.node}>ERP & Route Integration</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Developer / API Section */}
        <section className={styles.apiSection} aria-labelledby="api-heading">
          <div className={styles.container}>
            <div className={styles.apiLayout}>
              {/* Left Info */}
              <div className={styles.apiLeft}>
                <h2 id="api-heading" className={styles.apiHeading}>
                  Built for Developers.
                  <br />
                  <span className={styles.headingMuted}>Loved by Architects.</span>
                </h2>
                <p className={styles.apiText}>
                  Integrate BPOptima into your system in minutes with standard REST/GraphQL endpoints.
                  Our production-ready SDKs are available in Python, TypeScript, Java, and Go.
                </p>
                <ul className={styles.apiFeatures} role="list">
                  <li>✓ RESTful & GraphQL endpoints</li>
                  <li>✓ Webhooks & real-time event streams</li>
                  <li>✓ Comprehensive OpenAPI 3.0 specs</li>
                  <li>✓ Full developer sandbox with mock payloads</li>
                </ul>
                <Link href="/docs" className={styles.apiLink}>
                  Read API Documentation <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              {/* Right Code */}
              <div className={styles.apiRight}>
                <div className={styles.codeBlockHeader}>
                  <span className={styles.dotRed} />
                  <span className={styles.dotAmber} />
                  <span className={styles.dotGreen} />
                  <span className={styles.codeTitle}>request_decision.sh</span>
                </div>
                <pre className={styles.codeContent}>
                  <code>{apiCode}</code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Technical CTA */}
        <section className={styles.ctaSection} aria-labelledby="cta-title">
          <div className={styles.bgGlowCTA} />
          <div className={styles.container}>
            <h2 id="cta-title" className={styles.ctaHeading}>
              Start a Technical Evaluation
            </h2>
            <p className={styles.ctaText}>
              Deep dive into security, latency testing, and system integrations with our solutions engineering team.
            </p>
            <div className={styles.ctaGroup}>
              <Link href="/demo" className={styles.ctaPrimary}>
                Schedule Technical Call
              </Link>
              <Link href="/contact" className={styles.ctaGhost}>
                Contact Sales
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
