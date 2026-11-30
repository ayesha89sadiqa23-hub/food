import { useState } from 'react';
import { CATEGORIES, PRODUCTS } from '../data/storeData';
import { Product, ProductCategory } from '../types';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  onAddToBasket: (product: Product, qty?: number) => void;
  onSelectProduct: (product: Product) => void;
}

export function CatalogSection({
  onAddToBasket,
  onSelectProduct,
}: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const visibleProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const handleAdd = (product: Product) => {
    onAddToBasket(product, 1);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 900);
  };

  return (
    <section
      id="food-items"
      className="border-b border-dark-outline-variant bg-dark-surface"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 lg:py-16 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-semibold text-dark-on-surface text-balance">
              Seasonal Food Items
            </h2>
            <p className="font-body text-[14px] leading-[22px] tracking-[0.15px] text-dark-on-surface-variant max-w-prose">
              Traceable harvests packed in refillable glass and compostable
              cellulose. Select items to add to your online order.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter food items by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`inline-flex items-center gap-1 px-4 py-1.5 rounded-full border font-label text-[14px] font-semibold tracking-[0.25px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary ${
                    isActive
                      ? 'bg-dark-secondary-container text-dark-on-secondary-container border-dark-primary'
                      : 'bg-dark-surface-container text-dark-on-surface-variant border-dark-outline-variant hover:bg-dark-surface-container-high'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch gap-6">
          {visibleProducts.map((product) => {
            const isAdded = recentlyAddedId === product.id;
            return (
              <article
                key={product.id}
                className="h-full bg-dark-surface-container-low border border-dark-outline-variant rounded-md overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-dark-primary"
                    aria-label={`Inspect harvest provenance for ${product.name}`}
                  >
                    <ResilientImage
                      src={product.imageUrl}
                      alt={product.imageAlt}
                      fallbackLabel={product.name}
                      className="w-full h-52 object-cover"
                    />
                  </button>

                  <div className="p-6 flex flex-col gap-2">
                    <header className="flex items-start justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left cursor-pointer hover:text-dark-primary transition-colors focus-visible:outline-2 focus-visible:outline-dark-primary rounded"
                        >
                          <h3 className="font-title text-[20px] leading-[28px] font-semibold text-dark-on-surface">
                            {product.name}
                          </h3>
                        </button>
                        <p className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant">
                          {product.unit} · {product.origin}
                        </p>
                      </div>
                      <span className="font-mono text-[16px] leading-6 font-semibold text-accent tabular-nums shrink-0">
                        ${product.price.toFixed(2)}
                      </span>
                    </header>

                    <p className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant text-pretty">
                      {product.description}
                    </p>
                  </div>
                </div>

                <footer className="px-6 pb-6 pt-3 flex items-center justify-between gap-4 border-t border-dark-outline-variant">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="font-mono text-[12px] leading-4 tracking-[0.5px] font-medium text-dark-primary hover:underline cursor-pointer text-left"
                  >
                    {product.batchTag}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAdd(product)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold tracking-[0.25px] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-dark-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary cursor-pointer"
                  >
                    <span>{isAdded ? 'Added' : 'Add to Basket'}</span>
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
