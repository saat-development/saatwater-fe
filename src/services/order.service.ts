import axios from 'axios';

import { postOrder, type OrderInvoice } from '@/api/order';

export interface PlaceProductOrderInput {
  productId: string;
  /** Selected Product Variant id, not the product id. */
  productVariantId?: string;
  quantity: number;
  customerName: string;
  customerPhone: string;
  idempotencyKey: string;
}

export async function placeProductOrder(
  input: PlaceProductOrderInput
): Promise<OrderInvoice> {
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
