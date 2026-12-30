import Link from 'next/link';
import Badge from '@/components/atoms/Badge';
import Card from '@/components/molecules/Card';
import { FEATURED_PROJECTS } from '@/lib/seo';
import styles from './ProjectsSection.module.scss';
import type { ProjectsSectionProps } from './ProjectsSection.types';

export default function ProjectsSection({
  id = 'projects',
  projects = FEATURED_PROJECTS,
}: ProjectsSectionProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby="projects-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>03 · Selected Work &amp; Architecture</p>
          <h2 id="projects-heading" className={styles.heading}>
            Dự án &amp; <span className={styles.accent}>Kiến trúc nổi bật</span>
          </h2>
          <p className={styles.lead}>
            Các giải pháp thực tế do ESGAntall (Nguyễn Hoàng Gia Thức) xây dựng xoay quanh
            Next.js, Atomic Design, Technical SEO và AI Integration.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project) => (
            <article key={project.id} className={styles.article}>
              <Card glow className={styles.card}>
                <div className={styles.cardTop}>
                  <Badge variant={project.badgeVariant}>{project.category}</Badge>
                  <p className={styles.subtitle}>{project.subtitle}</p>
                </div>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDesc}>{project.description}</p>
                <ul className={styles.techList} aria-label={`${project.title} technologies`}>
                  {project.technologies.map((tech) => (
                    <li key={tech} className={styles.techItem}>
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className={styles.links}>
                  {project.links.map((link) =>
                    link.external ? (
                      <a
                        key={link.href + link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                      >
                        {link.label} ↗
                      </a>
                    ) : (
                      <Link
                        key={link.href + link.label}
                        href={link.href}
                        className={styles.linkPrimary}
                      >
                        {link.label} →
                      </Link>
                    )
                  )}
                </div>
              </Card>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
