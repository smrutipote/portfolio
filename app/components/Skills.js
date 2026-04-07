'use client';
import styles from './Skills.module.css';

const skillCategories = [
  {
    icon: '🤖',
    title: 'AI & Machine Learning',
    color: '#a855f7',
    skills: ['Generative AI', 'LLMs / SLMs / VLMs', 'RAG & GraphRAG', 'Prompt Engineering', 'Fine-tuning (LoRA/QLoRA)', 'NLP', 'CNNs', 'Transformers', 'PyTorch', 'TensorFlow', 'Scikit-learn'],
  },
  {
    icon: '🔗',
    title: 'Agentic Orchestration',
    color: '#4f8fff',
    skills: ['MCP', 'A2A Protocol', 'Google ADK', 'LangChain', 'LangGraph', 'LlamaIndex', 'LangSmith', 'Semantic Kernel', 'AutoGen'],
  },
  {
    icon: '☁️',
    title: 'Cloud & Infrastructure',
    color: '#22c55e',
    skills: ['Azure OpenAI', 'Azure AI Search', 'AWS (EC2, S3, Lambda)', 'Amazon Bedrock', 'Docker', 'Kubernetes', 'CI/CD', 'GitHub Actions'],
  },
  {
    icon: '📊',
    title: 'Data Engineering',
    color: '#f59e0b',
    skills: ['SQL (PostgreSQL, SQLite)', 'NoSQL (MongoDB)', 'Knowledge Graphs (Neo4j)', 'Vector DBs (Qdrant, Pinecone, Milvus)', 'Microsoft Fabric', 'PySpark', 'Snowflake'],
  },
  {
    icon: '💻',
    title: 'Web Technologies',
    color: '#ec4899',
    skills: ['Next.js', 'React', 'Angular', 'TypeScript', 'Node.js', 'FastAPI', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    icon: '🛠️',
    title: 'DevOps & Tools',
    color: '#00d4ff',
    skills: ['MLflow', 'Arize Phoenix', 'DsPy', 'Ragas', 'Grafana', 'Prometheus', 'VS Code', 'Postman', 'N8N', 'Vercel'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className={`section ${styles.skills}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-badge">⚡ Skills</span>
          <h2 className="section-title">
            My <span className="accent">Toolkit</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A comprehensive stack spanning AI, data engineering, cloud, and full-stack development.
          </p>
        </div>

        <div className={styles.grid}>
          {skillCategories.map((cat, i) => (
            <div key={i} className={`glass-card ${styles.card}`}>
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon} style={{ background: `${cat.color}20`, color: cat.color }}>
                  {cat.icon}
                </div>
                <h3 className={styles.cardTitle}>{cat.title}</h3>
              </div>
              <div className={styles.tags}>
                {cat.skills.map((skill, j) => (
                  <span key={j} className={styles.tag} style={{ '--tag-color': cat.color }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
