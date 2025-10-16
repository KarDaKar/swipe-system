import { createAsyncThunk } from '@reduxjs/toolkit';
import { Nullable } from '@/shared/types/global';
import { ICreditCard } from '@/shared/types/payment';
import { paymentAPI } from '@/app/payment-methods/api';

export const loadPaymentCredentials = createAsyncThunk<
  Nullable<ICreditCard>,
  void
>('card/information', async () => {
  const card = await paymentAPI.card();

  return { card: !card.id ? null : card };
});
