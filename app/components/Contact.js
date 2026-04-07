'use client';
import { useState } from 'react';
import styles from './Contact.module.css';

const contactInfo = [
  { icon: '📧', label: 'Email', value: 'smrutirameshpote@gmail.com', href: 'mailto:smrutirameshpote@gmail.com', color: '#4f8fff' },
  { icon: '📱', label: 'Phone', value: '+353 892 011 051', href: 'tel:+353892011051', color: '#22c55e' },
  { icon: '💬', label: 'WhatsApp', value: 'Message me instantly', href: 'https://wa.me/353892011051', color: '#25d366' },
  { icon: '📍', label: 'Location', value: 'Dublin, Ireland 🇮🇪', href: null, color: '#ec4899' },
];

export default function Contact() {
  const [copied, setCopied] = useState(null);

  const copyToClipboard = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopied(idx);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-badge">📬 Contact</span>
          <h2 className="section-title">
            Let&apos;s <span className="accent">Connect</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Open to full-time roles in AI Engineering, Data Science, and ML. Let&apos;s collaborate!
          </p>
        </div>

        <div className={styles.grid}>
          {/* Contact Cards */}
          <div className={styles.contactCards}>
            {contactInfo.map((info, i) => (
              <div
                key={i}
                className={`glass-card ${styles.contactCard}`}
                onClick={() => info.value !== 'Dublin, Ireland 🇮🇪' && copyToClipboard(info.value, i)}
                style={{ cursor: info.href ? 'pointer' : 'default' }}
              >
                <div className={styles.contactIcon} style={{ background: `${info.color}20`, color: info.color }}>
                  {info.icon}
                </div>
                <div className={styles.contactInfo}>
                  <span className={styles.contactLabel}>{info.label}</span>
                  {info.href ? (
                    <a href={info.href} className={styles.contactValue} target={info.href.startsWith('http') ? '_blank' : undefined}>
                      {info.value}
                    </a>
                  ) : (
                    <span className={styles.contactValue}>{info.value}</span>
                  )}
                </div>
                {info.href && (
                  <span className={styles.copyIcon}>
                    {copied === i ? '✓' : '📋'}
                  </span>
                )}
              </div>
            ))}

            {/* Social Buttons */}
            <div className={styles.socialRow}>
              <a
                href="https://github.com/smrutipote"
                target="_blank"
                rel="noopener noreferrer"
                className={`glass-card ${styles.socialBtn}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/smruti-pote/"
                target="_blank"
                rel="noopener noreferrer"
                className={`glass-card ${styles.socialBtn}`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </a>
            </div>
          </div>

          {/* CTA Card */}
          <div className={styles.ctaCard}>
            <div className={`glass-card ${styles.ctaInner}`}>
              <div className={styles.ctaEmoji}>🚀</div>
              <h3 className={styles.ctaTitle}>Ready to <span className="accent">Start</span>?</h3>
              <p className={styles.ctaDesc}>
                Whether it&apos;s an AI project, data engineering challenge, or consultation — I&apos;m
                here to help bring your vision to life with cutting-edge technology.
              </p>
              <a href="mailto:smrutirameshpote@gmail.com" className={styles.ctaBtn}>
                Start Your Project <span>→</span>
              </a>
              <p className={styles.ctaNote}>⚡ Response within 24 hours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
