import { ArrowLeft, Package } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BrandLogo } from '../components/BrandLogo';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/storeData';
import { OrderStatus } from '../types';

function getStepIndex(status: OrderStatus): number {
  switch (status) {
    case 'New Order':
      return 0;
    case 'Packed':
      return 1;
    case 'Dispatched':
    case 'Store Pickup':
      return 2;
    case 'Delivered':
      return 3;
    default:
      return 0;
  }
}

function getStatusBannerText(status: OrderStatus): string {
  switch (status) {
    case 'New Order':
      return 'Confirmed · Preparing at Boutique';
    case 'Packed':
      return 'Packed at Panchwati Boutique';
    case 'Dispatched':
      return 'Dispatched from Rajkot';
    case 'Store Pickup':
      return 'Ready for Rajkot Store Pickup';
    case 'Delivered':
      return 'Delivered';
  }
}

export function TrackOrder() {
  const { orders, trackedOrderId, setTrackedOrderId, navigateTo } = useStore();
  const [inputId, setInputId] = useState(trackedOrderId || 'RBR-2048');
  const [activeLookupId, setActiveLookupId] = useState(trackedOrderId || 'RBR-2048');

  useEffect(() => {
    if (trackedOrderId) {
      setInputId(trackedOrderId);
      setActiveLookupId(trackedOrderId);
    }
  }, [trackedOrderId]);

  const handleLookup = () => {
    const cleaned = (inputId || 'RBR-2048').trim().toUpperCase();
    setActiveLookupId(cleaned);
    setTrackedOrderId(cleaned);
  };

  const matchedOrder = orders.find(
    (o) =>
      o.id.toUpperCase() === activeLookupId.toUpperCase() ||
      (o.phone && o.phone.replace(/\s+/g, '') === activeLookupId.replace(/\s+/g, ''))
  );

  const activeStep = matchedOrder ? getStepIndex(matchedOrder.status) : 2;
  const isStorePickup =
    matchedOrder?.status === 'Store Pickup' || matchedOrder?.payMode === 'Rajkot Store Pickup';

  const steps = [
    {
      title: '1. Order Placed',
      subtitle: matchedOrder
        ? `Confirmed · ${formatINR(matchedOrder.total)}`
        : 'Confirmed · ₹1,913',
    },
    {
      title: '2. Packed at Boutique',
      subtitle: 'Panchwati Main Rd',
    },
    {
      title: isStorePickup ? '3. Ready at Store' : '3. Dispatched',
      subtitle: isStorePickup ? 'Waiting for try & pickup' : 'Out for delivery',
    },
    {
      title: '4. Delivered',
      subtitle: matchedOrder?.status === 'Delivered' ? 'Completed' : 'Expected today',
    },
  ];

  return (
    <div className="bg-maroon-deep text-on-maroon-deep font-body min-h-screen flex flex-col pb-20 md:pb-0">
      {/* Contextual Header */}
      <header className="bg-maroon-deep border-b border-gold">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => navigateTo('storefront')}
            className="inline-flex items-center gap-1.5 sm:gap-2 font-label text-label-md sm:text-label-lg text-gold hover:opacity-85 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back to Storefront</span>
            <span className="sm:hidden">Shop</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('storefront')}
            aria-label="Raah by Richa"
            className="cursor-pointer shrink-0"
          >
            <BrandLogo className="h-9 sm:h-10 w-auto" needleEyeFill="#380B16" />
          </button>

          <button
            type="button"
            onClick={() => navigateTo('admin')}
            className="font-label text-label-md text-gold hover:opacity-85 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="hidden sm:inline">Admin Control</span>
            <span className="sm:hidden">Admin</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col gap-6 sm:gap-8">
        <div>
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-gold">
            Track Your Order
          </h1>
          <p className="font-body text-body-md text-on-maroon-deep opacity-85">
            Enter your Raah by Richa order ID or WhatsApp number for live dispatch updates.
          </p>
        </div>

        {/* Lookup Card */}
        <div className="rounded-md border border-gold bg-light-primary-container p-4 sm:p-6 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-4">
            <label className="flex-1 min-w-0 flex flex-col gap-1.5">
              <span className="font-label text-label-md text-gold">Order ID</span>
              <input
                type="text"
                value={inputId}
                onChange={(e) => setInputId(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleLookup();
                }}
                placeholder="e.g. RBR-2048"
                className="w-full rounded border border-gold bg-maroon-deep px-3.5 py-2.5 font-mono text-base sm:text-mono-md text-on-maroon-deep uppercase focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
              />
            </label>
            <button
              type="button"
              onClick={handleLookup}
              className="w-full sm:w-auto rounded-full bg-light-secondary text-light-on-secondary px-6 py-3 sm:py-2.5 font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              Check Status
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-body-md">
            <span className="font-label text-label-md text-gold">Recent orders:</span>
            {orders.slice(0, 4).map((ord) => (
              <button
                key={ord.id}
                type="button"
                onClick={() => {
                  setInputId(ord.id);
                  setActiveLookupId(ord.id);
                  setTrackedOrderId(ord.id);
                }}
                className={`font-mono text-mono-md px-2.5 py-1 rounded border transition-colors cursor-pointer ${
                  activeLookupId.toUpperCase() === ord.id.toUpperCase()
                    ? 'border-light-secondary bg-maroon-deep text-gold'
                    : 'border-gold/50 text-on-maroon-deep hover:border-gold'
                }`}
              >
                {ord.id}
              </button>
            ))}
          </div>
        </div>

        {/* Live Order Status Timeline */}
        {matchedOrder ? (
          <section className="rounded-md border border-gold bg-light-primary-container p-4 sm:p-6 flex flex-col gap-5 sm:gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-4 border-b border-gold">
              <div className="min-w-0">
                <span className="font-mono text-mono-md text-gold">
                  ORDER #{matchedOrder.id} · {matchedOrder.customer}
                </span>
                <h2 className="font-headline text-headline-sm text-on-maroon-deep mt-0.5">
                  {matchedOrder.items}
                </h2>
              </div>
              <span className="rounded-full bg-success-container text-on-success-container px-3.5 py-1 font-label text-label-md whitespace-nowrap">
                {getStatusBannerText(matchedOrder.status)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {steps.map((step, idx) => {
                const isActive = idx === activeStep;
                const isDone = idx < activeStep;
                return (
                  <div
                    key={step.title}
                    className={`rounded-md bg-maroon-deep p-4 flex flex-col gap-1 ${
                      isActive
                        ? 'border-2 border-light-secondary'
                        : isDone
                          ? 'border border-gold'
                          : 'border border-dashed border-gold opacity-75'
                    }`}
                  >
                    <span className="font-label text-label-md text-gold">
                      {isActive ? `${step.title} (Active)` : step.title}
                    </span>
                    <span className="font-body text-body-md text-on-maroon-deep">
                      {step.subtitle}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-gold">
              <p className="font-body text-body-md text-on-maroon-deep opacity-85">
                Need help with sizing or exchange? WhatsApp Richa&apos;s team at{' '}
                <span className="text-gold tabular-nums">+91 81407 18687</span>.
              </p>
              <button
                type="button"
                onClick={() => navigateTo('storefront')}
                className="w-full sm:w-auto rounded-full border border-gold px-5 py-2.5 font-label text-label-md text-gold hover:bg-maroon-deep transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Continue Shopping
              </button>
            </div>
          </section>
        ) : (
          <section className="rounded-md border border-gold bg-light-primary-container p-6 sm:p-8 text-center flex flex-col items-center gap-4">
            <Package className="w-10 h-10 text-gold" aria-hidden="true" />
            <h2 className="font-headline text-headline-sm text-gold">
              Order #{activeLookupId} not found
            </h2>
            <p className="font-body text-body-md text-on-maroon-deep opacity-85 max-w-md">
              Check your Order ID from confirmation (for example, RBR-2048) or choose one of the
              recent orders above.
            </p>
            <button
              type="button"
              onClick={() => {
                setInputId('RBR-2048');
                setActiveLookupId('RBR-2048');
              }}
              className="rounded-full bg-light-secondary text-light-on-secondary px-5 py-2.5 font-label text-label-md hover:opacity-90 cursor-pointer"
            >
              Load Sample Order RBR-2048
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
