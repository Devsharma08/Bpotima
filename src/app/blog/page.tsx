'use client';

import Navbar from '@/components/layout/Navbar/Navbar';
import Footer from '@/components/layout/Footer/Footer';
import Link from 'next/link';
import styles from './Blog.module.css';

const posts = [
  {
    title: 'Introducing Decision Engine v2.4',
    date: 'July 12, 2026',
    author: 'Elena Rostova',
    desc: 'Deep dive into our latest performance optimizations bringing P99 latency below 450ms globally.',
  },
  {
    title: 'How to Automate Prior Authorization in Healthcare Operations',
    date: 'June 28, 2026',
    author: 'Sarah Chen',
    desc: 'A structural guide to mapping complex regulatory policies to automated software decision engines.',
  },
  {
    title: 'Reducing Procurement Cycle Times by 80%',
    date: 'May 14, 2026',
    author: 'David Miller',
    desc: 'Case study analysis of a Fortune 100 manufacturer integrating BPOptima into SAP S/4HANA workflows.',
  },
];

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        {/* Hero */}
        <section className={styles.hero} aria-labelledby="blog-title">
          <div className={styles.bgGrid} />
          <div className={styles.bgGlow} />
          <div className={styles.heroContainer}>
            <div className={styles.eyebrow}>BPOPTIMA INSIGHTS</div>
            <h1 id="blog-title" className={styles.title}>
              Operational Intelligence
              <br />
              <span className={styles.titleAccent}>& Tech Deep-Dives</span>
            </h1>
            <p className={styles.sub}>
              Read our latest research, engineering insights, and client implementation stories.
            </p>
          </div>
        </section>

        {/* Posts Grid */}
        <section className={styles.postsSection} aria-label="Blog posts list">
          <div className={styles.container}>
            <div className={styles.grid}>
              {posts.map((post) => (
                <article key={post.title} className={styles.card}>
                  <span className={styles.date}>{post.date} · By {post.author}</span>
                  <h3 className={styles.postTitle}>{post.title}</h3>
                  <p className={styles.postDesc}>{post.desc}</p>
                  <Link href="/blog" className={styles.readLink}>
                    Read Article →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
