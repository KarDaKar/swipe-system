import { createEndpoint } from '@/shared/lib/api';
import { IResponseStatus } from '@/shared/types/global';
import {
  INotification,
  NotificationCategory,
} from '@/shared/types/notifications';

export const notificationsAPI = {
  notifications: createEndpoint<
    IResponseStatus & { notifications: INotification[]; pages: number },
    {},
    { type: NotificationCategory; page: number }
  >('notifications/{type}?page={page}&v=2'),
};
