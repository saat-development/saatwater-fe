import axios from 'axios';

import { postOrder, type OrderInvoice } from '@/api/order';
import { createMockOrderInvoice } from '@/data/mockOrders';

export interface PlaceProductOrderInput {
  productId: string;
  /** Selected Product Variant id, not the product id. */
  productVariantId?: string;
  quantity: number;
  customerName: string;
  customerPhone: string;
  idempotencyKey: string;
  /** True when the product being ordered is a local mock fallback (see product.service.ts's isMockFallback), so no real backend order exists to place. */
  isMockProduct?: boolean;
}

export async function placeProductOrder(
  input: PlaceProductOrderInput
): Promise<OrderInvoice> {
  if (input.isMockProduct) {
    return createMockOrderInvoice({ project: 'WATER', ...input });
  }

  try {
    return await postOrder({ project: 'WATER', ...input });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message;

      if (Array.isArray(message)) {
        throw new Error(message.join('. '));
      }

      if (typeof message === 'string') {
        throw new Error(message);
      }
    }

    throw new Error('Unable to place your order. Please try again.');
  }
}
