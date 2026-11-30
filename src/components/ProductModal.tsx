import { useEffect, useState } from 'react';
import { Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBasket: (product: Product, qty: number) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToBasket,
}: ProductModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const farmGateValue = (product.price * qty * (product.farmGatePercent / 100)).toFixed(2);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-lg overflow-hidden bg-dark-surface-container-low border border-dark-outline-variant shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-dark-surface-container">
            <ResilientImage
              src={product.imageUrl}
              alt={product.imageAlt}
              fallbackLabel={product.name}
              className="w-full h-56 md:h-full object-cover"
            />
          </div>

          <div className="md:col-span-7 p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[12px] leading-4 tracking-[0.5px] text-dark-primary">
                    {product.batchTag}
                  </span>
                  <h3
                    id="modal-product-title"
                    className="font-headline text-[24px] leading-8 font-semibold text-dark-on-surface mt-0.5"
                  >
                    {product.name}
                  </h3>
                  <p className="font-body text-[14px] text-dark-on-surface-variant">
                    {product.unit} · {product.origin}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close harvest details"
                  className="w-9 h-9 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface flex items-center justify-center hover:bg-dark-surface-container-highest transition-colors cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <p className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant">
                {product.description}
              </p>

              <dl className="grid grid-cols-1 gap-2.5 pt-2 border-t border-dark-outline-variant text-[13px]">
                <div className="flex flex-col">
                  <dt className="font-mono text-[11px] tracking-[0.5px] text-dark-outline uppercase">
                    Grower Cooperative
                  </dt>
                  <dd className="font-body text-dark-on-surface">{product.cooperative}</dd>
                </div>
                <div className="flex flex-col">
                  <dt className="font-mono text-[11px] tracking-[0.5px] text-dark-outline uppercase">
                    Harvest &amp; Tasting Notes
                  </dt>
                  <dd className="font-body text-dark-on-surface">
                    {product.harvestDate} — {product.tastingNotes}
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="font-mono text-[11px] tracking-[0.5px] text-dark-outline uppercase">
                    Zero-Plastic Vessel
                  </dt>
                  <dd className="font-body text-dark-on-surface">{product.packaging}</dd>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-dark-outline-variant flex flex-col gap-3">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-dark-primary font-body">
                  Grower farm-gate payout ({product.farmGatePercent}%)
                </span>
                <span className="font-mono text-dark-primary tabular-nums">
                  ${farmGateValue}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface flex items-center justify-center hover:bg-dark-surface-container-highest cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-mono text-[14px] text-dark-on-surface w-6 text-center tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-9 h-9 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface flex items-center justify-center hover:bg-dark-surface-container-highest cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToBasket(product, qty);
                    onClose();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold tracking-[0.25px] hover:bg-dark-secondary transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Add to Basket</span>
                  <span className="font-mono tabular-nums">
                    · ${(product.price * qty).toFixed(2)}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
