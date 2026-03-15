import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Phone, Mail, MapPin, Home as HomeIcon, TrendingUp, Users, Award } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'home' });
  
  return {
    title: 'Het Makelaarshuys - Makelaar in Arnhem, Tiel & Nijmegen | NVM Makelaar',
    description: 'Het Makelaarshuys is uw betrouwbare NVM makelaar in Arnhem, Tiel en Nijmegen. Specialist in aan- en verkoop, verhuur en taxaties. Vraag nu uw gratis waardebepaling aan!',
    keywords: 'makelaar Arnhem, makelaar Tiel, huizen te koop Arnhem, woning verkopen Tiel, gratis waardebepaling Arnhem, makelaar Nijmegen, vastgoedadvies Gelderland, NVM makelaar Arnhem, woning kopen Arnhem',
    openGraph: {
      title: 'Het Makelaarshuys - Makelaar in Arnhem, Tiel & Nijmegen',
      description: t('subtitle'),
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
            "image": "https://hetmakelaarshuys.com/logo.png",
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
      
      <HeroSection locale={locale} />
      <WhyUsSection locale={locale} />
      <ServicesSection locale={locale} />
      <LocationsSection locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}

function HeroSection({ locale }: { locale: string }) {
  const t = useTranslations('home');
  
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-white pt-24">
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI0ZGRiIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in">
            {t('title')}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-lato max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href={`/${locale}/gratis-waardebepaling`}
              className="bg-accent text-primary px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-accent/90 transition-all shadow-2xl hover:shadow-accent/50 hover:scale-105 w-full sm:w-auto"
            >
              {t('cta')}
            </Link>
            <Link
              href={`/${locale}/aanbod`}
              className="bg-white/10 backdrop-blur-sm text-white border-2 border-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-white/20 transition-all w-full sm:w-auto"
            >
              {t('ctaSecondary')}
            </Link>
          </div>
          <div className="pt-8">
            <a
              href="tel:0850499458"
              className="inline-flex items-center space-x-3 text-white/90 hover:text-accent transition-colors text-lg font-lato"
            >
              <Phone size={24} />
              <span>085 0499 458</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUsSection({ locale }: { locale: string }) {
  const t = useTranslations('home');
  
  const features = [
    { icon: MapPin, title: t('whyUsItems.0.title'), description: t('whyUsItems.0.description') },
    { icon: Users, title: t('whyUsItems.1.title'), description: t('whyUsItems.1.description') },
    { icon: TrendingUp, title: t('whyUsItems.2.title'), description: t('whyUsItems.2.description') },
    { icon: Award, title: t('whyUsItems.3.title'), description: t('whyUsItems.3.description') },
  ];
  
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">{t('whyUs')}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl hover:bg-background transition-all duration-300 hover:shadow-xl group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="text-accent" size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3 font-montserrat">{feature.title}</h3>
              <p className="text-gray-600 font-lato">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection({ locale }: { locale: string }) {
  const t = useTranslations('home');
  const tDiensten = useTranslations('diensten');
  
  const services = [
    { title: tDiensten('verkoop.title'), description: tDiensten('verkoop.description') },
    { title: tDiensten('aankoop.title'), description: tDiensten('aankoop.description') },
    { title: tDiensten('verhuur.title'), description: tDiensten('verhuur.description') },
    { title: tDiensten('taxatie.title'), description: tDiensten('taxatie.description') },
  ];
  
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">{t('services')}</h2>
          <p className="text-xl text-gray-600 font-lato">{t('servicesSubtitle')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <h3 className="text-2xl font-bold text-primary mb-4 font-montserrat">{service.title}</h3>
              <p className="text-gray-600 font-lato leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href={`/${locale}/diensten`}
            className="inline-block bg-primary text-white px-8 py-4 rounded-full font-montserrat font-bold hover:bg-primary/90 transition-all shadow-lg"
          >
            Bekijk alle diensten
          </Link>
        </div>
      </div>
    </section>
  );
}

function LocationsSection({ locale }: { locale: string }) {
  const t = useTranslations('home');
  
  const locations = [
    {
      city: 'Arnhem',
      address: 'Mr. B.M. Teldersstraat 7',
      postal: '6842 CT Arnhem',
      kvk: '87571730',
    },
    {
      city: 'Tiel',
      address: 'Plein 63',
      postal: '4001 LH Tiel',
      kvk: '81307454',
    },
  ];
  
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">{t('locations')}</h2>
          <p className="text-xl text-gray-600 font-lato">{t('locationsSubtitle')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {locations.map((location, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-primary to-primary/90 text-white p-8 rounded-2xl shadow-xl"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-accent/20 p-3 rounded-full">
                  <MapPin className="text-accent" size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4 font-montserrat">{location.city}</h3>
                  <p className="font-lato mb-1">{location.address}</p>
                  <p className="font-lato mb-3">{location.postal}</p>
                  <p className="text-sm text-white/70 font-lato">KvK: {location.kvk}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection({ locale }: { locale: string }) {
  return (
    <section className="py-20 bg-gradient-to-r from-accent via-accent/95 to-accent/90">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
          Klaar om uw woning te verkopen?
        </h2>
        <p className="text-xl text-primary/80 mb-8 font-lato max-w-2xl mx-auto">
          Vraag nu een gratis waardebepaling aan en ontdek wat uw woning waard is. Binnen 24 uur nemen wij contact met u op.
        </p>
        <Link
          href={`/${locale}/gratis-waardebepaling`}
          className="inline-block bg-primary text-white px-10 py-5 rounded-full font-montserrat font-bold text-lg hover:bg-primary/90 transition-all shadow-2xl hover:scale-105"
        >
          Gratis waardebepaling aanvragen
        </Link>
      </div>
    </section>
  );
}
