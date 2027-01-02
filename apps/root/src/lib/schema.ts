import { EDUCATION_ITEMS, FAQ_ITEMS, SERVICES_ITEMS, SITE_CONFIG, SKILL_GROUPS } from '@/lib/seo';
import { PORTFOLIO_PROJECTS } from '@/lib/projects';
import { isExternalUrl } from '@/lib/appUrls';

const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;
const PERSON_ID = `${SITE_CONFIG.url}/#person`;
const PROFILE_PAGE_ID = `${SITE_CONFIG.url}/#profilepage`;
const SERVICE_ID = `${SITE_CONFIG.url}/#services`;
const PROJECTS_LIST_ID = `${SITE_CONFIG.url}/#projects`;
const FAQ_ID = `${SITE_CONFIG.url}/#faq`;
const PORTRAIT_URL = `${SITE_CONFIG.url}${SITE_CONFIG.portraitUrl}`;

export function serializeJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

export function getHomeJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.name,
        alternateName: [...SITE_CONFIG.alternateNames],
        description: SITE_CONFIG.defaultDescription,
        inLanguage: ['vi-VN', 'en-US'],
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: SITE_CONFIG.authorName,
        alternateName: ['ESGAntall', 'ESG Antall', SITE_CONFIG.authorNameAscii],
        url: SITE_CONFIG.url,
        email: `mailto:${SITE_CONFIG.email}`,
        image: {
          '@type': 'ImageObject',
          url: PORTRAIT_URL,
          caption: SITE_CONFIG.authorName,
        },
        jobTitle: SITE_CONFIG.jobTitle,
        description: SITE_CONFIG.defaultDescription,
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_CONFIG.location.district,
          addressLocality: SITE_CONFIG.location.city,
          addressCountry: SITE_CONFIG.location.countryCode,
        },
        alumniOf: EDUCATION_ITEMS.filter((edu) => edu.period === '2017 – 2021').map((edu) => ({
          '@type': 'CollegeOrUniversity',
          name: edu.school.en,
          alternateName: edu.school.vi,
        })),
        affiliation: EDUCATION_ITEMS.filter((edu) => edu.period !== '2017 – 2021').map((edu) => ({
          '@type': 'EducationalOrganization',
          name: edu.school.en,
          alternateName: edu.school.vi,
        })),
        knowsLanguage: ['vi', 'en'],
        knowsAbout: Array.from(new Set(SKILL_GROUPS.flatMap((g) => g.skills))),
        sameAs: [SITE_CONFIG.githubUrl, SITE_CONFIG.linkedinUrl, SITE_CONFIG.url],
      },
      {
        '@type': 'ProfessionalService',
        '@id': SERVICE_ID,
        name: 'ESGAntall — Web, App & Automation Tool Consulting',
        url: `${SITE_CONFIG.url}/chat/`,
        description: SITE_CONFIG.chatDescription,
        provider: { '@id': PERSON_ID },
        areaServed: 'VN',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Consulting & Development Services',
          itemListElement: SERVICES_ITEMS.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.title.vi,
              description: service.description.vi,
            },
          })),
        },
      },
      {
        '@type': 'ProfilePage',
        '@id': PROFILE_PAGE_ID,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.defaultTitle,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
        about: { '@id': PERSON_ID },
        dateCreated: SITE_CONFIG.dateCreated,
        dateModified: SITE_CONFIG.dateModified,
      },
      {
        '@type': 'ItemList',
        '@id': PROJECTS_LIST_ID,
        name: 'ESGAntall Portfolio Projects & Career Highlights',
        numberOfItems: PORTFOLIO_PROJECTS.length,
        itemListElement: PORTFOLIO_PROJECTS.map((project, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': project.demoUrl ? 'SoftwareApplication' : 'CreativeWork',
            name: project.title.vi,
            description: project.summary.vi,
            ...(project.demoUrl
              ? {
                  url: isExternalUrl(project.demoUrl)
                    ? project.demoUrl
                    : `${SITE_CONFIG.url}${project.demoUrl}`,
                  applicationCategory: 'DeveloperApplication',
                }
              : {}),
            keywords: project.techSkills.join(', '),
            author: { '@id': PERSON_ID },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': FAQ_ID,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question.vi,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer.vi,
          },
        })),
      },
    ],
  };
}

export function getChatJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${SITE_CONFIG.url}/chat/#consultant`,
        name: 'ESGAntall — Tư vấn Dự án Web, App & Tool Tự động',
        url: `${SITE_CONFIG.url}/chat/`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: ['vi-VN', 'en-US'],
        description: SITE_CONFIG.chatDescription,
        author: { '@id': PERSON_ID },
        isPartOf: { '@id': WEBSITE_ID },
      },
      {
        '@type': 'Service',
        name: 'Automated Project Consultation (Web, App & Tool)',
        provider: { '@id': PERSON_ID },
        url: `${SITE_CONFIG.url}/chat/`,
        areaServed: 'VN',
      },
    ],
  };
}
