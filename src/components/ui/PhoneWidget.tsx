'use client';

import { Phone } from 'lucide-react';

export default function PhoneWidget() {
  return (
    <a
      href="tel:0850499458"
      className="fixed bottom-6 right-6 bg-accent text-primary p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-40 group"
      aria-label="Bel ons"
    >
      <Phone size={28} className="group-hover:animate-pulse" />
    </a>
  );
}
