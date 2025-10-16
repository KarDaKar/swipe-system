import { IUserPhoto } from '@shared/types/profile';

export const initialValues = (photos: IUserPhoto[]) => ({
  ratedPhotoPosition: photos.find(photo => photo.isRated).position,
});
