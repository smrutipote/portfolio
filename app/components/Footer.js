import styles from './Footer.module.css';

const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.logo}>
              <span className={styles.logoAccent}>SP</span>.AI
            </span>
            <p className={styles.tagline}>Built with ❤️ & Next.js · Dublin, Ireland 🇮🇪</p>
          </div>

          <nav className={styles.nav}>
            {navLinks.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className={styles.navLink}>
                {link}
              </a>
            ))}
          </nav>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
          <p className={styles.copyright}>© {new Date().getFullYear()} Smruti Pote. All rights reserved.</p>
          <div className={styles.socials}>
            <a href="https://github.com/smrutipote" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/smruti-pote/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://medium.com/@smruti.po1106" target="_blank" rel="noopener noreferrer">Medium</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
