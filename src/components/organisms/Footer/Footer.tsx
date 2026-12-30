import Link from 'next/link';
import Logo from '@/components/atoms/Logo';
import { SITE_CONFIG } from '@/lib/seo';
import styles from './Footer.module.scss';
import type { FooterProps } from './Footer.types';

export default function Footer({ id = 'contact' }: FooterProps) {
  return (
    <footer id={id} className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Logo size={28} showWordmark />
            <p className={styles.summary}>
              Developer portfolio chính thức của <strong>{SITE_CONFIG.name}</strong> (
              {SITE_CONFIG.authorName}) — Full-stack Developer &amp; AI Integration Engineer tại{' '}
              {SITE_CONFIG.location.city}, {SITE_CONFIG.location.country}.
            </p>
          </div>

          <div className={styles.column}>
            <h2 className={styles.columnTitle}>Navigation</h2>
            <ul className={styles.links}>
              <li>
                <Link href="/#about">About</Link>
              </li>
              <li>
                <Link href="/#skills">Skills &amp; Tech Stack</Link>
              </li>
              <li>
                <Link href="/#projects">Projects</Link>
              </li>
              <li>
                <Link href="/#faq">FAQ</Link>
              </li>
              <li>
                <Link href="/chat">AI Chat Assistant</Link>
              </li>
            </ul>
          </div>

          <div className={styles.column}>
            <h2 className={styles.columnTitle}>Connect</h2>
            <ul className={styles.links}>
              <li>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub (@ESGAntall) ↗
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source Code ↗
                </a>
              </li>
              <li>
                <Link href="/chat" className={styles.cta}>
                  Chat with ESGAntall AI →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} {SITE_CONFIG.name} · {SITE_CONFIG.authorName}. Built with
            Next.js, TypeScript &amp; Atomic Design.
          </p>
          <p className={styles.domain}>esgantall.github.io</p>
        </div>
      </div>
    </footer>
  );
}
