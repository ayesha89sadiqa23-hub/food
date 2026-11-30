import { useState } from 'react';
import { CatalogSection } from './components/CatalogSection';
import { CheckoutSection } from './components/CheckoutSection';
import { CustomerServiceSection } from './components/CustomerServiceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductModal } from './components/ProductModal';
import { INITIAL_BASKET } from './data/storeData';
import { BasketItem, OrderReceipt, Product } from './types';

export default function App() {
  const [basket, setBasket] = useState<BasketItem[]>(INITIAL_BASKET);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [latestOrderId, setLatestOrderId] = useState<string | undefined>(
    undefined
  );

  const basketCount = basket.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToBasket = (product: Product, qtyToAdd = 1) => {
    setBasket((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + qtyToAdd }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          unit: product.unit,
          qty: qtyToAdd,
        },
      ];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBasket((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleOrderCompleted = (receipt: OrderReceipt) => {
    setLatestOrderId(receipt.orderId);
  };

  const handleBasketClick = () => {
    const el = document.getElementById('order-payment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <Header basketCount={basketCount} onBasketClick={handleBasketClick} />

      <main id="top" className="flex-1">
        <Hero />
        <CatalogSection
          onAddToBasket={handleAddToBasket}
          onSelectProduct={setSelectedProduct}
        />
        <CheckoutSection
          basket={basket}
          onUpdateQty={handleUpdateQty}
          onOrderCompleted={handleOrderCompleted}
        />
        <CustomerServiceSection latestOrderId={latestOrderId} />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBasket={handleAddToBasket}
      />
    </div>
  );
}
