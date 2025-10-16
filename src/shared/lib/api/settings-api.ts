import { createEndpoint } from '@/shared/lib/api/index';
import { IResponseStatus } from '@/shared/types/global';

export const settingsAPI = {
  ageLimit: createEndpoint<IResponseStatus & { ageLimit: number[] }>(
    'settings/age-limit',
  ),
  changeAgeLimit: createEndpoint<IResponseStatus, { age_limit: number[] }>(
    'settings/age-limit',
    'POST',
  ),
  clearHistory: createEndpoint<IResponseStatus>(
    'settings/clear-history',
    'POST',
  ),
  invisibility: createEndpoint<IResponseStatus & { invisibleMode: boolean }>(
    'settings/invisible',
  ),
  changeInvisibility: createEndpoint<
    IResponseStatus,
    { invisible_mode: boolean }
  >('settings/invisible', 'POST'),
  notifications: createEndpoint<{}, { token?: string }>(
    'settings/push-notifications',
    'POST',
  ),
  getNotificationsStatus: createEndpoint<{ pushNotifications: boolean }>(
    'settings/push-notifications',
  ),
  updateNotificationsStatus: createEndpoint<
    { pushNotifications: boolean },
    { push_notifications: boolean }
  >('settings/push-notifications', 'PUT'),
};
