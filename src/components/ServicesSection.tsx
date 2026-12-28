import React from 'react';
import { ArrowRight, Check, MessageCircle, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { ServiceTier } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../data/translations';

interface ServicesSectionProps {
  onSelectService: (service: ServiceTier) => void;
  onOpenBooking: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService, onOpenBooking }) => {
  const { language } = useLanguage();
  const s = getTranslations(language).services;

  return (
    <section id="services-section" className="scroll-mt-16 py-20 bg-[#faf8f6] border-b border-[#e6dfdb]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Titre */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f1e9e8] border border-[#dcc9ca] text-[#7a4e54] text-xs font-mono font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{s.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#2f2b2a] font-display tracking-tight leading-tight">
            {s.title}
          </h2>
          <p className="mt-4 text-[#555555] text-base leading-relaxed">{s.subtitle}</p>
        </div>

        {/* Déroulement */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {s.pathway.map((item) => (
            <div key={item.step}>
              <h3 className="text-base font-semibold text-[#7a4e54] font-display mb-1">{item.step}</h3>
              <p className="text-sm text-[#555555] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Les cinq axes */}
        <div className="bg-white rounded-2xl border border-[#e6dfdb] shadow-xs divide-y divide-[#e6dfdb]">
          {s.tiers.map((axis) => (
            <article key={axis.id} id={`axe-${axis.id}`} className="scroll-mt-20 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-x-10 gap-y-5">
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#2f2b2a] font-display">{axis.name}</h3>
                <p className="mt-1.5 text-sm sm:text-base text-[#555555] leading-relaxed">{axis.tagline}</p>
                <ul className="mt-4 space-y-2">
                  {axis.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-[#2f2b2a] leading-relaxed">
                      <Check className="w-4 h-4 shrink-0 mt-1 text-[#7a4e54]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm font-semibold text-[#2f2b2a]">{axis.result}</p>
              </div>
              <div className="flex md:flex-col items-center md:items-end justify-between md:justify-start gap-4 md:min-w-44">
                <span className="text-3xl font-semibold text-[#7a4e54] font-display whitespace-nowrap">{axis.price}</span>
                <button
                  type="button"
                  onClick={() => onSelectService(axis)}
                  className="px-4 py-2.5 rounded-xl bg-[#f3efec] hover:bg-[#7a4e54] hover:text-white text-[#7a4e54] border border-[#e6dfdb] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  {s.select}
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Cabinet complet */}
        <div className="mt-6 rounded-2xl bg-[#7a4e54] text-white p-6 sm:p-8 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-x-10 gap-y-5 items-center">
          <div>
            <h3 className="text-2xl font-semibold font-display !text-white">{s.full.name}</h3>
            <p className="mt-2 text-sm sm:text-base leading-relaxed">{s.full.tagline}</p>
          </div>
          <div className="flex flex-wrap md:flex-col items-center md:items-end justify-between gap-4">
            <span className="text-4xl font-semibold font-display !text-white whitespace-nowrap">{s.full.price}</span>
            <button
              type="button"
              onClick={() => onSelectService(s.full)}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#f1e9e8] text-[#7a4e54] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              {s.choose}
            </button>
          </div>
        </div>

        {/* À la carte */}
        <div className="mt-16">
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#2f2b2a] font-display">{s.optionsTitle}</h3>
          <p className="mt-3 text-sm sm:text-base text-[#555555] leading-relaxed max-w-3xl">{s.optionsSubtitle}</p>
          <dl className="mt-6 border-b border-[#e6dfdb]">
            {s.options.map((opt) => (
              <div key={opt.name} className="flex items-baseline justify-between gap-6 border-t border-[#e6dfdb] py-4">
                <dt>
                  <span className="block font-semibold text-[#2f2b2a]">{opt.name}</span>
                  <span className="block mt-0.5 text-sm text-[#555555] leading-relaxed max-w-2xl">{opt.detail}</span>
                </dt>
                <dd className="text-xl font-semibold text-[#7a4e54] font-display whitespace-nowrap">{opt.price}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-[#555555] leading-relaxed">{s.toolsNote}</p>
        </div>

        {/* Réserver */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenBooking}
            className="px-6 py-3.5 rounded-xl bg-[#7a4e54] hover:bg-[#5e3a40] text-white font-bold text-sm transition-colors cursor-pointer inline-flex items-center gap-2"
          >
            <span>{s.booking}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-3.5 rounded-xl bg-white hover:bg-[#f3efec] text-[#7a4e54] border border-[#dcc9ca] font-semibold text-sm transition-colors inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{s.bannerWhatsapp}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
