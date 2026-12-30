import type { Metadata } from 'next';
import NavBar from '@/components/molecules/NavBar';
import Hero from '@/components/organisms/Hero';
import AboutSection from '@/components/organisms/AboutSection';
import SkillsSection from '@/components/organisms/SkillsSection';
import ProjectsSection from '@/components/organisms/ProjectsSection';
import FaqSection from '@/components/organisms/FaqSection';
import Footer from '@/components/organisms/Footer';
import { SITE_CONFIG } from '@/lib/seo';
import { getHomeJsonLd, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: SITE_CONFIG.defaultTitle,
  description: SITE_CONFIG.defaultDescription,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'profile',
    url: SITE_CONFIG.url,
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.defaultDescription,
    siteName: SITE_CONFIG.name,
    locale: 'vi_VN',
    alternateLocale: ['en_US'],
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.ogImageAlt,
      },
    ],
  },
};

export default function HomePage() {
  const jsonLd = getHomeJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <NavBar />
      <main>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
