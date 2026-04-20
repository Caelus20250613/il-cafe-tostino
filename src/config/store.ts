// ─────────────────────────────────────────────
//  店舗設定ファイル
//  銀行口座・送料・代引き手数料はここで一元管理
// ─────────────────────────────────────────────

// ── ゆうパック送料テーブル（全国平均目安・四国発）────────────
// 重さで自動算出。maxWeightG 以下のとき fee を適用。
export const YUPACK_RATES = [
  { maxWeightG: 2000,  fee: 1100, label: '60サイズ（〜2kg）'  },
  { maxWeightG: 5000,  fee: 1300, label: '80サイズ（〜5kg）'  },
  { maxWeightG: 10000, fee: 1600, label: '100サイズ（〜10kg）' },
  { maxWeightG: 15000, fee: 1900, label: '120サイズ（〜15kg）' },
  { maxWeightG: 20000, fee: 2200, label: '140サイズ（〜20kg）' },
  { maxWeightG: 25000, fee: 2500, label: '160サイズ（〜25kg）' },
] as const;

// ── 代金引換手数料テーブル（日本郵便基準）────────────────────
// 合計金額で自動算出。maxAmount 以下のとき fee を適用。
export const COD_RATES = [
  { maxAmount: 30000,  fee: 330  },
  { maxAmount: 100000, fee: 660  },
  { maxAmount: 300000, fee: 1100 },
] as const;

export const STORE_CONFIG = {
  // ── 梱包重量オーバーヘッド ────────────────────────────────
  packaging: {
    overheadPerItemG: 100, // 1袋あたりの梱包材・袋の重量(g)の目安
  },

  // ── 振込先銀行口座 ─────────────────────────
  bank: {
    bankName:            '徳島信用金庫',
    branchName:          '昭和町支店',
    accountType:         '普通',
    accountNumber:       '0322763',
    accountHolder:       'トスティーノ　ミタニ　ミツコ',
    transferDeadlineDays: 7, // 注文から何日以内に振込が必要か
  },

  // ── 店舗情報 ───────────────────────────────
  store: {
    name:         'イルカフェ・トスティーノ',
    email:        'tosu0015022@gmail.com',
    phone:        '088-625-0015',
    postalCode:   '770-0944',
    address:      '徳島県徳島市南昭和町1丁目23 三谷第一ビル1F',
    hours:        '10:00〜17:00（月〜土）',
    closedDays:   '日祝定休',
    shippingDays: '3〜5営業日以内',
  },
} as const;
