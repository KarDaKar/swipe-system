'use client';

import { People } from '@/features/people';
import { useDispatch } from 'react-redux';
import { updateMatchingSection } from '@/entities/matching';

const Page = () => {
  const dispatch = useDispatch();
  dispatch(updateMatchingSection('nearby'));

  return <People />;
};

export default Page;
