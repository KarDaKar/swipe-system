export type PurchaseType =
  | 'cardPayment'
  | 'coinPayment'
  | 'subscriptionPurchase';

export interface ICreditCard {
  id: number;
  lastDigits: number;
  type: string;
}

export interface IPurchase {
  id: number;
  type: PurchaseType;
  date: number;
  amount: number;
}
