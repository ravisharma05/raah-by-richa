import { LayoutDashboard, PackageCheck, ShoppingBag, Store } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function MobileBottomNav() {
  const { route, bagCount, setBagDrawerOpen, navigateTo } = useStore();

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-primary-container border-t border-gold/90 px-2 py-1.5 flex items-center justify-around shadow-lg"
    >
      <button
        type="button"
        onClick={() => navigateTo('storefront')}
        className={`flex flex-col items-center justify-center gap-0.5 min-w-[60px] py-1 px-2 rounded-md transition-colors cursor-pointer ${
          route === 'storefront' || route === 'product'
            ? 'text-gold'
            : 'text-on-maroon-deep/80 hover:text-gold'
        }`}
      >
        <Store className="w-5 h-5" aria-hidden="true" />
        <span className="font-label text-[11px] leading-none whitespace-nowrap">Shop</span>
      </button>

      <button
        type="button"
        onClick={() => navigateTo('track')}
        className={`flex flex-col items-center justify-center gap-0.5 min-w-[60px] py-1 px-2 rounded-md transition-colors cursor-pointer ${
          route === 'track'
            ? 'text-gold'
            : 'text-on-maroon-deep/80 hover:text-gold'
        }`}
      >
        <PackageCheck className="w-5 h-5" aria-hidden="true" />
        <span className="font-label text-[11px] leading-none whitespace-nowrap">Track</span>
      </button>

      <button
        type="button"
        onClick={() => setBagDrawerOpen(true)}
        className={`relative flex flex-col items-center justify-center gap-0.5 min-w-[60px] py-1 px-2 rounded-md transition-colors cursor-pointer ${
          route === 'checkout'
            ? 'text-gold'
            : 'text-on-maroon-deep/80 hover:text-gold'
        }`}
      >
        <div className="relative">
          <ShoppingBag className="w-5 h-5" aria-hidden="true" />
          {bagCount > 0 && (
            <span className="absolute -top-1.5 -right-2.5 min-w-4 h-4 px-1 rounded-full bg-light-secondary text-light-on-secondary font-label text-[10px] leading-4 text-center tabular-nums">
              {bagCount}
            </span>
          )}
        </div>
        <span className="font-label text-[11px] leading-none whitespace-nowrap">Bag</span>
      </button>

      <button
        type="button"
        onClick={() => navigateTo('admin')}
        className={`flex flex-col items-center justify-center gap-0.5 min-w-[60px] py-1 px-2 rounded-md transition-colors cursor-pointer ${
          route === 'admin'
            ? 'text-gold'
            : 'text-on-maroon-deep/80 hover:text-gold'
        }`}
      >
        <LayoutDashboard className="w-5 h-5" aria-hidden="true" />
        <span className="font-label text-[11px] leading-none whitespace-nowrap">Admin</span>
      </button>
    </nav>
  );
}
