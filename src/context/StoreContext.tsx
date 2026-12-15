import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_BAG,
  DEFAULT_OFFERS,
  DEFAULT_ORDERS,
  DEFAULT_PRODUCT_METRICS,
  PRODUCTS,
  safeGet,
  safeSet,
} from '../data/storeData';
import {
  BagItem,
  CategoryFilter,
  Offer,
  Order,
  OrderStatus,
  PageRoute,
  PaymentMode,
  Product,
  ProductMetric,
  SizeOption,
} from '../types';

interface PlaceOrderPayload {
  customer: string;
  phone: string;
  address: string;
  payMode: PaymentMode;
  discountPct: number;
  shippingFee?: number;
}

interface StoreContextValue {
  route: PageRoute;
  selectedProductId: string;
  selectedProduct: Product;
  trackedOrderId: string;
  preferredPayMode: PaymentMode;
  activeCategory: CategoryFilter;
  searchQuery: string;
  selectedSizes: Record<string, SizeOption>;
  bag: BagItem[];
  bagCount: number;
  bagSubtotal: number;
  bagDrawerOpen: boolean;
  offers: Offer[];
  primaryActiveOffer: Offer | undefined;
  orders: Order[];
  productMetrics: ProductMetric[];
  navigateTo: (route: PageRoute, options?: { productId?: string; orderId?: string; payMode?: PaymentMode }) => void;
  setActiveCategory: (category: CategoryFilter) => void;
  setSearchQuery: (query: string) => void;
  pickSize: (productId: string, size: SizeOption) => void;
  setBagDrawerOpen: (open: boolean) => void;
  addToBag: (productId: string, size?: SizeOption, openDrawer?: boolean) => void;
  updateBagQty: (index: number, delta: number) => void;
  removeBagItem: (index: number) => void;
  toggleOffer: (offerId: string) => void;
  placeOrder: (payload: PlaceOrderPayload) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  restockProduct: (productId: string, amount?: number) => void;
  setTrackedOrderId: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function parseHashRoute(): { route: PageRoute; productId?: string; orderId?: string } {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash) return { route: 'storefront' };
  const parts = hash.split('/');
  const head = parts[0];
  if (head === 'product' && parts[1]) {
    return { route: 'product', productId: parts[1] };
  }
  if (head === 'checkout') return { route: 'checkout' };
  if (head === 'track') return { route: 'track', orderId: parts[1] };
  if (head === 'admin') return { route: 'admin' };
  return { route: 'storefront' };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const initialHash = useMemo(() => parseHashRoute(), []);

  const [route, setRoute] = useState<PageRoute>(initialHash.route);
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialHash.productId || PRODUCTS[0].id
  );
  const [trackedOrderId, setTrackedOrderId] = useState<string>(
    initialHash.orderId || 'RBR-2048'
  );
  const [preferredPayMode, setPreferredPayMode] = useState<PaymentMode>('UPI / Online');

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, SizeOption>>({});

  const [bag, setBag] = useState<BagItem[]>(() => safeGet('raah_bag', DEFAULT_BAG));
  const [bagDrawerOpen, setBagDrawerOpen] = useState<boolean>(false);
  const [offers, setOffers] = useState<Offer[]>(() => safeGet('raah_offers', DEFAULT_OFFERS));
  const [orders, setOrders] = useState<Order[]>(() => safeGet('raah_orders', DEFAULT_ORDERS));
  const [productMetrics, setProductMetrics] = useState<ProductMetric[]>(() =>
    safeGet('raah_product_metrics', DEFAULT_PRODUCT_METRICS)
  );

  useEffect(() => {
    safeSet('raah_bag', bag);
  }, [bag]);

  useEffect(() => {
    safeSet('raah_offers', offers);
  }, [offers]);

  useEffect(() => {
    safeSet('raah_orders', orders);
  }, [orders]);

  useEffect(() => {
    safeSet('raah_product_metrics', productMetrics);
  }, [productMetrics]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setRoute(parsed.route);
      if (parsed.productId) setSelectedProductId(parsed.productId);
      if (parsed.orderId) setTrackedOrderId(parsed.orderId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback(
    (
      nextRoute: PageRoute,
      options?: { productId?: string; orderId?: string; payMode?: PaymentMode }
    ) => {
      if (options?.productId) setSelectedProductId(options.productId);
      if (options?.orderId) setTrackedOrderId(options.orderId);
      if (options?.payMode) setPreferredPayMode(options.payMode);
      setRoute(nextRoute);
      setBagDrawerOpen(false);

      let nextHash = '#/';
      if (nextRoute === 'product') {
        nextHash = `#/product/${options?.productId || selectedProductId}`;
      } else if (nextRoute === 'checkout') {
        nextHash = '#/checkout';
      } else if (nextRoute === 'track') {
        nextHash = options?.orderId ? `#/track/${options.orderId}` : '#/track';
      } else if (nextRoute === 'admin') {
        nextHash = '#/admin';
      }
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      window.scrollTo(0, 0);
    },
    [selectedProductId]
  );

  const pickSize = useCallback((productId: string, size: SizeOption) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  }, []);

  const addToBag = useCallback(
    (productId: string, size?: SizeOption, openDrawer = true) => {
      const prod = PRODUCTS.find((p) => p.id === productId);
      if (!prod) return;
      const chosenSize = size || selectedSizes[productId] || 'M';
      setBag((prev) => {
        const idx = prev.findIndex((item) => item.id === productId && item.size === chosenSize);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], qty: updated[idx].qty + 1 };
          return updated;
        }
        return [
          ...prev,
          {
            id: prod.id,
            name: prod.name,
            price: prod.price,
            size: chosenSize,
            qty: 1,
            img: prod.img,
          },
        ];
      });
      if (openDrawer) {
        setBagDrawerOpen(true);
      }
    },
    [selectedSizes]
  );

  const updateBagQty = useCallback((index: number, delta: number) => {
    setBag((prev) => {
      const next = [...prev];
      if (!next[index]) return prev;
      const newQty = next[index].qty + delta;
      if (newQty <= 0) {
        next.splice(index, 1);
      } else {
        next[index] = { ...next[index], qty: newQty };
      }
      return next;
    });
  }, []);

  const removeBagItem = useCallback((index: number) => {
    setBag((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const toggleOffer = useCallback((offerId: string) => {
    setOffers((prev) =>
      prev.map((o) => (o.id === offerId ? { ...o, active: !o.active } : o))
    );
  }, []);

  const placeOrder = useCallback(
    (payload: PlaceOrderPayload): Order | null => {
      if (bag.length === 0) return null;
      const subtotal = bag.reduce((s, item) => s + item.price * item.qty, 0);
      const discount = Math.round(subtotal * (payload.discountPct / 100));
      const total = Math.max(0, subtotal - discount + (payload.shippingFee || 0));

      const existingNums = orders
        .map((o) => parseInt(o.id.replace('RBR-', ''), 10))
        .filter((n) => !Number.isNaN(n));
      const maxNum = existingNums.length > 0 ? Math.max(...existingNums) : 2048;
      const orderId = `RBR-${maxNum + 1}`;

      const newOrder: Order = {
        id: orderId,
        customer: payload.customer.trim() || 'Customer',
        phone: payload.phone.trim(),
        address: payload.address.trim(),
        payMode: payload.payMode,
        items: bag.map((i) => `${i.name} (${i.size})`).join(', '),
        units: bag.reduce((s, i) => s + i.qty, 0),
        total,
        status: payload.payMode === 'Rajkot Store Pickup' ? 'Store Pickup' : 'New Order',
        time: 'Just now',
      };

      setOrders((prev) => [newOrder, ...prev]);

      setProductMetrics((prev) =>
        prev.map((m) => {
          const matchingBagItems = bag.filter((b) => b.id === m.productId);
          if (matchingBagItems.length === 0) return m;
          const addedUnits = matchingBagItems.reduce((s, b) => s + b.qty, 0);
          const addedRev = matchingBagItems.reduce((s, b) => s + b.price * b.qty, 0);
          return {
            ...m,
            unitsSold: m.unitsSold + addedUnits,
            revenue: m.revenue + addedRev,
            stock: Math.max(0, m.stock - addedUnits),
          };
        })
      );

      setBag([]);
      setTrackedOrderId(orderId);
      return newOrder;
    },
    [bag, orders]
  );

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  }, []);

  const restockProduct = useCallback((productId: string, amount = 5) => {
    setProductMetrics((prev) =>
      prev.map((m) =>
        m.productId === productId ? { ...m, stock: m.stock + amount } : m
      )
    );
  }, []);

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0],
    [selectedProductId]
  );

  const bagCount = useMemo(() => bag.reduce((s, i) => s + i.qty, 0), [bag]);
  const bagSubtotal = useMemo(
    () => bag.reduce((s, i) => s + i.price * i.qty, 0),
    [bag]
  );
  const primaryActiveOffer = useMemo(
    () => offers.find((o) => o.active),
    [offers]
  );

  const value: StoreContextValue = {
    route,
    selectedProductId,
    selectedProduct,
    trackedOrderId,
    preferredPayMode,
    activeCategory,
    searchQuery,
    selectedSizes,
    bag,
    bagCount,
    bagSubtotal,
    bagDrawerOpen,
    offers,
    primaryActiveOffer,
    orders,
    productMetrics,
    navigateTo,
    setActiveCategory,
    setSearchQuery,
    pickSize,
    setBagDrawerOpen,
    addToBag,
    updateBagQty,
    removeBagItem,
    toggleOffer,
    placeOrder,
    updateOrderStatus,
    restockProduct,
    setTrackedOrderId,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
