import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Nullable, Theme } from '@/shared/types/global';

export interface SettingsState {
  theme: Nullable<Theme>;
}

const initialState: SettingsState = {
  theme: Theme.LIGHT,
};

export const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    updateTheme: (state, { payload }: PayloadAction<Nullable<Theme>>) => {
      state.theme = payload;
    },
  },
});
