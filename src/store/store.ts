import { combineReducers, configureStore } from '@reduxjs/toolkit';
import settingsReducer from '@/entities/settings';
import modalReducer from '@/entities/modal';
import profileReducer from '@/entities/profile';
import matchingReducer from '@/entities/matching';
import popupReducer from '@/entities/popup';
import cardReducer from '@/entities/card';
import socketReducer from '@/entities/socket';

const RootReducer = combineReducers({
  settings: settingsReducer,
  modal: modalReducer,
  popup: popupReducer,
  profile: profileReducer,
  matching: matchingReducer,
  card: cardReducer,
  socket: socketReducer,
});
export const store = configureStore({
  reducer: RootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
