import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { CheckCircle } from 'lucide-react';
import type { Metadata } from 'next';
import ContactForm from '@/components/ui/ContactForm';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'waardebepaling' });
  
  return {
    title: 'Gratis Waardebepaling - Het Makelaarshuys | Binnen 24 uur reactie',
    description: 'Vraag nu een gratis en vrijblijvende waardebepaling aan voor uw woning in Arnhem, Tiel of Nijmegen. Binnen 24 uur nemen wij contact met u op.',
    keywords: 'gratis waardebepaling, woning taxeren, huiswaarde bepalen, makelaar Arnhem, waarde woning',
  };
}

export default function WaardebepalingPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('waardebepaling');
  
  return (
    <>
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-accent via-accent/95 to-accent/90 pt-24">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBzdHJva2U9IiMwQTI1NDAiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')]"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-primary">
            {t('title')}
          </h1>
          <p className="text-xl md:text-2xl text-primary/80 font-lato max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-primary mb-6 font-playfair">
                  Waarom een waardebepaling aanvragen?
                </h2>
                <p className="text-lg text-gray-700 font-lato leading-relaxed mb-8">
                  {t('intro')}
                </p>
                
                <div className="space-y-4">
                  {t.raw('benefits').map((benefit: string, index: number) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="text-accent flex-shrink-0 mt-1" size={24} />
                      <span className="text-lg text-gray-700 font-lato">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-white rounded-2xl shadow-lg">
                  <h3 className="text-xl font-bold text-primary mb-4 font-montserrat">
                    Direct contact?
                  </h3>
                  <div className="space-y-3">
                    <a
                      href="tel:0850499458"
                      className="block text-lg text-gray-700 hover:text-accent transition-colors font-lato"
                    >
                      📞 085 0499 458
                    </a>
                    <a
                      href="mailto:info@hetmakelaarshuys.com"
                      className="block text-lg text-gray-700 hover:text-accent transition-colors font-lato break-all"
                    >
                      ✉️ info@hetmakelaarshuys.com
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <div className="bg-white rounded-3xl shadow-2xl p-8">
                  <h2 className="text-2xl font-bold text-primary mb-6 font-playfair">
                    Vraag uw waardebepaling aan
                  </h2>
                  <ContactForm type="waardebepaling" locale={locale} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-primary mb-4 font-playfair">
              Lokale expertise in Arnhem, Tiel en Nijmegen
            </h3>
            <p className="text-lg text-gray-600 font-lato">
              Onze makelaars kennen de lokale markt als geen ander en geven u een realistische waardebepaling op basis van actuele marktgegevens.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
