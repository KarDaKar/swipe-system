import { createSlice } from '@reduxjs/toolkit';

export const socketSlice = createSlice({
  name: 'socket',
  initialState: { socket: null, chat: null },
  reducers: {
    setSocket: (state, action) => {
      state.socket = action.payload;
    },
    setCurrentChat: (state, action) => {
      state.chat = action.payload;
    },
  },
});
