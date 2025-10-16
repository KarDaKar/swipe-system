export enum Limit {
  ALLOWED,
  DISABLED,
  LIMIT_EXCEEDED,
  LOWEST_RATING,
  LOW_RATING,
  SUBSCRIPTION_NEEDED,
  LIKES_EXCEEDED,
  CHATS_EXCEEDED,
}

export interface ILimits {
  new: Limit;
  invites: Limit;
  contacts: Limit;
  mutual: Limit;
  unrequited: Limit;
}
