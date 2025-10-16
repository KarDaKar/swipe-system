import { Nullable } from '@/shared/types/global';
import { Gender } from '@/shared/types/user';
import { ISubscription } from '@/shared/types/shop';

export enum Limit {
  ALLOWED,
  DISABLED,
  LIMIT_EXCEEDED,
  LOWEST_RATING,
  LOW_RATING,
  SUBSCRIPTION_NEEDED,
}

export interface ILimits {
  all: Limit;
  best: Limit;
  nearby: Limit;
  online: Limit;
  feed: Limit;
  ai: Limit;
  rates: Limit;
}

export enum ContactType {
  TEMPLATE,
  TELEGRAM,
  INSTAGRAM,
  BOTH_CONTACTS,
}

export interface IServiceStatistics {
  totalUsers: number;
  activeUsers: number;
  onlineUsers: number;
}

export interface IPerson {
  readyToMeet?: boolean;
  isLimited?: boolean;
  name: string;
  photos: string[];
  age: number;
  city: string;
  district: string;
  verificationStatus: number;
  currentSubscription: Nullable<ISubscription>;
  gender: number;
  about: Nullable<string>;
  instagram: Nullable<string>;
  growth: Nullable<number>;
  weight: Nullable<number>;
  username: string;
  userId: number;
  goals?: string[];
  wishes?: string[];
  interests?: string[];
  zodiacSign?: Nullable<string>;
  accommodation?: Nullable<string>;
  kids?: Nullable<string>;
  income?: Nullable<string>;
  contacts?: string[];
  online?: boolean;
  distance?: string;
  hasLikedUser?: boolean;
  likes?: number;
  place?: number;
  description?: string;
  isBoosted?: boolean;
}

export type SectionType =
  | 'feed'
  | 'contacts'
  | 'invites'
  | 'best'
  | 'new'
  | 'unrequited'
  | 'mutual'
  | 'online'
  | 'all'
  | 'nearby';

export interface IShortPerson {
  gender?: Gender;
  isOpen?: boolean;
  isPremium?: boolean;
  reactions?: { 0: number; 1: number; 2: number };
  userReaction?: { 0: boolean; 1: boolean; 2: boolean };
  messageId?: number;
  online?: boolean;
  place: Nullable<number>;
  age: number;
  city: string;
  currentSubscription: {
    name: string;
    type: number;
  };
  instagram?: string;
  description: string;
  name: string;
  photo: string;
  username: string;
  userId: number;
  grade?: number;
  emotionId: Nullable<number>;
  myEmotionId: Nullable<number>;
  createdAt: Nullable<number>;
  commentsCount?: number;
  position?: { lat: number; long: number };
}

export enum DisplayedContacts {
  EMPTY = 'empty',
  INSTAGRAM = 'instagram',
  BOTH = 'both',
}

export interface IFilter {
  gender: Gender;
  city: { value: number; label: string };
  age: number[];
  globalSearch: boolean;
  verifiedOnly?: boolean;
  subscribedOnly?: boolean;
}
