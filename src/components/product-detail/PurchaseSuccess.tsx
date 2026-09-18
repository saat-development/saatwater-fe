import { Check, ShoppingBag, X } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import type { PurchaseData } from '../../types/purchase';
import { formatPrice } from '../../utils/formatPrice';

interface PurchaseSuccessProps {
  purchaseData: PurchaseData;
  productName: string;
  inquiryReference: string;
  isOpen: boolean;
  onClose: () => void;
  onContinueShopping: () => void;
}

export default function PurchaseSuccess({
  purchaseData,
  productName,
  inquiryReference,
  isOpen,
  onClose,
  onContinueShopping,
}: PurchaseSuccessProps) {
  const { t } = useLanguage();

  if (!isOpen) {
    return null;
  }

  const {
    product,
    quantity,
    name,
    phone,
    subtotal,
    discount,
    total,
    currency,
    isPreview,
  } = purchaseData;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#183331]/55 p-3 md:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="purchase-success-title"
    >
      <div className="flex max-h-[95vh] w-full max-w-2xl flex-col overflow-hidden rounded-[1.6rem] bg-white shadow-2xl">
        <div className="shrink-0 px-5 py-5 md:px-8 md:py-6 lg:px-10">
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label={t.common.close}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#607572] transition hover:bg-[#DDF3EF] hover:text-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897]/40 focus:ring-offset-2"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DDF3EF] text-[#33A897] md:h-16 md:w-16">
              <Check size={26} strokeWidth={2.5} className="md:h-7 md:w-7" />
            </div>

            <h2
              id="purchase-success-title"
              className="mt-5 text-xl font-bold text-[#183331] md:text-2xl lg:text-3xl"
            >
              {isPreview
                ? t.purchaseSuccess.previewTitle
                : t.purchaseSuccess.title}
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-[#607572] md:text-base">
              {isPreview
                ? t.purchaseSuccess.previewDescription
                : t.purchaseSuccess.description}
            </p>
          </div>
        </div>

        <div className="overflow-y-auto">
          <div className="px-5 pb-5 md:px-8 md:pb-7 lg:px-10">
            {!isPreview && (
              <div className="mb-6 flex items-center justify-between gap-4 rounded-xl bg-[#F4FBF9] px-4 py-3.5 md:px-5">
                <span className="text-sm font-medium text-[#607572]">
                  {t.purchaseSuccess.referenceId}
                </span>

                <span className="break-all text-right text-sm font-bold text-[#247D72]">
                  {inquiryReference}
                </span>
              </div>
            )}

            <div className={isPreview ? '' : 'mt-0'}>
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#247D72]">
                {t.purchaseSuccess.product}
              </h3>

              <div className="mt-4 flex gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#D9E8E5] bg-[#F4FBF9] p-2 md:h-24 md:w-24">
                  <img
                    src={product.image}
                    alt={productName}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1 pt-1">
                  <h4 className="text-lg font-bold leading-6 text-[#183331] md:text-xl">
                    {productName}
                  </h4>

                  <p className="mt-2 text-sm text-[#607572] md:text-base">
                    {t.purchaseSuccess.quantity}: {quantity}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#247D72]">
                {t.purchaseSuccess.customerInformation}
              </h3>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-[#8A9A97]">
                    {t.purchaseSuccess.name}
                  </p>

                  <p className="mt-1 break-words text-base font-semibold text-[#183331]">
                    {name}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#8A9A97]">
                    {t.purchaseSuccess.phoneNumber}
                  </p>

                  <p className="mt-1 break-words text-base font-semibold text-[#183331]">
                    {phone}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#247D72]">
                {t.purchaseSuccess.orderSummary}
              </h3>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between gap-4 text-sm md:text-base">
                  <span className="text-[#607572]">
                    {t.purchaseSuccess.subtotal}
                  </span>

                  <span className="font-medium text-[#183331]">
                    {formatPrice(subtotal, currency)}
                  </span>
                </div>

                {discount > 0 && (
                  <div className="flex items-center justify-between gap-4 text-sm md:text-base">
                    <span className="text-[#607572]">
                      {t.purchaseSuccess.discount}
                    </span>

                    <span className="font-medium text-[#E5484D]">
                      -{formatPrice(discount, currency)}
                    </span>
                  </div>
                )}

                <div className="border-t border-[#D9E8E5] pt-4">
                  <div className="flex items-end justify-between gap-4">
                    <span className="text-lg font-bold text-[#183331] md:text-xl">
                      {t.purchaseSuccess.total}
                    </span>

                    <span className="text-2xl font-bold text-[#247D72] md:text-3xl">
                      {formatPrice(total, currency)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {!isPreview && (
              <div className="mt-7 rounded-xl bg-green-50 px-4 py-4 md:px-5">
                <div className="flex gap-3">
                  <Check size={20} className="mt-0.5 shrink-0 text-green-600" />

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-green-800">
                      {t.purchaseSuccess.inquiryReceived}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-green-700 md:text-sm">
                      {t.purchaseSuccess.confirmationMessage}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {!isPreview && (
          <div className="shrink-0 border-t border-[#D9E8E5] bg-white px-5 py-4 md:px-8 md:py-5 lg:px-10">
            <button
              type="button"
              onClick={onContinueShopping}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#33A897] px-6 text-sm font-semibold text-white transition hover:bg-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897] focus:ring-offset-2 md:mx-auto md:max-w-xs"
            >
              <ShoppingBag size={18} />
              {t.purchaseSuccess.continueShopping}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
