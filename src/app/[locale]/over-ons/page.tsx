import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import OverOnsContent from './OverOnsContent';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  return {
    title: 'Over Ons - Het Makelaarshuys | Jong & Gedreven Team',
    description: 'Ontmoet het jonge en gedreven team van Het Makelaarshuys. Sinds 2021 actief in Arnhem en Tiel met passie voor vastgoed en persoonlijke service.',
    keywords: 'makelaar team, vastgoed Arnhem, makelaar Tiel, NVM makelaar, lokale expertise',
  };
}

export default function OverOnsPage({ params: { locale } }: { params: { locale: string } }) {
  return <OverOnsContent locale={locale} />;
}
