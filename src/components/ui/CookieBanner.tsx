'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { X } from 'lucide-react';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const t = useTranslations('cookie');

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-primary shadow-2xl z-50 p-6 animate-slide-up">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-2 font-playfair">{t('title')}</h3>
            <p className="text-sm text-gray-600 font-lato">{t('description')}</p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={handleDecline}
              className="px-6 py-2 border-2 border-primary text-primary rounded-full font-montserrat font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              {t('decline')}
            </button>
            <button
              onClick={handleAccept}
              className="px-6 py-2 bg-accent text-primary rounded-full font-montserrat font-semibold hover:bg-accent/90 transition-colors"
            >
              {t('accept')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
