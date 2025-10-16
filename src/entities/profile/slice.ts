import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IUser, ProfileState } from '@/shared/types/profile';
import { loadProfileInformation } from '@/entities/profile/thunks';

const initialState = {
  isLoaded: false,
  user: {},
  options: [],
} as ProfileState;

export const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    loadProfile: (
      state,
      { payload }: PayloadAction<Omit<ProfileState, 'isLoaded'>>,
    ) => {
      state.user = payload.user;
    },
    updateUser: (state, { payload }: PayloadAction<Partial<IUser>>) => ({
      ...state,
      user: {
        ...state.user,
        ...payload,
      },
    }),
    loadOptions: (state, { payload }: PayloadAction<string[]>) => {
      state.options = payload;
    },
  },
  extraReducers(builder) {
    builder.addCase(loadProfileInformation.fulfilled, (state, { payload }) => {
      state.isLoaded = true;
      state.user = {
        ...payload.user,
        photos: payload.user.photos.map(photo => ({
          ...photo,
          role: 'static',
        })),
      };
    });
    builder.addCase(loadProfileInformation.pending, state => {
      state.isLoaded = false;
    });
    builder.addCase(loadProfileInformation.rejected, state => {
      state.isLoaded = true;
    });
  },
});
