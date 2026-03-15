import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import HomePageContent from './HomePageContent';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  return {
    title: 'Het Makelaarshuys - Makelaar in Arnhem, Tiel & Nijmegen | NVM Makelaar',
    description: 'Het Makelaarshuys is dé makelaar in Arnhem, Nijmegen, Tiel en omgeving. Jong, gedreven team met lokale expertise. Persoonlijke begeleiding bij verkoop, aankoop, verhuur en taxatie.',
    keywords: 'makelaar Arnhem, makelaar Tiel, makelaar Nijmegen, huis verkopen, huis kopen, NVM makelaar, vastgoed Gelderland, aankoopmakelaar, verkoopmakelaar',
    openGraph: {
      title: 'Het Makelaarshuys - Makelaar in Arnhem, Tiel & Nijmegen',
      description: 'Jong, gedreven team met lokale expertise. Persoonlijke begeleiding bij verkoop, aankoop, verhuur en taxatie.',
      type: 'website',
    },
  };
}

export default function HomePage({ params: { locale } }: { params: { locale: string } }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "RealEstateAgent",
            "name": "Het Makelaarshuys",
            "telephone": "085-0499458",
            "email": "info@hetmakelaarshuys.com",
            "address": [
              {
                "@type": "PostalAddress",
                "streetAddress": "Mr. B.M. Teldersstraat 7",
                "addressLocality": "Arnhem",
                "postalCode": "6842 CT",
                "addressCountry": "NL"
              },
              {
                "@type": "PostalAddress",
                "streetAddress": "Plein 63",
                "addressLocality": "Tiel",
                "postalCode": "4001 LH",
                "addressCountry": "NL"
              }
            ],
            "areaServed": ["Arnhem", "Tiel", "Nijmegen", "Gelderland"],
            "priceRange": "€€"
          })
        }}
      />
      
      <HomePageContent locale={locale} />
    </>
  );
}
