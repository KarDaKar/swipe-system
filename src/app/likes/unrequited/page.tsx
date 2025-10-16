'use client';

import { useDispatch } from 'react-redux';
import { Likes } from '@/features/likes';
import { updateLikesSection } from '@/entities/matching';

const Page = () => {
  const dispatch = useDispatch();

  dispatch(updateLikesSection('unrequited'));

  return <Likes />;
};

export default Page;
