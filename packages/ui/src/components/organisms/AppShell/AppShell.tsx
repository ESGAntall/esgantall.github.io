import { cn } from '../../../lib/cn';
import styles from './AppShell.module.scss';
import type { AppShellProps } from './AppShell.types';

export default function AppShell({
  topbar,
  sidebar,
  children,
  className,
}: AppShellProps) {
  return (
    <div className={cn(styles.shell, className)}>
      {topbar}
      <div className={styles.body} data-no-sidebar={!sidebar}>
        {sidebar && <aside className={styles.sidebar}>{sidebar}</aside>}
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
