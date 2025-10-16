export interface IPromo {
  promocode: string;
  coinsReceived: number;
  registeredFriends: number;
}

export enum PromoCodeStatus {
  EXPIRED_PROMO,
  ALREADY_COLLECTED,
  CONFLICTED_SUBSCRIPTION,
  COINS,
  SUBSCRIPTION,
  MAX_SUBSCRIPTION,
}
