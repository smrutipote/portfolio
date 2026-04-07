'use client';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-badge">💡 About Me</span>
          <h2 className="section-title">
            Who I <span className="accent">Am</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {/* Bio */}
          <div className={styles.bio}>
            <p>
              I&apos;m a passionate <span className={styles.highlight}>AI Engineer</span> and{' '}
              <span className={styles.highlight}>Data Analyst</span> with 3 years of experience
              building intelligent solutions that make a real impact.
            </p>
            <p>
              At <strong>Amazon</strong>, I architected and delivered a custom AI Copilot POC on
              Amazon Bedrock contributing to a $1M enterprise engagement, engineered scalable
              event-driven AI systems that reduced generation time by 94%, and increased developer
              productivity by 80% through automated CI/CD and MLOps ecosystems.
            </p>
            <p>
              Currently based in <span className={styles.highlight}>Dublin, Ireland</span>, I&apos;m
              pursuing my MSc in Artificial Intelligence at National College of Ireland while
              building production AI systems and contributing to cutting-edge research.
            </p>

            {/* Quick Info Cards */}
            <div className={styles.infoCards}>
              <div className={`glass-card ${styles.infoCard}`}>
                <span className={styles.infoIcon}>📍</span>
                <div>
                  <span className={styles.infoLabel}>Location</span>
                  <span className={styles.infoValue}>Dublin, Ireland</span>
                </div>
              </div>
              <div className={`glass-card ${styles.infoCard}`}>
                <span className={styles.infoIcon}>👥</span>
                <div>
                  <span className={styles.infoLabel}>Experience</span>
                  <span className={styles.infoValue}>3+ Years</span>
                </div>
              </div>
              <div className={`glass-card ${styles.infoCard}`}>
                <span className={styles.infoIcon}>🎓</span>
                <div>
                  <span className={styles.infoLabel}>Status</span>
                  <span className={styles.infoValue}>Open to work</span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Card */}
          <div className={styles.profileCard}>
            <div className={`glass-card ${styles.profileInner}`}>
              <div className={styles.profileEmoji}>🧠</div>
              <h3 className={styles.profileTitle}>AI Innovation Expert</h3>
              <p className={styles.profileSub}>Turning complex algorithms into simple solutions</p>

              <div className={styles.profileTags}>
                <div className={styles.profileTag}>⭐ Generative AI & LLMs</div>
                <div className={styles.profileTag}>⭐ RAG & Agentic Workflows</div>
                <div className={styles.profileTag}>⭐ MLOps & Cloud Deployment</div>
                <div className={styles.profileTag}>⭐ Data Engineering</div>
              </div>
            </div>

            {/* Education Cards */}
            <div className={`glass-card ${styles.eduCard}`}>
              <div className={styles.eduIcon}>🎓</div>
              <div>
                <h4 className={styles.eduTitle}>MSc Artificial Intelligence</h4>
                <p className={styles.eduSub}>National College of Ireland · 2025–2026</p>
              </div>
            </div>
            <div className={`glass-card ${styles.eduCard}`}>
              <div className={styles.eduIcon}>📜</div>
              <div>
                <h4 className={styles.eduTitle}>MBA (Operations)</h4>
                <p className={styles.eduSub}>First Class Distinction</p>
              </div>
            </div>
            <div className={`glass-card ${styles.eduCard}`}>
              <div className={styles.eduIcon}>🎯</div>
              <div>
                <h4 className={styles.eduTitle}>B.E. Engineering</h4>
                <p className={styles.eduSub}>First Class</p>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Numbers */}
        <div className={styles.impactSection}>
          <h3 className={styles.impactHeading}>Impact by the <span className="accent">Numbers</span></h3>
          <p className={styles.impactSub}>Real results from real production systems</p>
          <div className={styles.impactGrid}>
            <ImpactCard value="94%" label="Time Reduction" desc="AI test generation (60→4 min)" />
            <ImpactCard value="50%" label="Cost Reduction" desc="Operational costs via optimization" />
            <ImpactCard value="80%" label="Productivity Boost" desc="Developer efficiency via MLOps" />
            <ImpactCard value="$1M" label="Revenue Impact" desc="Enterprise AI Copilot engagement" />
            <ImpactCard value="90%" label="Manual Effort Saved" desc="ML-powered GUI validation tool" />
            <ImpactCard value="20+" label="Articles Published" desc="ML & AI topics on Medium" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ImpactCard({ value, label, desc }) {
  return (
    <div className={`glass-card ${styles.impactCard}`}>
      <span className={styles.impactValue}>{value}</span>
      <span className={styles.impactLabel}>{label}</span>
      <span className={styles.impactDesc}>{desc}</span>
    </div>
  );
}
