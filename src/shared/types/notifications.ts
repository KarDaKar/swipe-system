export type NotificationCategory = 'all' | 'likes' | 'system';

export interface INotification {
  id: number;
  description: string;
  title: string;
  type: NotificationTypes;
  createdAt: number;
  actionUrl: string;
  place: { id: number; name: string };
  person: { id: number; name: string };
  inviteId?: number;
  status?: boolean;
  personAvatar?: string;
}

export enum NotificationTypes {
  NEW_LIKE,
  MUTUAL_LIKES,
  MODERATION,
  LIMITS,
  SUBSCRIPTION,
  SHOP,
  GIFT,
  ACTIVE_INVITATION,
  INVITE_RESULT,
  CHECK_IN_PLUG,
  COMPANY,
  CHECK_IN,
}

export const notificationURLs = {
  0: { url: '/likes', section: 'new' },
  1: { url: '/likes', section: 'mutual' },
  2: { url: '/profile', section: null },
  3: { url: '/profile', section: null },
  4: { url: '/shop', section: null },
  5: { url: '/shop', section: null },
  6: { url: '/profile', section: null },
  7: { url: '/likes', section: 'invites' },
  8: { url: '/likes', section: 'invites' },
  9: { url: '/places', section: null },
  10: { url: '/places', section: null },
  11: { url: '/places', section: null },
};
