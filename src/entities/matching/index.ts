import { matchingSlice } from './slice';

export const {
  updateMatchingSection,
  setMissedLikeAlert,
  updateLikesSection,
  setGlobalFilter,
  setBestPeopleFilter,
  setPromotionActive,
  setEmotionMode,
} = matchingSlice.actions;

export default matchingSlice.reducer;
