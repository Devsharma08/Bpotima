'use client';

import { useState } from 'react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote:
      "BPOptima reduced our procurement cycle from 11 days to under 4 hours. It's not automation — it's decision infrastructure. Every CFO should be asking why they don't have this already.",
    name: 'Sarah Chen',
    title: 'VP of Procurement',
    company: 'Fortune 100 Manufacturer',
  },
  {
    quote:
      "The audit trail alone justified the investment. Our compliance team now has a complete record of every risk decision with full reasoning attached. Regulators love it.",
    name: 'Marcus Liu',
    title: 'Head of Risk',
    company: 'Global Financial Institution',
  },
  {
    quote:
      "Prior authorization approvals that took 3 days now happen in 4 minutes. That's not incremental improvement — that's transformational. Our patients notice.",
    name: 'Priya Sharma',
    title: 'Chief Operating Officer',
    company: 'Regional Health System',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = testimonials[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className={styles.section} aria-labelledby="test-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.eyebrow}>Customer Stories</div>
          <h2 id="test-heading" className={styles.heading}>
            What Changes When Decisions Are Automatic
          </h2>
        </div>

        {/* Single Testimonial Viewer */}
        <div className={styles.viewerWrapper}>
          <blockquote className={styles.card}>
            <div className={styles.quoteIcon} aria-hidden="true">&ldquo;</div>
            <p className={styles.quote}>{current.quote}</p>
            <footer className={styles.attribution}>
              <div className={styles.avatar} aria-hidden="true">
                {current.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div className={styles.person}>
                <cite className={styles.name}>{current.name}</cite>
                <span className={styles.role}>{current.title}, {current.company}</span>
              </div>
            </footer>
          </blockquote>

          {/* Manual Navigation */}
          <div className={styles.navControls}>
            <button onClick={handlePrev} className={styles.navBtn} aria-label="Previous testimonial">
              ←
            </button>
            <span className={styles.counterLabel}>
              {activeIndex + 1} / {testimonials.length}
            </span>
            <button onClick={handleNext} className={styles.navBtn} aria-label="Next testimonial">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
