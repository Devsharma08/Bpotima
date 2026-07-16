'use client';

import Navbar from '@/components/layout/Navbar/Navbar';
import Footer from '@/components/layout/Footer/Footer';
import Link from 'next/link';
import styles from './Careers.module.css';

const positions = [
  { title: 'Senior Solutions Engineer', dept: 'Solutions Engineering', location: 'San Francisco, CA / Remote' },
  { title: 'Infrastructure Software Engineer (Rust)', dept: 'Engineering — Core Platform', location: 'Remote (US/EU)' },
  { title: 'Senior Product Designer', dept: 'Product Design', location: 'San Francisco, CA' },
  { title: 'Enterprise Account Executive', dept: 'Sales', location: 'New York, NY' },
];

export default function CareersPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        {/* Hero */}
        <section className={styles.hero} aria-labelledby="careers-title">
          <div className={styles.bgGrid} />
          <div className={styles.bgGlow} />
          <div className={styles.heroContainer}>
            <div className={styles.eyebrow}>CAREERS AT BPOPTIMA</div>
            <h1 id="careers-title" className={styles.title}>
              Build the Future of
              <br />
              <span className={styles.titleAccent}>Operational Intelligence</span>
            </h1>
            <p className={styles.sub}>
              Join a team of systems engineers, compilers experts, and product designers building high-intent, deterministic decision software.
            </p>
          </div>
        </section>

        {/* Positions */}
        <section className={styles.positionsSection} aria-labelledby="jobs-title">
          <div className={styles.container}>
            <h2 id="jobs-title" className={styles.jobsHeading}>Open Positions</h2>
            <div className={styles.jobsList}>
              {positions.map((pos) => (
                <div key={pos.title} className={styles.jobRow}>
                  <div className={styles.jobInfo}>
                    <h3 className={styles.jobTitle}>{pos.title}</h3>
                    <span className={styles.jobDept}>{pos.dept} · {pos.location}</span>
                  </div>
                  <Link href="/contact" className={styles.applyBtn}>
                    Apply Now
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
