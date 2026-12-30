import {
  FAQ_ITEMS,
  FEATURED_PROJECTS,
  SITE_CONFIG,
  SKILL_GROUPS,
} from '@/lib/seo';

const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;
const PERSON_ID = `${SITE_CONFIG.url}/#person`;
const PROFILE_PAGE_ID = `${SITE_CONFIG.url}/#profilepage`;
const PROJECTS_LIST_ID = `${SITE_CONFIG.url}/#projects`;
const FAQ_ID = `${SITE_CONFIG.url}/#faq`;
const HOME_BREADCRUMB_ID = `${SITE_CONFIG.url}/#breadcrumb`;
const CHAT_URL = `${SITE_CONFIG.url}/chat`;
const CHAT_WEBAPP_ID = `${CHAT_URL}#webapp`;
const CHAT_BREADCRUMB_ID = `${CHAT_URL}#breadcrumb`;
const OG_IMAGE_URL = `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`;

export function serializeJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

export function getHomeJsonLd(): Record<string, unknown> {
  const knowsAbout = Array.from(
    new Set([
      ...SKILL_GROUPS.flatMap((group) => group.skills),
      'Full-stack Development',
      'Web Performance',
      'Vietnamese & English Developer Portfolio',
    ])
  );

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
        publisher: {
          '@id': PERSON_ID,
        },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: SITE_CONFIG.authorName,
        alternateName: ['ESGAntall', 'ESG Antall', SITE_CONFIG.authorNameAscii],
        url: SITE_CONFIG.url,
        image: {
          '@type': 'ImageObject',
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          caption: SITE_CONFIG.ogImageAlt,
        },
        jobTitle: SITE_CONFIG.jobTitle,
        description: SITE_CONFIG.defaultDescription,
        address: {
          '@type': 'PostalAddress',
          addressLocality: SITE_CONFIG.location.city,
          addressCountry: SITE_CONFIG.location.countryCode,
        },
        knowsLanguage: ['vi', 'en'],
        knowsAbout,
        sameAs: [SITE_CONFIG.githubUrl, SITE_CONFIG.url],
      },
      {
        '@type': 'ProfilePage',
        '@id': PROFILE_PAGE_ID,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.defaultTitle,
        description: SITE_CONFIG.defaultDescription,
        isPartOf: {
          '@id': WEBSITE_ID,
        },
        mainEntity: {
          '@id': PERSON_ID,
        },
        about: {
          '@id': PERSON_ID,
        },
        inLanguage: ['vi-VN', 'en-US'],
        dateCreated: SITE_CONFIG.dateCreated,
        dateModified: SITE_CONFIG.dateModified,
      },
      {
        '@type': 'ItemList',
        '@id': PROJECTS_LIST_ID,
        name: 'ESGAntall Featured Projects & Architecture',
        numberOfItems: FEATURED_PROJECTS.length,
        itemListElement: FEATURED_PROJECTS.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            name: project.title,
            description: project.description,
            url: project.url,
            ...(project.codeRepository ? { codeRepository: project.codeRepository } : {}),
            keywords: project.technologies.join(', '),
            programmingLanguage: project.programmingLanguages,
            author: {
              '@id': PERSON_ID,
            },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': FAQ_ID,
        isPartOf: {
          '@id': WEBSITE_ID,
        },
        inLanguage: 'vi-VN',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': HOME_BREADCRUMB_ID,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_CONFIG.url,
          },
        ],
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
        '@id': CHAT_WEBAPP_ID,
        name: 'ESGAntall AI Chat Assistant',
        url: CHAT_URL,
        description: SITE_CONFIG.chatDescription,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        inLanguage: ['vi-VN', 'en-US'],
        isPartOf: {
          '@id': WEBSITE_ID,
        },
        author: {
          '@id': PERSON_ID,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': CHAT_BREADCRUMB_ID,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'ESGAntall',
            item: SITE_CONFIG.url,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'AI Chat',
            item: CHAT_URL,
          },
        ],
      },
    ],
  };
}
