import { createEndpoint } from '@/shared/lib/api';
import {
  IUser,
  IUserRating,
  PhotoStatus,
  UserStatus,
  UserVerificationStatus,
} from '@/shared/types/profile';
import {
  ICause,
  IOffsetPagination,
  IResponseStatus,
} from '@/shared/types/global';
import { IPerson, IShortPerson, SectionType } from '@/shared/types/matching';
import { IOptions } from 'glob';
import { promotionType } from '@/ui/promotional-card/ui';

export interface ILocation {
  title: string;
  data: string[];
}

export const profileAPI = {
  clear: createEndpoint<IResponseStatus>('profile/user/clear'),
  getUser: createEndpoint<IUser>('profile/user?v=2'),
  getShortUser: createEndpoint<IUser>('profile/small-user?v=2'),
  getOptions: createEndpoint<IOptions>('profile/options?v=3', 'GET'),
  person: createEndpoint<IPerson, {}, { id: string; section: SectionType }>(
    'profile/{id}?type={section}&v=2',
  ),
  updateUser: createEndpoint<
    IResponseStatus & {
      userStatus: UserStatus;
      photosStatus: PhotoStatus;
      updatedPhotos: IUser['photos'];
    },
    FormData
  >('profile/user', 'PUT', {
    'Content-Type': 'multipart/form-data',
  }),
  getRating: createEndpoint<IUserRating>('profile/user/rating'),
  getLikesDetailed: createEndpoint<{
    all: number;
    week: number;
    emotions: { 1: number; 2: number; 3: number };
  }>('profile/likes-detailed'),
  verify: createEndpoint<
    IResponseStatus & { verificationStatus: UserVerificationStatus },
    FormData
  >('profile/user/verification', 'POST', {
    'Content-Type': 'multipart/form-data',
  }),
  districts: createEndpoint<string[], { city: string }>(
    'profile/districts',
    'POST',
  ),
  report: createEndpoint<
    IResponseStatus,
    { cause: number },
    { userId: string }
  >('profile/{userId}/report', 'POST'),
  reportCauses: createEndpoint<IResponseStatus>('profile/user-reports-list'),
  contactPrices: createEndpoint<
    IResponseStatus & { prices: number[] },
    {},
    { userId: number }
  >('profile/limits-contact?v=2&user={userId}'),
  contacts: createEndpoint<
    IResponseStatus & { freeQueries: number; cost: number },
    {},
    { type: 'tg' | 'inst' | 'all' }
  >('profile/limits-contact?contact={type}'),
  locations: createEndpoint<ILocation[], {}>('auth/cities?v=2', 'GET'),
  interactions: createEndpoint<{}, { like_user?: number; seen_user?: number }>(
    'profile/interactions',
    'POST',
  ),
  updateUsername: createEndpoint<{}, {}>('profile/update-username', 'POST'),
  getReactions: createEndpoint<
    IShortPerson[],
    {},
    { messageID: number; page: number }
  >('profile/feed-reactions/{messageID}?page={page}'),
  getEntryBonus: createEndpoint<{}>('profile/entry-bonus'),
  collectBonus: createEndpoint<{}>('profile/entry-bonus', 'POST'),
  generate: createEndpoint<
    { content: string; percent?: number; streaming?: boolean },
    {},
    { userId: number; type: 'about' | 'feed' | 'mutual' | 'message' }
  >('profile/generation?type={type}&user={userId}&v=2'),
  changeUserStatus: createEndpoint('profile/change-user-status', 'POST'),
  getDeactivateAccountCauses: createEndpoint<{
    status: true;
    causes: ICause[];
  }>('profile/causes-deactivate-account'),
  toggleReadyToMeet: createEndpoint<
    { readyToMeet: boolean },
    { ready_to_meet: boolean }
  >('profile/ready-to-meet', 'POST'),
  toggleTelegramSharing: createEndpoint<
    { shareTelegram: boolean },
    { share_telegram: boolean; v?: number }
  >('profile/share-telegram', 'POST'),
  promotionAction: createEndpoint<
    {},
    { action: 'positive' | 'negative' },
    { type: promotionType }
  >('profile/promotion-action/{type}', 'POST'),
  prizes: createEndpoint<{ prizes: [] }, {}, { page: number }>(
    'profile/roulette/my-prizes?page={page}&v=2',
  ),
  collectPrize: createEndpoint<
    {},
    {},
    {
      prizeUniqueId: number;
    }
  >('profile/roulette/activate-prize/{prizeUniqueId}', 'POST'),
  chatReportsCauses: createEndpoint<
    { reports: { id: number; cause: string }[] },
    {},
    {}
  >('profile/chats/reports-list'),
  reportChat: createEndpoint<{}, {}, { chatID: number }>(
    'profile/chats/my/{chatID}/report',
    'POST',
  ),
  deleteChat: createEndpoint<{}, {}, { chatID: number }>(
    'profile/chats/my/{chatID}',
    'DELETE',
  ),
  blockUser: createEndpoint<{}, { user_id: number; block: boolean }>(
    'profile/block/user',
    'POST',
  ),
  feedback: createEndpoint<
    {},
    { action: 'like' | 'dislike'; comment?: string }
  >('profile/service-feedback', 'POST'),
  getBlackList: createEndpoint<
    IOffsetPagination<IShortPerson>,
    {},
    { page: number }
  >('profile/block/list-users?page={page}'),
};
