import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

import type { Product } from '@/types/product';
import { useLanguage } from '../../contexts/LanguageContext';
import type { PurchaseData } from '../../types/purchase';
import { formatPrice } from '../../utils/formatPrice';
import { getProductPricing } from '../../utils/getNumericPrice';
import { pickDefaultVariant } from '../../utils/productVariant';

import {
  isValidCambodianPhone,
  normalizePhone,
} from '../../utils/phoneValidation';

interface BuyProductModalProps {
  product: Product;
  productName: string;
  initialQuantity: number;
  /** Pre-selected variant id, carried over from the picker on the product detail page. Defaults to pickDefaultVariant when omitted. */
  initialVariantId?: string;
  isOpen: boolean;
  /**
   * Generated and owned by the parent, not this modal, and kept stable
   * across a close/reopen of the same purchase attempt: this modal
   * unmounts on close, so a ref here would lose the key, and a retry
   * after a timed-out order would then create a duplicate instead of
   * the backend recognizing it as a replay (see OrderRequestDto.idempotencyKey
   * on the backend). The parent only rotates it once the order is confirmed.
   */
  idempotencyKey: string;
  onClose: () => void;
  onContinue: (data: PurchaseData, idempotencyKey: string) => Promise<void>;
}

export default function BuyProductModal({
  product,
  productName,
  initialQuantity,
  initialVariantId,
  isOpen,
  idempotencyKey,
  onClose,
  onContinue,
}: BuyProductModalProps) {
  const { t } = useLanguage();

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);
  const isSubmittingRef = useRef(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState(() => Math.max(1, initialQuantity));
  const selectedVariantId =
    initialVariantId ?? pickDefaultVariant(product.variants)?.id;
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [variantError, setVariantError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = useCallback(() => {
    if (isSubmittingRef.current) {
      return;
    }

    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previousActiveElementRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);

      if (!isSubmitting) {
        previousActiveElementRef.current?.focus();
        previousActiveElementRef.current = null;
      }
    };
  }, [isOpen, isSubmitting]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key !== 'Tab' || !modalRef.current) {
        return;
      }

      const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
        [
          'a[href]',
          'button:not([disabled])',
          'input:not([disabled])',
          'select:not([disabled])',
          'textarea:not([disabled])',
          '[tabindex]:not([tabindex="-1"])',
        ].join(',')
      );

      const focusableElementsArray = Array.from(focusableElements).filter(
        (element) =>
          !element.hasAttribute('disabled') &&
          element.getAttribute('aria-hidden') !== 'true'
      );

      if (focusableElementsArray.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElementsArray[0];
      const lastElement =
        focusableElementsArray[focusableElementsArray.length - 1];

      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        }
        return;
      }

      if (activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleClose, isOpen, isSubmitting]);

  if (!isOpen) {
    return null;
  }

  const variants = product.variants;
  const hasVariants = Boolean(variants && variants.length > 0);
  const selectedVariant = variants?.find(
    (variant) => variant.id === selectedVariantId
  );

  const productPricing = getProductPricing(product);

  // A selected Product Variant carries its own price; the backend doesn't
  // return discount data at the variant level, so discount display only
  // applies when the product has no variants (mock/legacy pricing).
  const currentPrice = selectedVariant
    ? selectedVariant.price
    : productPricing.currentPrice;
  const originalPrice = selectedVariant
    ? undefined
    : productPricing.originalPrice;
  const discountAmount = selectedVariant ? 0 : productPricing.discountAmount;
  const discountLabel = selectedVariant ? '' : productPricing.discountLabel;
  const hasDiscount = selectedVariant ? false : productPricing.hasDiscount;

  const discountPerItem = discountAmount ?? 0;

  const subtotalPerItem =
    hasDiscount && originalPrice
      ? originalPrice
      : currentPrice + discountPerItem;
  const subtotal = subtotalPerItem * quantity;
  const discount = discountPerItem * quantity;
  const total = subtotal - discount;

  const handleDecreaseQuantity = () => {
    if (isSubmitting) {
      return;
    }

    setQuantity((current) => Math.max(1, current - 1));
  };

  const handleIncreaseQuantity = () => {
    if (isSubmitting) {
      return;
    }

    setQuantity((current) => current + 1);
  };

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (isSubmitting) {
      return;
    }

    setName(event.target.value);

    if (nameError) {
      setNameError('');
    }
  };

  const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (isSubmitting) {
      return;
    }

    setPhone(event.target.value);

    if (phoneError) {
      setPhoneError('');
    }
  };

  const validateForm = () => {
    let isValid = true;

    setNameError('');
    setPhoneError('');
    setVariantError('');

    if (!name.trim()) {
      setNameError(t.buyProduct.nameRequired);
      isValid = false;
    }

    if (!phone.trim()) {
      setPhoneError(t.buyProduct.phoneRequired);
      isValid = false;
    } else if (!isValidCambodianPhone(phone)) {
      setPhoneError(t.buyProduct.invalidPhone);
      isValid = false;
    }

    if (
      hasVariants &&
      (!selectedVariant || selectedVariant.isActive === false)
    ) {
      setVariantError(t.buyProduct.unavailableOption);
      isValid = false;
    }

    return isValid;
  };

  const handleConfirm = async () => {
    if (isSubmittingRef.current) {
      return;
    }

    if (!validateForm()) {
      return;
    }

    setSubmitError('');
    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      await onContinue(
        {
          product,
          variant: selectedVariant,
          quantity,
          name: name.trim(),
          phone: normalizePhone(phone),
          subtotal,
          discount,
          total,
          currency: product.currency,
          isPreview: false,
        },
        idempotencyKey
      );
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : t.buyProduct.orderError
      );
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#183331]/55 p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="buy-product-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        ref={modalRef}
        className="flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#D9E8E5] px-4 py-3.5 sm:px-6 sm:py-5">
          <h2
            id="buy-product-title"
            className="text-lg font-bold text-[#183331] sm:text-xl"
          >
            {t.buyProduct.title}
          </h2>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            aria-label={t.common.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#607572] transition hover:bg-[#DDF3EF] hover:text-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897]/40 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto">
          <div className="px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="min-w-0">
                <h3 className="text-sm font-bold uppercase tracking-wide text-[#247D72]">
                  {t.buyProduct.product}
                </h3>

                <div className="mt-4 flex h-52 items-center justify-center overflow-hidden rounded-2xl border border-[#D9E8E5] bg-[#F4FBF9] p-5 sm:h-64 sm:p-6">
                  <img
                    src={product.image}
                    alt={productName}
                    className="h-full w-full object-contain"
                  />
                </div>

                <h4 className="mt-5 text-lg font-bold leading-6 text-[#183331]">
                  {productName}
                </h4>

                {variantError && (
                  <p role="alert" className="mt-2 text-xs text-red-500">
                    {variantError}
                  </p>
                )}

                <div className="mt-4">
                  <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-2xl font-bold text-[#247D72] sm:text-3xl">
                            {formatPrice(currentPrice, product.currency)}
                          </p>

                          {hasDiscount && discountLabel && (
                            <span className="inline-flex items-center rounded-md bg-[#FFF1F1] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#D92D20]">
                              {discountLabel}
                            </span>
                          )}
                        </div>

                        <p className="mt-1 text-xs text-[#8A9A97]">
                          {t.buyProduct.currentPrice}
                        </p>
                      </div>

                      {hasDiscount && originalPrice && (
                        <div>
                          <p className="text-base text-[#8A9A97] line-through sm:text-lg">
                            {formatPrice(originalPrice, product.currency)}
                          </p>

                          <p className="mt-1 text-xs text-[#8A9A97]">
                            {t.buyProduct.originalPrice}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="shrink-0">
                      <p className="mb-2 text-sm font-semibold text-[#183331] sm:text-right">
                        {t.buyProduct.quantity}
                      </p>

                      <div className="flex justify-start sm:justify-end">
                        <div className="inline-flex h-11 items-center overflow-hidden rounded-xl border border-[#D9E8E5] bg-white">
                          <button
                            type="button"
                            onClick={handleDecreaseQuantity}
                            disabled={quantity === 1 || isSubmitting}
                            aria-label={`${t.buyProduct.quantity} -`}
                            className="flex h-11 w-10 items-center justify-center bg-[#F4FBF9] text-lg font-semibold text-[#247D72] transition hover:bg-[#DDF3EF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#33A897] disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            −
                          </button>

                          <span
                            aria-live="polite"
                            className="flex h-11 min-w-11 items-center justify-center border-x border-[#D9E8E5] bg-white px-3 text-base font-semibold text-[#183331]"
                          >
                            {quantity}
                          </span>

                          <button
                            type="button"
                            onClick={handleIncreaseQuantity}
                            disabled={isSubmitting}
                            aria-label={`${t.buyProduct.quantity} +`}
                            className="flex h-11 w-10 items-center justify-center bg-[#F4FBF9] text-lg font-semibold text-[#247D72] transition hover:bg-[#DDF3EF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#33A897] disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-bold uppercase tracking-wide text-[#247D72]">
                  {t.buyProduct.customerInformation}
                </h3>

                <div className="mt-5 space-y-5">
                  {submitError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                    >
                      {submitError}
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor="customer-name"
                      className="mb-2 block text-sm font-semibold text-[#405A56]"
                    >
                      {t.buyProduct.name}{' '}
                      <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="customer-name"
                      type="text"
                      value={name}
                      onChange={handleNameChange}
                      placeholder={t.buyProduct.enterName}
                      autoComplete="name"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(nameError)}
                      aria-describedby={
                        nameError ? 'customer-name-error' : undefined
                      }
                      className={`h-11 w-full rounded-xl border bg-white px-4 text-sm text-[#183331] outline-none transition placeholder:text-[#8A9A97] focus:ring-2 disabled:cursor-not-allowed disabled:bg-gray-50 ${
                        nameError
                          ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
                          : 'border-[#D9E8E5] focus:border-[#33A897] focus:ring-[#DDF3EF]'
                      }`}
                    />

                    {nameError && (
                      <p
                        id="customer-name-error"
                        className="mt-1.5 text-xs text-red-500"
                      >
                        {nameError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="customer-phone"
                      className="mb-2 block text-sm font-semibold text-[#405A56]"
                    >
                      {t.buyProduct.phoneNumber}{' '}
                      <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="customer-phone"
                      type="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={handlePhoneChange}
                      placeholder={t.buyProduct.enterPhone}
                      autoComplete="tel"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(phoneError)}
                      aria-describedby={
                        phoneError ? 'customer-phone-error' : undefined
                      }
                      className={`h-11 w-full rounded-xl border bg-white px-4 text-sm text-[#183331] outline-none transition placeholder:text-[#8A9A97] focus:ring-2 disabled:cursor-not-allowed disabled:bg-gray-50 ${
                        phoneError
                          ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
                          : 'border-[#D9E8E5] focus:border-[#33A897] focus:ring-[#DDF3EF]'
                      }`}
                    />

                    {phoneError && (
                      <p
                        id="customer-phone-error"
                        className="mt-1.5 text-xs text-red-500"
                      >
                        {phoneError}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[#D9E8E5] bg-[#F4FBF9] px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#247D72]">
              {t.buyProduct.orderSummary}
            </h3>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-[#607572]">{t.buyProduct.subtotal}</span>

                <span className="font-medium text-[#183331]">
                  {formatPrice(subtotal, product.currency)}
                </span>
              </div>

              {hasDiscount && (
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-[#607572]">Discount</span>

                  <span className="font-medium text-red-500">
                    -{formatPrice(discount, product.currency)}
                  </span>
                </div>
              )}

              <div className="border-t border-[#D9E8E5] pt-3" />

              <div className="flex items-center justify-between gap-4">
                <span className="text-base font-bold text-[#183331]">
                  {t.buyProduct.total}
                </span>

                <span className="text-xl font-bold text-[#247D72] sm:text-2xl">
                  {formatPrice(total, product.currency)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-[#D9E8E5] bg-white px-4 py-4 sm:flex-row sm:justify-end sm:px-6 sm:py-5 lg:px-8">
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            className="h-11 w-full rounded-xl border border-[#D9E8E5] px-6 text-sm font-semibold text-[#405A56] transition hover:border-[#33A897] hover:bg-[#F4FBF9] hover:text-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897]/40 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {t.buyProduct.cancel}
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={isSubmitting}
            className="h-11 w-full rounded-xl bg-[#33A897] px-7 text-sm font-semibold text-white transition hover:bg-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isSubmitting ? t.buyProduct.placingOrder : t.buyProduct.confirm}
          </button>
        </div>
      </div>
    </div>
  );
}
