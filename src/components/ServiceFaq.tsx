'use client';

import { useLang } from '@/lib/i18n/LangContext';
import type { FaqItem } from '@/lib/servicePages';

export default function ServiceFaq({ faq, faqEn }: { faq: FaqItem[]; faqEn?: FaqItem[] }) {
  const { lang } = useLang();
  const useEnglish = lang === 'en' && !!faqEn;
  const items = useEnglish ? faqEn! : faq;

  return (
    <section className="mt-10" lang={useEnglish ? 'en' : 'he'} dir={useEnglish ? 'ltr' : 'rtl'}>
      <h2 className="text-xl md:text-2xl font-bold text-primary-dark mb-4">
        {useEnglish ? 'Frequently asked questions' : 'שאלות נפוצות'}
      </h2>
      <div className="space-y-4">
        {items.map((item, i) => (
          <div key={i} className="border-b border-primary/10 pb-4 last:border-0">
            <h3 className="font-semibold text-primary-dark mb-1">{item.q}</h3>
            <p className="text-[#555] leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
