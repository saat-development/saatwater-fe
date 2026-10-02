import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';
import type { Product } from '@/types/product';
import type { PurchaseData } from '../../types/purchase';
import { formatPrice } from '../../utils/formatPrice';
import { getProductPricing } from '../../utils/getNumericPrice';
import { getProductContentKeyForProduct } from '../../utils/productContent';
import { pickDefaultVariant } from '../../utils/productVariant';
import type { MarketplaceCategory } from './ProductFilter';
import { placeProductOrder } from '@/services/order.service';

import BuyProductModal from '../../components/product-detail/BuyProductModal';
import PaymentModal from '../../components/product-detail/PaymentModal';
import PurchaseSuccess from '../../components/product-detail/PurchaseSuccess';

interface ProductCardProps {
  product: Product;
  categoryLabel: string;
  category: MarketplaceCategory;
  page: number;
}

export default function ProductCard({
  product,
  categoryLabel,
  category,
  page,
}: ProductCardProps) {
  const { t } = useLanguage();

  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);

  /**
   * Stable across a close/reopen of the same purchase attempt — this
   * component stays mounted while BuyProductModal unmounts on close, so
   * a retry after a timed-out order reuses the same key instead of the
   * backend seeing it as a brand-new order. Rotated only once an order
   * is confirmed, in handleContinue.
   */
  const [idempotencyKey, setIdempotencyKey] = useState('');

  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null);

  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const [inquiryReference, setInquiryReference] = useState('');

  const contentKey = getProductContentKeyForProduct(product);
  const content = contentKey ? t.products[contentKey] : undefined;
  const productName = content?.name ?? product.name;
  const productDescription = content?.description ?? product.description;

  const productPricing = getProductPricing(product);

  /**
   * Direct-buy from the card skips the variant picker (see BuyProductModal),
   * relying on pickDefaultVariant to select an orderable variant. When the
   * product has variants but none of them are active, no orderable variant
   * exists, so the card must not offer a direct-buy action even though the
   * product itself is marked available — the customer should go through the
   * detail page instead, which surfaces the unavailable variants properly.
   */
  const hasVariants = Boolean(product.variants && product.variants.length > 0);
  const defaultVariant = hasVariants
    ? pickDefaultVariant(product.variants)
    : undefined;
  const hasOrderableVariant = !hasVariants || Boolean(defaultVariant?.isActive);
  const canDirectBuy = product.isAvailable !== false && hasOrderableVariant;

  /**
   * The card must display the same price BuyProductModal will show and
   * charge — that modal uses the default variant's own price when the
   * product has variants (see BuyProductModal.tsx), not product.price.
   * The backend does not provide variant-level discount data, so discount
   * display only applies when there is no variant.
   */
  const currentPrice = defaultVariant
    ? defaultVariant.price
    : productPricing.currentPrice;
  const originalPrice = defaultVariant
    ? undefined
    : productPricing.originalPrice;
  const discountLabel = defaultVariant ? '' : productPricing.discountLabel;
  const hasDiscount = defaultVariant ? false : productPricing.hasDiscount;

  const handleBuy = () => {
    setIdempotencyKey((current) => current || crypto.randomUUID());
    setIsBuyModalOpen(true);
  };

  const handleCloseBuyModal = () => {
    setIsBuyModalOpen(false);
  };

  const handleContinue = async (data: PurchaseData, idempotencyKey: string) => {
    const invoice = await placeProductOrder({
      productId: product.id,
      productVariantId: data.variant?.id,
      quantity: data.quantity,
      customerName: data.name,
      customerPhone: data.phone,
      idempotencyKey,
      isMockProduct: product.isMockFallback,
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
  };

  return (
    <>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D9E8E5] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#33A897] hover:shadow-lg hover:shadow-[#247D72]/10">
        <Link
          to={`/products/${product.id}`}
          state={{
            category,
            page,
          }}
          className="flex flex-1 flex-col"
          aria-label={t.relatedProducts.viewDetails.replace(
            '{product}',
            productName
          )}
        >
          <div className="relative flex h-72 w-full items-center justify-center overflow-hidden bg-[#F4FBF9] p-4 sm:h-80">
            <img
              src={product.image}
              alt={productName}
              loading="lazy"
              className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105"
            />
          </div>

          <div className="flex flex-1 flex-col p-5 md:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#247D72]">
              {categoryLabel}
            </p>

            <h2 className="mt-3 text-xl font-semibold text-[#183331] transition-colors group-hover:text-[#247D72]">
              {productName}
            </h2>

            {productDescription && (
              <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#607572]">
                {productDescription}
              </p>
            )}
          </div>
        </Link>

        <div className="flex items-center justify-between gap-4 p-5 pt-0 md:p-6 md:pt-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-lg font-bold text-[#247D72]">
                {formatPrice(currentPrice, product.currency)}
              </span>

              {hasDiscount && originalPrice && (
                <span className="text-sm text-[#8A9A97] line-through">
                  {formatPrice(originalPrice, product.currency)}
                </span>
              )}
            </div>

            {hasDiscount && discountLabel && (
              <span className="rounded-full bg-[#FFF1F1] px-3 py-1 text-xs font-semibold text-[#D92D20]">
                {discountLabel}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleBuy}
            disabled={!canDirectBuy}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#33A897] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897]/40 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {canDirectBuy
              ? t.relatedProducts.buyNow
              : t.relatedProducts.unavailable}
            <ArrowRight size={16} />
          </button>
        </div>
      </article>

      {isBuyModalOpen && (
        <BuyProductModal
          product={product}
          productName={productName}
          initialQuantity={1}
          isOpen={isBuyModalOpen}
          idempotencyKey={idempotencyKey}
          onClose={handleCloseBuyModal}
          onContinue={handleContinue}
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
    </>
  );
}
