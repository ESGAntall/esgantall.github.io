import Link from 'next/link';
import Logo from '@/components/atoms/Logo';
import styles from './NavBar.module.scss';
import type { NavBarProps } from './NavBar.types';

const DEFAULT_ITEMS = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'AI Chat', href: '/chat' },
];

export default function NavBar({ items = DEFAULT_ITEMS }: NavBarProps) {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Primary navigation">
        <Link href="/" aria-label="ESGAntall home" className={styles.brandLink}>
          <Logo size={28} showWordmark />
        </Link>
        <ul className={styles.links}>
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={styles.link}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/#contact" className={styles.cta}>
          Let&apos;s Connect
        </Link>
      </nav>
    </header>
  );
}
