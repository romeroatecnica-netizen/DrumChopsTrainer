import { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import padImg from '../assets/images/product_practice_pad_1796130070518.jpg';
import sticksImg from '../assets/images/product_drumsticks_5a_1796130071076.jpg';
import iemImg from '../assets/images/product_in_ear_monitors_1796130071051.jpg';
import standImg from '../assets/images/product_tablet_stand_1796130071548.jpg';
import { buildAmazonEsAffiliateUrl } from '../config/affiliates';
import type { GearProductId, TranslationBundle } from '../i18n/translations';

const PRODUCT_THUMBNAILS: Record<GearProductId, string> = {
  iem: iemImg,
  pad: padImg,
  stand: standImg,
  sticks: sticksImg,
};

interface MonetizationAndSeoGuideProps {
  t: TranslationBundle;
}

export function MonetizationAndSeoGuide({ t }: MonetizationAndSeoGuideProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-10">
      {/* High-Conversion Affiliate Product Showcase (Amazon.es · tag=bastelar-21) */}
      <section aria-labelledby="gear-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              id="gear-heading"
              className="text-xl font-bold text-slate-900 tracking-tight"
            >
              {t.gear.heading}
            </h2>
            <p className="text-xs text-slate-500 mt-1">{t.gear.disclosure}</p>
          </div>
          <span className="font-mono-tabular text-[11px] font-semibold text-amber-700 shrink-0">
            amazon.es
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {t.gear.items.map((item) => {
            const affiliateHref = buildAmazonEsAffiliateUrl(item.url);
            const thumbSrc = PRODUCT_THUMBNAILS[item.id];

            return (
              <a
                key={item.id}
                href={affiliateHref}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="group bg-white border border-slate-200 hover:border-amber-600 rounded-xl overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="aspect-square w-full bg-[#F8FAFC] border-b border-slate-100 overflow-hidden flex items-center justify-center p-4">
                    <img
                      src={thumbSrc}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-4 pb-2 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono-tabular text-sm font-bold text-slate-900">
                        {t.gear.pricePrefix} {item.price}
                      </span>
                      <span className="text-[11px] font-medium text-emerald-700">
                        Amazon.es
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-amber-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-slate-100/80 mt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                    <span>{item.cta}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Editorial SEO Guide & Interactive FAQ */}
      <section
        id="guide"
        aria-labelledby="editorial-heading"
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-8"
      >
        <div className="max-w-3xl space-y-2">
          <h2
            id="editorial-heading"
            className="text-2xl font-bold text-slate-900 tracking-tight"
          >
            {t.editorial.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.editorial.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-slate-100">
          {t.editorial.sections.map((sec) => (
            <article key={sec.title} className="space-y-2">
              <h3 className="text-base font-bold text-slate-900">{sec.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{sec.body}</p>
            </article>
          ))}
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="pt-6 border-t border-slate-100 space-y-4">
          <h3 className="text-lg font-bold text-slate-900">
            {t.editorial.faqHeading}
          </h3>
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {t.editorial.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-4 py-3.5 text-start text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
