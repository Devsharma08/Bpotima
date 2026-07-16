'use client';

import Navbar from '@/components/layout/Navbar/Navbar';
import Footer from '@/components/layout/Footer/Footer';
import Link from 'next/link';
import styles from './Company.module.css';

const leaders = [
  { name: 'Sarah Chen', role: 'Chief Executive Officer', bio: 'Former VP of Product at scale enterprise platform. Stanford CS.' },
  { name: 'David Miller', role: 'Chief Technology Officer', bio: 'Distinguished Engineer, spent 12 years building distributed infrastructure.' },
  { name: 'Elena Rostova', role: 'Head of AI Research', bio: 'PhD in Machine Learning. Published expert on explainable decision models.' },
];

export default function CompanyPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        {/* Hero */}
        <section className={styles.hero} aria-labelledby="about-title">
          <div className={styles.bgGrid} />
          <div className={styles.bgGlow} />
          <div className={styles.heroContainer}>
            <div className={styles.eyebrow}>OUR MISSION</div>
            <h1 id="about-title" className={styles.title}>
              Decision Infrastructure
              <br />
              <span className={styles.titleAccent}>For the Enterprise Night</span>
            </h1>
            <p className={styles.sub}>
              We believe business processes should not be bottlenecked by manual, legacy compliance checks.
              BPOptima builds the critical layer that makes decisions instant, explainable, and secure.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className={styles.storySection} aria-label="Our Story">
          <div className={styles.container}>
            <div className={styles.storyContent}>
              <h2 className={styles.sectionHeading}>The Core Philosophy</h2>
              <p className={styles.text}>
                Founded in 2023, BPOptima was built to solve a single problem: high-stakes enterprise decisions
                often take days to resolve due to fragmented data and manual review chains. We built a deterministic
                engine that combines custom policy layers with audit logs to deliver decisions in milliseconds.
              </p>
              <p className={styles.text}>
                We design and engineer our products with high intent and precision, delivering software that feels
                dependable, fast, and completely clear.
              </p>
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className={styles.teamSection} aria-labelledby="team-title">
          <div className={styles.container}>
            <h2 id="team-title" className={styles.teamHeading}>Leadership Team</h2>
            <div className={styles.teamGrid}>
              {leaders.map((leader) => (
                <div key={leader.name} className={styles.teamCard}>
                  <div className={styles.avatarWrap}>
                    {leader.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <h3 className={styles.memberName}>{leader.name}</h3>
                  <div className={styles.memberRole}>{leader.role}</div>
                  <p className={styles.memberBio}>{leader.bio}</p>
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
