import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ICreditCard } from '@/shared/types/payment';
import { Nullable } from '@/shared/types/global';
import { loadPaymentCredentials } from './thunks';

export interface CardState {
  card: Nullable<ICreditCard>;
  isLoaded: boolean;
}

const initialState: CardState = {
  isLoaded: false,
  card: null,
};

export const cardSlice = createSlice({
  name: 'card',
  initialState,
  reducers: {
    updateCard: (state, { payload }: PayloadAction<ICreditCard>) => {
      state.card = payload;
    },
  },
  extraReducers(builder) {
    builder.addCase(loadPaymentCredentials.fulfilled, (state, { payload }) => {
      state.isLoaded = true;
      state.card = payload.card;
    });
    builder.addCase(loadPaymentCredentials.pending, state => {
      state.isLoaded = false;
    });
    builder.addCase(loadPaymentCredentials.rejected, state => {
      state.isLoaded = true;
    });
  },
});
