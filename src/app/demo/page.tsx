'use client';

import Navbar from '@/components/layout/Navbar/Navbar';
import Footer from '@/components/layout/Footer/Footer';
import { useState } from 'react';
import styles from '../contact/Contact.module.css';

export default function DemoPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', workflow: 'procurement' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main id="main">
        <section className={styles.section} aria-labelledby="demo-title">
          <div className={styles.bgGrid} />
          <div className={styles.bgGlow} />
          <div className={styles.container}>
            <div className={styles.layout}>
              {/* Left Column */}
              <div className={styles.left}>
                <h1 id="demo-title" className={styles.title}>
                  Book a Product
                  <br />
                  <span className={styles.titleAccent}>Demonstration</span>
                </h1>
                <p className={styles.sub}>
                  See how BPOptima processes high-volume decision payloads and policy configuration rules.
                  Our team will prepare a custom mock payload tailormade for your operational workflow.
                </p>
                <div className={styles.infoBlock}>
                  <strong>Session Duration</strong>
                  <p>30 Minutes</p>
                </div>
                <div className={styles.infoBlock}>
                  <strong>Deliverable</strong>
                  <p>Custom feasibility assessment & latency analysis</p>
                </div>
              </div>

              {/* Right Column */}
              <div className={styles.right}>
                <div className={styles.formCard}>
                  {submitted ? (
                    <div className={styles.success}>
                      <span className={styles.successIcon}>✓</span>
                      <h3>Demo Request Submitted</h3>
                      <p>A solutions engineer will reach out to schedule your demo.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className={styles.form}>
                      <div className={styles.field}>
                        <label htmlFor="name">Full Name</label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Sarah Jenkins"
                        />
                      </div>
                      <div className={styles.field}>
                        <label htmlFor="email">Work Email</label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="sarah@company.com"
                        />
                      </div>
                      <div className={styles.field}>
                        <label htmlFor="company">Company Name</label>
                        <input
                          type="text"
                          id="company"
                          required
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="Acme Corporation"
                        />
                      </div>
                      <div className={styles.field}>
                        <label htmlFor="workflow">Primary Decision Workflow</label>
                        <select
                          id="workflow"
                          value={form.workflow}
                          onChange={(e) => setForm({ ...form, workflow: e.target.value })}
                          style={{
                            background: 'var(--bg-input)',
                            border: '1px solid var(--border-default)',
                            borderRadius: '10px',
                            padding: '12px 16px',
                            color: 'var(--text-primary)',
                            font: '400 15px var(--font-body)',
                            width: '100%',
                          }}
                        >
                          <option value="procurement">Procurement & Invoice Routing</option>
                          <option value="healthcare">Healthcare Prior Authorization</option>
                          <option value="compliance">KYC & Regulatory Compliance</option>
                          <option value="other">Custom API / Other workflow</option>
                        </select>
                      </div>
                      <button type="submit" className={styles.submitBtn}>
                        Schedule Demo Call
                      </button>
                    </form>
                  )}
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
