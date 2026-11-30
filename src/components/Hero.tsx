import { HERO_IMAGE } from '../data/storeData';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section className="border-b border-dark-outline-variant bg-dark-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-dark-surface-container-high text-dark-primary border border-dark-outline-variant font-mono text-[12px] leading-4 tracking-[0.5px] font-medium">
            <span
              className="material-symbols-outlined text-[16px]"
              aria-hidden="true"
            >
              eco
            </span>
            <span>REGENERATIVE · PLASTIC-FREE</span>
          </div>

          <h1 className="font-display text-[34px] leading-[40px] md:text-[56px] md:leading-[64px] tracking-[-0.75px] font-semibold text-dark-on-surface text-balance">
            Honest pantry staples, harvested with care.
          </h1>

          <p className="font-body text-[16px] leading-[26px] tracking-[0.15px] text-dark-on-surface-variant max-w-prose text-pretty">
            Small-batch olive oils, heirloom grains, and fair-trade cacao sourced
            directly from grower cooperatives. Every order ships in returnable
            glass with transparent farm-gate pricing.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#food-items"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold tracking-[0.25px] whitespace-nowrap transition-colors duration-150 hover:bg-dark-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              Browse Food Items
            </a>

            <a
              href="#customer-service"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant font-label text-[14px] font-semibold tracking-[0.25px] whitespace-nowrap transition-colors duration-150 hover:bg-dark-surface-container-highest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              Customer Service
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col">
          <div className="rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low">
            <ResilientImage
              src={HERO_IMAGE.url}
              alt={HERO_IMAGE.alt}
              fallbackLabel="Terra & Ember Seasonal Harvest"
              className="w-full h-72 md:h-96 object-cover"
            />
            <div className="p-4 md:p-6 bg-dark-surface-container-low border-t border-dark-outline-variant grid grid-cols-3 gap-4">
              <div>
                <p className="font-mono text-[16px] leading-6 font-semibold text-dark-primary tabular-nums">
                  82%
                </p>
                <p className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant">
                  Direct to growers
                </p>
              </div>
              <div>
                <p className="font-mono text-[16px] leading-6 font-semibold text-accent tabular-nums">
                  0g
                </p>
                <p className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant">
                  Single-use plastic
                </p>
              </div>
              <div>
                <p className="font-mono text-[16px] leading-6 font-semibold text-dark-on-surface tabular-nums">
                  24/7
                </p>
                <p className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant">
                  Steward support
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
