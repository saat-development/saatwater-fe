import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useLanguage } from '../../contexts/LanguageContext';
import type { Product } from '../../data/mockProducts';
import type { PurchaseData } from '../../types/purchase';
import { formatPrice } from '../../utils/formatPrice';
import { getNumericPrice } from '../../utils/getNumericPrice';

import BuyProductModal from './BuyProductModal';
import PurchaseSuccess from './PurchaseSuccess';

interface ProductDetailHeroProps {
  product: Product;
}

type MarketplaceCategory = 'all' | Product['category'];

interface ProductDetailLocationState {
  category?: MarketplaceCategory;
  page?: number;
}

export default function ProductDetailHero({ product }: ProductDetailHeroProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  const content = t.products[product.translationKey];

  const productImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [purchaseData, setPurchaseData] = useState<PurchaseData | null>(null);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [inquiryReference, setInquiryReference] = useState('');

  const currentPrice = getNumericPrice(product.price);

  const originalPrice = product.originalPrice
    ? getNumericPrice(product.originalPrice)
    : currentPrice;

  const hasDiscount =
    Boolean(product.originalPrice) && originalPrice > currentPrice;

  const discountAmount = hasDiscount ? originalPrice - currentPrice : 0;

  const locationState = location.state as ProductDetailLocationState | null;

  const previousCategory = locationState?.category ?? 'all';
  const previousPage = locationState?.page ?? 1;

  const categoryLabels: Record<Product['category'], string> = {
    'water-vending': t.productDetailHero.waterVending,
    'home-filter': t.productDetailHero.homeFilter,
    'replacement-filter': t.productDetailHero.replacementFilter,
  };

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
    setIsBuyModalOpen(true);
  };

  const handleCloseBuyModal = () => {
    setIsBuyModalOpen(false);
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
    setInquiryReference('');
  };

  const handleContinueShopping = () => {
    handleCloseSuccess();
    setQuantity(1);
    handleBack();
  };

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

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-3xl border border-[#D9E8E5] bg-[#F4FBF9] p-6 sm:h-96 sm:p-8 md:h-[420px] lg:h-[480px] lg:p-10">
              {product.isNew && (
                <span className="absolute left-5 top-5 z-10 rounded-full bg-[#33A897] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  {t.productDetailHero.new}
                </span>
              )}

              <img
                src={productImages[selectedImage]}
                alt={`${content.name} - ${t.productDetailHero.productImageAlt} ${selectedImage + 1}`}
                className="h-full w-full object-contain transition duration-500 hover:scale-105"
              />
            </div>

            {productImages.length > 1 && (
              <div className="mt-4">
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {productImages.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setSelectedImage(index)}
                      aria-label={`${t.productDetailHero.viewImage} ${index + 1}`}
                      className={`flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F4FBF9] p-2 transition sm:h-24 sm:w-24 ${
                        selectedImage === index
                          ? 'border-2 border-[#33A897] ring-2 ring-[#DDF3EF]'
                          : 'border border-[#D9E8E5] hover:border-[#33A897]'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${content.name} ${t.productDetailHero.thumbnail} ${index + 1}`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>

                <p className="mt-2 text-center text-xs text-[#8A9A97]">
                  {selectedImage + 1} / {productImages.length}
                </p>
              </div>
            )}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#247D72]">
              {categoryLabels[product.category]}
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#183331] sm:text-4xl lg:text-5xl">
              {content.name}
            </h1>

            <p className="mt-5 text-sm leading-7 text-[#607572] sm:text-base lg:text-lg">
              {content.description}
            </p>

            <div className="mt-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-bold text-[#247D72] sm:text-4xl">
                  {product.price}
                </span>

                {hasDiscount && (
                  <>
                    <span className="text-lg text-[#8A9A97] line-through">
                      {product.originalPrice}
                    </span>

                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                      {formatPrice(discountAmount)} {t.buyProduct.off}
                    </span>
                  </>
                )}
              </div>

              {hasDiscount && (
                <p className="mt-2 text-sm text-[#607572]">
                  {t.productDetailHero.specialPromotionalPrice}
                </p>
              )}
            </div>

            <div className="mt-6 flex w-full items-end gap-3 md:mt-8">
              <div className="min-w-0 flex-1">
                <p className="mb-2 text-sm font-semibold text-[#183331]">
                  {t.productDetailHero.quantity}
                </p>

                <div className="inline-flex h-11 items-center overflow-hidden rounded-xl border border-[#D9E8E5] bg-white">
                  <button
                    type="button"
                    onClick={handleDecreaseQuantity}
                    disabled={quantity === 1}
                    aria-label={t.productDetailHero.decreaseQuantity}
                    className="flex h-11 w-10 items-center justify-center bg-[#F4FBF9] text-xl font-semibold text-[#247D72] transition hover:bg-[#DDF3EF] disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#33A897] sm:w-11"
                  >
                    −
                  </button>

                  <span
                    aria-live="polite"
                    className="flex h-11 min-w-10 items-center justify-center border-x border-[#D9E8E5] bg-white px-3 text-base font-semibold text-[#183331] sm:min-w-12 sm:px-4"
                  >
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={handleIncreaseQuantity}
                    aria-label={t.productDetailHero.increaseQuantity}
                    className="flex h-11 w-10 items-center justify-center bg-[#F4FBF9] text-xl font-semibold text-[#247D72] transition hover:bg-[#DDF3EF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#33A897] sm:w-11"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={handleOpenBuyModal}
                  className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-[#33A897] px-3 text-xs font-semibold text-white transition hover:bg-[#247D72] active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[#33A897] focus:ring-offset-2 sm:gap-2 sm:px-4 sm:text-sm md:h-12 md:px-5"
                >
                  <span className="truncate">{t.productDetailHero.buyNow}</span>

                  <ArrowRight size={18} className="shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isBuyModalOpen && (
        <BuyProductModal
          product={product}
          productName={content.name}
          initialQuantity={quantity}
          isOpen={isBuyModalOpen}
          onClose={handleCloseBuyModal}
          onContinue={handleContinuePurchase}
        />
      )}

      {purchaseData && (
        <PurchaseSuccess
          purchaseData={purchaseData}
          productName={content.name}
          inquiryReference={inquiryReference}
          isOpen={isSuccessOpen}
          onClose={handleCloseSuccess}
          onContinueShopping={handleContinueShopping}
        />
      )}
    </section>
  );
}
