import { FormEvent, useState } from 'react';
import { DELIVERY_OPTIONS } from '../data/storeData';
import {
  BasketItem,
  DeliveryMethodId,
  OrderReceipt,
  PaymentMethod,
} from '../types';

interface CheckoutSectionProps {
  basket: BasketItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onOrderCompleted: (receipt: OrderReceipt) => void;
}

export function CheckoutSection({
  basket,
  onUpdateQty,
  onOrderCompleted,
}: CheckoutSectionProps) {
  const [deliveryId, setDeliveryId] = useState<DeliveryMethodId>('courier');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');

  const [fullName, setFullName] = useState('Elena Vance');
  const [email, setEmail] = useState('elena.vance@oakmail.org');
  const [address, setAddress] = useState('418 Hawthorne Terrace, Apt 3B');

  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8814');
  const [expiry, setExpiry] = useState('09 / 29');
  const [cvc, setCvc] = useState('418');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<OrderReceipt | null>(null);

  const selectedDelivery =
    DELIVERY_OPTIONS.find((opt) => opt.id === deliveryId) || DELIVERY_OPTIONS[0];

  const subtotal = basket.reduce((sum, item) => sum + item.price * item.qty, 0);
  const effectiveDelivery = basket.length > 0 ? selectedDelivery.cost : 0;
  const growerShare = subtotal * 0.82;
  const total = subtotal + effectiveDelivery;

  const formatMoney = (n: number) => `$${n.toFixed(2)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (basket.length === 0) {
      setErrorMsg('Your basket is empty. Add at least one harvest item above before placing an order.');
      return;
    }

    if (!fullName.trim() || !email.trim() || !address.trim()) {
      setErrorMsg('Please complete all delivery details before completing your order.');
      return;
    }

    if (
      paymentMethod === 'card' &&
      (!cardNumber.trim() || !expiry.trim() || !cvc.trim())
    ) {
      setErrorMsg('Please enter your card number, expiration date, and security code.');
      return;
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const receipt: OrderReceipt = {
      orderId: `#TE-2026-${randomSuffix}`,
      customerName: fullName.trim(),
      email: email.trim(),
      address: address.trim(),
      deliveryTitle: selectedDelivery.title,
      paymentMethod,
      subtotal,
      deliveryCost: effectiveDelivery,
      growerShare,
      total,
      items: basket.map((item) => ({ ...item })),
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setConfirmation(receipt);
    onOrderCompleted(receipt);
  };

  return (
    <section
      id="order-payment"
      className="border-b border-dark-outline-variant bg-dark-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 lg:py-16 flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-semibold text-dark-on-surface text-balance">
            Online Order &amp; Payment Details
          </h2>
          <p className="font-body text-[14px] leading-[22px] tracking-[0.15px] text-dark-on-surface-variant max-w-prose">
            Review your basket, choose carbon-neutral delivery, and complete
            payment with encrypted checkout.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Delivery & Payment Form */}
          <form
            id="checkout-form"
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-dark-surface-container-low border border-dark-outline-variant rounded-lg p-6 md:p-8 flex flex-col gap-8"
          >
            {/* Step 1: Delivery Method */}
            <div className="flex flex-col gap-4">
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-dark-on-surface">
                1. Ethical Delivery Method
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {DELIVERY_OPTIONS.map((opt) => {
                  const active = opt.id === deliveryId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setDeliveryId(opt.id)}
                      className={`text-left rounded-md p-4 flex flex-col gap-1 cursor-pointer transition-colors duration-150 border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary ${
                        active
                          ? 'bg-dark-surface-container-high border-dark-primary'
                          : 'bg-dark-surface-container border-dark-outline-variant hover:bg-dark-surface-container-high'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-title text-[16px] leading-6 font-semibold text-dark-on-surface">
                          {opt.title}
                        </span>
                        <span className="font-mono text-[12px] leading-4 tracking-[0.5px] font-medium text-dark-primary tabular-nums shrink-0">
                          {opt.costLabel}
                        </span>
                      </div>
                      <span className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant">
                        {opt.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Recipient & Address */}
            <div className="flex flex-col gap-4">
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-dark-on-surface">
                2. Delivery Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-[14px] leading-5 font-semibold tracking-[0.25px] text-dark-on-surface">
                    Full name
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Elena Vance"
                    className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-4 py-2.5 text-[14px] leading-[22px] text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-[14px] leading-5 font-semibold tracking-[0.25px] text-dark-on-surface">
                    Receipt email
                  </span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined text-[18px] text-dark-outline absolute left-3 pointer-events-none"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="elena@oakmail.org"
                      inputMode="email"
                      className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant pl-10 pr-4 py-2.5 text-[14px] leading-[22px] text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                    />
                  </div>
                </label>

                <label className="sm:col-span-2 flex flex-col gap-1">
                  <span className="font-label text-[14px] leading-5 font-semibold tracking-[0.25px] text-dark-on-surface">
                    Street address
                  </span>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="418 Hawthorne Terrace"
                    className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-4 py-2.5 text-[14px] leading-[22px] text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  />
                </label>
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-title text-[20px] leading-[28px] font-semibold text-dark-on-surface">
                  3. Payment Details
                </h3>
                <span className="inline-flex items-center gap-1 font-mono text-[12px] leading-4 tracking-[0.5px] font-medium text-dark-primary">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                  256-BIT ENCRYPTED
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Payment method"
                className="grid grid-cols-3 gap-2"
              >
                {(
                  [
                    { id: 'card', label: 'Card' },
                    { id: 'apple-pay', label: 'Apple Pay' },
                    { id: 'bank', label: 'Bank' },
                  ] as const
                ).map((tab) => {
                  const active = paymentMethod === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPaymentMethod(tab.id)}
                      className={`py-2.5 px-4 rounded border font-label text-[14px] font-semibold tracking-[0.25px] whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary ${
                        active
                          ? 'bg-dark-secondary-container text-dark-on-secondary-container border-dark-primary'
                          : 'bg-dark-surface-container text-dark-on-surface-variant border-dark-outline-variant hover:bg-dark-surface-container-high'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {paymentMethod === 'card' && (
                <div className="grid grid-cols-1 sm:grid-cols-6 gap-4 pt-1">
                  <label className="sm:col-span-6 flex flex-col gap-1">
                    <span className="font-label text-[14px] leading-5 font-semibold tracking-[0.25px] text-dark-on-surface">
                      Card number
                    </span>
                    <div className="relative flex items-center">
                      <span
                        className="material-symbols-outlined text-[18px] text-dark-outline absolute left-3 pointer-events-none"
                        aria-hidden="true"
                      >
                        credit_card
                      </span>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4532 0192 8411 8814"
                        className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant pl-10 pr-4 py-2.5 font-mono text-[13px] leading-5 text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none tabular-nums"
                      />
                    </div>
                  </label>

                  <label className="sm:col-span-3 flex flex-col gap-1">
                    <span className="font-label text-[14px] leading-5 font-semibold tracking-[0.25px] text-dark-on-surface">
                      Expiration
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="MM / YY"
                      className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-4 py-2.5 font-mono text-[13px] leading-5 text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none tabular-nums"
                    />
                  </label>

                  <label className="sm:col-span-3 flex flex-col gap-1">
                    <span className="font-label text-[14px] leading-5 font-semibold tracking-[0.25px] text-dark-on-surface">
                      Security code
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                      placeholder="CVC"
                      className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-4 py-2.5 font-mono text-[13px] leading-5 text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none tabular-nums"
                    />
                  </label>
                </div>
              )}

              {paymentMethod === 'apple-pay' && (
                <div className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-4">
                  <p className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant">
                    Apple Pay will open a biometric confirmation sheet when you
                    select Complete Order. Zero card numbers stored.
                  </p>
                </div>
              )}

              {paymentMethod === 'bank' && (
                <div className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-4">
                  <p className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant">
                    Instant ACH / SEPA transfer saves 2.4% in card processing
                    fees, which goes directly to our grower climate fund.
                  </p>
                </div>
              )}
            </div>
          </form>

          {/* Right Column: Live Order Summary */}
          <aside className="lg:col-span-5 bg-dark-surface-container-low border border-dark-outline-variant rounded-lg p-6 md:p-8 flex flex-col gap-6">
            <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-4">
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-dark-on-surface">
                Your Order Basket
              </h3>
              <span className="font-mono text-[12px] leading-4 tracking-[0.5px] font-medium text-dark-on-surface-variant">
                REFILLABLE GLASS
              </span>
            </div>

            {/* Basket Items List */}
            <div className="flex flex-col gap-4">
              {basket.length === 0 ? (
                <p className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant py-4">
                  Your basket is empty. Add food items from the catalog above.
                </p>
              ) : (
                basket.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 bg-dark-surface-container border border-dark-outline-variant rounded-md p-4"
                  >
                    <div className="flex flex-col">
                      <span className="font-title text-[16px] leading-6 font-semibold text-dark-on-surface">
                        {item.name}
                      </span>
                      <span className="font-mono text-[12px] leading-4 tracking-[0.5px] text-dark-on-surface-variant tabular-nums">
                        {item.unit} · {formatMoney(item.price)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="w-8 h-8 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface flex items-center justify-center hover:bg-dark-surface-container-highest transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-mono text-[13px] leading-5 text-dark-on-surface w-5 text-center tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="w-8 h-8 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface flex items-center justify-center hover:bg-dark-surface-container-highest transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Pricing & Ethical Transparency Breakdown */}
            <div className="border-t border-dark-outline-variant pt-4 flex flex-col gap-2">
              <div className="flex items-center justify-between text-[14px] leading-[22px]">
                <span className="text-dark-on-surface-variant">
                  Items subtotal
                </span>
                <span className="font-mono text-[13px] text-dark-on-surface tabular-nums">
                  {formatMoney(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[14px] leading-[22px]">
                <span className="text-dark-on-surface-variant">Delivery</span>
                <span className="font-mono text-[13px] text-dark-on-surface tabular-nums">
                  {effectiveDelivery === 0
                    ? 'FREE'
                    : formatMoney(effectiveDelivery)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[14px] leading-[22px]">
                <span className="text-dark-primary">
                  Grower farm-gate share (82%)
                </span>
                <span className="font-mono text-[13px] text-dark-primary tabular-nums">
                  {formatMoney(growerShare)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-dark-outline-variant pt-4 mt-1">
                <span className="font-title text-[20px] leading-[28px] font-semibold text-dark-on-surface">
                  Total due
                </span>
                <span className="font-mono text-[28px] leading-[36px] tracking-[-0.25px] font-medium text-accent tabular-nums">
                  {formatMoney(total)}
                </span>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-md bg-dark-surface-container-high border border-dark-error/60 p-3 text-[13px] text-dark-error"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              form="checkout-form"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold tracking-[0.25px] transition-colors duration-150 hover:bg-dark-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary cursor-pointer"
            >
              Complete Order
            </button>

            {confirmation && (
              <div
                role="status"
                className="rounded-md bg-dark-secondary-container border border-dark-primary p-4 flex items-start gap-2.5"
              >
                <span
                  className="material-symbols-outlined text-[20px] text-dark-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-title text-[16px] leading-6 font-semibold text-dark-on-secondary-container">
                    Order {confirmation.orderId} confirmed
                  </p>
                  <p className="font-body text-[14px] leading-[22px] text-dark-on-secondary-container">
                    Your harvest receipt for {formatMoney(confirmation.total)} and
                    batch provenance links have been sent to {confirmation.email}.
                  </p>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
