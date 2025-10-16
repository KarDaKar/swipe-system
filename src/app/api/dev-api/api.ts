import { createEndpoint } from '@/shared/lib/api';
import { NotificationTypes } from '@/shared/types/notifications';

export const devAPI = {
  sendFakeNotification: createEndpoint<{}, {}, { type: NotificationTypes }>(
    'send-test-notification?type={type}',
  ),
  sendBugReport: createEndpoint<
    {},
    { path?: string; content?: string; stack?: string }
  >('bug/report', 'POST'),
};
