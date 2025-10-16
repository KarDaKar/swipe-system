import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IFilter } from '@/shared/types/matching';
import { Nullable } from '@/shared/types/global';
import { SwiperType } from '@/app/people/api';

interface MatchingState {
  filters: {
    global: Nullable<IFilter>;
    bestPeople: 'local' | 'global';
  };
  missedLikeAlert: boolean;
  isPromotionActive: boolean;
  isEmotionMode: boolean;
  section: {
    matching: Nullable<SwiperType | 'best' | 'new'>;
    likes: Nullable<'new' | 'unrequited' | 'mutual' | 'invites'>;
  };
}

const initialState: MatchingState = {
  filters: {
    global: null,
    bestPeople: 'local',
  },
  section: {
    matching: null,
    likes: null,
  },
  missedLikeAlert: true,
  isPromotionActive: false,
  isEmotionMode: false,
};

export const matchingSlice = createSlice({
  name: 'matching',
  initialState,
  reducers: {
    updateMatchingSection: (
      state,
      { payload }: PayloadAction<SwiperType | 'best' | 'new'>,
    ) => {
      state.section.matching = payload;
    },
    updateLikesSection: (
      state,
      {
        payload,
      }: PayloadAction<Nullable<'new' | 'unrequited' | 'mutual' | 'invites'>>,
    ) => {
      state.section.likes = payload;
    },
    setGlobalFilter: (state, { payload }: PayloadAction<IFilter>) => {
      state.filters.global = payload;
    },
    setBestPeopleFilter: (
      state,
      { payload }: PayloadAction<'local' | 'global'>,
    ) => {
      state.filters.bestPeople = payload;
    },
    setMissedLikeAlert: (state, { payload }: PayloadAction<boolean>) => {
      state.missedLikeAlert = payload;
    },
    setPromotionActive: (state, { payload }: PayloadAction<boolean>) => {
      state.isPromotionActive = payload;
    },
    setEmotionMode: (state, { payload }: PayloadAction<boolean>) => {
      state.isEmotionMode = payload;
    },
  },
});

export default matchingSlice.reducer;
