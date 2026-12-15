import { ArrowLeft, CheckCircle2, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BoutiqueImage, BrandLogo } from '../components/BrandLogo';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/storeData';
import { Order, PaymentMode } from '../types';

export function ShoppingBagCheckout() {
  const {
    bag,
    bagSubtotal,
    offers,
    preferredPayMode,
    updateBagQty,
    placeOrder,
    navigateTo,
  } = useStore();

  const [customerName, setCustomerName] = useState('Ananya Mehta');
  const [customerPhone, setCustomerPhone] = useState('+91 98250 44120');
  const [customerAddress, setCustomerAddress] = useState(
    '14 Kalawad Road, Near KKV Chowk, Rajkot 360005'
  );
  const [payMode, setPayMode] = useState<PaymentMode>(preferredPayMode);
  const [promoInput, setPromoInput] = useState('INSTA13');
  const [appliedCode, setAppliedCode] = useState<string>('INSTA13');
  const [appliedDiscountPct, setAppliedDiscountPct] = useState<number>(13);
  const [promoStatus, setPromoStatus] = useState<'applied' | 'freeship' | 'invalid'>('applied');
  const [formError, setFormError] = useState<string>('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    setPayMode(preferredPayMode);
  }, [preferredPayMode]);

  useEffect(() => {
    const activeDiscount = offers.find((o) => o.active && o.discount > 0);
    if (appliedCode) {
      const match = offers.find(
        (o) => o.active && o.code.toUpperCase() === appliedCode.toUpperCase()
      );
      if (match && match.discount > 0) {
        setAppliedDiscountPct(match.discount);
        setPromoStatus('applied');
      } else if (match) {
        setAppliedDiscountPct(0);
        setPromoStatus('freeship');
      } else {
        setAppliedDiscountPct(0);
        setPromoStatus('invalid');
      }
    } else if (activeDiscount) {
      setAppliedCode(activeDiscount.code);
      setAppliedDiscountPct(activeDiscount.discount);
      setPromoStatus('applied');
    }
  }, [offers, appliedCode]);

  const handleApplyPromo = () => {
    const normalized = promoInput.trim().toUpperCase();
    const match = offers.find(
      (o) => o.active && o.code.toUpperCase() === normalized
    );
    if (match && match.discount > 0) {
      setAppliedCode(match.code);
      setAppliedDiscountPct(match.discount);
      setPromoStatus('applied');
    } else if (match) {
      setAppliedCode(match.code);
      setAppliedDiscountPct(0);
      setPromoStatus('freeship');
    } else {
      setAppliedCode(normalized);
      setAppliedDiscountPct(0);
      setPromoStatus('invalid');
    }
  };

  const discountAmount = Math.round(bagSubtotal * (appliedDiscountPct / 100));
  const freeShipOfferActive = offers.some((o) => o.code === 'FREESHIP' && o.active);
  const isFreeShipping =
    bagSubtotal === 0 ||
    payMode === 'Rajkot Store Pickup' ||
    (freeShipOfferActive && bagSubtotal >= 1999) ||
    promoStatus === 'freeship';
  const shippingFee = isFreeShipping ? 0 : 99;
  const totalPayable = Math.max(0, bagSubtotal - discountAmount + shippingFee);

  const handlePlaceOrder = () => {
    if (bag.length === 0) {
      setFormError('Your shopping bag is empty. Add a style from the storefront first.');
      return;
    }
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setFormError('Please enter your full name, WhatsApp / phone number, and delivery address.');
      return;
    }
    setFormError('');
    const placed = placeOrder({
      customer: customerName,
      phone: customerPhone,
      address: customerAddress,
      payMode,
      discountPct: appliedDiscountPct,
      shippingFee,
    });
    if (placed) {
      setConfirmedOrder(placed);
    }
  };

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

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="mb-6 sm:mb-8">
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-gold">
            Complete Your Order
          </h1>
          <p className="font-body text-body-md text-on-maroon-deep opacity-85">
            Review your selected styles, apply your active boutique offer, and confirm delivery.
          </p>
        </div>

        {/* Order Confirmation Banner */}
        {confirmedOrder && (
          <div className="mb-6 sm:mb-8 rounded-md border border-gold bg-success-container text-on-success-container p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3 sm:gap-4">
              <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <div>
                <h2 className="font-headline text-headline-sm">
                  Order Confirmed! Thank you for shopping with Raah by Richa.
                </h2>
                <p className="font-body text-body-md tabular-nums">
                  Order #{confirmedOrder.id} for {formatINR(confirmedOrder.total)} is confirmed and
                  synced to the Admin Control Dashboard.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('track', { orderId: confirmedOrder.id })}
              className="w-full sm:w-auto rounded-full bg-success text-on-success px-5 py-2.5 font-label text-label-md hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              Track Order
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left: Delivery & Payment Form */}
          <section className="lg:col-span-7 rounded-md border border-gold bg-light-primary-container p-4 sm:p-6 flex flex-col gap-5 sm:gap-6">
            <h2 className="font-headline text-headline-sm text-gold">Delivery Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-maroon-deep">Full name</span>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded border border-gold bg-maroon-deep px-3.5 py-2.5 font-body text-base sm:text-body-md text-on-maroon-deep focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-maroon-deep">
                  WhatsApp / Phone
                </span>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full rounded border border-gold bg-maroon-deep px-3.5 py-2.5 font-body text-base sm:text-body-md text-on-maroon-deep tabular-nums focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-maroon-deep">
                Delivery address
              </span>
              <input
                type="text"
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                className="w-full rounded border border-gold bg-maroon-deep px-3.5 py-2.5 font-body text-base sm:text-body-md text-on-maroon-deep focus:border-light-secondary focus:ring-1 focus:ring-light-secondary focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-3 pt-2 border-t border-gold">
              <h3 className="font-title text-title-md text-gold">Fulfillment &amp; Payment</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`flex items-center gap-3 rounded-md border p-3.5 cursor-pointer transition-colors ${
                    payMode === 'UPI / Online'
                      ? 'border-light-secondary bg-maroon-deep'
                      : 'border-gold bg-maroon-deep/70'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymode"
                    value="UPI / Online"
                    checked={payMode === 'UPI / Online'}
                    onChange={() => setPayMode('UPI / Online')}
                    className="accent-light-secondary"
                  />
                  <div>
                    <span className="block font-label text-label-lg text-on-maroon-deep">
                      UPI / Card Online
                    </span>
                    <span className="block font-body text-body-md text-gold">
                      Instant confirmation
                    </span>
                  </div>
                </label>

                <label
                  className={`flex items-center gap-3 rounded-md border p-3.5 cursor-pointer transition-colors ${
                    payMode === 'Rajkot Store Pickup'
                      ? 'border-light-secondary bg-maroon-deep'
                      : 'border-gold bg-maroon-deep/70'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymode"
                    value="Rajkot Store Pickup"
                    checked={payMode === 'Rajkot Store Pickup'}
                    onChange={() => setPayMode('Rajkot Store Pickup')}
                    className="accent-light-secondary"
                  />
                  <div>
                    <span className="block font-label text-label-lg text-on-maroon-deep">
                      Try &amp; Pay at Rajkot Store
                    </span>
                    <span className="block font-body text-body-md text-gold">
                      Panchwati Main Road
                    </span>
                  </div>
                </label>
              </div>
            </div>

            {formError && (
              <p className="rounded border border-light-error bg-light-error-container text-light-on-error-container px-4 py-2.5 font-label text-label-md">
                {formError}
              </p>
            )}
          </section>

          {/* Right: Order Summary & Offer Application */}
          <aside className="lg:col-span-5 rounded-md border border-gold bg-light-primary-container p-4 sm:p-6 flex flex-col gap-5">
            <h2 className="font-headline text-headline-sm text-gold">Order Summary</h2>

            <div className="flex flex-col gap-3">
              {bag.length === 0 ? (
                <div className="rounded-md border border-dashed border-gold bg-maroon-deep p-4 text-center flex flex-col items-center gap-3">
                  <p className="font-body text-body-md text-on-maroon-deep opacity-85">
                    Your bag is currently empty.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateTo('storefront')}
                    className="rounded-full border border-gold px-4 py-1.5 font-label text-label-md text-gold hover:bg-light-primary-container cursor-pointer"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                bag.map((item, idx) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex items-center justify-between gap-3 pb-3 border-b border-gold"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <BoutiqueImage
                        src={item.img}
                        alt={item.name}
                        className="w-12 h-14 object-cover object-top rounded shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-title text-title-md text-on-maroon-deep leading-snug">
                          {item.name}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="font-label text-label-md text-gold">
                            Size {item.size} · Qty {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateBagQty(idx, -1)}
                            aria-label={`Remove one ${item.name}`}
                            className="w-6 h-6 rounded-full border border-gold/60 text-gold text-label-sm flex items-center justify-center hover:bg-maroon-deep cursor-pointer"
                          >
                            -
                          </button>
                          <button
                            type="button"
                            onClick={() => updateBagQty(idx, 1)}
                            aria-label={`Add one ${item.name}`}
                            className="w-6 h-6 rounded-full border border-gold/60 text-gold text-label-sm flex items-center justify-center hover:bg-maroon-deep cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                    <span className="font-label text-label-lg text-on-maroon-deep tabular-nums shrink-0">
                      {formatINR(item.price * item.qty)}
                    </span>
                  </div>
                ))
              )}
            </div>

            {/* Promo Code Box */}
            <div className="rounded-md bg-maroon-deep border border-dashed border-gold p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md text-gold">Active Offer</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-label text-label-md whitespace-nowrap ${
                    promoStatus === 'invalid'
                      ? 'bg-warning-container text-on-warning-container'
                      : 'bg-success-container text-on-success-container'
                  }`}
                >
                  {promoStatus === 'applied' || promoStatus === 'freeship'
                    ? `${appliedCode} Applied`
                    : 'No active code'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleApplyPromo();
                  }}
                  aria-label="Promo code"
                  className="flex-1 min-w-0 rounded border border-gold bg-light-primary-container px-3 py-2 font-mono text-base sm:text-mono-md text-on-maroon-deep uppercase focus:outline-none focus:border-light-secondary"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="rounded-full bg-gold text-on-gold px-4 py-2 font-label text-label-md hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="flex flex-col gap-2 pt-3 border-t border-gold">
              <div className="flex items-center justify-between font-body text-body-md text-on-maroon-deep opacity-85">
                <span>Bag Subtotal</span>
                <span className="tabular-nums">{formatINR(bagSubtotal)}</span>
              </div>
              <div className="flex items-center justify-between font-body text-body-md text-gold">
                <span>Offer Discount ({appliedDiscountPct}%)</span>
                <span className="tabular-nums">-{formatINR(discountAmount)}</span>
              </div>
              <div className="flex items-center justify-between font-body text-body-md text-on-maroon-deep opacity-85">
                <span>Shipping</span>
                <span className="text-gold tabular-nums">
                  {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gold">
                <span className="font-title text-title-lg text-on-maroon-deep">Total Payable</span>
                <span className="font-headline text-headline-md text-gold tabular-nums">
                  {formatINR(totalPayable)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={bag.length === 0}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-6 py-3.5 font-label text-label-lg hover:opacity-90 transition-opacity disabled:opacity-45 cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Place Order · {formatINR(totalPayable)}</span>
            </button>
          </aside>
        </div>
      </main>
    </div>
  );
}
