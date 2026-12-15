/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { StoreProvider, useStore } from './context/StoreContext';
import { OnlineStorefront } from './pages/OnlineStorefront';

const ProductDetail = lazy(() =>
  import('./pages/ProductDetail').then((m) => ({ default: m.ProductDetail }))
);
const ShoppingBagCheckout = lazy(() =>
  import('./pages/ShoppingBagCheckout').then((m) => ({
    default: m.ShoppingBagCheckout,
  }))
);
const TrackOrder = lazy(() =>
  import('./pages/TrackOrder').then((m) => ({ default: m.TrackOrder }))
);
const AdminControlDashboard = lazy(() =>
  import('./pages/AdminControlDashboard').then((m) => ({
    default: m.AdminControlDashboard,
  }))
);

function RouteLoadingFallback() {
  return (
    <div className="min-h-screen bg-maroon-deep text-gold flex items-center justify-center p-6">
      <p className="font-headline text-headline-sm">Loading Raah by Richa…</p>
    </div>
  );
}

function AppRouter() {
  const { route } = useStore();

  return (
    <>
      <Suspense fallback={<RouteLoadingFallback />}>
        {route === 'storefront' && <OnlineStorefront />}
        {route === 'product' && <ProductDetail />}
        {route === 'checkout' && <ShoppingBagCheckout />}
        {route === 'track' && <TrackOrder />}
        {route === 'admin' && <AdminControlDashboard />}
      </Suspense>
      <BagDrawer />
      <MobileBottomNav />
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppRouter />
    </StoreProvider>
  );
}
