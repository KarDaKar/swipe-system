'use client';

import { PeopleList } from '@/ui/people-list';
import { likesAPI } from '@/app/likes/api';
import { useTranslation } from 'react-i18next';
import { matchingAPI } from '@/app/people/api';

const Page = () => {
  const [t] = useTranslation('likes');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <PeopleList
        t={t}
        onLoadEndpoint={(params, routeParams, opts) =>
          likesAPI.mutual(params, routeParams, opts)
        }
        section="mutual"
        refreshTrigger={null}
      />
    </div>
  );
};

export default Page;
