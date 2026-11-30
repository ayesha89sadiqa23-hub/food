interface HeaderProps {
  basketCount: number;
  onBasketClick: () => void;
}

export function Header({ basketCount, onBasketClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-dark-surface/95 backdrop-blur-sm border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-dark-on-surface whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary rounded"
        >
          <span
            className="material-symbols-outlined text-[26px] text-dark-primary"
            aria-hidden="true"
          >
            compost
          </span>
          <span className="font-headline text-[20px] leading-[28px] font-semibold text-dark-on-surface tracking-tight">
            Terra &amp; Ember
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          <a
            href="#food-items"
            className="font-label text-[14px] font-semibold tracking-[0.25px] text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-primary rounded"
          >
            Food Items
          </a>
          <a
            href="#order-payment"
            className="font-label text-[14px] font-semibold tracking-[0.25px] text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-primary rounded"
          >
            Order &amp; Payment
          </a>
          <a
            href="#customer-service"
            className="font-label text-[14px] font-semibold tracking-[0.25px] text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-primary rounded"
          >
            Customer Service
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onBasketClick}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold tracking-[0.25px] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-dark-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              shopping_basket
            </span>
            <span>
              Basket (<span className="tabular-nums">{basketCount}</span>)
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
