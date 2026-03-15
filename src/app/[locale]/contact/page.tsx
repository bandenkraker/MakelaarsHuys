import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Phone, Mail, MapPin } from 'lucide-react';
import type { Metadata } from 'next';
import ContactForm from '@/components/ui/ContactForm';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'contact' });
  
  return {
    title: 'Contact - Het Makelaarshuys | Arnhem & Tiel',
    description: 'Neem contact op met Het Makelaarshuys in Arnhem of Tiel. Bel 085 0499 458 of mail naar info@hetmakelaarshuys.com. Wij helpen u graag verder!',
    keywords: 'contact makelaar, makelaar Arnhem contact, makelaar Tiel bereikbaar, vastgoed contact',
  };
}

export default function ContactPage({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations('contact');
  
  const locations = [
    {
      city: t('locations.arnhem'),
      address: 'Mr. B.M. Teldersstraat 7',
      postal: '6842 CT Arnhem',
      kvk: '87571730',
    },
    {
      city: t('locations.tiel'),
      address: 'Plein 63',
      postal: '4001 LH Tiel',
      kvk: '81307454',
    },
  ];
  
  return (
    <>
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-white pt-24">
        <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cG9seWdvbiBwb2ludHM9IjUwIDIwIDgwIDUwIDUwIDgwIDIwIDUwIiBzdHJva2U9IiNGRkYiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')]"></div>
        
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
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-primary mb-8 font-playfair">
                  {t('info')}
                </h2>
                
                <div className="space-y-6 mb-12">
                  <a
                    href="tel:0850499458"
                    className="flex items-center space-x-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all group"
                  >
                    <div className="bg-accent/10 p-4 rounded-full group-hover:bg-accent/20 transition-colors">
                      <Phone className="text-accent" size={28} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-lato">Telefoon</p>
                      <p className="text-xl font-bold text-primary font-montserrat">085 0499 458</p>
                    </div>
                  </a>
                  
                  <a
                    href="mailto:info@hetmakelaarshuys.com"
                    className="flex items-center space-x-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all group"
                  >
                    <div className="bg-accent/10 p-4 rounded-full group-hover:bg-accent/20 transition-colors">
                      <Mail className="text-accent" size={28} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-lato">E-mail</p>
                      <p className="text-lg font-bold text-primary font-montserrat break-all">
                        info@hetmakelaarshuys.com
                      </p>
                    </div>
                  </a>
                </div>

                <h3 className="text-2xl font-bold text-primary mb-6 font-playfair">
                  Onze vestigingen
                </h3>
                
                <div className="space-y-6">
                  {locations.map((location, index) => (
                    <div
                      key={index}
                      className="bg-white p-6 rounded-2xl shadow-lg"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="bg-primary/10 p-3 rounded-full">
                          <MapPin className="text-primary" size={24} />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-primary mb-2 font-montserrat">
                            {location.city}
                          </h4>
                          <p className="text-gray-600 font-lato">{location.address}</p>
                          <p className="text-gray-600 font-lato">{location.postal}</p>
                          <p className="text-sm text-gray-500 font-lato mt-2">KvK: {location.kvk}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="bg-white rounded-3xl shadow-2xl p-8 sticky top-24">
                  <h2 className="text-2xl font-bold text-primary mb-6 font-playfair">
                    Stuur ons een bericht
                  </h2>
                  <ContactForm type="contact" locale={locale} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
