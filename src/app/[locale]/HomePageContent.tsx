'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Home, Users, TrendingUp, Award, MapPin, Phone, CheckCircle, Star, Clock, Shield, Heart, Target, ArrowRight } from 'lucide-react';

export default function HomePageContent({ locale }: { locale: string }) {
  return (
    <>
      <HeroSection locale={locale} />
      <USPBarSection />
      <IntroSection locale={locale} />
      <ServicesGridSection locale={locale} />
      <WhyChooseSection />
      <ProcessSection />
      <TestimonialsSection />
      <StatsSection />
      <LocationsSection locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}

function HeroSection({ locale }: { locale: string }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const backgroundImages = [
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80', // Modern house exterior
    'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1920&q=80', // Row of houses
    'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1920&q=80', // Beautiful home
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80', // House with garden
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center text-white pt-20 overflow-hidden">
      {/* Multiple background images with fade transition */}
      {backgroundImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{backgroundImage: `url('${image}')`}}
        ></div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-primary/85"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-block bg-accent/20 backdrop-blur-sm px-6 py-2 rounded-full mb-4">
            <span className="text-accent font-semibold font-montserrat">NVM Makelaar sinds 2021</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight font-playfair">
            Het Makelaarshuys
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-lato max-w-3xl mx-auto">
            Dé makelaar in Arnhem, Nijmegen, Tiel en omgeving
          </p>
          <p className="text-lg text-white/80 font-lato max-w-2xl mx-auto">
            Jong, gedreven team met lokale expertise voor al uw vastgoedbehoeften
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <Link
              href={`/${locale}/gratis-waardebepaling`}
              className="bg-accent text-primary px-10 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-accent/90 transition-all shadow-2xl hover:scale-105 w-full sm:w-auto inline-flex items-center justify-center gap-2"
            >
              Gratis waardebepaling
              <ArrowRight size={20} />
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="bg-white/10 backdrop-blur-sm text-white border-2 border-white px-10 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-white/20 transition-all w-full sm:w-auto"
            >
              Neem contact op
            </Link>
          </div>
          <div className="pt-6 flex items-center justify-center gap-6 flex-wrap">
            <a
              href="tel:0850499458"
              className="inline-flex items-center gap-2 text-white/90 hover:text-accent transition-colors font-lato text-lg"
            >
              <Phone size={20} />
              <span>085 0499 458</span>
            </a>
            <span className="text-white/40">|</span>
            <a
              href="mailto:info@hetmakelaarshuys.com"
              className="text-white/90 hover:text-accent transition-colors font-lato text-lg"
            >
              info@hetmakelaarshuys.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function USPBarSection() {
  const usps = [
    { icon: CheckCircle, text: 'Lokale expertise' },
    { icon: Heart, text: 'Persoonlijke aanpak' },
    { icon: Star, text: 'Jong & gedreven team' },
    { icon: Shield, text: 'NVM gecertificeerd' },
  ];

  return (
    <section className="bg-white py-8 border-b border-gray-100 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="relative">
          <div className="flex animate-slide-infinite">
            {/* First set */}
            {usps.map((usp, index) => (
              <div key={`first-${index}`} className="flex items-center justify-center gap-3 text-primary px-8 flex-shrink-0">
                <usp.icon size={24} className="text-accent flex-shrink-0" />
                <span className="font-semibold font-montserrat text-sm md:text-base whitespace-nowrap">{usp.text}</span>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {usps.map((usp, index) => (
              <div key={`second-${index}`} className="flex items-center justify-center gap-3 text-primary px-8 flex-shrink-0">
                <usp.icon size={24} className="text-accent flex-shrink-0" />
                <span className="font-semibold font-montserrat text-sm md:text-base whitespace-nowrap">{usp.text}</span>
              </div>
            ))}
            {/* Third set for extra smoothness */}
            {usps.map((usp, index) => (
              <div key={`third-${index}`} className="flex items-center justify-center gap-3 text-primary px-8 flex-shrink-0">
                <usp.icon size={24} className="text-accent flex-shrink-0" />
                <span className="font-semibold font-montserrat text-sm md:text-base whitespace-nowrap">{usp.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function IntroSection({ locale }: { locale: string }) {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-playfair">
              Welkom bij Het Makelaarshuys
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-8"></div>
          </div>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed font-lato mb-6 text-center">
              Sinds 2021 zijn wij actief als makelaar in Arnhem en Tiel. Ons jonge en gedreven team staat voor u klaar met passie voor vastgoed en persoonlijke service.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed font-lato text-center">
              Of u nu uw woning wilt verkopen, een huis wilt kopen, wilt verhuren of een taxatie nodig heeft - wij begeleiden u van A tot Z met onze lokale kennis en expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="text-4xl font-bold text-accent mb-2 font-playfair">2021</div>
              <div className="text-gray-600 font-lato">Opgericht</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="text-4xl font-bold text-accent mb-2 font-playfair">2</div>
              <div className="text-gray-600 font-lato">Vestigingen</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="text-4xl font-bold text-accent mb-2 font-playfair">100%</div>
              <div className="text-gray-600 font-lato">Tevreden klanten</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesGridSection({ locale }: { locale: string }) {
  const services = [
    {
      icon: Home,
      title: 'Verkoop',
      shortDesc: 'Uw woning verkopen voor de beste prijs',
      link: `/${locale}/diensten#verkoop`,
    },
    {
      icon: Target,
      title: 'Aankoop',
      shortDesc: 'Begeleiding bij het kopen van uw droomhuis',
      link: `/${locale}/diensten#aankoop`,
    },
    {
      icon: Users,
      title: 'Verhuur',
      shortDesc: 'Zorgeloos verhuren van uw woning',
      link: `/${locale}/diensten#verhuur`,
    },
    {
      icon: TrendingUp,
      title: 'Taxatie & Waardebepaling',
      shortDesc: 'Professionele waardebepaling',
      link: `/${locale}/diensten#taxatie`,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-playfair">
            Onze diensten
          </h2>
          <p className="text-xl text-gray-600 font-lato max-w-2xl mx-auto">
            Wij bieden een compleet pakket aan makelaardiensten voor particulieren en bedrijven
          </p>
        </div>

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

        <div className="text-center mt-12">
          <Link
            href={`/${locale}/diensten`}
            className="inline-block bg-primary text-white px-10 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-primary/90 transition-all shadow-lg hover:scale-105"
          >
            Bekijk alle diensten
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  const reasons = [
    {
      icon: MapPin,
      title: 'Lokale expertise',
      description: 'Grondige kennis van de markten in Arnhem, Tiel en Nijmegen. Wij kennen elke wijk en buurt.',
    },
    {
      icon: Users,
      title: 'Persoonlijke aanpak',
      description: 'Een vaste contactpersoon die u door het hele proces begeleidt. Altijd bereikbaar.',
    },
    {
      icon: TrendingUp,
      title: 'Resultaatgericht',
      description: 'Wij streven naar de beste prijs en voorwaarden voor u. Uw succes is ons succes.',
    },
    {
      icon: Clock,
      title: 'Snelle service',
      description: 'Binnen 24 uur reactie op uw aanvraag. Efficiënt en professioneel werken.',
    },
    {
      icon: Shield,
      title: 'NVM gecertificeerd',
      description: 'Lid van de Nederlandse Vereniging van Makelaars. Kwaliteit en betrouwbaarheid gegarandeerd.',
    },
    {
      icon: Heart,
      title: 'Passie voor vastgoed',
      description: 'Jong en gedreven team met echte liefde voor het vak. Wij gaan voor het beste resultaat.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-playfair">
            Waarom Het Makelaarshuys?
          </h2>
          <p className="text-xl text-white/90 font-lato max-w-2xl mx-auto">
            Ontdek waarom klanten voor ons kiezen
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              <div className="bg-accent/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <reason.icon className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-montserrat">{reason.title}</h3>
              <p className="text-white/80 font-lato leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    {
      number: '01',
      title: 'Kennismaking',
      description: 'Vrijblijvend gesprek om uw wensen en situatie te bespreken.',
    },
    {
      number: '02',
      title: 'Waardebepaling',
      description: 'Professionele taxatie van uw woning op basis van marktanalyse.',
    },
    {
      number: '03',
      title: 'Presentatie',
      description: 'Fotografie, styling en marketing van uw woning op alle kanalen.',
    },
    {
      number: '04',
      title: 'Verkoop',
      description: 'Bezichtigingen, onderhandelingen en begeleiding tot aan de overdracht.',
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-playfair">
            Hoe werkt het?
          </h2>
          <p className="text-xl text-gray-600 font-lato">
            In 4 stappen naar een succesvolle verkoop
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="text-6xl font-bold text-accent/20 mb-4 font-playfair">{step.number}</div>
                  <h3 className="text-2xl font-bold text-primary mb-4 font-montserrat">{step.title}</h3>
                  <p className="text-gray-600 font-lato leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="text-accent" size={32} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Familie van der Berg',
      location: 'Arnhem',
      text: 'Het Makelaarshuys heeft ons fantastisch geholpen bij de verkoop van onze woning. Professioneel, betrokken en resultaatgericht. Onze woning was binnen 2 weken verkocht!',
      rating: 5,
    },
    {
      name: 'Mark & Lisa',
      location: 'Tiel',
      text: 'Super blij met de begeleiding bij de aankoop van ons eerste huis. Het team nam alle tijd om alles uit te leggen en stond altijd voor ons klaar. Echte aanrader!',
      rating: 5,
    },
    {
      name: 'Jan Hendriks',
      location: 'Nijmegen',
      text: 'Uitstekende service en lokale kennis. Ze wisten precies wat onze woning waard was en hebben een geweldige prijs voor ons behaald. Dank jullie wel!',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-playfair">
            Wat klanten zeggen
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-accent fill-accent" size={24} />
            ))}
          </div>
          <p className="text-xl text-gray-600 font-lato">
            Tevreden klanten zijn onze beste referentie
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-background p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-accent fill-accent" size={20} />
                ))}
              </div>
              <p className="text-gray-700 font-lato leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-primary font-montserrat">{testimonial.name}</p>
                <p className="text-gray-500 font-lato text-sm">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="py-16 bg-accent">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
          <div>
            <div className="text-5xl font-bold text-primary mb-2 font-playfair">150+</div>
            <div className="text-primary/80 font-lato font-semibold">Verkochte woningen</div>
          </div>
          <div>
            <div className="text-5xl font-bold text-primary mb-2 font-playfair">98%</div>
            <div className="text-primary/80 font-lato font-semibold">Klanttevredenheid</div>
          </div>
          <div>
            <div className="text-5xl font-bold text-primary mb-2 font-playfair">24u</div>
            <div className="text-primary/80 font-lato font-semibold">Reactietijd</div>
          </div>
          <div>
            <div className="text-5xl font-bold text-primary mb-2 font-playfair">3</div>
            <div className="text-primary/80 font-lato font-semibold">Regio's</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LocationsSection({ locale }: { locale: string }) {
  const locations = [
    {
      city: 'Arnhem',
      address: 'Mr. B.M. Teldersstraat 7',
      postal: '6842 CT Arnhem',
      kvk: 'KvK: 87571730',
      phone: '085 0499 458',
    },
    {
      city: 'Tiel',
      address: 'Plein 63',
      postal: '4001 LH Tiel',
      kvk: 'KvK: 81307454',
      phone: '085 0499 458',
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-playfair">
            Onze vestigingen
          </h2>
          <p className="text-xl text-gray-600 font-lato">
            Bezoek ons in Arnhem of Tiel
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {locations.map((location, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-accent/10 p-4 rounded-xl">
                  <MapPin className="text-accent" size={32} />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-primary mb-2 font-playfair">{location.city}</h3>
                  <p className="text-gray-600 font-lato">{location.address}</p>
                  <p className="text-gray-600 font-lato mb-2">{location.postal}</p>
                  <p className="text-sm text-gray-500 font-lato">{location.kvk}</p>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-6">
                <a
                  href={`tel:${location.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors font-semibold font-montserrat"
                >
                  <Phone size={20} />
                  {location.phone}
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 font-lato mb-6">
            Werkgebied: Arnhem • Nijmegen • Tiel • Gelderland en omgeving
          </p>
        </div>
      </div>
    </section>
  );
}

function CTASection({ locale }: { locale: string }) {
  return (
    <section className="py-24 bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI0ZGRiIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-playfair">
            Klaar voor de volgende stap?
          </h2>
          <p className="text-xl text-white/90 mb-10 font-lato max-w-2xl mx-auto">
            Vraag nu een gratis en vrijblijvende waardebepaling aan. Binnen 24 uur nemen wij contact met u op om uw mogelijkheden te bespreken.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/${locale}/gratis-waardebepaling`}
              className="bg-accent text-primary px-10 py-5 rounded-full font-montserrat font-bold text-lg hover:bg-accent/90 transition-all shadow-2xl hover:scale-105 w-full sm:w-auto inline-flex items-center justify-center gap-2"
            >
              Gratis waardebepaling
              <ArrowRight size={20} />
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="bg-white/10 backdrop-blur-sm text-white border-2 border-white px-10 py-5 rounded-full font-montserrat font-bold text-lg hover:bg-white/20 transition-all w-full sm:w-auto"
            >
              Neem contact op
            </Link>
          </div>
          <div className="mt-10 pt-10 border-t border-white/20">
            <p className="text-white/80 font-lato">
              Of bel ons direct op{' '}
              <a href="tel:0850499458" className="text-accent hover:text-accent/80 font-bold">
                085 0499 458
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
