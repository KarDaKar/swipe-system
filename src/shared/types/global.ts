import { ReactNode } from 'react';

export interface IUser {
  username: string;
  user_id: number;
  name: string;
  gender: string;
  city: string;
  location: string;
  description: string;
  instagram: string;
  age: number;
  place_in_topcity: number;
  place_in_topglobal: number;
  likes_in_city: number;
  likes_in_global: number;
  money: number;
  rating: number;
  verification_status: number;
  status: number;
  vip: number;
  wishes: string[];
  goals: string[];
  time_end_subscription: Date;
  height: number;
  weight: number;
  photos: string[];
  subscription: number;
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
}

export type Nullable<T> = T | null;

export interface IResponseStatus {
  status: 'success' | 'fail';
  message?: string;
}

export interface ICategory<T> {
  name: string;
  type: Nullable<T>;
  Icon: ReactNode;
}

export interface IPaymentCredentials {
  payment_type: 'card' | 'coin';
}

export interface IProduct {
  amount: number;
  label: string;
  id: number;
}

export type PurchaseType =
  | 'deposit'
  | 'advertisement'
  | 'publish'
  | 'buyPriority'
  | 'subscribe'
  | 'contact'
  | 'returnPreviousPerson'
  | 'returnMissedPerson'
  | 'superLike'
  | 'invite';

export enum SubscriptionType {
  EMPTY,
  BASIC,
  PREMIUM,
}

export interface IOffsetPaginationMeta {
  currentPage: number;
  prevPage: number;
  nextPage: number;
  totalPages: number;
  hasMorePages: boolean;
  perPage: number;
}

export interface IOffsetPagination<T> {
  data: T[];
  meta: IOffsetPaginationMeta;
}

export const initialMeta: IOffsetPaginationMeta = {
  currentPage: 1,
  prevPage: 1,
  nextPage: 1,
  totalPages: 1,
  hasMorePages: true,
  perPage: 1,
};

export interface ICause {
  id: number;
  title: string;
}

export type CallableChildren = () => ReactNode;
