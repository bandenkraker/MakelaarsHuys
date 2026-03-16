import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n/config';
import Header from '@/components/navigation/Header';
import Footer from '@/components/navigation/Footer';
import CookieBanner from '@/components/ui/CookieBanner';
import PhoneWidget from '@/components/ui/PhoneWidget';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <Header />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
      <PhoneWidget />
      <CookieBanner />
    </NextIntlClientProvider>
  );
}
