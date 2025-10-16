import { profileSlice } from './slice';

export default profileSlice.reducer;

export const { loadProfile, updateUser, loadOptions } = profileSlice.actions;

export { loadProfileInformation } from './thunks';
