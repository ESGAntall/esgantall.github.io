import { cn } from '../../../lib/cn';
import Logo from '../../atoms/Logo';
import styles from './NavBar.module.scss';
import type { NavBarProps } from './NavBar.types';

export default function NavBar({
  brandHref = '/',
  brandSlot,
  links = [],
  rightSlot,
  sticky = true,
  className,
}: NavBarProps) {
  return (
    <header className={cn(styles.header, className)} data-sticky={sticky}>
      <nav className={styles.inner} aria-label="Primary navigation">
        <a href={brandHref} className={styles.brand} aria-label="ESGAntall home">
          {brandSlot ?? <Logo size={28} showWordmark />}
        </a>
        {links.length > 0 && (
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={styles.link}
                  data-active={link.active}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        <div className={styles.right}>{rightSlot}</div>
      </nav>
    </header>
  );
}
