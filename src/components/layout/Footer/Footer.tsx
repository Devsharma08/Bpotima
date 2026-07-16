import Link from 'next/link';
import styles from './Footer.module.css';

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Decision Engine', href: '/product' },
      { label: 'Audit Intelligence', href: '/product' },
      { label: 'Process Automation', href: '/product' },
      { label: 'Integrations', href: '/product' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { label: 'Architecture', href: '/platform' },
      { label: 'Security & Compliance', href: '/security' },
      { label: 'API Reference', href: '/docs' },
      { label: 'Status', href: 'https://status.bpoptima.com' },
      { label: 'Changelog', href: '/changelog' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/company' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
      { label: 'Press', href: '/press' },
      { label: 'Partners', href: '/partners' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Case Studies', href: '/blog' },
      { label: 'Blog', href: '/blog' },
      { label: 'Security Report', href: '/security' },
      { label: 'Request Demo', href: '/demo' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Top row */}
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="#4D8DFF" fillOpacity="0.15" />
                <rect x="1" y="1" width="30" height="30" rx="7" stroke="#4D8DFF" strokeOpacity="0.4" strokeWidth="1" />
                <path d="M8 16L13 11L18 16L13 21L8 16Z" fill="#4D8DFF" />
                <path d="M15 12L20 7L25 12L20 17L15 12Z" fill="#4D8DFF" fillOpacity="0.6" />
              </svg>
              <span className={styles.logoText}>BPOptima</span>
            </Link>
            <p className={styles.tagline}>
              The enterprise AI decision platform for operations that can&apos;t afford to be wrong.
            </p>
            <div className={styles.social}>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav Columns */}
          <nav className={styles.navColumns} aria-label="Footer navigation">
            {columns.map((col) => (
              <div key={col.title} className={styles.navCol}>
                <h3 className={styles.colTitle}>{col.title}</h3>
                <ul className={styles.linkList} role="list">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={styles.navLink}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Legal bar */}
        <div className={styles.legal}>
          <span className={styles.copyright}>© 2026 BPOptima Inc. All rights reserved.</span>
          <nav className={styles.legalLinks} aria-label="Legal navigation">
            {['Privacy Policy', 'Terms of Service', 'Security', 'DPA'].map((item, i) => (
              <span key={item}>
                {i > 0 && <span className={styles.separator} aria-hidden="true">·</span>}
                <Link href="/" className={styles.legalLink}>{item}</Link>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
