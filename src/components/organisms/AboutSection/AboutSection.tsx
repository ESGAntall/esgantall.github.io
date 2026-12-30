import Card from '@/components/molecules/Card';
import { ABOUT_HIGHLIGHTS } from '@/lib/seo';
import styles from './AboutSection.module.scss';
import type { AboutSectionProps } from './AboutSection.types';

export default function AboutSection({
  id = 'about',
  highlights = ABOUT_HIGHLIGHTS,
}: AboutSectionProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby="about-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>01 · About ESGAntall</p>
          <h2 id="about-heading" className={styles.heading}>
            Kỹ sư <span className={styles.accent}>Full-stack</span> &amp; Tích hợp AI
          </h2>
          <div className={styles.bio}>
            <p>
              <strong>ESGAntall</strong> (hay <strong>ESG Antall</strong>) là thương hiệu
              developer portfolio của <strong>Nguyễn Hoàng Gia Thức</strong> — Full-stack
              Developer &amp; AI Integration Engineer làm việc tại TP. Hồ Chí Minh, Việt Nam.
            </p>
            <p>
              Tôi tập trung xây dựng các sản phẩm web hiện đại với Next.js, React và TypeScript
              theo kiến trúc sạch, hiệu năng cao, tối ưu Technical SEO ngay từ nền móng và tích
              hợp mô hình AI (Anthropic Claude API) theo hướng an toàn, thực dụng.
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {highlights.map((item) => (
            <Card key={item.id} glow className={styles.card}>
              <p className={styles.cardTag}>{item.tag}</p>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
