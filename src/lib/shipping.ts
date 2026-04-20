import { YUPACK_RATES, COD_RATES } from '@/config/store';

/**
 * カート内の総重量(g)からゆうパック送料を算出する。
 * 25kg超は最大料金を適用。
 */
export function calcShippingFee(totalWeightG: number): number {
  const rate = YUPACK_RATES.find(r => totalWeightG <= r.maxWeightG);
  return rate ? rate.fee : 2500;
}

/**
 * 合計金額から代金引換手数料を算出する（日本郵便基準）。
 * 30万円超は最大料金を適用。
 */
export function calcCodFee(totalAmount: number): number {
  const rate = COD_RATES.find(r => totalAmount <= r.maxAmount);
  return rate ? rate.fee : 1100;
}
