import { createEndpoint } from '@/shared/lib/api';
import { IFormValues } from '@/shared/types/profile';

export const authAPI = {
  register: createEndpoint<IFormValues, IFormValues>(
    'auth/user-registration',
    'POST',
  ),
  intro: createEndpoint<string[]>('start-screen/people?count=20'),
};
