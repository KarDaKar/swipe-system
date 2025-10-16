import { Nullable } from '@/shared/types/global';

export type ShopCategory = 'subscriptions' | 'services';

export enum ServiceAccess {
  ALLOWED,
  DISABLED,
  LIMIT_EXCEEDED,
  LOWEST_RATING,
  LOW_RATING,
  SUBSCRIPTION_NEEDED,
  PHOTO_NEEDED,
  VERIFICATION_NEEDED,
}

export interface ISubscription {
  id: number;
  name: string;
  price: number;
  debtUntil?: Nullable<number>;
  subscriptionEnd: number;
  isTopSeller: boolean;
  isPurchased?: boolean;
}

export type ServiceType =
  | 'publish'
  | 'priority'
  | 'advertisement'
  | 'find-company';

export interface IService {
  id: number;
  type: ServiceType;
  name: string;
  status: ServiceAccess;
}
