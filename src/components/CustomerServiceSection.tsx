import { FormEvent, useEffect, useState } from 'react';
import { FAQS } from '../data/storeData';
import { SupportTicket } from '../types';

interface CustomerServiceSectionProps {
  latestOrderId?: string;
}

export function CustomerServiceSection({
  latestOrderId,
}: CustomerServiceSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    FAQS.find((f) => f.defaultOpen)?.id ?? null
  );
  const [topic, setTopic] = useState('Order & Payment Help');
  const [orderId, setOrderId] = useState(latestOrderId || '');
  const [message, setMessage] = useState('');
  const [ticket, setTicket] = useState<SupportTicket | null>(null);

  useEffect(() => {
    if (latestOrderId) {
      setOrderId(latestOrderId);
    }
  }, [latestOrderId]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const ticketNum = Math.floor(100 + Math.random() * 900);
    setTicket({
      ticketId: `STW-${ticketNum}`,
      topic,
      orderId: orderId.trim() || undefined,
      message: message.trim(),
    });
    setMessage('');
  };

  return (
    <section id="customer-service" className="bg-dark-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 lg:py-16 flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.5px] font-semibold text-dark-on-surface text-balance">
            Customer Service &amp; Care
          </h2>
          <p className="font-body text-[14px] leading-[22px] tracking-[0.15px] text-dark-on-surface-variant max-w-prose">
            Real stewards in our cooperative kitchen—never automated bots. Reach
            us anytime for order edits, jar returns, or dietary guidance.
          </p>
        </div>

        {/* 3 Service Guarantees */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <article className="h-full bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-6 flex flex-col gap-2">
            <header className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[22px] text-dark-primary"
                aria-hidden="true"
              >
                support_agent
              </span>
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-dark-on-surface">
                24/7 Steward Desk
              </h3>
            </header>
            <p className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant">
              Average response under 8 minutes by phone or email at
              care@terraember.org.
            </p>
          </article>

          <article className="h-full bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-6 flex flex-col gap-2">
            <header className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[22px] text-accent"
                aria-hidden="true"
              >
                verified
              </span>
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-dark-on-surface">
                Freshness Guarantee
              </h3>
            </header>
            <p className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant">
              If any jar arrives damaged or off-profile, we issue an instant
              refund or fresh batch replacement.
            </p>
          </article>

          <article className="h-full bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-6 flex flex-col gap-2">
            <header className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[22px] text-dark-primary"
                aria-hidden="true"
              >
                recycling
              </span>
              <h3 className="font-title text-[20px] leading-[28px] font-semibold text-dark-on-surface">
                Free Glass Jar Returns
              </h3>
            </header>
            <p className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant">
              Leave empty jars on your doorstep for courier pickup and receive
              $2.00 credit per bottle.
            </p>
          </article>
        </div>

        {/* FAQ + Direct Support Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* FAQ Accordion */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h3 className="font-title text-[20px] leading-[28px] font-semibold text-dark-on-surface">
              Common Questions
            </h3>

            <div className="flex flex-col gap-2">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-4"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqId(isOpen ? null : faq.id)
                      }
                      className="w-full text-left font-title text-[16px] leading-6 font-semibold text-dark-on-surface cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-2 focus-visible:outline-dark-primary rounded"
                    >
                      <span>{faq.question}</span>
                      <span
                        className={`material-symbols-outlined text-[20px] text-dark-outline transition-transform duration-150 shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </button>
                    {isOpen && (
                      <p className="font-body text-[14px] leading-[22px] text-dark-on-surface-variant pt-2">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Direct Support Message Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-6 bg-dark-surface-container-low border border-dark-outline-variant rounded-lg p-6 flex flex-col gap-4"
          >
            <h3 className="font-title text-[20px] leading-[28px] font-semibold text-dark-on-surface">
              Message Customer Service
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-[14px] leading-5 font-semibold tracking-[0.25px] text-dark-on-surface">
                  Topic
                </span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-4 py-2.5 text-[14px] leading-[22px] text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                >
                  <option>Order &amp; Payment Help</option>
                  <option>Glass Jar Return Pickup</option>
                  <option>Allergen &amp; Batch Inquiry</option>
                  <option>Freshness Replacement</option>
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-[14px] leading-5 font-semibold tracking-[0.25px] text-dark-on-surface">
                  Order ID (optional)
                </span>
                <input
                  type="text"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="#TE-2026-8419"
                  className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-4 py-2.5 font-mono text-[13px] leading-5 text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[14px] leading-5 font-semibold tracking-[0.25px] text-dark-on-surface">
                How can we help?
              </span>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your question or delivery note..."
                className="w-full rounded bg-dark-surface-container-lowest border border-dark-outline-variant px-4 py-2.5 text-[14px] leading-[22px] text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <span className="font-mono text-[12px] leading-4 tracking-[0.5px] font-medium text-dark-on-surface-variant">
                CARE@TERRAEMBER.ORG · +1 (503) 555-0148
              </span>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary text-dark-on-primary font-label text-[14px] font-semibold tracking-[0.25px] whitespace-nowrap transition-colors duration-150 hover:bg-dark-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary cursor-pointer"
              >
                Message Support
              </button>
            </div>

            {ticket && (
              <div
                role="status"
                className="rounded-md bg-dark-secondary-container border border-dark-primary p-4 flex items-center gap-2.5"
              >
                <span
                  className="material-symbols-outlined text-[18px] text-dark-primary shrink-0"
                  aria-hidden="true"
                >
                  mark_email_read
                </span>
                <span className="font-body text-[14px] leading-[22px] text-dark-on-secondary-container">
                  Ticket {ticket.ticketId} opened for {ticket.topic}. A
                  cooperative steward will reply within 8 minutes.
                </span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
