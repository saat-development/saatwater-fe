import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';
import type { Product } from '../../data/mockProducts';
import type { PurchaseData } from '../../types/purchase';
import { formatPrice } from '../../utils/formatPrice';
import { getNumericPrice } from '../../utils/getNumericPrice';
import type { MarketplaceCategory } from '../marketplace/ProductFilter';

import BuyProductModal from '../product-detail/BuyProductModal';
import PurchaseSuccess from '../product-detail/PurchaseSuccess';

interface RelatedProductsProps {
  products: Product[];
}

interface MarketplaceLocationState {
  category?: MarketplaceCategory;
  page?: number;
}

export default function RelatedProducts({ products }: RelatedProductsProps) {
  const location = useLocation();
  const { t } = useLanguage();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);

  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null);

  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const [inquiryReference, setInquiryReference] = useState('');

  const locationState = location.state as MarketplaceLocationState | null;

  const category = locationState?.category ?? 'all';
  const page = locationState?.page ?? 1;

  const categoryLabels: Record<Product['category'], string> = {
    'water-vending': t.relatedProducts.categories.waterVending,
    'home-filter': t.relatedProducts.categories.homeFilter,
    'replacement-filter': t.relatedProducts.categories.replacementFilter,
  };

  if (products.length === 0) {
    return null;
  }

  const handleBuyNow = (product: Product) => {
    setSelectedProduct(product);
    setIsBuyModalOpen(true);
  };

  const handleCloseBuyModal = () => {
    setIsBuyModalOpen(false);
    setSelectedProduct(null);
  };

  const handleContinuePurchase = (data: PurchaseData) => {
    setPurchaseData(data);
    setInquiryReference(`SAAT-${Date.now()}`);
    setIsBuyModalOpen(false);
    setIsSuccessOpen(true);
  };

  const handleCloseSuccess = () => {
    setIsSuccessOpen(false);
    setPurchaseData(null);
    setSelectedProduct(null);
    setInquiryReference('');
  };

  const handleContinueShopping = () => {
    handleCloseSuccess();
  };

  return (
    <>
      <section className="bg-[#F4FBF9]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#247D72]">
              {t.relatedProducts.badge}
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#183331] sm:text-3xl">
              {t.relatedProducts.title}
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#607572] sm:text-base">
              {t.relatedProducts.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const content = t.products[product.translationKey];

              const currentPrice = getNumericPrice(product.price);

              const originalPrice = product.originalPrice
                ? getNumericPrice(product.originalPrice)
                : currentPrice;

              const hasDiscount =
                Boolean(product.originalPrice) && originalPrice > currentPrice;

              const discountAmount = hasDiscount
                ? originalPrice - currentPrice
                : 0;

              return (
                <article
                  key={product.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D9E8E5] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#33A897] hover:shadow-lg hover:shadow-[#247D72]/10"
                >
                  <Link
                    to={`/products/${product.id}`}
                    state={{
                      category,
                      page,
                    }}
                    className="flex flex-1 flex-col"
                    aria-label={t.relatedProducts.viewDetails.replace(
                      '{product}',
                      content.name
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
                        alt={content.name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-5 md:p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#247D72]">
                        {categoryLabels[product.category]}
                      </p>

                      <h3 className="mt-3 text-xl font-semibold text-[#183331] transition-colors group-hover:text-[#247D72]">
                        {content.name}
                      </h3>

                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#607572]">
                        {content.description}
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
                      onClick={() => handleBuyNow(product)}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#33A897] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897]/40 focus:ring-offset-2"
                    >
                      {t.relatedProducts.buyNow}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {selectedProduct && (
        <BuyProductModal
          product={selectedProduct}
          productName={t.products[selectedProduct.translationKey].name}
          initialQuantity={1}
          isOpen={isBuyModalOpen}
          onClose={handleCloseBuyModal}
          onContinue={handleContinuePurchase}
        />
      )}

      {purchaseData && (
        <PurchaseSuccess
          purchaseData={purchaseData}
          productName={t.products[purchaseData.product.translationKey].name}
          inquiryReference={inquiryReference}
          isOpen={isSuccessOpen}
          onClose={handleCloseSuccess}
          onContinueShopping={handleContinueShopping}
        />
      )}
    </>
  );
}
