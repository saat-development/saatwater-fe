import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';
import type { Product } from '../../data/mockProducts';
import type { PurchaseData } from '../../types/purchase';
import { formatPrice } from '../../utils/formatPrice';
import { getNumericPrice } from '../../utils/getNumericPrice';
import type { MarketplaceCategory } from './ProductFilter';

import BuyProductModal from '../../components/product-detail/BuyProductModal';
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
  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [inquiryReference, setInquiryReference] = useState('');

  const productName = t.products[product.translationKey].name;

  const currentPrice = getNumericPrice(product.price);

  const originalPrice = product.originalPrice
    ? getNumericPrice(product.originalPrice)
    : currentPrice;

  const hasDiscount =
    Boolean(product.originalPrice) && originalPrice > currentPrice;

  const discountAmount = hasDiscount ? originalPrice - currentPrice : 0;

  const handleBuy = () => {
    setIsBuyModalOpen(true);
  };

  const handleCloseBuyModal = () => {
    setIsBuyModalOpen(false);
  };

  const handleContinue = (data: PurchaseData) => {
    setPurchaseData(data);
    setInquiryReference(`SAAT-${Date.now()}`);
    setIsBuyModalOpen(false);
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
            {product.isNew && (
              <span className="absolute left-4 top-4 z-10 rounded-full bg-[#33A897] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                {t.relatedProducts.new}
              </span>
            )}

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

            <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#607572]">
              {t.products[product.translationKey].description}
            </p>
          </div>
        </Link>

        <div className="flex items-center justify-between gap-4 p-5 pt-0 md:p-6 md:pt-0">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-lg font-bold text-[#247D72]">
              {formatPrice(currentPrice)}
            </span>

            {hasDiscount && (
              <>
                <span className="text-sm font-medium text-[#8A9A97] line-through">
                  {formatPrice(originalPrice)}
                </span>

                <span className="rounded-md bg-red-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-red-600">
                  {formatPrice(discountAmount)} {t.buyProduct.off}
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={handleBuy}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#33A897] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#247D72]"
          >
            {t.relatedProducts.buyNow}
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
          onClose={handleCloseBuyModal}
          onContinue={handleContinue}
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
