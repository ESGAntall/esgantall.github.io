import Link from 'next/link';
import Badge from '@/components/atoms/Badge';
import { HERO_BADGES } from '@/lib/seo';
import styles from './Hero.module.scss';
import type { HeroProps } from './Hero.types';

export default function Hero({
  title = 'Building digital experiences with',
  subtitle = 'Full-stack Developer (ESGAntall · Nguyễn Hoàng Gia Thức) chuyên Next.js, TypeScript, System Design, Technical SEO và tích hợp AI.',
}: HeroProps) {
  return (
    <section className={styles.section} aria-labelledby="hero-heading">
      <div className={styles.content}>
        <p className={styles.eyebrow}>
          ESGAntall · Nguyễn Hoàng Gia Thức · Full-stack &amp; AI Developer
        </p>
        <h1 id="hero-heading" className={styles.title}>
          {title} <span className={styles.accent}>code</span> and{' '}
          <span className={styles.accent}>purpose</span> _
        </h1>
        <p className={styles.subtitle}>{subtitle}</p>
        <ul className={styles.badges} aria-label="Core technologies">
          {HERO_BADGES.map((badge) => (
            <li key={badge.label}>
              <Badge variant={badge.variant}>{badge.label}</Badge>
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <Link href="/#projects" className={styles.primaryAction}>
            View Projects
          </Link>
          <Link href="/chat" className={styles.ghostAction}>
            Chat with AI
          </Link>
        </div>
      </div>
    </section>
  );
}
