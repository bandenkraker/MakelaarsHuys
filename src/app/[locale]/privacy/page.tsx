import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy - Het Makelaarshuys',
  description: 'Privacyverklaring van Het Makelaarshuys',
};

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 font-playfair">
            Privacyverklaring
          </h1>
          
          <div className="prose prose-lg max-w-none font-lato">
            <p className="text-gray-700 leading-relaxed mb-6">
              Het Makelaarshuys respecteert de privacy van alle bezoekers van de website en draagt er zorg voor dat de persoonlijke informatie die u ons verschaft vertrouwelijk wordt behandeld.
            </p>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4 font-montserrat">
              Gebruik van verzamelde gegevens
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Wanneer u een aanvraag indient via onze website, vragen wij u om persoonsgegevens te verstrekken. Deze gegevens worden gebruikt om contact met u op te nemen en uw aanvraag te verwerken. Wij bewaren deze informatie totdat u aangeeft deze te willen verwijderen.
            </p>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4 font-montserrat">
              Cookies
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Onze website maakt gebruik van cookies. Een cookie is een eenvoudig klein bestandje dat met pagina's van deze website wordt meegestuurd en door uw browser op uw harde schijf van uw computer wordt opgeslagen. Wij gebruiken cookies om uw voorkeuren en instellingen te onthouden.
            </p>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4 font-montserrat">
              Beveiliging
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Het Makelaarshuys neemt passende technische en organisatorische maatregelen om uw persoonsgegevens te beschermen tegen verlies of enige vorm van onrechtmatige verwerking.
            </p>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4 font-montserrat">
              Wijzigingen
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Het Makelaarshuys behoudt zich het recht voor om wijzigingen aan te brengen in deze privacyverklaring. Wij raden u aan om deze privacyverklaring regelmatig te raadplegen, zodat u van deze wijzigingen op de hoogte bent.
            </p>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4 font-montserrat">
              Contact
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Voor vragen over ons privacybeleid kunt u contact met ons opnemen via:
            </p>
            <p className="text-gray-700 leading-relaxed">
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
