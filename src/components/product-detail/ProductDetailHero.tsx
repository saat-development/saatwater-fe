import { useState } from 'react';
import { ArrowLeft, Package, ShoppingCart, Tag } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';
import type { Product } from '../../types/product';
import type { PurchaseData } from '../../types/purchase';
import { formatPrice } from '../../utils/formatPrice';
import { getProductPricing } from '../../utils/getNumericPrice';
import { pickDefaultVariant } from '../../utils/productVariant';
import { placeProductOrder } from '@/services/order.service';

import BuyProductModal from './BuyProductModal';
import PaymentModal from './PaymentModal';
import ProductDetailTabs from './ProductDetailTabs';
import PurchaseSuccess from './PurchaseSuccess';

interface ProductDetailHeroContent {
  name?: string;
  description?: string;
}

interface ProductDetailHeroProps {
  product: Product;
  content?: ProductDetailHeroContent;
}

type MarketplaceCategory =
  'all' | 'water-vending' | 'home-filter' | 'replacement-filter';

interface ProductDetailLocationState {
  category?: MarketplaceCategory;
  page?: number;
}

export default function ProductDetailHero({
  product,
  content,
}: ProductDetailHeroProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  const productImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const [selectedVariantId, setSelectedVariantId] = useState(
    () => pickDefaultVariant(product.variants)?.id
  );

  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);

  /**
   * Stable across a close/reopen of the same purchase attempt — this
   * component (unlike BuyProductModal, which unmounts on close) stays
   * mounted, so a retry after a timed-out order reuses the same key
   * instead of the backend seeing it as a brand-new order. Rotated only
   * once an order is confirmed, in handleContinuePurchase.
   */
  const [idempotencyKey, setIdempotencyKey] = useState('');

  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null);

  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const [inquiryReference, setInquiryReference] = useState('');

  const variants = product.variants;
  const hasVariants = Boolean(variants && variants.length > 0);
  const selectedVariant = variants?.find(
    (variant) => variant.id === selectedVariantId
  );

  const productPricing = getProductPricing(product);

  // A selected Product Variant carries its own price; the backend doesn't
  // return discount data at the variant level, so discount display only
  // applies when the product has no variants.
  const currentPrice = selectedVariant
    ? selectedVariant.price
    : productPricing.currentPrice;
  const originalPrice = selectedVariant
    ? undefined
    : productPricing.originalPrice;
  const discountLabel = selectedVariant ? '' : productPricing.discountLabel;
  const hasDiscount = selectedVariant ? false : productPricing.hasDiscount;

  const isInStock =
    product.isAvailable !== false &&
    (!hasVariants ||
      (selectedVariant ? selectedVariant.isActive !== false : false));

  const handleSelectVariant = (variantId: string) => {
    setSelectedVariantId(variantId);
  };

  /*
   * Use translated content when available.
   * Otherwise fall back to the real API product data.
   */
  const productName = content?.name ?? product.name;
  const productDescription = content?.description ?? product.description;

  /*
   * Product category from the backend.
   *
   * The backend may return either the existing category slug
   * or a category name, so we safely fall back to categoryName.
   */
  const productCategory = product.categoryName as Exclude<
    MarketplaceCategory,
    'all'
  >;

  const categoryLabels: Record<Exclude<MarketplaceCategory, 'all'>, string> = {
    'water-vending': t.productDetailHero.waterVending,
    'home-filter': t.productDetailHero.homeFilter,
    'replacement-filter': t.productDetailHero.replacementFilter,
  };

  const categoryLabel = categoryLabels[productCategory] ?? product.categoryName;

  /*
   * Remember the marketplace filter/page when navigating
   * from the product list to the detail page.
   */
  const locationState = location.state as ProductDetailLocationState | null;

  const previousCategory = locationState?.category ?? 'all';

  const previousPage = locationState?.page ?? 1;

  const handleBack = () => {
    const params = new URLSearchParams();

    if (previousCategory !== 'all') {
      params.set('category', previousCategory);
    }

    if (previousPage > 1) {
      params.set('page', String(previousPage));
    }

    const search = params.toString();

    navigate(`/products${search ? `?${search}` : ''}#products`);
  };

  const handleDecreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const handleIncreaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

  const handleOpenBuyModal = () => {
    setIdempotencyKey((current) => current || crypto.randomUUID());
    setIsBuyModalOpen(true);
  };

  const handleCloseBuyModal = () => {
    setIsBuyModalOpen(false);
  };

  const handleContinuePurchase = async (
    data: PurchaseData,
    idempotencyKey: string
  ) => {
    const invoice = await placeProductOrder({
      productId: data.product.id,
      productVariantId: data.variant?.id,
      quantity: data.quantity,
      customerName: data.name,
      customerPhone: data.phone,
      idempotencyKey,
      isMockProduct: data.product.isMockFallback,
    });

    // Order confirmed — the next Buy click starts a new logical order
    // and must get its own fresh key.
    setIdempotencyKey('');

    setPurchaseData({
      ...data,
      subtotal: invoice.total,
      discount: 0,
      total: invoice.total,
      currency: invoice.currency,
      isPreview: false,
    });
    setInquiryReference(
      invoice.orderNumber !== undefined
        ? `#${invoice.orderNumber}`
        : invoice.orderId.slice(0, 8)
    );

    setIsBuyModalOpen(false);
    setIsPaymentOpen(true);
  };

  const handleClosePayment = () => {
    setIsPaymentOpen(false);
    setPurchaseData(null);
    setInquiryReference('');
  };

  const handleConfirmPayment = () => {
    setIsPaymentOpen(false);
    setIsSuccessOpen(true);
  };

  const handleCloseSuccess = () => {
    setIsSuccessOpen(false);
    setPurchaseData(null);
    setInquiryReference('');
  };

  const handleContinueShopping = () => {
    handleCloseSuccess();
    setQuantity(1);
    handleBack();
  };

  const previewSpecifications = (product.specifications ?? []).slice(0, 3);

  return (
    <section className="overflow-hidden bg-gradient-to-b from-[#F4FBF9] to-white">
      <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 md:py-12 lg:px-8 lg:py-16">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#247D72] transition hover:text-[#33A897] focus:outline-none focus:ring-2 focus:ring-[#33A897]/40 focus:ring-offset-2"
        >
          <ArrowLeft size={16} />

          {t.productDetailHero.backToProducts}
        </button>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Gallery */}
          <div className="lg:col-span-5">
            <div className="flex gap-4">
              {productImages.length > 0 && (
                <div className="flex shrink-0 flex-col gap-3">
                  {productImages.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setSelectedImage(index)}
                      aria-label={`${t.productDetailHero.viewImage} ${index + 1}`}
                      className={`flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F4FBF9] p-2 transition sm:h-20 sm:w-20 ${
                        selectedImage === index
                          ? 'border-2 border-[#33A897] ring-2 ring-[#DDF3EF]'
                          : 'border border-[#D9E8E5] hover:border-[#33A897]'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${productName} ${t.productDetailHero.thumbnail} ${index + 1}`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="relative flex h-80 flex-1 items-center justify-center overflow-hidden rounded-3xl border border-[#D9E8E5] bg-[#F4FBF9] p-6 sm:h-96 md:h-[420px]">
                <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-1 rounded-full bg-[#247D72] px-3 py-1 text-xs font-semibold text-white">
                  {t.productDetailHero.new}
                </span>

                <img
                  src={productImages[selectedImage]}
                  alt={`${productName} - ${t.productDetailHero.productImageAlt} ${selectedImage + 1}`}
                  className="h-full w-full object-contain transition duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="lg:col-span-4">
            <div className="flex flex-wrap items-center gap-2">
              {product.brand && (
                <span className="text-sm font-semibold text-[#247D72]">
                  {product.brand}
                </span>
              )}

              {categoryLabel && (
                <span className="rounded-full bg-[#DDF3EF] px-3 py-1 text-xs font-semibold text-[#247D72]">
                  {categoryLabel}
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#183331] sm:text-3xl">
              {productName}
            </h1>

            {product.isAvailable === false && (
              <span className="mt-3 inline-flex items-center rounded-full bg-[#FFF1F1] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#D92D20]">
                {t.relatedProducts.unavailable}
              </span>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-2xl font-bold text-[#247D72] sm:text-3xl">
                {formatPrice(currentPrice, product.currency)}
              </span>

              {hasDiscount && originalPrice && (
                <span className="text-base text-[#8A9A97] line-through">
                  {formatPrice(originalPrice, product.currency)}
                </span>
              )}

              {hasDiscount && discountLabel && (
                <span className="rounded-full bg-[#FFF1F1] px-3 py-1 text-xs font-semibold text-[#D92D20]">
                  {discountLabel}
                </span>
              )}
            </div>

            {selectedVariant?.attributes &&
              Object.values(selectedVariant.attributes).length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {Object.values(selectedVariant.attributes).map(
                    (value, index) => (
                      <span
                        key={`${value}-${index}`}
                        className="rounded-full bg-[#DDF3EF] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#247D72]"
                      >
                        {value}
                      </span>
                    )
                  )}
                </div>
              )}

            {productDescription && (
              <p className="mt-4 text-sm leading-6 text-[#607572]">
                {productDescription}
              </p>
            )}

            {(product.brand ||
              product.productType ||
              previewSpecifications.length > 0) && (
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#D9E8E5] pt-5">
                {product.brand && (
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D9E8E5] text-[#247D72]">
                      <Tag size={16} />
                    </span>

                    <div>
                      <p className="text-xs text-[#8A9A97]">Brand</p>
                      <p className="text-sm font-semibold text-[#183331]">
                        {product.brand}
                      </p>
                    </div>
                  </div>
                )}

                {product.productType && (
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D9E8E5] text-[#247D72]">
                      <Package size={16} />
                    </span>

                    <div>
                      <p className="text-xs text-[#8A9A97]">Product Type</p>
                      <p className="text-sm font-semibold text-[#183331]">
                        {product.productType}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-[#D9E8E5] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#183331]">
                  {t.productDetailHero.selectVariant}
                </h2>

                <span className="flex items-center gap-1.5 text-xs font-semibold">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isInStock ? 'bg-[#33A897]' : 'bg-[#D92D20]'
                    }`}
                  />
                  <span
                    className={isInStock ? 'text-[#247D72]' : 'text-[#D92D20]'}
                  >
                    {isInStock
                      ? t.productDetailHero.inStock
                      : t.productDetailHero.outOfStock}
                  </span>
                </span>
              </div>

              {hasVariants && (
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {variants?.map((variant) => {
                    const isSelected = variant.id === selectedVariantId;
                    const isDisabled = variant.isActive === false;

                    return (
                      <button
                        key={variant.id}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => handleSelectVariant(variant.id)}
                        aria-pressed={isSelected}
                        className={`relative flex flex-col items-center gap-1 rounded-xl border p-2 text-center transition disabled:cursor-not-allowed disabled:opacity-40 ${
                          isSelected
                            ? 'border-[#33A897] ring-2 ring-[#DDF3EF]'
                            : 'border-[#D9E8E5] hover:border-[#33A897]'
                        }`}
                      >
                        {isSelected && (
                          <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#33A897] text-white">
                            <svg
                              viewBox="0 0 16 16"
                              fill="none"
                              className="h-2.5 w-2.5"
                            >
                              <path
                                d="M3.5 8.5L6.5 11.5L12.5 4.5"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        )}

                        <div className="flex h-14 w-full items-center justify-center overflow-hidden rounded-lg bg-[#F4FBF9] p-1">
                          <img
                            src={product.image}
                            alt={variant.name}
                            className="h-full w-full object-contain"
                          />
                        </div>

                        <p className="w-full truncate text-xs font-semibold text-[#183331]">
                          {variant.name}
                        </p>

                        <p className="text-xs font-bold text-[#247D72]">
                          {formatPrice(variant.price, product.currency)}
                        </p>

                        {variant.sku && (
                          <p className="w-full truncate text-[10px] text-[#8A9A97]">
                            {t.productDetailHero.sku}: {variant.sku}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="mt-5 border-t border-[#D9E8E5] pt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#8A9A97]">
                  {t.productDetailHero.specialPromotionalPrice in t
                    ? undefined
                    : undefined}
                  {t.buyProduct.currentPrice}
                </p>
                <p className="mt-1 text-xl font-bold text-[#183331]">
                  {formatPrice(currentPrice, product.currency)}
                </p>
              </div>

              {selectedVariant?.sku && (
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#8A9A97]">
                    {t.productDetailHero.sku}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#183331]">
                    {selectedVariant.sku}
                  </p>
                </div>
              )}

              <div className="mt-5 flex items-center justify-between">
                <p className="text-sm font-semibold text-[#183331]">
                  {t.productDetailHero.quantity}
                </p>

                <div className="inline-flex h-11 items-center overflow-hidden rounded-xl border border-[#D9E8E5] bg-white">
                  <button
                    type="button"
                    onClick={handleDecreaseQuantity}
                    disabled={quantity === 1}
                    aria-label={t.productDetailHero.decreaseQuantity}
                    className="flex h-11 w-11 shrink-0 items-center justify-center bg-white text-xl font-semibold text-[#247D72] transition hover:bg-[#F4FBF9] disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#33A897]"
                  >
                    −
                  </button>

                  <span
                    aria-live="polite"
                    className="flex h-11 w-12 shrink-0 items-center justify-center border-x border-[#D9E8E5] bg-white text-base font-semibold text-[#183331]"
                  >
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={handleIncreaseQuantity}
                    aria-label={t.productDetailHero.increaseQuantity}
                    className="flex h-11 w-11 shrink-0 items-center justify-center bg-white text-xl font-semibold text-[#247D72] transition hover:bg-[#F4FBF9] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#33A897]"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#D9E8E5] pt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#8A9A97]">
                  {t.productDetailHero.total}
                </p>
                <p className="text-lg font-bold text-[#183331]">
                  {formatPrice(currentPrice * quantity, product.currency)}
                </p>
              </div>

              <button
                type="button"
                onClick={handleOpenBuyModal}
                disabled={
                  product.isAvailable === false ||
                  (hasVariants &&
                    (!selectedVariant || selectedVariant.isActive === false))
                }
                className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#33A897] px-4 text-sm font-semibold text-white transition hover:bg-[#247D72] active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[#33A897] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingCart size={18} className="shrink-0" />

                <span className="truncate">
                  {product.isAvailable === false
                    ? t.relatedProducts.unavailable
                    : t.productDetailHero.shopNow}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:w-3/4">
          <ProductDetailTabs
            product={product}
            description={productDescription}
          />
        </div>
      </div>

      {isBuyModalOpen && (
        <BuyProductModal
          product={product}
          productName={productName}
          initialQuantity={quantity}
          initialVariantId={selectedVariantId}
          isOpen={isBuyModalOpen}
          idempotencyKey={idempotencyKey}
          onClose={handleCloseBuyModal}
          onContinue={handleContinuePurchase}
        />
      )}

      {purchaseData && (
        <PaymentModal
          amount={purchaseData.total}
          currency={purchaseData.currency}
          isOpen={isPaymentOpen}
          onClose={handleClosePayment}
          onConfirm={handleConfirmPayment}
        />
      )}

      {purchaseData && (
        <PurchaseSuccess
          purchaseData={purchaseData}
          productName={productName}
          inquiryReference={inquiryReference}
          isOpen={isSuccessOpen}
          onClose={handleCloseSuccess}
          onContinueShopping={handleContinueShopping}
        />
      )}
    </section>
  );
}
