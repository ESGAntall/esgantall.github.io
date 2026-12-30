import PortfolioNav from '@/components/organisms/PortfolioNav';
import PortfolioView from '@/components/organisms/PortfolioView';
import { getHomeJsonLd, serializeJsonLd } from '@/lib/schema';

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(getHomeJsonLd()) }}
      />
      <PortfolioNav active="home" />
      <main>
        <PortfolioView />
      </main>
    </>
  );
}
