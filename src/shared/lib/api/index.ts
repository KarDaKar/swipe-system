import { apiURL } from '@/app/apiConfig';
import { createSimpleApi } from './create-simple-api';

export const createEndpoint = createSimpleApi(
  `${apiURL}/webappupdated/dev/api`,
);
