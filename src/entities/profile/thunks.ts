import { createAsyncThunk } from '@reduxjs/toolkit';
import { AppDispatch, RootState } from '@/shared/types/store';
import { ProfileState } from '@/shared/types/profile';
import { profileAPI } from '@/app/(profile)/profile/api';

export const loadProfileInformation = createAsyncThunk<
  Omit<ProfileState, 'isLoaded'>,
  void,
  { dispatch: AppDispatch; state: RootState }
>('profile/information', async (_, { dispatch }) => {
  const [user, options] = await Promise.all([
    profileAPI.getUser({}, {}, { forceRefresh: true }),
    profileAPI.getOptions({}, {}, { alwaysCache: true }),
  ]);

  return { user, options };
});
