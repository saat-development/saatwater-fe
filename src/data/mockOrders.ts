import type { OrderInvoice, PlaceOrderRequest } from '@/api/order';

import { mockProducts } from './mockProducts';
import { getNumericPrice } from '@/utils/getNumericPrice';

/**
 * Local, demo-only order invoice generator — used by order.service.ts only
 * when VITE_USE_SAATMENU=false, so the same Buy/Checkout UI can still show
 * a completed purchase with no backend available.
 *
 * Only prices products found in mockProducts.ts — VITE_USE_SAATMENU is
 * meant to be used together with a catalog also serving mock products. A
 * product with no matching mock entry (e.g. a real SaatMenu product id)
 * throws instead of fabricating a $0/USD invoice.
 */
let mockOrderSequence = 0;

function nextMockOrderId(): string {
  return `MOCK-ORDER-${Date.now()}-${mockOrderSequence}`;
}

function findMockUnitPrice(productId: string): number {
  const mockProduct = mockProducts.find((product) => product.id === productId);

  if (!mockProduct) {
    throw new Error(
      'This product is not available in demo mode (VITE_USE_SAATMENU=false).'
    );
  }

  return getNumericPrice(mockProduct.price);
}

export function createMockOrderInvoice(
  request: PlaceOrderRequest
): OrderInvoice & { isMockFallback: true } {
  const unitPrice = findMockUnitPrice(request.productId);
  const lineTotal = unitPrice * request.quantity;

  mockOrderSequence += 1;

  return {
    orderId: nextMockOrderId(),
    orderNumber: mockOrderSequence,
    customerName: request.customerName,
    customerPhone: request.customerPhone,
    items: [
      {
        productId: request.productId,
        quantity: request.quantity,
        lineTotal,
      },
    ],
    total: lineTotal,
    currency: 'USD',
    isMockFallback: true,
  };
}
