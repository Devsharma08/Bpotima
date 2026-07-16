'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import styles from './Navbar.module.css';

const navItems = [
  {
    label: 'Product',
    items: [
      { label: 'Decision Engine', desc: 'AI-powered decision automation', href: '/product' },
      { label: 'Audit Intelligence', desc: 'Complete explainability & logging', href: '/product' },
      { label: 'Policy Engine', desc: 'Rule-based policy enforcement', href: '/product' },
      { label: 'Integrations', desc: '200+ enterprise connectors', href: '/product' },
    ],
  },
  {
    label: 'Platform',
    items: [
      { label: 'Architecture', desc: 'Built for enterprise scale', href: '/platform' },
      { label: 'Security & Compliance', desc: 'SOC 2, ISO 27001, HIPAA', href: '/security' },
      { label: 'API Reference', desc: 'RESTful & GraphQL APIs', href: '/docs' },
    ],
  },
  {
    label: 'Industries',
    items: [
      { label: 'Healthcare', desc: 'Prior auth & compliance automation', href: '/industries' },
      { label: 'Financial Services', desc: 'Risk & approval workflows', href: '/industries' },
      { label: 'Manufacturing', desc: 'Procurement & supply chain', href: '/industries' },
      { label: 'Government', desc: 'Regulatory decision systems', href: '/industries' },
    ],
  },
  { label: 'Resources', href: '/blog' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 120);
  };

  return (
    <>
      <a href="#main" className={styles.skipLink}>Skip to main content</a>
      <nav
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className={styles.inner}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="#4D8DFF" fillOpacity="0.15"/>
              <rect x="1" y="1" width="30" height="30" rx="7" stroke="#4D8DFF" strokeOpacity="0.4" strokeWidth="1"/>
              <path d="M8 16L13 11L18 16L13 21L8 16Z" fill="#4D8DFF"/>
              <path d="M15 12L20 7L25 12L20 17L15 12Z" fill="#4D8DFF" fillOpacity="0.6"/>
              <path d="M15 20L20 15L25 20L20 25L15 20Z" fill="#4D8DFF" fillOpacity="0.3"/>
            </svg>
            <span className={styles.logoText}>BPOptima</span>
          </Link>

          {/* Desktop Nav */}
          <ul className={styles.navList} role="list">
            {navItems.map((item) => (
              <li
                key={item.label}
                className={styles.navItem}
                onMouseEnter={() => item.items && handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                {item.href ? (
                  <Link href={item.href} className={styles.navLink}>
                    {item.label}
                  </Link>
                ) : (
                  <button
                    className={styles.navLink}
                    aria-expanded={activeDropdown === item.label}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={`${styles.chevron} ${activeDropdown === item.label ? styles.chevronOpen : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                )}

                {item.items && activeDropdown === item.label && (
                  <div className={styles.dropdown} role="menu">
                    {item.items.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className={styles.dropdownItem}
                        role="menuitem"
                      >
                        <span className={styles.dropdownTitle}>{sub.label}</span>
                        <span className={styles.dropdownDesc}>{sub.desc}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* CTA Area */}
          <div className={styles.cta}>
            <Link href="/contact" className={styles.signIn}>Sign In</Link>
            <Link href="/demo" className={styles.demoBtn}>
              Request Demo
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className={styles.hamburger}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className={styles.mobileMenu} role="dialog" aria-label="Mobile navigation">
            <div className={styles.mobileBackdrop} onClick={() => setMobileOpen(false)} />
            <div className={styles.mobileDrawer}>
              <div className={styles.mobileHeader}>
                <Link href="/" className={styles.logo} onClick={() => setMobileOpen(false)}>
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                    <rect width="32" height="32" rx="8" fill="#4D8DFF" fillOpacity="0.15"/>
                    <path d="M8 16L13 11L18 16L13 21L8 16Z" fill="#4D8DFF"/>
                  </svg>
                  <span className={styles.logoText}>BPOptima</span>
                </Link>
                <button
                  className={styles.hamburger}
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>
              <nav className={styles.mobileNav}>
                {navItems.map((item) => (
                  <div key={item.label}>
                    <span className={styles.mobileSectionLabel}>{item.label}</span>
                    {item.items?.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className={styles.mobileNavItem}
                        onClick={() => setMobileOpen(false)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                    {item.href && !item.items && (
                      <Link
                        href={item.href}
                        className={styles.mobileNavItem}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>
              <div className={styles.mobileCta}>
                <Link href="/contact" className={styles.mobileSignIn} onClick={() => setMobileOpen(false)}>Sign In</Link>
                <Link href="/demo" className={styles.mobileDemoBtn} onClick={() => setMobileOpen(false)}>
                  Request Demo <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
