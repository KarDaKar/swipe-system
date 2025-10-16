import { createEndpoint } from '@/shared/lib/api';
import {
  IFilter,
  ILimits,
  IPerson,
  IServiceStatistics,
  IShortPerson,
} from '@/shared/types/matching';
import { IResponseStatus } from '@/shared/types/global';
import { Gender } from '@/shared/types/user';

export type SwiperType = 'all' | 'nearby' | 'online' | 'new';

export const matchingAPI = {
  limits: createEndpoint<ILimits>('matching/limits?v=2'),
  statistics: createEndpoint<IServiceStatistics>('matching/stats'),
  filter: createEndpoint<IFilter>('matching/filter'),
  changeFilter: createEndpoint<
    IResponseStatus,
    {
      gender?: Gender;
      age?: number[];
      global_search?: boolean;
      verified_only?: boolean;
      subscribed_only?: boolean;
    }
  >('matching/filter', 'POST'),
  peopleList: createEndpoint<
    IPerson[] & IResponseStatus & { globalSearch: boolean },
    {},
    { type: SwiperType }
  >('matching/people/{type}?v=5'),
  online: createEndpoint<
    IPerson[] & IResponseStatus & { globalSearch: boolean },
    {},
    { type: SwiperType }
  >('matching/people/online-short?page={page}'),
  coordinates: createEndpoint<
    { urlMap: string } & IResponseStatus,
    { latitude: number; longitude: number }
  >('matching/people/nearby/send-coordinates', 'POST'),
  map: createEndpoint<{
    position: { lat: number; long: number };
    people: IShortPerson[];
  }>('matching/people/nearby-map?v=2'),
  bestPeople: createEndpoint<
    IResponseStatus & { people: IShortPerson[]; pages: number },
    {},
    { filter: string; page: number }
  >('matching/people/best/{filter}?page={page}&v=2&quality={quality}'),
  interactions: createEndpoint<
    IResponseStatus,
    {
      seen?: number[];
      likes?: [{ user_id: number; emotion_id: number }];
      v: number;
    },
    { type: SwiperType }
  >('matching/interactions/{type}', 'POST'),
};
