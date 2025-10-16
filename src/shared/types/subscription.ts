import { Nullable } from '@/shared/types/global';

export type ICurrentSubscription = {
  name: string;
  id: number;
  subscriptionEnd: number;
  isPurchased?: boolean;
  debtUntil?: Nullable<number>;
};
