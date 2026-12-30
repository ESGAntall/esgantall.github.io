import type { Metadata } from 'next';
import PortfolioNav from '@/components/organisms/PortfolioNav';
import ChatWorkspace from '@/components/organisms/ChatWorkspace';
import { SITE_CONFIG } from '@/lib/seo';
import { getChatJsonLd, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: SITE_CONFIG.chatTitle,
  description: SITE_CONFIG.chatDescription,
  alternates: { canonical: '/chat/' },
};

export default function ChatPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(getChatJsonLd()) }}
      />
      <PortfolioNav active="chat" />
      <main>
        <ChatWorkspace />
      </main>
    </>
  );
}
