import { createEndpoint } from '@/shared/lib/api';
import { ILimits } from '@/shared/types/likes';
import { IPerson, IShortPerson } from '@/shared/types/matching';
import { IOffsetPagination, IResponseStatus } from '@/shared/types/global';

export const likesAPI = {
  limits: createEndpoint<ILimits>('likes/limits'),
  invites: createEndpoint<
    IOffsetPagination<IShortPerson>,
    {},
    { page: number; type: 'all' | 'i' | 'me' }
  >('likes/invites?v=3&page={page}&type={type}'),
  companies: createEndpoint<
    IOffsetPagination<IShortPerson>,
    {},
    { page: number; type: 'other' | 'my' | 'all' }
  >('likes/find-company?page={page}&type={type}'),
  contacts: createEndpoint<
    { pages: number; people: IShortPerson[] },
    {},
    { page: number; quality?: 'high' | 'low' }
  >('likes/contacts?v=2&page={page}&quality={quality}'),
  contactsShort: createEndpoint<
    { pages: number; people: IShortPerson[] },
    {},
    { page: number; quality?: 'high' | 'low' }
  >('likes/contacts?&page={page}&quality={quality}'),
  new: createEndpoint<IPerson[] & IResponseStatus>('likes/new?v=2&page={page}'),
  mutual: createEndpoint<
    { pages: number; people: IPerson[] },
    {},
    { page: number }
  >('likes/mutual?v=2&page={page}&quality={quality}'),
  unrequited: createEndpoint<
    { pages: number; people: IPerson[] },
    {},
    { page: number }
  >('likes/unrequited?v=2&page={page}'),
  unrequitedShort: createEndpoint<
    { pages: number; people: IShortPerson[] },
    {},
    { page: number; quality?: 'high' | 'low' }
  >('likes/unrequited-short?page={page}&quality={quality}'),
  guests: createEndpoint<
    { pages: number; people: IShortPerson[] },
    {},
    { page: number; quality?: 'high' | 'low' }
  >('likes/guests?page={page}&quality={quality}'),
  interactions: createEndpoint<
    IResponseStatus,
    { seen: number[]; likes: number[] }
  >('likes/new/interactions', 'POST'),
  superLikes: createEndpoint<
    IOffsetPagination<IShortPerson>,
    {},
    { page: number }
  >('likes/new?type=superlike&page={page}&v=3'),
};
