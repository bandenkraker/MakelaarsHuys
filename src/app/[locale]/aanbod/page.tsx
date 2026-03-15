import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Home, Mail, Phone } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'aanbod' });
  
  return {
    title: 'Aanbod - Woningen te koop in Arnhem, Tiel & Nijmegen | Het Makelaarshuys',
    description: 'Bekijk ons actuele aanbod van woningen en bedrijfsonroerend goed in Arnhem, Tiel en Nijmegen. Het Makelaarshuys helpt u bij het vinden van uw droomwoning.',
    keywords: 'woningen te koop Arnhem, huizen te koop Tiel, appartementen Nijmegen, bedrijfspand te koop, vastgoed Gelderland',
  };
}

export default function AanbodPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('aanbod');
  
  return (
    <>
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-primary/95 via-primary to-primary/90 text-white pt-24">
        <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik00MCAxMGwyMCAyMC0yMCAyMC0yMC0yMHoiIHN0cm9rZT0iI0ZGRiIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')]"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            {t('title')}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-lato max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl p-12 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-accent/10 rounded-full mb-8">
                <Home className="text-accent" size={48} />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 font-playfair">
                {t('comingSoon')}
              </h2>
              
              <p className="text-lg text-gray-600 font-lato mb-8 leading-relaxed">
                {t('description')}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                <a
                  href="tel:0850499458"
                  className="flex items-center justify-center space-x-3 bg-accent text-primary px-8 py-4 rounded-full font-montserrat font-bold hover:bg-accent/90 transition-all shadow-lg"
                >
                  <Phone size={20} />
                  <span>085 0499 458</span>
                </a>
                
                <a
                  href="mailto:info@hetmakelaarshuys.com"
                  className="flex items-center justify-center space-x-3 bg-primary text-white px-8 py-4 rounded-full font-montserrat font-bold hover:bg-primary/90 transition-all shadow-lg"
                >
                  <Mail size={20} />
                  <span>E-mail ons</span>
                </a>
              </div>
              
              <div className="mt-8">
                <Link
                  href={`/${locale}/gratis-waardebepaling`}
                  className="inline-block text-accent hover:text-accent/80 font-montserrat font-semibold underline"
                >
                  Of vraag een gratis waardebepaling aan →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-primary mb-4 font-montserrat">
              Wilt u uw woning verkopen?
            </h3>
            <p className="text-gray-600 font-lato mb-6">
              Wij helpen u graag met de verkoop van uw woning. Neem contact met ons op voor een vrijblijvend gesprek.
            </p>
            <Link
              href={`/${locale}/contact`}
              className="inline-block bg-primary text-white px-8 py-3 rounded-full font-montserrat font-bold hover:bg-primary/90 transition-all"
            >
              Neem contact op
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
