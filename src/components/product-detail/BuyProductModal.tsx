import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

import type { Product } from '../../data/mockProducts';
import { useLanguage } from '../../contexts/LanguageContext';
import type { PurchaseData } from '../../types/purchase';
import { formatPrice } from '../../utils/formatPrice';
import { getNumericPrice } from '../../utils/getNumericPrice';
import {
  isValidCambodianPhone,
  normalizePhone,
} from '../../utils/phoneValidation';

interface BuyProductModalProps {
  product: Product;
  productName: string;
  initialQuantity: number;
  isOpen: boolean;
  onClose: () => void;
  onContinue: (data: PurchaseData) => void;
}

export default function BuyProductModal({
  product,
  productName,
  initialQuantity,
  isOpen,
  onClose,
  onContinue,
}: BuyProductModalProps) {
  const { t } = useLanguage();

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState(Math.max(1, initialQuantity));
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');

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

      previousActiveElementRef.current?.focus();
      previousActiveElementRef.current = null;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (!event.key || event.key !== 'Tab' || !modalRef.current) {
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
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const currentPrice = getNumericPrice(product.price);

  const originalPrice = product.originalPrice
    ? getNumericPrice(product.originalPrice)
    : currentPrice;

  const hasDiscount =
    Boolean(product.originalPrice) && originalPrice > currentPrice;

  const discountPerItem = hasDiscount ? originalPrice - currentPrice : 0;

  const subtotal = originalPrice * quantity;
  const discount = discountPerItem * quantity;
  const total = subtotal - discount;

  const handleDecreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const handleIncreaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);

    if (nameError) {
      setNameError('');
    }
  };

  const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(event.target.value);

    if (phoneError) {
      setPhoneError('');
    }
  };

  const validateForm = () => {
    let isValid = true;

    setNameError('');
    setPhoneError('');

    if (!name.trim()) {
      setNameError(t.buyProduct.nameRequired);
      isValid = false;
    }

    if (!phone.trim()) {
      setPhoneError(t.buyProduct.phoneRequired);
      isValid = false;
    } else if (!isValidCambodianPhone(phone)) {
      setPhoneError('Please enter a valid Cambodian phone number.');
      isValid = false;
    }

    return isValid;
  };

  const handleConfirm = () => {
    if (!validateForm()) {
      return;
    }

    onContinue({
      product,
      quantity,
      name: name.trim(),
      phone: normalizePhone(phone),
      subtotal,
      discount,
      total,
      isPreview: true,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#183331]/55 p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="buy-product-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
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
            onClick={onClose}
            aria-label={t.common.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#607572] transition hover:bg-[#DDF3EF] hover:text-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897]/40 focus:ring-offset-2"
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

                <div className="mt-4">
                  {hasDiscount && (
                    <span className="inline-flex rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600">
                      {t.buyProduct.discount}
                    </span>
                  )}

                  <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
                      <div>
                        <p className="text-2xl font-bold text-[#247D72] sm:text-3xl">
                          {formatPrice(currentPrice)}
                        </p>

                        <p className="mt-1 text-xs text-[#8A9A97]">
                          {t.buyProduct.currentPrice}
                        </p>
                      </div>

                      {hasDiscount && (
                        <div>
                          <p className="text-base text-[#8A9A97] line-through sm:text-lg">
                            {formatPrice(originalPrice)}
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
                            disabled={quantity === 1}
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
                            aria-label={`${t.buyProduct.quantity} +`}
                            className="flex h-11 w-10 items-center justify-center bg-[#F4FBF9] text-lg font-semibold text-[#247D72] transition hover:bg-[#DDF3EF] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#33A897]"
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
                      aria-invalid={Boolean(nameError)}
                      aria-describedby={
                        nameError ? 'customer-name-error' : undefined
                      }
                      className={`h-11 w-full rounded-xl border bg-white px-4 text-sm text-[#183331] outline-none transition placeholder:text-[#8A9A97] focus:ring-2 ${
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
                      aria-invalid={Boolean(phoneError)}
                      aria-describedby={
                        phoneError ? 'customer-phone-error' : undefined
                      }
                      className={`h-11 w-full rounded-xl border bg-white px-4 text-sm text-[#183331] outline-none transition placeholder:text-[#8A9A97] focus:ring-2 ${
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
                  {formatPrice(subtotal)}
                </span>
              </div>

              {hasDiscount && (
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-[#607572]">
                    {t.buyProduct.discount}
                  </span>

                  <span className="font-medium text-red-600">
                    -{formatPrice(discount)}
                  </span>
                </div>
              )}

              <div className="border-t border-[#D9E8E5] pt-3" />

              <div className="flex items-center justify-between gap-4">
                <span className="text-base font-bold text-[#183331]">
                  {t.buyProduct.total}
                </span>

                <span className="text-xl font-bold text-[#247D72] sm:text-2xl">
                  {formatPrice(total)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-[#D9E8E5] bg-white px-4 py-4 sm:flex-row sm:justify-end sm:px-6 sm:py-5 lg:px-8">
          <button
            type="button"
            onClick={onClose}
            className="h-11 w-full rounded-xl border border-[#D9E8E5] px-6 text-sm font-semibold text-[#405A56] transition hover:bg-[#F4FBF9] hover:border-[#33A897] hover:text-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897]/40 focus:ring-offset-2 sm:w-auto"
          >
            {t.buyProduct.cancel}
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            className="h-11 w-full rounded-xl bg-[#33A897] px-7 text-sm font-semibold text-white transition hover:bg-[#247D72] focus:outline-none focus:ring-2 focus:ring-[#33A897] focus:ring-offset-2 sm:w-auto"
          >
            {t.buyProduct.confirm}
          </button>
        </div>
      </div>
    </div>
  );
}
