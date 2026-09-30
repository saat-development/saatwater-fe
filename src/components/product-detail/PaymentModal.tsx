import { useState } from 'react';
import { CreditCard, Lock, TriangleAlert, X } from 'lucide-react';

import { useLanguage } from '../../contexts/LanguageContext';
import { formatPrice } from '../../utils/formatPrice';

interface PaymentModalProps {
  amount: number;
  currency: string;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

/**
 * Placeholder payment step shown between order placement and the success
 * screen. Payment isn't wired up to a real provider yet, so confirming
 * always succeeds without charging anything — see createMockOrderInvoice
 * in mockOrders.ts for the same placeholder approach on the order side.
 */
export default function PaymentModal({
  amount,
  currency,
  isOpen,
  onClose,
  onConfirm,
}: PaymentModalProps) {
  const { t } = useLanguage();
  const [isConfirming, setIsConfirming] = useState(false);

  if (!isOpen) {
    return null;
  }

  const handleConfirm = () => {
    if (isConfirming) {
      return;
    }

    setIsConfirming(true);
    onConfirm();
  };

  return (
    <div
      className="fixed inset-0 z-[65] flex items-center justify-center bg-[#183331]/55 p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#33A897] text-white">
              <CreditCard size={20} />
            </div>

            <div>
              <h2
                id="payment-modal-title"
                className="text-lg font-bold text-[#183331]"
              >
                {t.payment.title}
              </h2>

              <p className="mt-0.5 text-sm text-[#607572]">
                {t.payment.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isConfirming}
            aria-label={t.common.close}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#8A9A97] transition hover:bg-[#F4FBF9] hover:text-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897]/40 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 flex gap-3 rounded-xl border border-[#F5D98B] bg-[#FDF6E3] px-4 py-3.5">
          <TriangleAlert size={18} className="mt-0.5 shrink-0 text-[#B7791F]" />

          <p className="text-sm leading-5 text-[#8A5A00]">
            {t.payment.placeholderNotice}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl border border-[#D9E8E5] px-4 py-4">
          <span className="text-sm font-medium text-[#607572]">
            {t.payment.amountDue}
          </span>

          <span className="text-xl font-bold text-[#247D72]">
            {formatPrice(amount, currency)}
          </span>
        </div>

        <button
          type="button"
          onClick={handleConfirm}
          disabled={isConfirming}
          className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#33A897] text-sm font-semibold text-white transition hover:bg-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Lock size={16} />
          {isConfirming ? t.payment.processing : t.payment.confirmPayment}
        </button>
      </div>
    </div>
  );
}
