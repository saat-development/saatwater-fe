import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';
import { usePublicContent } from '../../hooks/usePublicContent';
import {
  indexHomeSections,
  pickStringArray,
  pickTranslationStrict,
} from '../../lib/content';
import { useCatalog } from '../../hooks/useCatalog';
import type { FeaturedProductsContentJson } from '../../types/content';
import type { Product } from '../../types/product';
import type { PurchaseData } from '../../types/purchase';
import { formatPrice } from '../../utils/formatPrice';
import { getProductPricing } from '../../utils/getNumericPrice';
import { getProductContentKeyForProduct } from '../../utils/productContent';
import { pickDefaultVariant } from '../../utils/productVariant';
import { placeProductOrder } from '@/services/order.service';

import BuyProductModal from '../../components/product-detail/BuyProductModal';
import PaymentModal from '../../components/product-detail/PaymentModal';
import PurchaseSuccess from '../../components/product-detail/PurchaseSuccess';

const FEATURED_PRODUCT_IDS = ['product-001', 'product-008', 'product-006'];

export default function FeaturedSection() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const { data: sections } = usePublicContent();

  const featuredSection = indexHomeSections(sections).get(
    'home-featured-products'
  );

  const translation = pickTranslationStrict(featuredSection, language);

  const badge = translation?.subtitle || t.home.featuredSection.badge;
  const title = translation?.title || t.home.featuredSection.title;
  const description =
    translation?.description || t.home.featuredSection.description;

  const { data: catalog } = useCatalog();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);

  /**
   * Stable across a close/reopen of the same purchase attempt for a given
   * product — this component stays mounted while BuyProductModal unmounts
   * on close, so a retry after a timed-out order reuses the same key
   * instead of the backend seeing it as a brand-new order. Rotated when an
   * order is confirmed, and also whenever Buy Now targets a *different*
   * product than the last key was generated for (this component handles
   * multiple products, unlike ProductCard/ProductDetailHero, so an
   * abandoned or failed attempt's key must never leak onto an unrelated
   * product's order).
   */
  const [idempotencyKey, setIdempotencyKey] = useState('');
  const idempotencyKeyProductIdRef = useRef<string | null>(null);

  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [inquiryReference, setInquiryReference] = useState('');

  /*
   * Products come from the catalog API when available.
   * The catalog service handles the mock-product fallback.
   *
   * Editors can pin specific products via CMS contentJson.productIds
   * (FeaturedProductsContentJson). When that list resolves to at least one
   * available product in the live catalog, it wins. Otherwise we fall back
   * to the previous defaults: real SaatMenu product IDs don't match the
   * fixed FEATURED_PRODUCT_IDS (those only exist in the local mock data),
   * so when the backend call succeeds we feature the first available real
   * products instead.
   */
  const featuredProducts = useMemo(() => {
    const products = catalog?.products ?? [];

    const cmsContentJson = (translation?.contentJson ||
      {}) as FeaturedProductsContentJson;
    const cmsProductIds = pickStringArray(cmsContentJson.productIds, []);

    const cmsProducts = cmsProductIds
      .map((id) => products.find((product) => product.id === id))
      .filter(
        (product): product is Product =>
          product !== undefined && product.isAvailable !== false
      );

    if (cmsProducts.length > 0) {
      return cmsProducts;
    }

    if (catalog?.isFromSaatMenu) {
      return products
        .filter((product) => product.isAvailable !== false)
        .slice(0, FEATURED_PRODUCT_IDS.length);
    }

    return FEATURED_PRODUCT_IDS.map((id) =>
      products.find((product) => product.id === id)
    ).filter((product): product is Product => Boolean(product));
  }, [catalog, translation]);

  const categoryLabels: Record<string, string> = {
    'water-vending': t.relatedProducts.categories.waterVending,
    'home-filter': t.relatedProducts.categories.homeFilter,
    'replacement-filter': t.relatedProducts.categories.replacementFilter,
  };

  const getProductName = (product: Product) => {
    const contentKey = getProductContentKeyForProduct(product);

    return contentKey ? t.products[contentKey].name : product.name;
  };

  const getProductDescription = (product: Product) => {
    const contentKey = getProductContentKeyForProduct(product);

    return contentKey
      ? t.products[contentKey].description
      : product.description;
  };

  const handleBuyNow = (product: Product) => {
    setSelectedProduct(product);

    setIdempotencyKey((current) =>
      current && idempotencyKeyProductIdRef.current === product.id
        ? current
        : crypto.randomUUID()
    );
    idempotencyKeyProductIdRef.current = product.id;

    setIsBuyModalOpen(true);
  };

  const handleCloseBuyModal = () => {
    setIsBuyModalOpen(false);
    setSelectedProduct(null);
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

    setPurchaseData({
      ...data,
      subtotal: invoice.total,
      discount: 0,
      total: invoice.total,
      currency: invoice.currency,
      isPreview: false,
    });
    // Order confirmed — the next Buy click starts a new logical order
    // and must get its own fresh key.
    setIdempotencyKey('');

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
    setSelectedProduct(null);
    navigate('/products');
  };

  return (
    <>
      <section className="relative overflow-hidden bg-white py-14 sm:py-16 md:py-20 lg:py-24">
        <div className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-[#DDF3EF]/70 blur-3xl sm:h-96 sm:w-96" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-[#DDF3EF]/50 blur-3xl sm:h-96 sm:w-96" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mb-8 md:mb-10"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#247D72] sm:text-sm">
                  {badge}
                </p>

                <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#183331] sm:text-4xl lg:text-5xl">
                  {title}
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#607572] sm:text-base sm:leading-7">
                  {description}
                </p>
              </div>

              <Link
                to="/products"
                className="group mt-7 inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#247D72] transition-colors hover:text-[#33A897] sm:mt-8 sm:gap-2 sm:text-base"
              >
                <span className="whitespace-nowrap">
                  {t.home.featuredSection.viewAll}
                </span>

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </motion.div>

          {featuredProducts.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {featuredProducts.map((product, index) => {
                const productName = getProductName(product);
                const productDescription = getProductDescription(product);
                const productPricing = getProductPricing(product);

                /**
                 * Direct-buy skips the variant picker, relying on
                 * pickDefaultVariant to select an orderable variant. When
                 * the product has variants but none are active, there is
                 * no orderable variant, so Shop Now must not be offered
                 * even though the product itself is available.
                 */
                const hasVariants = Boolean(
                  product.variants && product.variants.length > 0
                );
                const defaultVariant = hasVariants
                  ? pickDefaultVariant(product.variants)
                  : undefined;
                const canDirectBuy =
                  (!hasVariants || Boolean(defaultVariant?.isActive)) &&
                  product.isAvailable !== false;

                /**
                 * Must match the price BuyProductModal will show and
                 * charge — it uses the default variant's own price when
                 * the product has variants, not product.price. The backend
                 * does not provide variant-level discount data, so
                 * discount display only applies when there is no variant.
                 */
                const currentPrice = defaultVariant
                  ? defaultVariant.price
                  : productPricing.currentPrice;
                const originalPrice = defaultVariant
                  ? undefined
                  : productPricing.originalPrice;
                const discountLabel = defaultVariant
                  ? ''
                  : productPricing.discountLabel;
                const hasDiscount = defaultVariant
                  ? false
                  : productPricing.hasDiscount;

                return (
                  <motion.article
                    key={product.id}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{
                      once: true,
                      amount: 0.15,
                    }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D9E8E5] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#33A897] hover:shadow-xl hover:shadow-[#247D72]/10"
                  >
                    <div>
                      <Link to={`/products/${product.id}`} className="block">
                        <div className="relative h-56 w-full overflow-hidden bg-[#F4FBF9] sm:h-64 md:h-72">
                          <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DDF3EF]/80 blur-3xl transition-transform duration-500 group-hover:scale-125" />

                          <img
                            src={product.image}
                            alt={productName}
                            loading="lazy"
                            decoding="async"
                            className="relative z-10 h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
                          />

                          <span className="absolute left-4 top-4 z-20 rounded-full border border-[#D9E8E5] bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#247D72] shadow-sm backdrop-blur-sm sm:left-5 sm:top-5">
                            {categoryLabels[product.categoryName] ??
                              product.categoryName}
                          </span>
                        </div>
                      </Link>

                      <div className="p-5 sm:p-6">
                        <Link to={`/products/${product.id}`} className="block">
                          <h3 className="text-lg font-bold text-[#183331] transition-colors hover:text-[#247D72] sm:text-xl">
                            {productName}
                          </h3>
                        </Link>

                        {productDescription && (
                          <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#607572]">
                            {productDescription}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="p-5 pt-0 sm:p-6 sm:pt-0">
                      <div className="flex items-center justify-between gap-3 border-t border-[#D9E8E5] pt-4">
                        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="text-lg font-bold text-[#247D72]">
                            {formatPrice(currentPrice, product.currency)}
                          </span>

                          {hasDiscount && originalPrice && (
                            <span className="text-sm text-[#8A9A97] line-through">
                              {formatPrice(originalPrice, product.currency)}
                            </span>
                          )}

                          {hasDiscount && discountLabel && (
                            <span className="rounded-full bg-[#FFF1F1] px-3 py-1 text-xs font-semibold text-[#D92D20]">
                              {discountLabel}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleBuyNow(product)}
                          disabled={!canDirectBuy}
                          className="shrink-0 rounded-xl bg-[#33A897] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#247D72] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 sm:px-5"
                        >
                          {canDirectBuy
                            ? t.home.featuredSection.buyNow
                            : t.relatedProducts.unavailable}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {selectedProduct && (
        <BuyProductModal
          product={selectedProduct}
          productName={getProductName(selectedProduct)}
          initialQuantity={1}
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
          productName={getProductName(selectedProduct ?? purchaseData.product)}
          inquiryReference={inquiryReference}
          isOpen={isSuccessOpen}
          onClose={handleCloseSuccess}
          onContinueShopping={handleContinueShopping}
        />
      )}
    </>
  );
}
