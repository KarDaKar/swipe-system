import { Gender } from '@/shared/types/user';

export const initialValues = (id: number) => ({
  id: id,
  gender: Gender.FEMALE,
  age: [18, 24],
});
