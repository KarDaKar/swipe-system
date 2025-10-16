import { socketSlice } from './slice';

export const { setSocket, setCurrentChat } = socketSlice.actions;

export default socketSlice.reducer;
