import { FAQ_ITEMS } from '@/lib/seo';
import styles from './FaqSection.module.scss';
import type { FaqSectionProps } from './FaqSection.types';

export default function FaqSection({
  id = 'faq',
  items = FAQ_ITEMS,
}: FaqSectionProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby="faq-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>04 · Frequently Asked Questions</p>
          <h2 id="faq-heading" className={styles.heading}>
            Câu hỏi <span className={styles.accent}>thường gặp</span>
          </h2>
          <p className={styles.lead}>
            Giải đáp nhanh về ESGAntall (ESG Antall — Nguyễn Hoàng Gia Thức), nền tảng công nghệ
            và cách kết nối.
          </p>
        </div>

        <div className={styles.list}>
          {items.map((item) => (
            <details key={item.id} className={styles.item}>
              <summary className={styles.question}>
                <span>{item.question}</span>
                <span className={styles.icon} aria-hidden="true">
                  +
                </span>
              </summary>
              <div className={styles.answer}>
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
