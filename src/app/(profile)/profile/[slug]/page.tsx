'use client';
import { useEffect, useState } from 'react';
import { PersonInformationModal } from '@/features/person-information-modal';
import { StringParam, useQueryParam, withDefault } from 'use-query-params';
import { profileAPI } from '@/app/(profile)/profile/api';
import { IPerson } from '@/shared/types/matching';
import { SplashScreen } from '@/ui/splash-screen';

const Page = ({ params }) => {
  const [querySection, setQuerySection] = useQueryParam(
    'section',
    withDefault(StringParam, null),
  );

  const [person, setPerson] = useState<IPerson | null>(null);

  const onLoadPerson = async () => {
    const slug = (await params).slug;
    if (slug && querySection) {
      const currentPerson = await profileAPI.person(
        {},
        { id: slug, section: querySection },
      );

      setPerson(currentPerson);
    }
  };

  useEffect(() => {
    onLoadPerson();
  }, []);

  if (!person) {
    return <SplashScreen $layer />;
  }

  return (
    <div
      style={{
        margin: '0 -10px 45px',
      }}>
      <PersonInformationModal
        person={person}
        section={querySection}
        isPageMode
      />
    </div>
  );
};

export default Page;
