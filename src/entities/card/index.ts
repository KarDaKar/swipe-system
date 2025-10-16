import { cardSlice } from './slice';

export default cardSlice.reducer;

export const { updateCard } = cardSlice.actions;

export { loadPaymentCredentials } from './thunks';
