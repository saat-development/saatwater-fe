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
    isPreview,
  } = purchaseData;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#183331]/55 p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="purchase-success-title"
    >
      <div className="flex max-h-[95vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#D9E8E5] bg-white shadow-2xl">
        <div className="shrink-0 border-b border-[#D9E8E5] px-5 py-5 sm:px-8 sm:py-6 lg:px-10">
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
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DDF3EF] text-[#33A897] sm:h-16 sm:w-16">
              <Check size={30} strokeWidth={2.5} className="sm:h-9 sm:w-9" />
            </div>

            <h2
              id="purchase-success-title"
              className="mt-4 text-xl font-bold text-[#183331] sm:text-2xl"
            >
              {isPreview
                ? t.purchaseSuccess.previewTitle
                : t.purchaseSuccess.title}
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-[#607572] sm:text-base">
              {isPreview
                ? t.purchaseSuccess.previewDescription
                : t.purchaseSuccess.description}
            </p>
          </div>
        </div>

        <div className="overflow-y-auto">
          <div className="px-5 py-5 sm:px-8 sm:py-7 lg:px-10">
            {!isPreview && (
              <div className="flex items-center justify-between gap-4 rounded-xl bg-[#F4FBF9] px-4 py-3.5 sm:px-5">
                <span className="text-sm font-medium text-[#607572]">
                  {t.purchaseSuccess.referenceId}
                </span>

                <span className="break-all text-right text-sm font-bold text-[#247D72]">
                  {inquiryReference}
                </span>
              </div>
            )}

            <div className={isPreview ? '' : 'mt-6'}>
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#247D72]">
                {t.purchaseSuccess.product}
              </h3>

              <div className="mt-4 flex gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F4FBF9] p-2 sm:h-20 sm:w-20 sm:p-2.5">
                  <img
                    src={product.image}
                    alt={productName}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-bold leading-5 text-[#183331] sm:text-base">
                    {productName}
                  </h4>

                  <p className="mt-1 text-sm text-[#607572]">
                    {t.purchaseSuccess.quantity}: {quantity}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#247D72]">
                {t.purchaseSuccess.customerInformation}
              </h3>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-[#8A9A97]">
                    {t.purchaseSuccess.name}
                  </p>

                  <p className="mt-1 break-words text-sm font-semibold text-[#183331]">
                    {name}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#8A9A97]">
                    {t.purchaseSuccess.phoneNumber}
                  </p>

                  <p className="mt-1 break-words text-sm font-semibold text-[#183331]">
                    {phone}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#247D72]">
                {t.purchaseSuccess.orderSummary}
              </h3>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-[#607572]">
                    {t.purchaseSuccess.subtotal}
                  </span>

                  <span className="font-medium text-[#183331]">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                {discount > 0 && (
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-[#607572]">
                      {t.purchaseSuccess.discount}
                    </span>

                    <span className="font-medium text-red-600">
                      -{formatPrice(discount)}
                    </span>
                  </div>
                )}

                <div className="border-t border-[#D9E8E5] pt-4">
                  <div className="flex items-end justify-between gap-4">
                    <span className="text-base font-bold text-[#183331]">
                      {t.purchaseSuccess.total}
                    </span>

                    <span className="text-xl font-bold text-[#247D72] sm:text-2xl">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`mt-7 rounded-xl px-4 py-4 sm:px-5 ${
                isPreview ? 'bg-amber-50' : 'bg-green-50'
              }`}
            >
              <div className="flex gap-3">
                <Check
                  size={20}
                  className={`mt-0.5 shrink-0 ${
                    isPreview ? 'text-amber-600' : 'text-green-600'
                  }`}
                />

                <div className="min-w-0">
                  <p
                    className={`text-sm font-semibold ${
                      isPreview ? 'text-amber-800' : 'text-green-800'
                    }`}
                  >
                    {isPreview
                      ? t.purchaseSuccess.previewOnly
                      : t.purchaseSuccess.inquiryReceived}
                  </p>

                  <p
                    className={`mt-1 text-xs leading-5 sm:text-sm ${
                      isPreview ? 'text-amber-700' : 'text-green-700'
                    }`}
                  >
                    {isPreview
                      ? t.purchaseSuccess.previewNotice
                      : t.purchaseSuccess.confirmationMessage}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="shrink-0 border-t border-[#D9E8E5] bg-white px-5 py-4 sm:px-8 sm:py-5 lg:px-10">
          <button
            type="button"
            onClick={onContinueShopping}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#33A897] px-6 text-sm font-semibold text-white transition hover:bg-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897] focus:ring-offset-2 sm:mx-auto sm:max-w-xs"
          >
            <ShoppingBag size={18} />
            {t.purchaseSuccess.continueShopping}
          </button>
        </div>
      </div>
    </div>
  );
}
