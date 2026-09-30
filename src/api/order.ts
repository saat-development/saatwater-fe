import api from './axios';

export interface PlaceOrderRequest {
  project: 'WATER';
  productId: string;
  /** Selected Product Variant id (ProductVariant.id from the product detail response), not the product id. */
  productVariantId?: string;
  quantity: number;
  customerName: string;
  customerPhone: string;
  idempotencyKey: string;
}

export interface OrderInvoice {
  orderId: string;
  /** Human-readable sequential order number (e.g. 42), shown to the customer instead of orderId. */
  orderNumber?: number;
  customerName: string;
  customerPhone: string;
  items: Array<{
    productId: string;
    quantity: number;
    lineTotal: number;
  }>;
  total: number;
  currency: string;
}

/**
 * A same-origin fallback/proxy can answer an unmatched /orders path with
 * an unrelated 2xx document instead of a real invoice (e.g. axios.ts's
 * base-URL guard is bypassed, or a server-side rewrite still lets one
 * through). Validate the shape before treating the order as placed.
 */
function isOrderInvoice(data: unknown): data is OrderInvoice {
  if (!data || typeof data !== 'object') {
    return false;
  }

  const invoice = data as Partial<OrderInvoice>;

  return (
    typeof invoice.orderId === 'string' &&
    invoice.orderId.length > 0 &&
    (invoice.orderNumber === undefined ||
      (Number.isSafeInteger(invoice.orderNumber) && invoice.orderNumber > 0)) &&
    typeof invoice.total === 'number' &&
    typeof invoice.currency === 'string' &&
    invoice.currency.length > 0 &&
    Array.isArray(invoice.items)
  );
}

export async function postOrder(
  request: PlaceOrderRequest
): Promise<OrderInvoice> {
  const { data } = await api.post<OrderInvoice>('/orders', request);

  if (!isOrderInvoice(data)) {
    throw new Error('Order response did not contain a valid invoice.');
  }

  return data;
}
