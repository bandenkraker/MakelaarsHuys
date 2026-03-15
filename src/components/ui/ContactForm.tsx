'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

interface ContactFormProps {
  type: 'contact' | 'waardebepaling';
  locale: string;
}

export default function ContactForm({ type, locale }: ContactFormProps) {
  const t = useTranslations(type === 'waardebepaling' ? 'waardebepaling' : 'contact');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
    setTimeout(() => {
      setStatus('idle');
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        subject: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2 font-montserrat">
          {t('form.name')}
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-accent focus:outline-none transition-colors font-lato"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2 font-montserrat">
          {t('form.email')}
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-accent focus:outline-none transition-colors font-lato"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2 font-montserrat">
          {t('form.phone')}
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-accent focus:outline-none transition-colors font-lato"
        />
      </div>

      {type === 'waardebepaling' && (
        <>
          <div>
            <label htmlFor="address" className="block text-sm font-semibold text-gray-700 mb-2 font-montserrat">
              {t('form.address')}
            </label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-accent focus:outline-none transition-colors font-lato"
            />
          </div>

          <div>
            <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-2 font-montserrat">
              {t('form.city')}
            </label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-accent focus:outline-none transition-colors font-lato"
            />
          </div>
        </>
      )}

      {type === 'contact' && (
        <div>
          <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2 font-montserrat">
            {t('form.subject')}
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-accent focus:outline-none transition-colors font-lato"
          />
        </div>
      )}

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2 font-montserrat">
          {t('form.message')}
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-accent focus:outline-none transition-colors font-lato resize-none"
        />
      </div>

      {status === 'success' && (
        <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
          <p className="text-green-800 font-lato">{t('form.success')}</p>
        </div>
      )}

      {status === 'error' && (
        <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
          <p className="text-red-800 font-lato">{t('form.error')}</p>
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-accent text-primary px-8 py-4 rounded-full font-montserrat font-bold hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl"
      >
        {t('form.submit')}
      </button>
    </form>
  );
}
