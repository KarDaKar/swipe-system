import { createEndpoint } from '@/shared/lib/api/index';

export const promotionsAPI = {
  getActivePromotion: createEndpoint<{
    isActive: boolean;
  }>('promotion'),
};
