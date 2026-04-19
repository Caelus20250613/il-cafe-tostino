import { CartItem } from '@/types';

export interface OrderData {
  name: string;
  email: string;
  phone: string;
  address: string;
  cart: CartItem[];
  totalAmount: number;
  paymentMethod: 'bank_transfer' | 'cod';
}

export const sendOrderEmail = async (data: OrderData): Promise<boolean> => {
  try {
    const res = await fetch('/api/send-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      console.error('[sendOrderEmail] API returned error:', res.status);
      return false;
    }

    return true;
  } catch (error) {
    console.error('[sendOrderEmail] Fetch failed:', error);
    return false;
  }
};
