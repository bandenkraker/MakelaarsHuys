'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const t = useTranslations('footer');
  const locale = useLocale();

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 font-playfair">{t('about')}</h3>
            <p className="text-white/80 font-lato text-sm leading-relaxed">
              {t('aboutText')}
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 font-playfair">{t('quickLinks')}</h3>
            <ul className="space-y-2 font-lato">
              <li>
                <Link href={`/${locale}`} className="text-white/80 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/aanbod`} className="text-white/80 hover:text-accent transition-colors">
                  Aanbod
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/diensten`} className="text-white/80 hover:text-accent transition-colors">
                  Diensten
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/over-ons`} className="text-white/80 hover:text-accent transition-colors">
                  Over Ons
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="text-white/80 hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 font-playfair">{t('locations')}</h3>
            <div className="space-y-4 font-lato text-sm">
              <div>
                <p className="font-semibold mb-1">Arnhem</p>
                <p className="text-white/80">Mr. B.M. Teldersstraat 7</p>
                <p className="text-white/80">6842 CT Arnhem</p>
                <p className="text-white/80 text-xs mt-1">KvK: 87571730</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Tiel</p>
                <p className="text-white/80">Plein 63</p>
                <p className="text-white/80">4001 LH Tiel</p>
                <p className="text-white/80 text-xs mt-1">KvK: 81307454</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 font-playfair">{t('contact')}</h3>
            <div className="space-y-3 font-lato text-sm">
              <a href="tel:0850499458" className="flex items-center space-x-2 text-white/80 hover:text-accent transition-colors">
                <Phone size={18} />
                <span>085 0499 458</span>
              </a>
              <a href="mailto:info@hetmakelaarshuys.com" className="flex items-center space-x-2 text-white/80 hover:text-accent transition-colors break-all">
                <Mail size={18} />
                <span>info@hetmakelaarshuys.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-white/60 font-lato">
              © {new Date().getFullYear()} Het Makelaarshuys. {t('rights')}.
            </div>
            <div className="flex items-center space-x-6 text-sm font-lato">
              <Link href={`/${locale}/privacy`} className="text-white/60 hover:text-accent transition-colors">
                {t('privacy')}
              </Link>
              <Link href={`/${locale}/cookies`} className="text-white/60 hover:text-accent transition-colors">
                {t('cookies')}
              </Link>
              <a
                href="https://www.evowebsites.nl"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-accent transition-colors"
              >
                {t('madeBy')} <span className="font-semibold">Evowebsites.nl</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
