'use client';
import styles from './Experience.module.css';

const workExperience = [
  {
    title: 'Senior Associate Engineer',
    company: 'Amazon',
    period: 'Sep 2022 – Sep 2025',
    location: 'Dublin, Ireland',
    color: '#f59e0b',
    bullets: [
      'Contributed to a $1M enterprise engagement by architecting a custom AI Copilot POC on Amazon Bedrock, collaborating within a 3-member team to meet client SLA requirements.',
      'Engineered a scalable, event-driven AI test generation system that reduced generation time by 94% (60→4 min) and cut operational costs by 50%.',
      'Increased developer productivity by 80% by architecting an automated CI/CD and MLOps ecosystem using DsPy for parallelized RAG evaluations.',
    ],
  },
  {
    title: 'Research Assistant',
    company: 'National College of Ireland',
    period: 'Sep 2025 – Present',
    location: 'Dublin, Ireland',
    color: '#4f8fff',
    bullets: [
      'Building an AI-powered Android app for visually impaired musicians using computer vision and Google LiteRT for on-device inference.',
      'AI in Cybersecurity research: building intelligent vulnerability detection combining CodeBERT and Transformer models.',
    ],
  },
  {
    title: 'Data Analyst',
    company: 'TrendSetter Consultant Services (Intel POC)',
    period: 'Jan 2021 – Jun 2021',
    location: 'India',
    color: '#22c55e',
    bullets: [
      'Developed an ML-powered GUI tool using regression models to predict device performance, reducing manual validation effort by 90%.',
      'Led migration of legacy data pipelines to Microsoft Azure Fabric, implementing automated ETL for real-time analytics.',
    ],
  },
];

const certifications = [
  { name: 'IBM Generative AI Engineering', url: 'https://coursera.org/share/8542eff447219f33f6e863690b1e612c' },
  { name: 'Google Data Analytics', url: 'https://coursera.org/share/19e9c827f665c786c27f8b13890f657d' },
  { name: 'Generative AI: Fine-Tuning for LLMs', url: 'https://coursera.org/share/fc3ddc83ab9824aebea83269c09e887a' },
  { name: 'Fine-Tuning Transformers', url: 'https://coursera.org/share/3b8da0d1e5ce297659e09da0d6c5f4d4' },
  { name: 'RAG and LangChain Fundamentals', url: 'https://coursera.org/share/99e56613e76617ebb359e1c978a3a31b' },
];

const achievements = [
  { icon: '🏆', title: 'ASA Awards at Amazon', desc: 'Recognized for promoting security and awareness, consistently applying best practices to protect Amazon\'s data.' },
  { icon: '🌐', title: 'Google Cloud Agentic AI Hackathon', desc: 'Shortlisted from 57,000+ participants for developing AI Money, a privacy-first personal finance agent.' },
  { icon: '🚀', title: 'AWS Breaking Barriers', desc: 'Shortlisted and invited to Amazon Office in Dublin for presenting research on agentic intelligence frameworks.' },
  { icon: '💼', title: 'Citi upStart Programme', desc: 'Selected as one of 10 ideas (out of 500+ students). Invited to present at ICAM University, France.' },
  { icon: '📝', title: 'Patent Under Processing', desc: 'Workplace-Only P2P Lending System — deep enterprise HR/payroll integration for verified employee lending.' },
  { icon: '🎤', title: 'Class Representative 2025', desc: 'Voted to advocate for 60 students in the MSc programme at NCI.' },
];

export default function Experience() {
  return (
    <section id="experience" className={`section ${styles.experience}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-badge">💼 Experience</span>
          <h2 className="section-title">
            My <span className="accent">Journey</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Engineering AI-driven products and modern data infrastructure
          </p>
        </div>

        {/* Work Timeline */}
        <div className={styles.timeline}>
          {workExperience.map((exp, i) => (
            <div key={i} className={styles.timelineItem}>
              <div className={styles.timelineDot} style={{ background: exp.color }} />
              <div className={`glass-card ${styles.timelineCard}`}>
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.cardTitle}>{exp.title}</h3>
                    <p className={styles.cardCompany}>{exp.company}</p>
                  </div>
                  <div className={styles.cardMeta}>
                    <span className={styles.cardPeriod}>{exp.period}</span>
                    <span className={styles.cardLocation}>📍 {exp.location}</span>
                  </div>
                </div>
                <ul className={styles.bullets}>
                  {exp.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className={styles.achieveSection}>
          <h3 className={styles.subHeading}>
            Achievements & <span className="accent">Recognition</span>
          </h3>
          <div className={styles.achieveGrid}>
            {achievements.map((a, i) => (
              <div key={i} className={`glass-card ${styles.achieveCard}`}>
                <span className={styles.achieveIcon}>{a.icon}</span>
                <h4 className={styles.achieveTitle}>{a.title}</h4>
                <p className={styles.achieveDesc}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className={styles.certSection}>
          <h3 className={styles.subHeading}>
            Certifications
          </h3>
          <div className={styles.certGrid}>
            {certifications.map((c, i) => (
              <a
                key={i}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`glass-card ${styles.certCard}`}
              >
                <span className={styles.certIcon}>🎖️</span>
                <span className={styles.certName}>{c.name}</span>
                <span className={styles.certLink}>↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
