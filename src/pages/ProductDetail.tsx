import { ArrowLeft, BadgeCheck, ShoppingBag, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BoutiqueImage, BrandLogo } from '../components/BrandLogo';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/storeData';
import { SizeOption } from '../types';

const SIZES: SizeOption[] = ['S', 'M', 'L', 'XL'];

export function ProductDetail() {
  const {
    selectedProduct,
    selectedSizes,
    pickSize,
    addToBag,
    bagCount,
    setBagDrawerOpen,
    offers,
    productMetrics,
    navigateTo,
  } = useStore();

  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    setActiveImgIdx(0);
  }, [selectedProduct.id]);

  const currentSize = selectedSizes[selectedProduct.id] || 'M';
  const gallery = selectedProduct.gallery;
  const activePhoto = gallery[activeImgIdx] || selectedProduct.img;
  const discountOffer = offers.find((o) => o.active && o.discount > 0);
  const metric = productMetrics.find((m) => m.productId === selectedProduct.id);
  const inStockCount = metric ? metric.stock : 12;

  return (
    <div className="bg-maroon-deep text-on-maroon-deep font-body min-h-screen flex flex-col pb-20 md:pb-0">
      {/* Contextual Header */}
      <header className="bg-maroon-deep border-b border-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => navigateTo('storefront')}
            className="inline-flex items-center gap-1.5 sm:gap-2 font-label text-label-md sm:text-label-lg text-gold hover:opacity-85 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back to Storefront</span>
            <span className="sm:hidden">Back</span>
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
            onClick={() => setBagDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-light-secondary text-light-on-secondary px-3.5 sm:px-4 py-2 font-label text-label-md hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Go to Bag</span>
            <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-maroon-deep text-gold font-label text-[11px] sm:text-label-md tabular-nums">
              {bagCount}
            </span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          {/* Left: Product Photography */}
          <div className="md:col-span-6 lg:sticky lg:top-8 flex flex-col gap-3 sm:gap-4">
            <div className="rounded-lg overflow-hidden border border-gold bg-light-primary-container">
              <BoutiqueImage
                src={activePhoto}
                alt={selectedProduct.name}
                priority
                className="w-full aspect-[4/3] object-cover object-top"
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {gallery.map((imgUrl, idx) => {
                const isSelected = idx === activeImgIdx;
                return (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    aria-label={`View angle ${idx + 1} for ${selectedProduct.name}`}
                    className={`rounded overflow-hidden cursor-pointer transition-opacity ${
                      isSelected
                        ? 'border-2 border-gold opacity-100'
                        : 'border border-gold opacity-80 hover:opacity-100'
                    }`}
                  >
                    <BoutiqueImage
                      src={imgUrl}
                      alt={`${selectedProduct.name} look ${idx + 1}`}
                      className="h-20 sm:h-28 w-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Product Details & Size Picker */}
          <div className="md:col-span-6 flex flex-col gap-5 sm:gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-gold uppercase tracking-wider">
                {selectedProduct.category} · {selectedProduct.tag}
              </span>
              <h1 className="font-headline text-headline-md sm:text-headline-lg text-on-maroon-deep text-balance">
                {selectedProduct.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <span className="font-headline text-headline-md text-gold tabular-nums">
                  {formatINR(selectedProduct.price)}
                </span>
                {discountOffer && (
                  <span className="rounded-full bg-light-secondary text-light-on-secondary px-3 py-1 font-label text-label-md">
                    {discountOffer.discount}% Off with {discountOffer.code}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="font-body text-body-md sm:text-body-lg text-on-maroon-deep opacity-90 text-pretty">
                {selectedProduct.description}
              </p>
              <p className="font-body text-body-md text-gold">
                {selectedProduct.fabricCare}
              </p>
            </div>

            {/* Size Selector */}
            <div className="flex flex-col gap-3 pt-2 border-t border-gold">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-lg text-gold">
                  Select Size (S to XL)
                </span>
                <span className="font-body text-body-md text-on-maroon-deep opacity-80">
                  True to Indian sizing
                </span>
              </div>
              <div className="flex items-center gap-3">
                {SIZES.map((s) => {
                  const active = currentSize === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => pickSize(selectedProduct.id, s)}
                      className={`w-12 h-11 rounded-md border border-gold font-label text-label-lg transition-colors cursor-pointer ${
                        active
                          ? 'bg-gold text-on-gold'
                          : 'bg-light-primary-container text-on-maroon-deep hover:bg-maroon-deep'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={() => {
                  addToBag(selectedProduct.id, currentSize, false);
                  navigateTo('checkout', { payMode: 'UPI / Online' });
                }}
                className="w-full sm:w-auto sm:flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-6 py-3.5 font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Add to Bag &amp; Order</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  addToBag(selectedProduct.id, currentSize, false);
                  navigateTo('checkout', { payMode: 'Rajkot Store Pickup' });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-gold bg-light-primary-container text-gold px-5 py-3.5 font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
              >
                Try at Rajkot Store
              </button>
            </div>

            {/* Fabric & Store Info */}
            <div className="rounded-md border border-gold bg-light-primary-container p-4 sm:p-5 flex flex-col gap-3">
              <div className="flex items-start sm:items-center gap-3">
                <BadgeCheck className="w-5 h-5 text-gold shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <span className="font-body text-body-md text-on-maroon-deep">
                  In stock ({inStockCount} pieces) at Panchwati Main Road, Rajkot (10:30 AM – 8:00 PM)
                </span>
              </div>
              <div className="flex items-start sm:items-center gap-3">
                <Truck className="w-5 h-5 text-gold shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <span className="font-body text-body-md text-on-maroon-deep">
                  Free pan-India shipping above ₹1,999 · WhatsApp +91 81407 18687
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
