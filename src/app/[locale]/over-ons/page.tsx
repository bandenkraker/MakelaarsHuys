import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Users } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'overOns' });
  
  return {
    title: 'Over Ons - Het Makelaarshuys | Jong & Gedreven Team',
    description: 'Ontmoet het jonge en gedreven team van Het Makelaarshuys. Sinds 2021 actief in Arnhem en Tiel met passie voor vastgoed en persoonlijke service.',
    keywords: 'makelaar team, vastgoed Arnhem, makelaar Tiel, NVM makelaar, lokale expertise',
  };
}

export default function OverOnsPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('overOns');
  
  return (
    <>
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-white pt-24">
        <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgY3g9IjQwIiBjeT0iNDAiIHI9IjE1IiBzdHJva2U9IiNGRkYiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')]"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            {t('title')}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-lato max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-4xl font-bold text-primary mb-6 font-playfair">{t('intro')}</h2>
              
              <p className="text-lg text-gray-700 font-lato leading-relaxed mb-6">
                {t('description')}
              </p>
              
              <p className="text-lg text-gray-700 font-lato leading-relaxed mb-6">
                {t('mission')}
              </p>
              
              <p className="text-lg text-gray-700 font-lato leading-relaxed mb-6">
                {t('offer')}
              </p>
              
              <p className="text-lg text-gray-700 font-lato leading-relaxed mb-6">
                {t('expertise')}
              </p>
              
              <p className="text-lg text-gray-700 font-lato leading-relaxed mb-8">
                {t('closing')}
              </p>
              
              <p className="text-lg font-semibold text-primary font-lato">
                Met vriendelijke groet,<br />
                Het team van Het Makelaarshuys
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-playfair">{t('team')}</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {t.raw('teamMembers').map((member: any, index: number) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="bg-gradient-to-br from-primary to-primary/80 p-8 text-white text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                    <Users size={40} />
                  </div>
                  <h3 className="text-2xl font-bold font-playfair">{member.name}</h3>
                  <p className="text-accent font-montserrat font-semibold mt-2">{member.role}</p>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 font-lato leading-relaxed">{member.bio}</p>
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
                Neem contact met ons op
              </h2>
              <p className="text-xl text-primary/80 font-lato mb-8 max-w-2xl mx-auto">
                Heeft u vragen of wilt u een afspraak maken? Wij staan voor u klaar!
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="tel:0850499458"
                  className="bg-primary text-white px-8 py-4 rounded-full font-montserrat font-bold hover:bg-primary/90 transition-all shadow-lg w-full sm:w-auto"
                >
                  Bel 085 0499 458
                </a>
                <Link
                  href={`/${locale}/contact`}
                  className="bg-white text-primary px-8 py-4 rounded-full font-montserrat font-bold hover:bg-white/90 transition-all shadow-lg w-full sm:w-auto"
                >
                  Contactformulier
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
