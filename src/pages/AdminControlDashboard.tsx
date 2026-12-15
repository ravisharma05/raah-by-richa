import {
  BarChart3,
  Package,
  ReceiptText,
  Shirt,
  ShoppingBag,
  Store,
  Tag,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { BoutiqueImage, BrandLogo } from '../components/BrandLogo';
import { useStore } from '../context/StoreContext';
import { formatINR, PRODUCTS } from '../data/storeData';
import { OrderStatus } from '../types';

type AdminSection = 'overview' | 'selling' | 'offers' | 'orders';

const ORDER_STATUSES: OrderStatus[] = [
  'New Order',
  'Packed',
  'Dispatched',
  'Store Pickup',
  'Delivered',
];

export function AdminControlDashboard() {
  const {
    offers,
    toggleOffer,
    orders,
    updateOrderStatus,
    productMetrics,
    restockProduct,
    navigateTo,
  } = useStore();

  const [activeNav, setActiveNav] = useState<AdminSection>('overview');

  const scrollToSection = (section: AdminSection) => {
    setActiveNav(section);
    document.getElementById(`admin-${section}`)?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalRevenue = productMetrics.reduce((s, m) => s + m.revenue, 0);
  const totalUnits = productMetrics.reduce((s, m) => s + m.unitsSold, 0);
  const totalOrdersCount = 86 + orders.length;
  const avgOrderValue = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;
  const liveOffersCount = offers.filter((o) => o.active).length;
  const instaOfferActive = offers.some((o) => o.code === 'INSTA13' && o.active);

  const categoryStats = (['Co-ord sets', 'New arrivals', 'Western wear'] as const).map(
    (cat) => {
      const catProductIds = PRODUCTS.filter((p) => p.category === cat).map((p) => p.id);
      const metrics = productMetrics.filter((m) => catProductIds.includes(m.productId));
      const units = metrics.reduce((s, m) => s + m.unitsSold, 0);
      const rev = metrics.reduce((s, m) => s + m.revenue, 0);
      const pct = totalRevenue > 0 ? Math.round((rev / totalRevenue) * 100) : 0;
      const label =
        cat === 'Co-ord sets'
          ? 'Co-ord Sets'
          : cat === 'New arrivals'
            ? 'New Arrivals'
            : 'Western Wear';
      return { cat, label, units, rev, pct };
    }
  );

  const sellingRows = PRODUCTS.map((prod) => {
    const metric = productMetrics.find((m) => m.productId === prod.id) || {
      productId: prod.id,
      unitsSold: 0,
      revenue: 0,
      stock: 10,
    };
    return { prod, ...metric };
  }).sort((a, b) => b.revenue - a.revenue);

  const navItems: { id: AdminSection; label: string; Icon: typeof BarChart3 }[] = [
    { id: 'overview', label: 'Sales Overview', Icon: BarChart3 },
    { id: 'selling', label: 'What Is Selling', Icon: Package },
    { id: 'offers', label: 'Website Offers', Icon: Tag },
    { id: 'orders', label: 'Customer Orders', Icon: ReceiptText },
  ];

  return (
    <div className="bg-maroon-deep text-on-maroon-deep font-body min-h-screen flex flex-col lg:flex-row pb-20 md:pb-0">
      {/* Persistent Admin Sidebar on Laptop, Top Bar on Mobile & Tablet */}
      <aside className="w-full lg:w-64 shrink-0 bg-light-primary-container text-on-maroon-deep lg:min-h-screen flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-gold p-4 sm:p-6 gap-4 lg:gap-8">
        <div className="flex flex-col gap-4 lg:gap-8">
          <div className="flex items-center justify-between lg:flex-col lg:items-start gap-2">
            <button
              type="button"
              onClick={() => navigateTo('storefront')}
              className="text-left cursor-pointer"
              aria-label="Go to Raah by Richa Storefront"
            >
              <BrandLogo className="h-9 sm:h-11 lg:h-12 w-auto" needleEyeFill="#4A101E" />
            </button>
            <span className="font-label text-[11px] sm:text-label-md text-gold uppercase tracking-wider">
              Control Dashboard
            </span>
          </div>

          <nav
            aria-label="Admin navigation"
            className="flex lg:flex-col gap-2 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0"
          >
            {navItems.map(({ id, label, Icon }) => {
              const active = activeNav === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollToSection(id)}
                  className={`flex items-center gap-2 lg:gap-3 rounded-md px-3 lg:px-3.5 py-2 lg:py-2.5 font-label text-label-md lg:text-label-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-maroon-deep text-gold border border-gold'
                      : 'text-on-maroon-deep border border-transparent hover:bg-maroon-deep'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:flex flex-col gap-3 pt-6 border-t border-gold">
          <button
            type="button"
            onClick={() => navigateTo('storefront')}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-4 py-2.5 font-label text-label-md hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
          >
            <Store className="w-4 h-4" aria-hidden="true" />
            <span>View Live Storefront</span>
          </button>
          <p className="font-body text-body-md text-on-maroon-deep opacity-85 tabular-nums">
            Rajkot · +91 81407 18687
          </p>
        </div>
      </aside>

      {/* Main Control Workspace */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 flex flex-col gap-6 sm:gap-8">
        {/* Top Control Bar */}
        <header id="admin-overview" className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="font-headline text-headline-md sm:text-headline-lg text-gold">
              Storefront &amp; Sales Control
            </h1>
            <p className="font-body text-body-md text-on-maroon-deep opacity-85">
              Monitor what is selling, how much is selling, and publish active offers directly to
              the website.
            </p>
          </div>
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => navigateTo('storefront')}
              className="lg:hidden inline-flex items-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-3.5 sm:px-4 py-2 font-label text-label-md hover:opacity-90 cursor-pointer whitespace-nowrap"
            >
              <Store className="w-4 h-4" aria-hidden="true" />
              <span>Storefront</span>
            </button>
            <span
              role="status"
              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-success-container text-on-success-container font-label text-[11px] sm:text-label-md whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
              <span>Storefront Synced</span>
            </span>
          </div>
        </header>

        {/* 4 KPI Metric Cards: 2x2 on Mobile & Tablet, 4-across on Laptop */}
        <section
          aria-label="Key performance indicators"
          className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5 items-stretch"
        >
          <article className="rounded-md bg-light-primary-container border border-gold p-3.5 sm:p-5 flex flex-col gap-1.5 sm:gap-2 h-full">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-[11px] sm:text-label-md uppercase tracking-wider text-gold">
                Revenue (7d)
              </h2>
              <Wallet className="w-4 h-4 sm:w-5 sm:h-5 text-light-secondary shrink-0" aria-hidden="true" />
            </header>
            <p className="font-headline text-headline-sm sm:text-headline-md text-on-maroon-deep tabular-nums">
              {formatINR(totalRevenue)}
            </p>
            <p className="font-body text-[12px] sm:text-body-md text-gold">+22.4% vs last week</p>
          </article>

          <article className="rounded-md bg-light-primary-container border border-gold p-3.5 sm:p-5 flex flex-col gap-1.5 sm:gap-2 h-full">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-[11px] sm:text-label-md uppercase tracking-wider text-gold">
                Units Sold
              </h2>
              <Shirt className="w-4 h-4 sm:w-5 sm:h-5 text-light-secondary shrink-0" aria-hidden="true" />
            </header>
            <p className="font-headline text-headline-sm sm:text-headline-md text-on-maroon-deep tabular-nums">
              {totalUnits}
            </p>
            <p className="font-body text-[12px] sm:text-body-md text-on-maroon-deep opacity-85">
              Co-ord, Western &amp; New
            </p>
          </article>

          <article className="rounded-md bg-light-primary-container border border-gold p-3.5 sm:p-5 flex flex-col gap-1.5 sm:gap-2 h-full">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-[11px] sm:text-label-md uppercase tracking-wider text-gold">
                Orders Placed
              </h2>
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-light-secondary shrink-0" aria-hidden="true" />
            </header>
            <p className="font-headline text-headline-sm sm:text-headline-md text-on-maroon-deep tabular-nums">
              {totalOrdersCount}
            </p>
            <p className="font-body text-[12px] sm:text-body-md text-gold tabular-nums">
              Avg {formatINR(avgOrderValue)}
            </p>
          </article>

          <article className="rounded-md bg-light-primary-container border border-gold p-3.5 sm:p-5 flex flex-col gap-1.5 sm:gap-2 h-full">
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-[11px] sm:text-label-md uppercase tracking-wider text-gold">
                Active Offers
              </h2>
              <Tag className="w-4 h-4 sm:w-5 sm:h-5 text-light-secondary shrink-0" aria-hidden="true" />
            </header>
            <p className="font-headline text-headline-sm sm:text-headline-md text-on-maroon-deep tabular-nums">
              {liveOffersCount} Live
            </p>
            <p className="font-body text-[12px] sm:text-body-md text-on-maroon-deep opacity-85">
              {instaOfferActive
                ? 'INSTA13 active on site'
                : 'Enable INSTA13 to boost'}
            </p>
          </article>
        </section>

        {/* What Is Selling & Revenue by Category */}
        <section id="admin-selling" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Top Selling Products */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-sm sm:text-headline-md text-gold">
                What Is Selling &amp; How Much
              </h2>
              <span className="font-label text-label-md text-on-maroon-deep opacity-85">
                Last 7 Days
              </span>
            </div>

            {/* Mobile Card List (< 768px) */}
            <div className="md:hidden flex flex-col gap-3">
              {sellingRows.map(({ prod, unitsSold, revenue, stock }) => {
                const isLow = stock <= 8;
                return (
                  <article
                    key={prod.id}
                    className="rounded-md border border-gold bg-light-primary-container p-3.5 flex items-center gap-3.5"
                  >
                    <BoutiqueImage
                      src={prod.img}
                      alt={prod.name}
                      className="w-12 h-14 object-cover object-top rounded shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => navigateTo('product', { productId: prod.id })}
                        className="text-left font-title text-title-md text-on-maroon-deep hover:text-gold truncate cursor-pointer"
                      >
                        {prod.shortName}
                      </button>
                      <div className="flex items-center gap-2 text-body-md">
                        <span className="text-gold font-label text-label-md tabular-nums">
                          {unitsSold} sold · {formatINR(revenue)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-label text-[11px] tabular-nums ${
                            isLow
                              ? 'bg-warning-container text-on-warning-container'
                              : 'bg-success-container text-on-success-container'
                          }`}
                        >
                          {isLow ? `Low Stock (${stock})` : `In Stock (${stock})`}
                        </span>
                        {isLow && (
                          <button
                            type="button"
                            onClick={() => restockProduct(prod.id, 10)}
                            className="rounded-full border border-gold px-2.5 py-0.5 font-label text-[11px] text-gold cursor-pointer"
                          >
                            +10
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Tablet & Laptop Data Table (>= 768px) */}
            <div className="hidden md:block w-full overflow-x-auto rounded-md border border-gold bg-light-primary-container">
              <table className="w-full text-left border-collapse">
                <thead className="bg-maroon-deep border-b border-gold">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-label text-label-md text-gold">
                      Style
                    </th>
                    <th scope="col" className="px-4 py-3 font-label text-label-md text-gold">
                      Category
                    </th>
                    <th scope="col" className="px-4 py-3 font-label text-label-md text-gold">
                      Units Sold
                    </th>
                    <th scope="col" className="px-4 py-3 font-label text-label-md text-gold">
                      Revenue
                    </th>
                    <th scope="col" className="px-4 py-3 font-label text-label-md text-gold">
                      Stock
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold">
                  {sellingRows.map(({ prod, unitsSold, revenue, stock }) => {
                    const isLow = stock <= 8;
                    return (
                      <tr
                        key={prod.id}
                        className="hover:bg-maroon-deep transition-colors duration-150"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <BoutiqueImage
                              src={prod.img}
                              alt={prod.name}
                              className="w-10 h-12 object-cover object-top rounded shrink-0"
                            />
                            <button
                              type="button"
                              onClick={() => navigateTo('product', { productId: prod.id })}
                              className="text-left font-title text-title-md text-on-maroon-deep hover:text-gold transition-colors cursor-pointer"
                            >
                              {prod.shortName}
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-body text-body-md text-gold whitespace-nowrap">
                          {prod.category}
                        </td>
                        <td className="px-4 py-3 font-label text-label-lg text-on-maroon-deep tabular-nums">
                          {unitsSold}
                        </td>
                        <td className="px-4 py-3 font-label text-label-lg text-on-maroon-deep tabular-nums">
                          {formatINR(revenue)}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span
                              className={`whitespace-nowrap rounded-full px-2.5 py-0.5 font-label text-label-md tabular-nums ${
                                isLow
                                  ? 'bg-warning-container text-on-warning-container'
                                  : 'bg-success-container text-on-success-container'
                              }`}
                            >
                              {isLow ? `Low Stock (${stock})` : `In Stock (${stock})`}
                            </span>
                            {isLow && (
                              <button
                                type="button"
                                onClick={() => restockProduct(prod.id, 10)}
                                title="Restock +10 units"
                                className="rounded-full border border-gold px-2 py-0.5 font-label text-label-sm text-gold hover:bg-light-primary-container cursor-pointer whitespace-nowrap"
                              >
                                +10
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Revenue by Category */}
          <div className="lg:col-span-4 rounded-md border border-gold bg-light-primary-container p-4 sm:p-6 flex flex-col gap-5">
            <h2 className="font-headline text-headline-sm text-gold">Revenue by Category</h2>
            <div className="flex flex-col gap-4">
              {categoryStats.map((stat, i) => (
                <div key={stat.cat} className="flex flex-col gap-1.5">
                  <div className="flex justify-between gap-2 font-label text-label-md text-on-maroon-deep">
                    <span>
                      {stat.label} ({stat.units} units)
                    </span>
                    <span className="tabular-nums text-gold shrink-0">
                      {stat.pct}% · {formatINR(stat.rev)}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-maroon-deep overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        i === 1 ? 'bg-gold' : 'bg-light-secondary'
                      }`}
                      style={{ width: `${Math.min(100, Math.max(4, stat.pct))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Website Offers & Promotions Manager */}
        <section
          id="admin-offers"
          className="rounded-md border border-gold bg-light-primary-container p-4 sm:p-6 flex flex-col gap-5 sm:gap-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
            <div>
              <h2 className="font-headline text-headline-sm sm:text-headline-md text-gold">
                Website Offers &amp; Promotions
              </h2>
              <p className="font-body text-body-md text-on-maroon-deep opacity-85">
                Toggle which offers appear on the live Online Storefront banner and Checkout.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('storefront')}
              className="rounded-full border border-gold bg-maroon-deep px-4 py-2 font-label text-label-md text-gold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              Preview on Storefront
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {offers.map((o) => (
              <div
                key={o.id}
                className="flex items-center justify-between gap-4 rounded-md border border-gold bg-maroon-deep p-4"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-title text-title-md text-on-maroon-deep">
                      {o.title}
                    </span>
                    <span className="font-mono text-mono-md text-gold">{o.code}</span>
                  </div>
                  <span className="font-body text-body-md text-on-maroon-deep opacity-85">
                    {o.desc}
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={o.active}
                  aria-label={`Toggle ${o.code}`}
                  onClick={() => toggleOffer(o.id)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full p-0.5 transition-colors duration-150 ${
                    o.active ? 'bg-light-secondary' : 'bg-light-outline'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-light-surface-container-lowest transition-transform duration-150 ${
                      o.active ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Customer Orders */}
        <section id="admin-orders" className="flex flex-col gap-4">
          <h2 className="font-headline text-headline-sm sm:text-headline-md text-gold">
            Recent Customer Orders
          </h2>

          {/* Mobile Card List (< 768px) */}
          <div className="md:hidden flex flex-col gap-3">
            {orders.map((ord) => (
              <article
                key={ord.id}
                className="rounded-md border border-gold bg-light-primary-container p-4 flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => navigateTo('track', { orderId: ord.id })}
                    className="font-mono text-mono-md text-gold tabular-nums hover:underline cursor-pointer"
                  >
                    {ord.id}
                  </button>
                  <span className="font-label text-label-lg text-on-maroon-deep tabular-nums">
                    {formatINR(ord.total)}
                  </span>
                </div>
                <p className="font-title text-title-md text-on-maroon-deep">{ord.customer}</p>
                <p className="font-body text-body-md text-on-maroon-deep opacity-85">{ord.items}</p>
                <div className="pt-1">
                  <select
                    aria-label={`Update status for ${ord.id}`}
                    value={ord.status}
                    onChange={(e) =>
                      updateOrderStatus(ord.id, e.target.value as OrderStatus)
                    }
                    className="w-full rounded-md bg-success-container text-on-success-container px-3 py-2 font-label text-label-md border border-transparent focus:border-gold focus:outline-none cursor-pointer"
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </article>
            ))}
          </div>

          {/* Tablet & Laptop Orders Table (>= 768px) */}
          <div className="hidden md:block w-full overflow-x-auto rounded-md border border-gold bg-light-primary-container">
            <table className="w-full text-left border-collapse">
              <thead className="bg-maroon-deep border-b border-gold">
                <tr>
                  <th scope="col" className="px-4 py-3 font-label text-label-md text-gold">
                    Order ID
                  </th>
                  <th scope="col" className="px-4 py-3 font-label text-label-md text-gold">
                    Customer
                  </th>
                  <th scope="col" className="px-4 py-3 font-label text-label-md text-gold">
                    Items
                  </th>
                  <th scope="col" className="px-4 py-3 font-label text-label-md text-gold">
                    Total
                  </th>
                  <th scope="col" className="px-4 py-3 font-label text-label-md text-gold">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold">
                {orders.map((ord) => (
                  <tr
                    key={ord.id}
                    className="hover:bg-maroon-deep transition-colors duration-150"
                  >
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => navigateTo('track', { orderId: ord.id })}
                        className="font-mono text-mono-md text-gold tabular-nums hover:underline cursor-pointer"
                      >
                        {ord.id}
                      </button>
                    </td>
                    <td className="px-4 py-3 font-body text-body-md text-on-maroon-deep">
                      {ord.customer}
                    </td>
                    <td className="px-4 py-3 font-body text-body-md text-on-maroon-deep opacity-85">
                      {ord.items}
                    </td>
                    <td className="px-4 py-3 font-label text-label-lg text-on-maroon-deep tabular-nums">
                      {formatINR(ord.total)}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        aria-label={`Update status for ${ord.id}`}
                        value={ord.status}
                        onChange={(e) =>
                          updateOrderStatus(ord.id, e.target.value as OrderStatus)
                        }
                        className="rounded-full bg-success-container text-on-success-container px-3 py-1 font-label text-label-md border border-transparent focus:border-gold focus:outline-none cursor-pointer"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
