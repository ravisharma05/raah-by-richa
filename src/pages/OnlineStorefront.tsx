import {
  LayoutDashboard,
  Search,
  Shirt,
  ShoppingBag,
  Sparkles,
  Tag,
} from 'lucide-react';
import { BoutiqueImage, BrandLogo } from '../components/BrandLogo';
import { useStore } from '../context/StoreContext';
import { formatINR, IMAGES, PRODUCTS } from '../data/storeData';
import { CategoryFilter, SizeOption } from '../types';

const SIZES: SizeOption[] = ['S', 'M', 'L', 'XL'];

const NAV_CATEGORIES: { label: string; value: CategoryFilter }[] = [
  { label: 'All Drops', value: 'All' },
  { label: 'Co-ord Sets', value: 'Co-ord sets' },
  { label: 'Western Wear', value: 'Western wear' },
  { label: 'New Arrivals', value: 'New arrivals' },
];

export function OnlineStorefront() {
  const {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    selectedSizes,
    pickSize,
    bagCount,
    setBagDrawerOpen,
    addToBag,
    primaryActiveOffer,
    navigateTo,
  } = useStore();

  const handleCategoryClick = (cat: CategoryFilter, scrollToCatalog = false) => {
    setActiveCategory(cat);
    if (scrollToCatalog) {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredProducts = PRODUCTS.filter((p) => {
    const catMatch =
      activeCategory === 'All' ||
      (activeCategory === 'New arrivals' ? p.isNew : p.category === activeCategory);
    const q = searchQuery.trim().toLowerCase();
    const searchMatch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.sub.toLowerCase().includes(q);
    return catMatch && searchMatch;
  });

  return (
    <div className="bg-maroon-deep text-on-maroon-deep font-body min-h-screen flex flex-col">
      {/* Live Storefront Offer Bar (Controlled by Admin Dashboard) */}
      {primaryActiveOffer && (
        <div className="bg-light-secondary text-light-on-secondary px-4 sm:px-6 py-2 sm:py-2.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <Tag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <p className="font-label text-[11px] sm:text-label-md tracking-wide truncate sm:whitespace-normal">
                {primaryActiveOffer.title} — {primaryActiveOffer.desc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('checkout')}
              className="font-label text-[11px] sm:text-label-md underline hover:opacity-85 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              Apply
            </button>
          </div>
        </div>
      )}

      {/* Primary Storefront Header: Compact App Bar on Mobile, Sticky Full Nav on Tablet/Laptop */}
      <header className="md:sticky md:top-0 z-30 bg-maroon-deep border-b border-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 md:py-4 flex items-center justify-between gap-4 lg:gap-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 cursor-pointer shrink-0"
            aria-label="Raah by Richa Home"
          >
            <BrandLogo className="h-9 sm:h-11 lg:h-12 w-auto" needleEyeFill="#380B16" />
          </button>

          {/* Tablet & Laptop Navigation Links */}
          <nav aria-label="Store categories" className="hidden md:flex items-center gap-4 lg:gap-6">
            {NAV_CATEGORIES.map((item) => {
              const isMatch = activeCategory === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => handleCategoryClick(item.value, true)}
                  className={`font-label text-label-md lg:text-label-lg pb-1 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isMatch
                      ? 'text-gold border-light-secondary'
                      : 'text-on-maroon-deep border-transparent hover:text-gold'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => navigateTo('track')}
              className="font-label text-label-md lg:text-label-lg text-on-maroon-deep hover:text-gold pb-1 border-b-2 border-transparent transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Track Order
            </button>
          </nav>

          {/* Actions: Mobile uses Bag pill + Bottom Nav; Tablet/Laptop shows Admin + Bag */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('admin')}
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-gold bg-light-primary-container text-gold px-3.5 lg:px-4 py-2 font-label text-label-md hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
              <span>Admin Control</span>
            </button>

            <button
              type="button"
              onClick={() => setBagDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-3.5 sm:px-5 py-2 sm:py-2.5 font-label text-label-md sm:text-label-lg hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Bag</span>
              <span
                role="status"
                className="inline-flex items-center justify-center min-w-5 sm:min-w-6 h-5 sm:h-6 px-1.5 rounded-full bg-maroon-deep text-gold font-label text-[11px] sm:text-label-md tabular-nums"
              >
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Category Filter Pills */}
        <div className="md:hidden border-t border-gold/40 px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {NAV_CATEGORIES.map((item) => {
            const isMatch = activeCategory === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => handleCategoryClick(item.value, true)}
                className={`rounded-full px-3.5 py-1.5 font-label text-label-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMatch
                    ? 'bg-gold text-on-gold border-gold'
                    : 'bg-light-primary-container text-on-maroon-deep border-gold/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Editorial Hero Section */}
        <section className="bg-maroon-deep text-on-maroon-deep border-b border-gold">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 lg:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="md:col-span-6 flex flex-col gap-4 sm:gap-6">
              <div className="inline-flex items-center gap-2 self-start rounded-full border border-gold px-3.5 py-1 sm:px-4 sm:py-1.5">
                <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                <span className="font-label text-[11px] sm:text-label-md text-gold tracking-wider uppercase">
                  Women&apos;s Fast Fashion · Rajkot
                </span>
              </div>

              <div className="flex flex-col gap-2 sm:gap-3">
                <h1 className="font-headline text-[32px] leading-[38px] sm:text-headline-lg lg:text-display-lg font-bold text-gold text-balance">
                  We are open!
                </h1>
                <p className="font-headline text-title-lg sm:text-headline-sm italic text-on-maroon-deep">
                  For every woman who walks against all odds.
                </p>
                <p className="font-body text-body-md sm:text-body-lg text-on-maroon-deep max-w-prose text-pretty opacity-90">
                  Fast fashion with a desi heart, in colours as bold as you are. Shop Co-ord sets,
                  Western wear, Knitwear, Skirts &amp; Tops in sizes S to XL.
                </p>
              </div>

              {/* Active Offer Highlight Card (Synced with Admin) */}
              <div className="rounded-md border border-dashed border-gold bg-light-primary-container p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <span className="font-headline text-title-lg sm:text-headline-sm text-gold">
                    {primaryActiveOffer ? primaryActiveOffer.title : 'NEW WEEKLY DROPS LIVE'}
                  </span>
                  <span className="font-body text-body-md text-on-maroon-deep">
                    {primaryActiveOffer
                      ? primaryActiveOffer.desc
                      : 'Explore fresh Co-ord sets, Western wear, Knitwear & Skirts in sizes S to XL.'}
                  </span>
                </div>
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center rounded-full bg-light-secondary text-light-on-secondary px-5 sm:px-6 py-2.5 sm:py-3 font-label text-label-md sm:text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 w-full sm:w-auto"
                >
                  Shop Online
                </a>
              </div>
            </div>

            <div className="md:col-span-6">
              <button
                type="button"
                onClick={() => navigateTo('product', { productId: 'RBR-C01' })}
                className="w-full block rounded-lg overflow-hidden border border-gold bg-light-primary-container cursor-pointer group"
                aria-label="View Rajkot Maroon Tailored Co-ord Set"
              >
                <BoutiqueImage
                  src={IMAGES.coordMaroon}
                  alt="Raah by Richa signature maroon tailored co-ord set"
                  priority
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover object-top group-hover:scale-[1.01] transition-transform duration-200"
                />
              </button>
            </div>
          </div>
        </section>

        {/* 3 Signature Collections Quick Tiles */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="flex flex-wrap items-end justify-between gap-2 sm:gap-4 mb-4 sm:mb-6">
            <div>
              <h2 className="font-headline text-headline-sm sm:text-headline-md text-gold">
                Made for Your Raah
              </h2>
              <p className="font-body text-body-md text-on-maroon-deep opacity-85">
                New in: Knitwear · Skirts · Tops · Sizes S to XL
              </p>
            </div>
            <span className="hidden sm:inline font-label text-label-md text-gold uppercase tracking-wider">
              3 Signature Collections
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 items-stretch">
            <button
              type="button"
              onClick={() => handleCategoryClick('Co-ord sets', true)}
              className="text-left rounded-md bg-light-primary-container border border-gold p-3.5 sm:p-5 flex items-center gap-3.5 sm:gap-4 hover:opacity-95 transition-opacity h-full cursor-pointer"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-md bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
                <Tag className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="font-title text-title-md text-on-maroon-deep">Co-ord Sets</h3>
                <p className="font-body text-body-md text-gold truncate">Brunch, office, travel</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleCategoryClick('Western wear', true)}
              className="text-left rounded-md bg-light-primary-container border border-gold p-3.5 sm:p-5 flex items-center gap-3.5 sm:gap-4 hover:opacity-95 transition-opacity h-full cursor-pointer"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-md bg-gold text-on-gold flex items-center justify-center shrink-0">
                <Shirt className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="font-title text-title-md text-on-maroon-deep">Western Wear</h3>
                <p className="font-body text-body-md text-gold truncate">Dresses &amp; trend pieces</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleCategoryClick('New arrivals', true)}
              className="text-left rounded-md bg-light-primary-container border border-gold p-3.5 sm:p-5 flex items-center gap-3.5 sm:gap-4 hover:opacity-95 transition-opacity h-full cursor-pointer"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-md bg-light-secondary text-light-on-secondary flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="font-title text-title-md text-on-maroon-deep">New Arrivals</h3>
                <p className="font-body text-body-md text-gold truncate">
                  Fresh weekly drops · Knitwear &amp; Skirts
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Product Catalog Section */}
        <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <h2 className="font-headline text-headline-md sm:text-headline-lg text-gold">
                {activeCategory === 'All' ? 'All Boutique Drops' : activeCategory}
              </h2>
              <p className="font-body text-body-md text-on-maroon-deep opacity-85 tabular-nums">
                Showing {filteredProducts.length} curated{' '}
                {filteredProducts.length === 1 ? 'style' : 'styles'}
              </p>
            </div>

            <label className="w-full sm:w-72">
              <span className="sr-only">Search catalog</span>
              <div className="relative flex items-center">
                <Search
                  aria-hidden="true"
                  className="w-4 h-4 absolute left-3.5 text-gold pointer-events-none"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search co-ord sets, dresses..."
                  className="w-full rounded-full border border-gold bg-light-primary-container pl-10 pr-4 py-2 font-body text-base sm:text-body-md text-on-maroon-deep placeholder:text-on-maroon-deep placeholder:opacity-70 focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
                />
              </div>
            </label>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-md border border-gold bg-light-primary-container p-8 sm:p-10 text-center flex flex-col items-center gap-4">
              <p className="font-headline text-headline-sm text-gold">
                No matching styles found
              </p>
              <p className="font-body text-body-md text-on-maroon-deep opacity-85">
                Try clearing your search or viewing all drops from our Rajkot boutique.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="rounded-full bg-light-secondary text-light-on-secondary px-5 py-2.5 font-label text-label-md hover:opacity-90 cursor-pointer"
              >
                Show All Drops
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6 items-stretch">
              {filteredProducts.map((p) => {
                const curSize = selectedSizes[p.id] || 'M';
                return (
                  <article
                    key={p.id}
                    className="rounded-md bg-light-primary-container border border-gold overflow-hidden flex flex-col h-full transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => navigateTo('product', { productId: p.id })}
                      className="relative block bg-maroon-deep w-full text-left cursor-pointer group"
                    >
                      <BoutiqueImage
                        src={p.img}
                        alt={p.name}
                        className="w-full h-44 sm:h-72 lg:h-80 object-cover object-top group-hover:scale-[1.02] transition-transform duration-200"
                      />
                      <span className="absolute top-2 left-2 sm:top-3 sm:left-3 rounded-full bg-maroon-deep text-gold px-2 py-0.5 sm:px-3 sm:py-1 font-label text-[10px] sm:text-label-md border border-gold">
                        {p.tag}
                      </span>
                    </button>

                    <div className="p-3 sm:p-5 flex flex-col gap-2.5 sm:gap-4 flex-1 justify-between">
                      <header className="flex flex-col gap-0.5 sm:gap-1">
                        <span className="font-label text-[10px] sm:text-label-md text-gold uppercase tracking-wider">
                          {p.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => navigateTo('product', { productId: p.id })}
                          className="text-left hover:text-gold transition-colors cursor-pointer"
                        >
                          <h3 className="font-title text-[13px] leading-snug sm:text-title-md text-on-maroon-deep line-clamp-2">
                            {p.name}
                          </h3>
                        </button>
                        <p className="hidden sm:block font-body text-body-md text-on-maroon-deep opacity-80">
                          {p.sub}
                        </p>
                      </header>

                      <div className="flex flex-col gap-2.5 sm:gap-3">
                        <div className="flex items-center gap-1 sm:gap-2">
                          <span className="hidden sm:inline font-label text-label-md text-gold">
                            Size:
                          </span>
                          {SIZES.map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => pickSize(p.id, s)}
                              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-md font-label text-[11px] sm:text-label-md border transition-colors cursor-pointer ${
                                curSize === s
                                  ? 'bg-gold text-on-gold border-gold'
                                  : 'bg-maroon-deep text-on-maroon-deep border-gold hover:bg-light-primary-container'
                              }`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>

                        <footer className="flex items-center justify-between gap-1.5 sm:gap-2 pt-2 border-t border-gold">
                          <span className="font-title text-sm sm:text-title-lg text-gold tabular-nums">
                            {formatINR(p.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => addToBag(p.id, curSize, true)}
                            className="rounded-full bg-light-secondary text-light-on-secondary px-3 py-1.5 sm:px-5 sm:py-2.5 font-label text-[11px] sm:text-label-md hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <span className="sm:hidden">Add</span>
                            <span className="hidden sm:inline">Add to Bag</span>
                          </button>
                        </footer>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Store Footer (Extra bottom clearance on mobile for MobileBottomNav) */}
      <footer className="bg-light-primary-container text-on-maroon-deep border-t border-gold pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="flex flex-col gap-2">
            <h3 className="font-headline text-headline-sm text-gold">Aavjo, Rajkot!</h3>
            <p className="font-body text-body-md text-on-maroon-deep">
              Panchwati Main Road, Opp. Maruti Driving School, Rajkot 360004
            </p>
            <p className="font-body text-body-md text-gold">
              Store Hours: 10:30 AM – 8:00 PM
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-title text-title-md text-gold">Connect &amp; Order</h3>
            <p className="font-body text-body-md text-on-maroon-deep tabular-nums">
              WhatsApp / Call: +91 81407 18687
            </p>
            <p className="font-body text-body-md text-on-maroon-deep">
              Instagram: @raah_by_richaa
            </p>
          </div>
          <div className="flex flex-col gap-3 items-start md:items-end justify-center">
            <button
              type="button"
              onClick={() => navigateTo('checkout')}
              className="inline-flex items-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-6 py-3 font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              Proceed to Order
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
