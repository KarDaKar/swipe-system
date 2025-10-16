'use client';

import { People } from '@/features/people';
import { useDispatch } from 'react-redux';
import {
  setBestPeopleFilter,
  updateMatchingSection,
} from '@/entities/matching';

const Page = () => {
  const dispatch = useDispatch();
  dispatch(updateMatchingSection('best'));
  dispatch(setBestPeopleFilter('global'));

  return <People />;
};

export default Page;
