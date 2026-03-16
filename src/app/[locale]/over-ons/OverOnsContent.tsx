'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Users } from 'lucide-react';
import { AnimatedTestimonials } from '@/components/ui/animated-testimonials';

export default function OverOnsContent({ locale }: { locale: string }) {
  const t = useTranslations('overOns');
  
  const testimonials = [
    {
      quote: "Als oprichter van Het Makelaarshuys breng ik mijn passie voor vastgoed en mijn lokale kennis van Arnhem en omgeving samen. Persoonlijke service en resultaatgerichtheid staan bij mij hoog in het vaandel.",
      name: "Jan van der Meer",
      designation: "Oprichter & Hoofdmakelaar",
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop&crop=face",
    },
    {
      quote: "Met mijn achtergrond in marketing en communicatie zorg ik ervoor dat onze woningen optimaal worden gepresenteerd. Een goede verkoop begint bij een perfecte marketingstrategie.",
      name: "Lisa Jansen",
      designation: "Marketing & Presentatie",
      src: "https://images.unsplash.com/photo-1494790108755-2616b332c1ca?w=500&h=500&fit=crop&crop=face",
    },
    {
      quote: "Ik ben verantwoordelijk voor de juridische en administratieve afhandeling van alle transacties. Zorgvuldigheid en precisie zijn essentieel voor een soepele overdracht.",
      name: "Tom de Wit",
      designation: "Juridisch & Administratief",
      src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&h=500&fit=crop&crop=face",
    },
    {
      quote: "Als vastgoedfotograaf zorg ik ervoor dat elke woning er op zijn beste uitziet. Goede foto's maken het verschil tussen een snelle verkoop en maanden wachten.",
      name: "Sophie Bakker",
      designation: "Fotografie & Styling",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=500&fit=crop&crop=face",
    },
    {
      quote: "Ik beheer alle contacten met klanten en zorg voor een vlotte communicatie. Een tevreden klant is het beste visitekaartje van ons kantoor.",
      name: "David Visser",
      designation: "Klantcontact & Planning",
      src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop&crop=face",
    },
  ];
  
  return (
    <>
      <section className="relative min-h-[60vh] flex items-center justify-center text-white pt-24">
        <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&q=80')"}}></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/85 to-primary/80"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight font-playfair">
            Over Ons
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-lato max-w-3xl mx-auto">
            Ontmoet het jonge en gedreven team van Het Makelaarshuys
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-4xl font-bold text-primary mb-6 font-playfair text-center">
                Welkom bij Het Makelaarshuys
              </h2>
              
              <p className="text-lg text-gray-700 font-lato leading-relaxed mb-6 text-center">
                Sinds 2021 zijn wij actief als makelaar in Arnhem en Tiel. Ons jonge en gedreven team staat voor u klaar met passie voor vastgoed en persoonlijke service.
              </p>
              
              <p className="text-lg text-gray-700 font-lato leading-relaxed mb-6 text-center">
                Onze missie is om elke klant volledig te ontzorgen bij het kopen, verkopen of verhuren van vastgoed. Met onze lokale kennis, professionele aanpak en moderne marketingstrategieën behalen wij het beste resultaat.
              </p>
              
              <p className="text-lg text-gray-700 font-lato leading-relaxed mb-6 text-center">
                Wij bieden een compleet pakket aan diensten: van waardebepaling en presentatie tot onderhandeling en afwikkeling. Alles onder één dak, met één vast contactpersoon.
              </p>
              
              <p className="text-lg text-gray-700 font-lato leading-relaxed mb-8 text-center">
                Onze expertise ligt in de regio Arnhem, Nijmegen en Tiel. Wij kennen de lokale markt als geen ander en kunnen u daardoor het beste advies geven.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent mb-2 font-playfair">2021</div>
                  <div className="text-gray-600 font-lato">Opgericht</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent mb-2 font-playfair">5</div>
                  <div className="text-gray-600 font-lato">Teamleden</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent mb-2 font-playfair">2</div>
                  <div className="text-gray-600 font-lato">Vestigingen</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-playfair">
              Ons Team
            </h2>
            <p className="text-xl text-gray-600 font-lato max-w-2xl mx-auto">
              Maak kennis met de gezichten achter Het Makelaarshuys
            </p>
          </div>
          
          <AnimatedTestimonials 
            testimonials={testimonials} 
            autoplay={true}
            className="bg-white rounded-3xl shadow-xl"
          />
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
