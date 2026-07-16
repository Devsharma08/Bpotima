'use client';

import { useState } from 'react';
import styles from './ProductConsole.module.css';

const tabs = ['Decision Log', 'Policy Engine', 'Audit Trail', 'Integrations'] as const;
type Tab = typeof tabs[number];

const decisions = [
  {
    id: 'BP-2024-001847-PROC',
    status: 'APPROVED',
    title: 'Vendor Invoice #847-X',
    meta: '98.3% · 312ms · Proc Policy v2.1',
  },
  {
    id: 'BP-2024-001848-CONT',
    status: 'REVIEW',
    title: 'Contract Amendment C-019',
    meta: '74.1% · 1.2s · Risk Score: 68/100',
  },
  {
    id: 'BP-2024-001849-ONBD',
    status: 'DENIED',
    title: 'Vendor Onboarding: ZX Corp',
    meta: '31.2% · 89ms · Policy Violation',
  },
  {
    id: 'BP-2024-001850-FIN',
    status: 'APPROVED',
    title: 'Budget Reallocation Q4-2024',
    meta: '96.7% · 445ms · Finance Policy v3',
  },
];

const policyItems = [
  { name: 'Procurement Policy v2.1', rules: 23, active: true },
  { name: 'Vendor Risk Threshold', rules: 8, active: true },
  { name: 'Budget Authorization Matrix', rules: 15, active: true },
  { name: 'Compliance Checklist HIPAA', rules: 41, active: false },
];

const auditItems = [
  { time: '14:23:47', event: 'Decision rendered: APPROVED', id: 'BP-001847' },
  { time: '14:23:46', event: 'Risk assessment completed: 68/100', id: 'BP-001847' },
  { time: '14:23:45', event: 'Policy check: 5 of 5 passed', id: 'BP-001847' },
  { time: '14:23:44', event: 'Request received from SAP ERP', id: 'BP-001847' },
];

const integrations = [
  { name: 'SAP S/4HANA', status: 'Connected', icon: 'SAP' },
  { name: 'Salesforce CRM', status: 'Connected', icon: 'SF' },
  { name: 'Microsoft Teams', status: 'Connected', icon: 'MS' },
  { name: 'Workday HCM', status: 'Syncing', icon: 'WD' },
];

const sideNav = ['Dashboard', 'Decisions', 'Policies', 'Integrations', 'Audit Log', 'Settings'];

export default function ProductConsole() {
  const [activeTab, setActiveTab] = useState<Tab>('Decision Log');

  return (
    <section className={styles.section} id="product" aria-labelledby="prod-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.eyebrow}>The Product</div>
          <h2 id="prod-heading" className={styles.heading}>
            Decision Intelligence. In Your Hands.
          </h2>
          <p className={styles.desc}>
            The BPOptima console gives your operations team complete visibility into every automated decision.
          </p>
        </div>

        {/* Console Frame */}
        <div className={styles.consoleFrame}>
          {/* Chrome Bar */}
          <div className={styles.chrome}>
            <div className={styles.trafficLights} aria-hidden="true">
              <span style={{ background: '#EF4444' }} />
              <span style={{ background: '#F5B942' }} />
              <span style={{ background: '#00C26F' }} />
            </div>
            <span className={styles.chromeTitle}>BPOptima Decision Console</span>
            <span className={styles.versionBadge}>v2.4.1</span>
          </div>

          {/* Console Body */}
          <div className={styles.consoleBody}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
              {sideNav.map((item, i) => (
                <button
                  key={item}
                  className={`${styles.sideItem} ${i === 1 ? styles.sideItemActive : ''}`}
                  aria-current={i === 1 ? 'page' : undefined}
                >
                  {item}
                </button>
              ))}
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
              {/* Tab Bar */}
              <div className={styles.tabBar} role="tablist" aria-label="Console sections">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={activeTab === tab}
                    className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className={styles.tabContent} role="tabpanel">
                {activeTab === 'Decision Log' && (
                  <div className={styles.decisionList}>
                    {decisions.map((d) => (
                      <div key={d.id} className={styles.decisionRow}>
                        <span
                          className={`${styles.statusBadge} ${
                            d.status === 'APPROVED' ? styles.statusApproved :
                            d.status === 'REVIEW' ? styles.statusReview : styles.statusDenied
                          }`}
                        >
                          {d.status}
                        </span>
                        <div className={styles.decisionInfo}>
                          <span className={styles.decisionTitle}>{d.title}</span>
                          <span className={styles.decisionMeta}>{d.meta}</span>
                        </div>
                        <span className={styles.decisionId}>{d.id}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'Policy Engine' && (
                  <div className={styles.policyList}>
                    {policyItems.map((p) => (
                      <div key={p.name} className={styles.policyRow}>
                        <div className={styles.policyInfo}>
                          <span className={styles.policyName}>{p.name}</span>
                          <span className={styles.policyMeta}>{p.rules} active rules</span>
                        </div>
                        <span className={`${styles.policyStatus} ${p.active ? styles.policyActive : styles.policyInactive}`}>
                          {p.active ? '● Active' : '○ Inactive'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'Audit Trail' && (
                  <div className={styles.auditList}>
                    {auditItems.map((a, i) => (
                      <div key={i} className={styles.auditRow}>
                        <span className={styles.auditTime}>{a.time}</span>
                        <div className={styles.auditDot} aria-hidden="true" />
                        <span className={styles.auditEvent}>{a.event}</span>
                        <span className={styles.auditId}>{a.id}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'Integrations' && (
                  <div className={styles.integrationList}>
                    {integrations.map((int) => (
                      <div key={int.name} className={styles.integrationRow}>
                        <div className={styles.integrationIcon}>{int.icon}</div>
                        <div className={styles.integrationInfo}>
                          <span className={styles.integrationName}>{int.name}</span>
                          <span className={styles.integrationStatus}>
                            <span className={int.status === 'Connected' ? styles.dotGreen : styles.dotAmber} />
                            {int.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </main>
          </div>
        </div>
      </div>
    </section>
  );
}
