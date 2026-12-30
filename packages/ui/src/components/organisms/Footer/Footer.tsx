import Logo from '../../atoms/Logo';
import styles from './Footer.module.scss';
import type { FooterProps } from './Footer.types';

export default function Footer({
  id = 'footer',
  description,
  columns,
  copyright,
  metaRight = 'esgantall.vercel.app',
  brandSlot,
}: FooterProps) {
  return (
    <footer id={id} className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            {brandSlot ?? <Logo size={28} showWordmark />}
            <p className={styles.desc}>{description}</p>
          </div>
          {columns.map((col) => (
            <div key={col.title} className={styles.col}>
              <h2 className={styles.colTitle}>{col.title}</h2>
              <ul className={styles.list}>
                {col.links.map((link) => (
                  <li key={`${col.title}-${link.href}`}>
                    {link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label} ↗
                      </a>
                    ) : (
                      <a href={link.href}>{link.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.bottom}>
          <p className={styles.copy}>{copyright}</p>
          <p className={styles.meta}>{metaRight}</p>
        </div>
      </div>
    </footer>
  );
}
