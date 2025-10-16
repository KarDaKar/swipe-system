import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ModalState } from '@/shared/types/modal';

const initialState: ModalState = {
  isVisible: false,
  component: null,
  options: {},
  props: {},
};

export const modalSlice = createSlice({
  name: 'popup',
  initialState,
  reducers: {
    showPopup: (state, { payload }: PayloadAction<any>) => ({
      ...state,
      ...payload,
      isVisible: true,
    }),

    hidePopup: () => initialState,
  },
});
