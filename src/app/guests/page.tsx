'use client';

import { PeopleList } from '@/ui/people-list';
import { listT } from '@/ui/people-list/ui';
import { likesAPI } from '@/app/likes/api';
import { SectionText } from '@/shared/ui';
import { useTranslation } from 'react-i18next';
import { matchingAPI } from '@/app/people/api';

const Page = () => {
  const [t] = useTranslation('likes');

  return <div></div>;
};

export default Page;
