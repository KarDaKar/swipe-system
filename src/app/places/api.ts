import { createEndpoint } from '@/shared/lib/api';
import { IPlace, PlaceType } from '@/shared/types/places';
import { IShortPerson } from '@/shared/types/matching';
import { IOffsetPagination, IResponseStatus } from '@/shared/types/global';

export const placesAPI = {
  place: createEndpoint<IPlace, {}, { placeID: number }>('places/{placeID}'),
  placesList: createEndpoint<
    { places: IPlace[]; pages: number },
    {},
    { type: PlaceType; page: number }
  >('places/{type}?page={page}'),
  peopleAddedPlace: createEndpoint<
    { people: IShortPerson[]; pages: number },
    {},
    { placeID: number; page: number }
  >('places/{placeID}/favorites?page={page}'),
  searchPlaces: createEndpoint<
    { places: IPlace[] },
    {},
    { page: number; query: string }
  >('places/search?page={page}&query={query}'),
  getCategories: createEndpoint('places/categories?'),
  getPlaces: createEndpoint<
    IOffsetPagination<IPlace>,
    {},
    { page: number; categoryID: number }
  >('places?page={page}&category_id={categoryID}&v=2'),
  favorite: createEndpoint<
    { isFavorite: boolean },
    {},
    {
      placeID: number;
    }
  >('places/{placeID}/favorite', 'POST'),
  personFavoritePlaces: createEndpoint<
    { places: IPlace[]; pages: number },
    {},
    { page: number; type: PlaceType; personID?: number }
  >('places/{type}?page={page}&person_id={personID}'),
  invite: createEndpoint<
    { invitations: number },
    {},
    { placeID: number; personID: number }
  >('places/{placeID}/invite/{personID}', 'POST'),
  inviteOther: createEndpoint<
    { invitations: number },
    { name: string },
    { personID: number }
  >('places/invite-other/{personID}', 'POST'),
  answer: createEndpoint<
    IResponseStatus,
    {},
    { inviteId: number; answer: 'confirm' | 'cancel' }
  >('places/invites/{inviteId}/{answer}', 'POST'),
  answerCompany: createEndpoint<
    IResponseStatus,
    { place_id: number; person_id: number }
  >('places/find-company/accept', 'POST'),
  isCompanyAvailable: createEndpoint<{
    countFindCompany: number;
    price: number;
  }>('places/find-company/get-count'),
  lookForCompany: createEndpoint<{}, { flag: number }, { placeID: number }>(
    'places/find-company/{placeID}',
    'POST',
  ),
  getFindCompanyMethods: createEndpoint<{
    isFree: boolean;
    price: number;
    data: { id: number; title: string }[];
  }>('places/find-company'),
  peopleCheckedIn: createEndpoint<{}, {}, { placeID: number }>(
    'places/place-marks?place={placeID}',
  ),
  checkIn: createEndpoint<{}, {}, { placeID: number }>(
    'places/place-marks/{placeID}',
    'POST',
  ),
};
