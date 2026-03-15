import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookiebeleid - Het Makelaarshuys',
  description: 'Cookiebeleid van Het Makelaarshuys',
};

export default function CookiesPage() {
  return (
    <div className="pt-24 pb-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 font-playfair">
            Cookiebeleid
          </h1>
          
          <div className="prose prose-lg max-w-none font-lato">
            <p className="text-gray-700 leading-relaxed mb-6">
              Deze website maakt gebruik van cookies. Cookies zijn kleine tekstbestanden die op uw computer worden geplaatst door websites die u bezoekt. Ze worden veel gebruikt om websites efficiënter te laten werken en om informatie te verstrekken aan de eigenaren van de website.
            </p>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4 font-montserrat">
              Wat zijn cookies?
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Cookies zijn kleine tekstbestanden die door een website op uw computer, tablet of smartphone worden geplaatst wanneer u deze website bezoekt. In deze tekstbestanden wordt informatie opgeslagen die bij een volgend bezoek weer naar de website wordt teruggestuurd.
            </p>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4 font-montserrat">
              Welke cookies gebruiken wij?
            </h2>
            
            <h3 className="text-xl font-bold text-primary mt-6 mb-3 font-montserrat">
              Functionele cookies
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Deze cookies zijn noodzakelijk voor het goed functioneren van de website. Ze onthouden bijvoorbeeld uw taalvoorkeur en cookievoorkeuren.
            </p>

            <h3 className="text-xl font-bold text-primary mt-6 mb-3 font-montserrat">
              Analytische cookies
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Met deze cookies kunnen wij het gebruik van onze website analyseren. Deze informatie gebruiken wij om de website te verbeteren en beter af te stemmen op de wensen van bezoekers.
            </p>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4 font-montserrat">
              Cookies uitschakelen
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              U kunt ervoor kiezen om cookies uit te schakelen. Dit doet u via de instellingen van uw browser. Houd er rekening mee dat hierdoor bepaalde functionaliteiten van de website mogelijk niet meer werken.
            </p>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4 font-montserrat">
              Meer informatie
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Voor meer informatie over cookies en hoe u deze kunt beheren, kunt u terecht op:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>www.veiliginternetten.nl</li>
              <li>www.consumentenbond.nl/internet-privacy/cookies-verwijderen</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4 font-montserrat">
              Contact
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Voor vragen over ons cookiebeleid kunt u contact met ons opnemen via:<br />
              <strong>Het Makelaarshuys</strong><br />
              E-mail: info@hetmakelaarshuys.com<br />
              Telefoon: 085 0499 458
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
