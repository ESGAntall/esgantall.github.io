import type { Metadata } from 'next';
import ChatPanel from '@/components/organisms/ChatPanel';
import NavBar from '@/components/molecules/NavBar';
import { SITE_CONFIG } from '@/lib/seo';
import { getChatJsonLd, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: SITE_CONFIG.chatTitle,
  description: SITE_CONFIG.chatDescription,
  alternates: {
    canonical: '/chat',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}/chat`,
    title: `${SITE_CONFIG.chatTitle} | ${SITE_CONFIG.name}`,
    description: SITE_CONFIG.chatDescription,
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
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.chatTitle} | ${SITE_CONFIG.name}`,
    description: SITE_CONFIG.chatDescription,
    images: [SITE_CONFIG.ogImage],
  },
};

export default function ChatPage() {
  const jsonLd = getChatJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <NavBar />
      <main
        style={{
          paddingTop: '65px',
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <h1 className="sr-only">
          ESGAntall AI Chat Assistant — Hỏi đáp cùng trợ lý AI của Nguyễn Hoàng Gia Thức
        </h1>
        <ChatPanel />
      </main>
    </>
  );
}
