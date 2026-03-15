import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Home, ShoppingCart, Key, FileText, CheckCircle, ArrowRight, Phone } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  return {
    title: 'Diensten - Verkoop, Aankoop, Verhuur & Taxaties | Het Makelaarshuys',
    description: 'Het Makelaarshuys biedt professionele diensten voor verkoop, aankoop, verhuur en taxaties van woningen en bedrijfsonroerend goed in Arnhem, Tiel en Nijmegen.',
    keywords: 'makelaar diensten, woning verkopen, woning kopen, verhuur, taxatie, waardebepaling, vastgoedadvies',
  };
}

export default function DienstenPage({ params: { locale } }: { params: { locale: string } }) {
  return (
    <>
      <HeroSection />
      <ServicesOverviewSection locale={locale} />
      <VerkoopSection locale={locale} />
      <AankoopSection locale={locale} />
      <VerhuurSection locale={locale} />
      <TaxatieSection locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center text-white pt-24">
      <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1920&q=80')"}}></div>
      <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-primary/85"></div>
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight font-playfair">
          Onze Diensten
        </h1>
        <p className="text-xl md:text-2xl text-white/90 font-lato max-w-3xl mx-auto">
          Professionele makelaardiensten voor al uw vastgoedbehoeften in Arnhem, Tiel en Nijmegen
        </p>
      </div>
    </section>
  );
}

function ServicesOverviewSection({ locale }: { locale: string }) {
  const services = [
    {
      icon: Home,
      title: 'Verkoop',
      shortDesc: 'Uw woning verkopen voor de beste prijs',
      link: '#verkoop',
    },
    {
      icon: ShoppingCart,
      title: 'Aankoop',
      shortDesc: 'Begeleiding bij het kopen van uw droomhuis',
      link: '#aankoop',
    },
    {
      icon: Key,
      title: 'Verhuur',
      shortDesc: 'Zorgeloos verhuren van uw woning',
      link: '#verhuur',
    },
    {
      icon: FileText,
      title: 'Taxatie',
      shortDesc: 'Professionele waardebepaling',
      link: '#taxatie',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <a
              key={index}
              href={service.link}
              className="group bg-background p-6 rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-accent"
            >
              <div className="bg-accent/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <service.icon className="text-accent" size={28} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2 font-montserrat group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 font-lato text-sm">{service.shortDesc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function VerkoopSection({ locale }: { locale: string }) {
  const features = [
    'Professionele fotografie en videografie',
    'Marketing op alle grote vastgoedplatforms',
    'Styling en presentatie advies',
    'Onderhandelingen namens u',
    'Begeleiding tot aan de overdracht',
    'Transparante communicatie',
  ];

  return (
    <section id="verkoop" className="py-20 bg-background scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-accent/10 px-4 py-2 rounded-full mb-4">
                <span className="text-accent font-semibold font-montserrat">Verkoop</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-playfair">
                Uw woning verkopen voor de beste prijs
              </h2>
              <p className="text-lg text-gray-700 font-lato leading-relaxed mb-8">
                Wij zorgen ervoor dat uw woning optimaal wordt gepresenteerd en verkocht wordt voor de beste prijs. Met onze lokale kennis, professionele aanpak en uitgebreide marketing bereiken wij de juiste kopers.
              </p>
              
              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={24} />
                    <span className="text-gray-700 font-lato text-lg">{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                href={`/${locale}/gratis-waardebepaling`}
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-montserrat font-bold hover:bg-primary/90 transition-all shadow-lg hover:scale-105"
              >
                Gratis waardebepaling
                <ArrowRight size={20} />
              </Link>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-primary mb-6 font-montserrat">Ons verkoopproces</h3>
              <div className="space-y-6">
                {[
                  { step: '1', title: 'Kennismaking', desc: 'Vrijblijvend gesprek over uw wensen' },
                  { step: '2', title: 'Waardebepaling', desc: 'Professionele taxatie van uw woning' },
                  { step: '3', title: 'Presentatie', desc: 'Fotografie en marketing' },
                  { step: '4', title: 'Bezichtigingen', desc: 'Begeleiding van potentiële kopers' },
                  { step: '5', title: 'Onderhandeling', desc: 'Beste prijs en voorwaarden' },
                  { step: '6', title: 'Overdracht', desc: 'Begeleiding tot sleuteloverdracht' },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="bg-accent text-primary w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0 font-playfair">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-bold text-primary font-montserrat">{item.title}</h4>
                      <p className="text-gray-600 font-lato text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AankoopSection({ locale }: { locale: string }) {
  const features = [
    'Zoeken naar uw droomhuis',
    'Bouwkundige keuring regelen',
    'Onderhandeling over de prijs',
    'Juridische begeleiding',
    'Financieel advies',
    'Begeleiding tot aan de sleuteloverdracht',
  ];

  return (
    <section id="aankoop" className="py-20 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-primary mb-6 font-montserrat">Waarom een aankoopmakelaar?</h3>
              <div className="space-y-4">
                <div className="bg-background p-4 rounded-xl">
                  <h4 className="font-bold text-primary mb-2 font-montserrat">Objectief advies</h4>
                  <p className="text-gray-600 font-lato text-sm">Wij kijken kritisch naar de woning en wijzen u op eventuele gebreken.</p>
                </div>
                <div className="bg-background p-4 rounded-xl">
                  <h4 className="font-bold text-primary mb-2 font-montserrat">Betere onderhandelingspositie</h4>
                  <p className="text-gray-600 font-lato text-sm">Met onze kennis en ervaring onderhandelen wij de beste prijs voor u.</p>
                </div>
                <div className="bg-background p-4 rounded-xl">
                  <h4 className="font-bold text-primary mb-2 font-montserrat">Tijdsbesparing</h4>
                  <p className="text-gray-600 font-lato text-sm">Wij regelen alles voor u, van bezichtigingen tot juridische zaken.</p>
                </div>
                <div className="bg-background p-4 rounded-xl">
                  <h4 className="font-bold text-primary mb-2 font-montserrat">Geen verrassingen</h4>
                  <p className="text-gray-600 font-lato text-sm">Wij zorgen voor een bouwkundige keuring en controleren alle documenten.</p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-block bg-accent/10 px-4 py-2 rounded-full mb-4">
                <span className="text-accent font-semibold font-montserrat">Aankoop</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-playfair">
                Begeleiding bij het kopen van uw droomhuis
              </h2>
              <p className="text-lg text-gray-700 font-lato leading-relaxed mb-8">
                Het kopen van een huis is een grote stap. Wij begeleiden u door het hele proces en zorgen ervoor dat u de juiste keuze maakt. Van het zoeken naar uw droomhuis tot aan de sleuteloverdracht.
              </p>
              
              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={24} />
                    <span className="text-gray-700 font-lato text-lg">{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-montserrat font-bold hover:bg-primary/90 transition-all shadow-lg hover:scale-105"
              >
                Neem contact op
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function VerhuurSection({ locale }: { locale: string }) {
  const features = [
    'Screening van huurders',
    'Opstellen huurcontract',
    'Inspecties en rapportages',
    'Onderhoudsbeheer',
    'Financiële administratie',
    'Juridische ondersteuning',
  ];

  return (
    <section id="verhuur" className="py-20 bg-background scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-accent/10 px-4 py-2 rounded-full mb-4">
                <span className="text-accent font-semibold font-montserrat">Verhuur</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-playfair">
                Zorgeloos verhuren van uw woning
              </h2>
              <p className="text-lg text-gray-700 font-lato leading-relaxed mb-8">
                Wilt u uw woning verhuren maar niet de zorgen? Wij nemen het volledige verhuurproces uit handen. Van het vinden van de juiste huurder tot het beheer van uw woning.
              </p>
              
              <div className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-accent flex-shrink-0 mt-1" size={24} />
                    <span className="text-gray-700 font-lato text-lg">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h4 className="font-bold text-primary mb-3 font-montserrat">Verhuurpakketten</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-lato text-gray-700">Bemiddeling</span>
                    <span className="text-accent font-semibold font-montserrat">Eenmalig</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-lato text-gray-700">Volledig beheer</span>
                    <span className="text-accent font-semibold font-montserrat">Maandelijks</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-primary mb-6 font-montserrat">Voordelen van verhuren via ons</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-accent/10 p-2 rounded-lg">
                      <CheckCircle className="text-accent" size={20} />
                    </div>
                    <h4 className="font-bold text-primary font-montserrat">Betrouwbare huurders</h4>
                  </div>
                  <p className="text-gray-600 font-lato text-sm ml-11">
                    Wij screenen alle potentiële huurders grondig op inkomen, werkgever en referenties.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-accent/10 p-2 rounded-lg">
                      <CheckCircle className="text-accent" size={20} />
                    </div>
                    <h4 className="font-bold text-primary font-montserrat">Juridisch waterdicht</h4>
                  </div>
                  <p className="text-gray-600 font-lato text-sm ml-11">
                    Alle contracten en documenten worden professioneel opgesteld volgens de laatste wetgeving.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-accent/10 p-2 rounded-lg">
                      <CheckCircle className="text-accent" size={20} />
                    </div>
                    <h4 className="font-bold text-primary font-montserrat">Zorgeloos beheer</h4>
                  </div>
                  <p className="text-gray-600 font-lato text-sm ml-11">
                    Wij regelen onderhoud, inspecties en communicatie met de huurder.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TaxatieSection({ locale }: { locale: string }) {
  const taxatieTypes = [
    { title: 'Hypotheek taxatie', desc: 'Voor het afsluiten van een hypotheek' },
    { title: 'Erfenis taxatie', desc: 'Voor de verdeling van een erfenis' },
    { title: 'Echtscheiding taxatie', desc: 'Voor de verdeling bij scheiding' },
    { title: 'Waardebepaling', desc: 'Uit nieuwsgierigheid of voor verkoop' },
  ];

  return (
    <section id="taxatie" className="py-20 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-accent/10 px-4 py-2 rounded-full mb-4">
              <span className="text-accent font-semibold font-montserrat">Taxatie & Waardebepaling</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-playfair">
              Professionele waardebepaling van uw woning
            </h2>
            <p className="text-xl text-gray-700 font-lato max-w-3xl mx-auto">
              Een betrouwbare taxatie is essentieel bij hypotheek, erfenis, scheiding of verkoop. Onze gecertificeerde taxateurs geven u een nauwkeurige waardebepaling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {taxatieTypes.map((type, index) => (
              <div key={index} className="bg-background p-6 rounded-xl hover:shadow-lg transition-all">
                <h3 className="text-xl font-bold text-primary mb-2 font-montserrat">{type.title}</h3>
                <p className="text-gray-600 font-lato">{type.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-primary to-primary/90 text-white p-10 rounded-2xl">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-3xl font-bold mb-4 font-playfair">Gratis waardebepaling</h3>
              <p className="text-lg text-white/90 font-lato mb-8">
                Benieuwd naar de waarde van uw woning? Vraag nu een gratis en vrijblijvende waardebepaling aan. Binnen 24 uur nemen wij contact met u op.
              </p>
              <Link
                href={`/${locale}/gratis-waardebepaling`}
                className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-4 rounded-full font-montserrat font-bold hover:bg-accent/90 transition-all shadow-lg hover:scale-105"
              >
                Gratis waardebepaling aanvragen
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection({ locale }: { locale: string }) {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-accent via-accent/95 to-accent/90 rounded-3xl p-12 text-center shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-playfair">
              Heeft u vragen over onze diensten?
            </h2>
            <p className="text-xl text-primary/80 font-lato mb-8 max-w-2xl mx-auto">
              Neem vrijblijvend contact met ons op. Wij staan voor u klaar om al uw vragen te beantwoorden.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:0850499458"
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-montserrat font-bold hover:bg-primary/90 transition-all shadow-lg w-full sm:w-auto"
              >
                <Phone size={20} />
                085 0499 458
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
  );
}
