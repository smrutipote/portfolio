'use client';
import styles from './Projects.module.css';

const projects = [
  {
    icon: '🤖',
    title: 'Autonomous Software QA Agent',
    featured: true,
    subtitle: 'Multi-Agent LLM Pipeline',
    description: 'Multi-agent pipeline that autonomously detects bugs, generates tests, and proposes fixes on GitHub PRs — reducing mean time to resolution from days to under 120 seconds.',
    tech: ['LangGraph', 'LangSmith', 'FastAPI', 'Docker', 'React', 'GPT-4o'],
    metrics: [
      { value: '<120s', label: 'Resolution' },
      { value: 'Multi-LLM', label: 'Architecture' },
      { value: 'Zero', label: 'Manual Work' },
    ],
    github: 'https://github.com/smrutipote',
  },
  {
    icon: '🏥',
    title: 'LayaClaim360',
    featured: true,
    subtitle: 'Agentic Insurance Claims Platform',
    description: 'Multi-agent AI system using Azure OpenAI, GraphRAG, and FastAPI that processes Laya Healthcare insurance claims with autonomous approve/reject decisions across five claim types.',
    tech: ['Azure OpenAI', 'GraphRAG', 'FastAPI', 'MCP', 'LangSmith', 'Cosmos DB'],
    metrics: [
      { value: '5', label: 'Claim Types' },
      { value: 'GraphRAG', label: 'Knowledge' },
      { value: 'MCP', label: 'Integration' },
    ],
    github: 'https://github.com/smrutipote',
  },
  {
    icon: '⚽',
    title: 'Fan360',
    featured: true,
    subtitle: 'Agentic Fan Engagement Platform',
    description: 'Multi-agent AI system on Azure AI Foundry and Microsoft Fabric, using AutoGen A2A to deliver personalised retention offers, sponsor activations, and re-engagement campaigns in real time.',
    tech: ['Azure AI Foundry', 'AutoGen A2A', 'Microsoft Fabric', 'React', 'FastAPI'],
    metrics: [
      { value: 'Real-time', label: 'Engagement' },
      { value: 'A2A', label: 'Protocol' },
      { value: 'Multi-Agent', label: 'Chain' },
    ],
    github: 'https://github.com/smrutipote',
  },
  {
    icon: '📊',
    title: 'ERP Financial Monitoring',
    subtitle: 'ML Anomaly Detection Pipeline',
    description: 'End-to-end automated financial monitoring pipeline with Bronze–Silver–Gold medallion architecture, Isolation Forest anomaly detection, and Power BI dashboards.',
    tech: ['Microsoft Fabric', 'Databricks', 'Snowflake', 'MLflow', 'PySpark', 'Power BI'],
    metrics: [
      { value: 'Medallion', label: 'Architecture' },
      { value: 'MLflow', label: 'Tracking' },
      { value: 'Auto', label: 'Alerts' },
    ],
    github: 'https://github.com/smrutipote',
  },
  {
    icon: '🏠',
    title: 'Lette Viewing Slots',
    subtitle: 'AI-Native Property Management',
    description: 'AI-native full-stack property viewing platform where admins create and manage slots through natural language using Anthropic Claude Haiku with tool-use API.',
    tech: ['FastAPI', 'Claude Haiku', 'React 19', 'SQLite', 'Pydantic v2', 'Vite'],
    metrics: [
      { value: 'NL', label: 'Interface' },
      { value: 'Tool-Use', label: 'API' },
      { value: 'Async', label: 'Backend' },
    ],
    github: 'https://github.com/smrutipote',
  },
  {
    icon: '📜',
    title: 'PolicyPilot AI',
    subtitle: 'Compliance & Finance Copilot',
    description: 'RAG system that lets users ask natural language questions and receive contextual answers from internal policy and financial documents.',
    tech: ['RAG', 'LangChain', 'OpenAI', 'Python', 'Vector DB'],
    metrics: [
      { value: 'RAG', label: 'System' },
      { value: 'NLP', label: 'Queries' },
      { value: 'Policy', label: 'Docs' },
    ],
    github: 'https://github.com/smrutipote/RAG_financial',
  },
  {
    icon: '🔍',
    title: 'Transaction Anomaly Detector',
    subtitle: 'ML-Powered Fraud Detection',
    description: 'Uses the Isolation Forest algorithm to identify unusual financial transactions, flagging potential fraud in real-time data streams.',
    tech: ['Isolation Forest', 'Scikit-learn', 'Python', 'Pandas'],
    metrics: [
      { value: 'Real-time', label: 'Detection' },
      { value: 'ML', label: 'Model' },
      { value: 'Anomaly', label: 'Scoring' },
    ],
    github: 'https://github.com/smrutipote/Anomaly_detection_in_transactions',
  },
  {
    icon: '💰',
    title: 'Investment Recommendation',
    subtitle: 'Customer Segmentation System',
    description: 'Unsupervised ML system that clusters bank customers based on financial behavior and demographics to deliver personalized investment recommendations.',
    tech: ['K-Means', 'PCA', 'Scikit-learn', 'Python', 'Pandas'],
    metrics: [
      { value: 'Unsupervised', label: 'Learning' },
      { value: 'PCA', label: 'Features' },
      { value: 'Personal', label: 'Advice' },
    ],
    github: 'https://github.com/smrutipote/Personalized-Investment-Model',
  },
];

export default function Projects() {
  return (
    <section id="projects" className={`section ${styles.projects}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-badge">🚀 Projects</span>
          <h2 className="section-title">
            What I&apos;ve <span className="accent">Built</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Production-grade AI systems, agentic workflows, and data-driven solutions
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <div key={i} className={`glass-card ${styles.card}`}>
              <div className={styles.cardTop}>
                <span className={styles.cardIcon}>{project.icon}</span>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                {project.featured && <span className={styles.featuredBadge}>FEATURED</span>}
              </div>
              <p className={styles.cardSubtitle}>{project.subtitle}</p>
              <p className={styles.cardDesc}>{project.description}</p>

              <div className={styles.techTags}>
                {project.tech.map((t, j) => (
                  <span key={j} className="tech-tag">{t}</span>
                ))}
              </div>

              <div className={styles.metrics}>
                {project.metrics.map((m, j) => (
                  <div key={j} className={styles.metric}>
                    <span className={styles.metricValue}>{m.value}</span>
                    <span className={styles.metricLabel}>{m.label}</span>
                  </div>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectBtn}
              >
                View Project ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
