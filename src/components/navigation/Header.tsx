'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Menu, X, Phone } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations('nav');
  const locale = useLocale();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}/aanbod`, label: t('aanbod') },
    { href: `/${locale}/diensten`, label: t('diensten') },
    { href: `/${locale}/over-ons`, label: t('overOns') },
    { href: `/${locale}/contact`, label: t('contact') },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-3' : 'bg-white/95 backdrop-blur-sm py-5'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link href={`/${locale}`} className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-primary font-playfair">
              Het Makelaarshuys
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-montserrat font-medium transition-colors hover:text-accent ${
                  pathname === item.href ? 'text-accent' : 'text-primary'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={`/${locale}/gratis-waardebepaling`}
              className="bg-accent text-primary px-6 py-2.5 rounded-full font-montserrat font-semibold hover:bg-accent/90 transition-all shadow-md hover:shadow-lg"
            >
              {t('gratisWaardebepaling')}
            </Link>
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-primary p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-6 pb-6 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block font-montserrat font-medium py-2 transition-colors ${
                  pathname === item.href ? 'text-accent' : 'text-primary'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={`/${locale}/gratis-waardebepaling`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block bg-accent text-primary px-6 py-3 rounded-full font-montserrat font-semibold text-center"
            >
              {t('gratisWaardebepaling')}
            </Link>
            <a
              href="tel:0850499458"
              className="flex items-center justify-center space-x-2 text-primary border-2 border-primary px-6 py-3 rounded-full font-montserrat font-semibold"
            >
              <Phone size={20} />
              <span>085 0499 458</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
