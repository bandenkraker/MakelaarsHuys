import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Home, ShoppingCart, Key, FileText } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'diensten' });
  
  return {
    title: 'Diensten - Verkoop, Aankoop, Verhuur & Taxaties | Het Makelaarshuys',
    description: 'Het Makelaarshuys biedt professionele diensten voor verkoop, aankoop, verhuur en taxaties van woningen en bedrijfsonroerend goed in Arnhem, Tiel en Nijmegen.',
    keywords: 'makelaar diensten, woning verkopen, woning kopen, verhuur, taxatie, waardebepaling, vastgoedadvies',
  };
}

export default function DienstenPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('diensten');
  
  const services = [
    {
      icon: Home,
      title: t('verkoop.title'),
      description: t('verkoop.description'),
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: ShoppingCart,
      title: t('aankoop.title'),
      description: t('aankoop.description'),
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Key,
      title: t('verhuur.title'),
      description: t('verhuur.description'),
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FileText,
      title: t('taxatie.title'),
      description: t('taxatie.description'),
      color: 'from-orange-500 to-orange-600',
    },
  ];
  
  return (
    <>
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-white pt-24">
        <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSIyMCIgc3Ryb2tlPSIjRkZGIiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')]"></div>
        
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`bg-gradient-to-r ${service.color} p-8 text-white`}>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
                      <service.icon size={40} />
                    </div>
                    <h2 className="text-3xl font-bold font-playfair">{service.title}</h2>
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-gray-600 font-lato text-lg leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-accent via-accent/95 to-accent/90 rounded-3xl p-12 text-center shadow-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-playfair">
                Gratis waardebepaling
              </h2>
              <p className="text-xl text-primary/80 font-lato mb-8 max-w-2xl mx-auto">
                Benieuwd naar de waarde van uw woning? Vraag nu een gratis en vrijblijvende waardebepaling aan. Binnen 24 uur nemen wij contact met u op.
              </p>
              <Link
                href={`/${locale}/gratis-waardebepaling`}
                className="inline-block bg-primary text-white px-10 py-5 rounded-full font-montserrat font-bold text-lg hover:bg-primary/90 transition-all shadow-xl hover:scale-105"
              >
                Vraag nu aan
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-primary mb-6 font-playfair">
              Heeft u vragen over onze diensten?
            </h3>
            <p className="text-lg text-gray-600 font-lato mb-8">
              Neem gerust contact met ons op. Wij helpen u graag verder met al uw vastgoedvragen.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:0850499458"
                className="bg-accent text-primary px-8 py-4 rounded-full font-montserrat font-bold hover:bg-accent/90 transition-all shadow-lg w-full sm:w-auto"
              >
                Bel 085 0499 458
              </a>
              <Link
                href={`/${locale}/contact`}
                className="bg-primary text-white px-8 py-4 rounded-full font-montserrat font-bold hover:bg-primary/90 transition-all shadow-lg w-full sm:w-auto"
              >
                Contactformulier
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
