import { createEndpoint } from '@/shared/lib/api/index';

export enum registrationStep {
  INITIAL,
  INTRO,
  MAIN,
  INSTAGRAM,
  HEIGHT,
  INTERESTS,
  WISHES,
  PHOTOS,
}

export const analyticsAPI = {
  register: createEndpoint<{}, { step: number }>(
    'analytics/registration',
    'POST',
  ),
};
