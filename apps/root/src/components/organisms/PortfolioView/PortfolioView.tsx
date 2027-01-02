'use client';

import { useMemo, useState, type FormEvent } from 'react';
import {
  Alert,
  Button,
  Card,
  Footer,
  Input,
  Tabs,
  Textarea,
} from '@esgantall/ui';
import { useI18n } from '@esgantall/i18n';
import type { ProjectCategory } from '@esgantall/types';
import Reveal from '@/components/atoms/Reveal';
import {
  ABOUT_HIGHLIGHTS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  FAQ_ITEMS,
  HERO_METRICS,
  SERVICES_ITEMS,
  SITE_CONFIG,
  SKILL_GROUPS,
} from '@/lib/seo';
import { getAppUrl, isExternalUrl } from '@/lib/appUrls';
import { PORTFOLIO_PROJECTS } from '@/lib/projects';
import { portfolioCopy } from '@/lib/i18n';
import { sendBookingEmail } from '@/lib/consultant';
import styles from './PortfolioView.module.scss';
import type { PortfolioViewProps } from './PortfolioView.types';

export default function PortfolioView({ id = 'portfolio' }: PortfolioViewProps) {
  const { pick, locale, common } = useI18n();
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'sent' | 'fallback';
    mailtoUrl?: string;
  }>({ status: 'idle' });

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitting(true);
    const result = await sendBookingEmail({
      clientName: name.trim(),
      clientEmail: email.trim(),
      clientPhone: '',
      projectType: subject.trim() || 'Direct Portfolio Inquiry',
      budgetRange: 'TBD',
      notes: message.trim(),
      planSummary: 'Liên hệ trực tiếp từ form Contact trên trang chủ.',
      locale,
    });
    setSubmitting(false);
    if (result.sent) {
      setSubmitState({ status: 'sent', mailtoUrl: result.mailtoUrl });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } else {
      setSubmitState({ status: 'fallback', mailtoUrl: result.mailtoUrl });
    }
  };

  return (
    <div id={id}>
      {/* ── Editorial Symmetrical Hero with Portrait ── */}
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <span className={styles.statusPill}>
                <span className={styles.statusDot} aria-hidden="true" />
                {pick(portfolioCopy.hero.availability)}
              </span>

              <h1 id="hero-heading" className={styles.heroTitle}>
                {pick(portfolioCopy.hero.titlePrefix)}{' '}
                <span className={styles.heroAccent}>
                  {pick(portfolioCopy.hero.accentOne)}
                </span>{' '}
                {pick(portfolioCopy.hero.titleSuffix)}
              </h1>

              <p className={styles.heroSubtitle}>{pick(portfolioCopy.hero.subtitle)}</p>

              <div className={styles.heroActions}>
                <a href="/chat/" className={styles.btnPrimary}>
                  {pick(portfolioCopy.hero.ctaConsultant)} →
                </a>
                <a
                  href={SITE_CONFIG.cvUrl}
                  download={SITE_CONFIG.cvFileName}
                  className={styles.btnSecondary}
                >
                  ↓ {pick(portfolioCopy.hero.ctaDownloadCv)}
                </a>
                <a href="#projects" className={styles.btnGhost}>
                  {pick(portfolioCopy.hero.ctaProjects)}
                </a>
              </div>
            </div>

            <div className={styles.portraitWrap}>
              <figure className={styles.portraitCard}>
                <div className={styles.portraitFrame}>
                  <img
                    src={SITE_CONFIG.portraitUrl}
                    alt={`${SITE_CONFIG.authorName} — ${SITE_CONFIG.jobTitle}`}
                    className={styles.portraitImg}
                    loading="eager"
                  />
                </div>
                <figcaption className={styles.portraitCaption}>
                  <div>
                    <div className={styles.portraitName}>{SITE_CONFIG.authorName}</div>
                    <div className={styles.portraitMeta}>
                      {pick(portfolioCopy.hero.portraitCaptionRole)}
                    </div>
                  </div>
                  <span className={styles.chipAccent}>ESGAntall</span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 4-column Symmetrical KPI Bar */}
          <Reveal delay={120}>
            <div className={styles.metricsBar}>
              {HERO_METRICS.map((m) => (
                <div key={m.value} className={styles.metricItem}>
                  <div className={styles.metricValue}>{m.value}</div>
                  <div className={styles.metricLabel}>{pick(m.label)}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Services (3-Column Symmetrical Agency Cards) ── */}
      <section id="services" className={styles.section} aria-labelledby="services-heading">
        <div className={styles.container}>
          <Reveal>
            <header className={styles.sectionHeaderCentered}>
              <p className={styles.eyebrow}>{pick(portfolioCopy.services.eyebrow)}</p>
              <h2 id="services-heading" className={styles.sectionTitle}>
                {pick(portfolioCopy.services.heading)}
              </h2>
              <p className={styles.sectionLead}>{pick(portfolioCopy.services.lead)}</p>
            </header>
          </Reveal>

          <div className={styles.grid3}>
            {SERVICES_ITEMS.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 90}>
                <div className={styles.serviceCard}>
                  <span className={styles.cardIndex}>{service.index}</span>
                  <h3 className={styles.cardTitle}>{pick(service.title)}</h3>
                  <p className={styles.cardDesc}>{pick(service.description)}</p>
                  <ul className={styles.checkList}>
                    {service.deliverables[locale].map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <a
                    href={`/chat/?topic=${encodeURIComponent(service.topicParam)}`}
                    className={styles.cardCta}
                  >
                    {pick(service.ctaLabel)} →
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── About (2-Col Split + 3-Col Pillars) ── */}
      <section id="about" className={styles.section} aria-labelledby="about-heading">
        <div className={styles.container}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>{pick(portfolioCopy.about.eyebrow)}</p>
              <h2 id="about-heading" className={styles.sectionTitle}>
                {pick(portfolioCopy.about.heading)}
              </h2>
            </header>
          </Reveal>

          <Reveal delay={80}>
            <div className={styles.aboutSplit}>
              <p>{pick(portfolioCopy.about.p1)}</p>
              <p>{pick(portfolioCopy.about.p2)}</p>
            </div>
          </Reveal>

          <div className={styles.grid3}>
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 80}>
                <div className={styles.pillarCard}>
                  <p className={styles.cardIndex}>{item.tag}</p>
                  <h3 className={styles.cardTitle}>{pick(item.title)}</h3>
                  <p className={styles.cardDesc}>{pick(item.description)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience (2×2 Symmetrical Grid) & Education Banner ── */}
      <section id="experience" className={styles.section} aria-labelledby="experience-heading">
        <div className={styles.container}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>{pick(portfolioCopy.experience.eyebrow)}</p>
              <h2 id="experience-heading" className={styles.sectionTitle}>
                {pick(portfolioCopy.experience.heading)}
              </h2>
            </header>
          </Reveal>

          <div className={styles.grid2}>
            {EXPERIENCE_ITEMS.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 70}>
                <div className={styles.expCard}>
                  <div className={styles.expTop}>
                    <div>
                      <h3 className={styles.cardTitle}>{exp.company}</h3>
                      <p className={styles.roleText}>{pick(exp.role)}</p>
                    </div>
                    <span className={styles.periodTag}>{exp.period}</span>
                  </div>
                  <p className={styles.cardDesc}>{pick(exp.summary)}</p>
                  <ul className={styles.highlights}>
                    {exp.highlights[locale].map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <ul className={styles.tagRow} aria-label={pick(portfolioCopy.experience.keyProjectsLabel)}>
                    {exp.keyProjects.map((kp) => (
                      <li key={kp} className={styles.chip}>
                        {kp}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className={styles.educationBanner}>
              <div className={styles.educationList}>
                {EDUCATION_ITEMS.map((edu) => (
                  <div key={`${edu.school.en}-${edu.period}`} className={styles.educationText}>
                    <p className={styles.cardIndex}>
                      {pick(portfolioCopy.experience.educationLabel)} · {edu.period}
                    </p>
                    <h3 className={styles.cardTitle}>
                      {pick(edu.school)} — {pick(edu.degree)}
                    </h3>
                    <p className={styles.cardDesc}>{pick(edu.highlights)}</p>
                  </div>
                ))}
              </div>
              <a
                href={SITE_CONFIG.cvUrl}
                download={SITE_CONFIG.cvFileName}
                className={styles.btnPrimary}
              >
                ↓ {pick(portfolioCopy.hero.ctaDownloadCv)}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Skills (3×2 Symmetrical Matrix) ── */}
      <section id="skills" className={styles.section} aria-labelledby="skills-heading">
        <div className={styles.container}>
          <Reveal>
            <header className={styles.sectionHeaderCentered}>
              <p className={styles.eyebrow}>{pick(portfolioCopy.skills.eyebrow)}</p>
              <h2 id="skills-heading" className={styles.sectionTitle}>
                {pick(portfolioCopy.skills.heading)}
              </h2>
            </header>
          </Reveal>

          <div className={styles.grid3}>
            {SKILL_GROUPS.map((group, idx) => (
              <Reveal key={group.id} delay={(idx % 3) * 70}>
                <div className={styles.skillCard}>
                  <h3 className={styles.cardTitle}>{pick(group.title)}</h3>
                  <ul className={styles.tagRow}>
                    {group.skills.map((skill) => (
                      <li key={skill} className={styles.chip}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects (2-Column Symmetrical; CV Projects Have ZERO Demo Links) ── */}
      <section id="projects" className={styles.section} aria-labelledby="projects-heading">
        <div className={styles.container}>
          <Reveal>
            <header className={styles.sectionHeaderCentered}>
              <p className={styles.eyebrow}>{pick(portfolioCopy.projects.eyebrow)}</p>
              <h2 id="projects-heading" className={styles.sectionTitle}>
                {pick(portfolioCopy.projects.heading)}
              </h2>
              <p className={styles.sectionLead}>{pick(portfolioCopy.projects.lead)}</p>
            </header>
          </Reveal>

          <div className={styles.filterWrap}>
            <Tabs
              activeId={filter}
              onChange={(val) => setFilter(val as 'all' | ProjectCategory)}
              items={[
                { id: 'all', label: pick(portfolioCopy.projects.allFilter) },
                { id: 'ott-media', label: pick(portfolioCopy.categories['ott-media']) },
                { id: 'ai-native', label: pick(portfolioCopy.categories['ai-native']) },
                { id: 'fullstack', label: pick(portfolioCopy.categories.fullstack) },
                { id: 'design-system', label: pick(portfolioCopy.categories['design-system']) },
              ]}
            />
          </div>

          <div className={styles.grid2}>
            {visibleProjects.map((project) => {
              const hasDemo = Boolean(project.demoUrl);
              return (
                <article key={project.id}>
                  <div className={styles.projectCard}>
                    <div className={styles.projectTop}>
                      <span className={hasDemo ? styles.chipAccent : styles.chip}>
                        {hasDemo
                          ? pick(portfolioCopy.projects.liveBadge)
                          : pick(portfolioCopy.projects.summaryOnlyBadge)}
                      </span>
                      <span className={styles.projectMetaText}>
                        {project.company && project.period
                          ? `${project.company} · ${project.period}`
                          : pick(project.subtitle)}
                      </span>
                    </div>

                    <div>
                      <h3 className={styles.cardTitle}>{pick(project.title)}</h3>
                      <p className={styles.cardDesc}>{pick(project.summary)}</p>
                    </div>

                    {project.role && (
                      <p className={styles.projectMetaText}>
                        {pick(portfolioCopy.projects.roleLabel)} {pick(project.role)}
                      </p>
                    )}

                    <ul className={styles.highlights}>
                      {project.highlights[locale].map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                    <ul className={styles.tagRow} aria-label={`${pick(project.title)} tech skills`}>
                      {project.techSkills.map((skill) => (
                        <li key={skill} className={styles.chip}>
                          {skill}
                        </li>
                      ))}
                    </ul>

                    {hasDemo && project.demoUrl && (
                      <div className={styles.projectActions}>
                        <a
                          href={project.demoUrl}
                          target={isExternalUrl(project.demoUrl) ? '_blank' : undefined}
                          rel={isExternalUrl(project.demoUrl) ? 'noopener noreferrer' : undefined}
                          aria-label={`${common.actions.liveDemo}: ${pick(project.title)}`}
                          className={styles.demoLink}
                        >
                          {common.actions.liveDemo} {isExternalUrl(project.demoUrl) ? '↗' : '→'}
                        </a>
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${common.actions.viewSource}: ${pick(project.title)}`}
                            className={styles.secondaryTextLink}
                          >
                            {common.actions.viewSource} ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FAQ with Clickable Links ── */}
      <section id="faq" className={styles.section} aria-labelledby="faq-heading">
        <div className={styles.container}>
          <Reveal>
            <header className={styles.sectionHeaderCentered}>
              <p className={styles.eyebrow}>{pick(portfolioCopy.faq.eyebrow)}</p>
              <h2 id="faq-heading" className={styles.sectionTitle}>
                {pick(portfolioCopy.faq.heading)}
              </h2>
            </header>
          </Reveal>

          <div className={styles.faqList}>
            {FAQ_ITEMS.map((item) => (
              <details key={item.id} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{pick(item.question)}</span>
                  <span className={styles.faqIcon} aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className={styles.faqBody}>
                  <p>{pick(item.answer)}</p>
                  {item.links && item.links.length > 0 && (
                    <div className={styles.faqLinks}>
                      {item.links.map((lnk) => (
                        <a
                          key={lnk.href + lnk.label.vi}
                          href={lnk.href}
                          className={styles.faqLink}
                          download={lnk.download ? SITE_CONFIG.cvFileName : undefined}
                          target={lnk.external && !lnk.href.startsWith('mailto:') ? '_blank' : undefined}
                          rel={lnk.external && !lnk.href.startsWith('mailto:') ? 'noopener noreferrer' : undefined}
                        >
                          {pick(lnk.label)} {lnk.external && !lnk.href.startsWith('mailto:') ? '↗' : lnk.download ? '↓' : '→'}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── High-Contrast Agency CTA Band ── */}
      <section className={styles.section}>
        <div className={styles.container}>
          <Reveal variant="scale">
            <div className={styles.ctaBand}>
              <p className={styles.eyebrow}>{pick(portfolioCopy.ctaBand.eyebrow)}</p>
              <h2 className={styles.ctaBandTitle}>{pick(portfolioCopy.ctaBand.title)}</h2>
              <p className={styles.ctaBandText}>{pick(portfolioCopy.ctaBand.subtitle)}</p>
              <div className={styles.ctaBandActions}>
                <a href="/chat/" className={styles.ctaBandPrimary}>
                  {pick(portfolioCopy.hero.ctaConsultant)} →
                </a>
                <a
                  href={SITE_CONFIG.cvUrl}
                  download={SITE_CONFIG.cvFileName}
                  className={styles.ctaBandSecondary}
                >
                  ↓ {pick(portfolioCopy.hero.ctaDownloadCv)}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Symmetrical Contact Split ── */}
      <section id="contact" className={styles.section} aria-labelledby="contact-heading">
        <div className={styles.container}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>{pick(portfolioCopy.contact.eyebrow)}</p>
              <h2 id="contact-heading" className={styles.sectionTitle}>
                {pick(portfolioCopy.contact.heading)}
              </h2>
              <p className={styles.sectionLead}>{pick(portfolioCopy.contact.lead)}</p>
            </header>
          </Reveal>

          <div className={styles.contactGrid}>
            <div className={styles.contactInfoCard}>
              <h3 className={styles.cardTitle}>
                {SITE_CONFIG.authorName} ({SITE_CONFIG.name})
              </h3>
              <p className={styles.cardDesc}>
                {SITE_CONFIG.location.district}, {SITE_CONFIG.location.city},{' '}
                {SITE_CONFIG.location.country}
              </p>
              <div className={styles.contactLinks}>
                <a href={`mailto:${SITE_CONFIG.email}`} className={styles.contactRow}>
                  <span>Email</span>
                  <span>{SITE_CONFIG.email} →</span>
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactRow}
                >
                  <span>LinkedIn</span>
                  <span>linkedin.com/in/giathuc ↗</span>
                </a>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactRow}
                >
                  <span>GitHub</span>
                  <span>github.com/ESGAntall ↗</span>
                </a>
                <a
                  href={SITE_CONFIG.cvUrl}
                  download={SITE_CONFIG.cvFileName}
                  className={styles.contactRow}
                >
                  <span>Resume / CV</span>
                  <span>Download PDF ↓</span>
                </a>
              </div>
            </div>

            <Card>
              <form onSubmit={handleSubmit} className={styles.formStack}>
                <div className={styles.formGrid}>
                  <Input
                    required
                    label={pick(portfolioCopy.contact.name)}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <Input
                    required
                    type="email"
                    label={pick(portfolioCopy.contact.email)}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <Input
                  label={pick(portfolioCopy.contact.subject)}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
                <Textarea
                  required
                  label={pick(portfolioCopy.contact.message)}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <div>
                  <Button type="submit" loading={submitting}>
                    {pick(portfolioCopy.contact.submit)}
                  </Button>
                </div>
                {submitState.status === 'sent' && (
                  <Alert status="success">{pick(portfolioCopy.contact.successLive)}</Alert>
                )}
                {submitState.status === 'fallback' && submitState.mailtoUrl && (
                  <Alert status="warning">
                    {pick(portfolioCopy.contact.successFallback)}{' '}
                    <a href={submitState.mailtoUrl} style={{ fontWeight: 700, textDecoration: 'underline' }}>
                      Open Email Client →
                    </a>
                  </Alert>
                )}
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* ── Symmetrical 3-Column Footer ── */}
      <Footer
        description={
          locale === 'en'
            ? 'Nguyễn Hoàng Gia Thức (ESGAntall) — Senior Frontend Engineer (5+ yrs) & Web/App/Tool Project Consultant in Gò Vấp, Ho Chi Minh City.'
            : 'Nguyễn Hoàng Gia Thức (ESGAntall) — Senior Frontend Engineer (5+ năm) & Tư vấn dự án Web/App/Tool tại Gò Vấp, TP. Hồ Chí Minh.'
        }
        columns={[
          {
            title: locale === 'en' ? 'Ecosystem & CV' : 'Hệ sinh thái & CV',
            links: [
              { label: locale === 'en' ? 'Automated Consultant' : 'Tư vấn Tự động', href: '/chat/' },
              { label: locale === 'en' ? 'Download CV (PDF)' : 'Tải CV (PDF)', href: SITE_CONFIG.cvUrl },
              { label: 'UI Design System', href: getAppUrl('ui'), external: isExternalUrl(getAppUrl('ui')) },
              { label: 'AI RAG Studio', href: getAppUrl('rag'), external: isExternalUrl(getAppUrl('rag')) },
              { label: 'AI Agent Flow', href: getAppUrl('agent'), external: isExternalUrl(getAppUrl('agent')) },
              { label: 'TaskFlow Kanban', href: getAppUrl('taskflow'), external: isExternalUrl(getAppUrl('taskflow')) },
              { label: 'Pulse Analytics', href: getAppUrl('analytics'), external: isExternalUrl(getAppUrl('analytics')) },
            ],
          },
          {
            title: locale === 'en' ? 'Connect' : 'Kết nối',
            links: [
              { label: 'LinkedIn', href: SITE_CONFIG.linkedinUrl, external: true },
              { label: 'GitHub (@ESGAntall)', href: SITE_CONFIG.githubUrl, external: true },
              { label: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
            ],
          },
        ]}
        copyright={`© ${new Date().getFullYear()} ${SITE_CONFIG.name} · ${SITE_CONFIG.authorName}.`}
      />
    </div>
  );
}
