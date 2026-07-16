'use client';

import styles from './Problem.module.css';

export default function Problem() {
  return (
    <section className={styles.section} aria-labelledby="problem-heading">
      <div className={styles.container}>
        <div className={styles.eyebrow}>The Challenge</div>
        <h2 id="problem-heading" className={styles.heading}>
          Enterprise decisions aren't difficult.
          <br />
          <span className={styles.accent}>Enterprise evidence is.</span>
        </h2>
        <div className={styles.divider} aria-hidden="true" />
        <p className={styles.text}>
          Regulated industries process millions of invoices, medical charts, voice logs, and legacy PDFs daily.
          The bottleneck is not executing the rules — it is parsing the unstructured evidence.
        </p>
      </div>
    </section>
  );
}
