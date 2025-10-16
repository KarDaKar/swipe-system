import { Gender } from '@/shared/types/user';
import { Nullable } from '@/shared/types/global';
import { ICurrentSubscription } from '@/shared/types/subscription';

export interface IStatistic {
  global: number | string;
  local: number | string;
}

export interface LocalizedField {
  label: string;
  value: number;
}

export interface IUser {
  cause: Nullable<string>;
  importantData: {
    contactsCount: number;
    freeFeed: number;
    freeSuperLike: number;
    freeInvite: number;
    freeCompany: number;
  };
  interests?: LocalizedField[];
  userId: number;
  username: string;
  name: string;
  age: number;
  city: LocalizedField;
  userStatus: UserStatus;
  photosStatus: PhotoStatus;
  verificationStatus: UserVerificationStatus;
  photos: IUserPhoto[];
  district: string;
  confidenceRating: number;
  currentSubscription: Nullable<ICurrentSubscription>;
  currentlyOnModeration: boolean;
  invitations: number;
  balance: number;
  likes: IStatistic;
  place: IStatistic;
  gender: Gender;
  about: Nullable<string>;
  zodiacSign: Nullable<string>;
  instagram: Nullable<string>;
  growth: Nullable<number>;
  weight: Nullable<number>;
  income: Nullable<LocalizedField>;
  accommodation: Nullable<LocalizedField>;
  socialRole: Nullable<LocalizedField>;
  kids: Nullable<LocalizedField>;
  religion: Nullable<LocalizedField>;
  favoritePlaces: string[];
  goals: LocalizedField[];
  wishes: LocalizedField[];
  shareTelegram: boolean;
}

export enum UserStatus {
  UNREGISTERED,
  CREATED,
  MODERATION,
  PLUG,
  PLACED,
  RECHECK,
  DECLINED,
  BANNED,
}

export enum PhotoStatus {
  MODERATION,
  PLACED,
}

type PhotoRoleType = 'static' | 'edited' | 'removed';

export interface IUserPhoto {
  lastUpdatedTimeStamp: number;
  photo: string;
  uri?: string;
  position: number;
  role: PhotoRoleType;
  isRated: boolean;
  rate?: number;
}

export interface IRatingFields {
  photo: number;
  additionalPhotos: number;
  bonusVip: number;
  description: number;
  goalsOrWishes: number;
  friendsInvited: number;
  instagram: number;
  likes: number;
  realName: number;
  respects: number;
  verifiedProfile: number;
  weightOrGrowth: number;
}

export interface IUserRating {
  rating: number;
  fields: IRatingFields;
}

export enum UserVerificationStatus {
  EMPTY,
  MODERATION,
  VERIFIED,
}

export interface ProfileState {
  isLoaded: boolean;
  user: IUser;
  // rating: IUserRating;
  options: string[];
}

export interface IFormValues {
  about: Nullable<string>;
  accommodation: Nullable<string>;
  age: Nullable<string>;
  city: Nullable<string>;
  district: Nullable<string>;
  gender: Nullable<string>;
  goals: Nullable<string>;
  growth: Nullable<string>;
  income: Nullable<string>;
  instagram: Nullable<string>;
  kids: Nullable<string>;
  name: Nullable<string>;
  photos: Nullable<{ role: 'removed' | 'edited' }>[];
  weight: Nullable<string>;
  wishes: Nullable<string>;
  zodiacSign: Nullable<string>;
}
