import Badge from '@/components/atoms/Badge';
import Card from '@/components/molecules/Card';
import { SKILL_GROUPS } from '@/lib/seo';
import styles from './SkillsSection.module.scss';
import type { SkillsSectionProps } from './SkillsSection.types';

export default function SkillsSection({
  id = 'skills',
  groups = SKILL_GROUPS,
}: SkillsSectionProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby="skills-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>02 · Tech Stack &amp; Capabilities</p>
          <h2 id="skills-heading" className={styles.heading}>
            Công nghệ &amp; <span className={styles.accent}>System Design</span>
          </h2>
          <p className={styles.lead}>
            Tổng hợp kỹ năng cốt lõi từ Frontend, Backend, kiến trúc phần mềm đến tích hợp AI và
            tối ưu hóa Technical SEO.
          </p>
        </div>

        <div className={styles.grid}>
          {groups.map((group) => (
            <Card key={group.id} glow className={styles.card}>
              <h3 className={styles.cardTitle}>{group.title}</h3>
              <p className={styles.cardDesc}>{group.description}</p>
              <ul className={styles.list} aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <Badge variant={group.badgeVariant}>{skill}</Badge>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
