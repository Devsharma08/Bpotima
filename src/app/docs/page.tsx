'use client';

import Navbar from '@/components/layout/Navbar/Navbar';
import Footer from '@/components/layout/Footer/Footer';
import Link from 'next/link';
import styles from './Docs.module.css';

export default function DocsPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        {/* Docs layout */}
        <div className={styles.layout}>
          {/* Sidebar */}
          <aside className={styles.sidebar} aria-label="Documentation sections">
            <div className={styles.group}>
              <span className={styles.groupLabel}>GETTING STARTED</span>
              <ul className={styles.list} role="list">
                <li><Link href="/docs" className={styles.activeLink}>Platform Overview</Link></li>
                <li><Link href="/docs" className={styles.link}>Quick Start Guide</Link></li>
                <li><Link href="/docs" className={styles.link}>System Requirements</Link></li>
              </ul>
            </div>
            <div className={styles.group}>
              <span className={styles.groupLabel}>CORE MODULES</span>
              <ul className={styles.list} role="list">
                <li><Link href="/docs" className={styles.link}>Decision Engine</Link></li>
                <li><Link href="/docs" className={styles.link}>Policy Editor</Link></li>
                <li><Link href="/docs" className={styles.link}>Audit Logging</Link></li>
                <li><Link href="/docs" className={styles.link}>Exception Routing</Link></li>
              </ul>
            </div>
          </aside>

          {/* Main content */}
          <article className={styles.content} aria-labelledby="docs-title">
            <h1 id="docs-title" className={styles.title}>Platform Overview</h1>
            <p className={styles.lead}>
              Welcome to the BPOptima documentation. Our enterprise platform provides a deterministic,
              scalable layer to automate operational decision-making.
            </p>

            <h2 className={styles.sectionTitle}>Key Concepts</h2>
            <p className={styles.text}>
              BPOptima coordinates operations across three primary modules:
            </p>
            <ul className={styles.bullets} role="list">
              <li>
                <strong>Decision Engine:</strong> The high-speed runtime execution layer evaluating JSON request payloads.
              </li>
              <li>
                <strong>Policy Engine:</strong> An admin interface and database storing organizational compliance rules.
              </li>
              <li>
                <strong>Audit Trail:</strong> An immutable ledger recording decision footprints.
              </li>
            </ul>

            <h2 className={styles.sectionTitle}>Quick Example Request</h2>
            <pre className={styles.codeBlock}>
              <code>{`curl -X POST https://api.bpoptima.com/v1/decisions \\
  -H "Authorization: Bearer bp_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "engine_id": "eng_procure_v2",
    "payload": {
      "amount": 847293
    }
  }'`}</code>
            </pre>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
