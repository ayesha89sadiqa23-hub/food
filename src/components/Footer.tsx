export function Footer() {
  return (
    <footer className="border-t border-dark-outline-variant bg-dark-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span
            className="material-symbols-outlined text-[20px] text-dark-primary"
            aria-hidden="true"
          >
            compost
          </span>
          <span className="font-headline text-[16px] leading-6 font-semibold text-dark-on-surface">
            Terra &amp; Ember Cooperative
          </span>
        </div>
        <p className="font-mono text-[12px] leading-4 tracking-[0.5px] font-medium text-dark-on-surface-variant">
          B-CORP PENDING · 100% PLASTIC-FREE · DIRECT FARM-GATE TRADE
        </p>
      </div>
    </footer>
  );
}
