import { ShoppingBag, X } from 'lucide-react';
import { useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/storeData';
import { BoutiqueImage } from './BrandLogo';

export function BagDrawer() {
  const {
    bag,
    bagSubtotal,
    bagDrawerOpen,
    setBagDrawerOpen,
    updateBagQty,
    navigateTo,
  } = useStore();

  useEffect(() => {
    if (!bagDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBagDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bagDrawerOpen, setBagDrawerOpen]);

  if (!bagDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-maroon-deep/80 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your Shopping Bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) setBagDrawerOpen(false);
      }}
    >
      <aside className="w-full sm:max-w-md bg-light-primary-container text-on-maroon-deep h-full flex flex-col border-l border-gold shadow-2xl">
        <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-gold flex items-center justify-between">
          <h2 className="font-headline text-headline-sm text-gold">
            Your Shopping Bag
          </h2>
          <button
            type="button"
            onClick={() => setBagDrawerOpen(false)}
            aria-label="Close bag"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold text-gold hover:bg-maroon-deep transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col gap-3 sm:gap-4">
          {bag.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
              <ShoppingBag className="w-10 h-10 text-gold opacity-80" aria-hidden="true" />
              <p className="font-body text-body-md text-on-maroon-deep opacity-90 max-w-xs">
                Your shopping bag is empty. Add a piece from our Rajkot collection.
              </p>
              <button
                type="button"
                onClick={() => setBagDrawerOpen(false)}
                className="rounded-full border border-gold px-5 py-2.5 font-label text-label-md text-gold hover:bg-maroon-deep transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Explore Styles
              </button>
            </div>
          ) : (
            bag.map((item, idx) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex items-center gap-3.5 sm:gap-4 rounded-md border border-gold p-3 bg-maroon-deep"
              >
                <BoutiqueImage
                  src={item.img}
                  alt={item.name}
                  className="w-16 h-20 object-cover object-top rounded shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => navigateTo('product', { productId: item.id })}
                    className="text-left font-title text-title-md text-on-maroon-deep hover:text-gold leading-snug transition-colors cursor-pointer"
                  >
                    {item.name}
                  </button>
                  <p className="font-label text-label-md text-gold mt-0.5 tabular-nums">
                    Size {item.size} · {formatINR(item.price)}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => updateBagQty(idx, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="w-8 h-8 rounded-full border border-gold bg-light-primary-container text-on-maroon-deep font-label text-label-md hover:bg-maroon-deep transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-label text-label-md tabular-nums px-1.5">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateBagQty(idx, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="w-8 h-8 rounded-full border border-gold bg-light-primary-container text-on-maroon-deep font-label text-label-md hover:bg-maroon-deep transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-5 sm:p-6 border-t border-gold bg-maroon-deep flex flex-col gap-3 sm:gap-4">
          <div className="flex items-center justify-between">
            <span className="font-title text-title-md text-on-maroon-deep">
              Subtotal
            </span>
            <span className="font-headline text-headline-sm text-gold tabular-nums">
              {formatINR(bagSubtotal)}
            </span>
          </div>
          <button
            type="button"
            disabled={bag.length === 0}
            onClick={() => navigateTo('checkout')}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-6 py-3.5 font-label text-label-lg hover:opacity-90 transition-opacity disabled:opacity-45 cursor-pointer whitespace-nowrap shrink-0"
          >
            Review &amp; Place Order
          </button>
        </div>
      </aside>
    </div>
  );
}
