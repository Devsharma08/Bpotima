'use client';

import Navbar from '@/components/layout/Navbar/Navbar';
import Footer from '@/components/layout/Footer/Footer';
import { useState } from 'react';
import styles from './Contact.module.css';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main id="main">
        {/* Contact section */}
        <section className={styles.section} aria-labelledby="contact-title">
          <div className={styles.bgGrid} />
          <div className={styles.bgGlow} />
          <div className={styles.container}>
            <div className={styles.layout}>
              {/* Left Info */}
              <div className={styles.left}>
                <h1 id="contact-title" className={styles.title}>
                  Connect With Our
                  <br />
                  <span className={styles.titleAccent}>Solutions Team</span>
                </h1>
                <p className={styles.sub}>
                  Learn how BPOptima can automate your high-stakes operational workflows.
                  We respond to all enterprise requests within 2 business hours.
                </p>
                <div className={styles.infoBlock}>
                  <strong>General Inquiries</strong>
                  <p>hello@bpoptima.com</p>
                </div>
                <div className={styles.infoBlock}>
                  <strong>Enterprise Support</strong>
                  <p>support@bpoptima.com</p>
                </div>
              </div>

              {/* Right Form */}
              <div className={styles.right}>
                <div className={styles.formCard}>
                  {submitted ? (
                    <div className={styles.success}>
                      <span className={styles.successIcon}>✓</span>
                      <h3>Request Received</h3>
                      <p>A solutions architect will contact you shortly.</p>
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
                          placeholder="Acme Enterprise"
                        />
                      </div>
                      <div className={styles.field}>
                        <label htmlFor="message">How can BPOptima help?</label>
                        <textarea
                          id="message"
                          required
                          rows={4}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Tell us about the decision workflows you want to automate..."
                        />
                      </div>
                      <button type="submit" className={styles.submitBtn}>
                        Submit Request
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
