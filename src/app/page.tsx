import { Hero } from '@/components/hero/Hero';
import { Story } from '@/components/story/Story';
import { Campaign } from '@/components/campaign/Campaign';
import { Mascots } from '@/components/mascots/Mascots';
import { getSiteUrl, site } from '@/lib/site';

export default function Home() {
  const url = getSiteUrl();
  const structuredData = url ? {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: url.href,
    description: site.description,
    inLanguage: "pt-BR",
  } : null;
  return (
    <main id="conteudo">
      {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />}
      <Hero />
      <Story />
      <Campaign />
      <Mascots />
    </main>
  );
}
