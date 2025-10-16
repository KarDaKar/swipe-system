import { FC, useEffect, useState } from 'react';
import { IShortPerson } from '@/shared/types/matching';
import { accesses, sections } from './constants';
import { Container, SectionsWrapper, TitleText, Wrapper } from './styled';
import { useDispatch } from 'react-redux';
import { likesAPI } from '@/app/likes/api';
import { showModal } from '@/entities/modal';
import { profileAPI } from '@/app/(profile)/profile/api';
import { MiniCard } from '@/ui/mini-card';
import { Button, EmptyList, Loader } from '@/shared/ui';
import { Sections } from '@/ui/sections';
import styled from 'styled-components';
import { PersonInformationModal } from '@/features/person-information-modal';
import { desktopCardWidth } from '@/ui/person-card/ui/styled';
import { useTranslation } from 'react-i18next';

interface InvitePeopleModalProps {
  placeName: string;
  placeID: number;
}

export const InvitePeopleModal: FC<InvitePeopleModalProps> = ({
  placeName,
  placeID,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('places', { keyPrefix: 'modals.invite_people' });

  const [currentSection, setCurrentSection] = useState('contacts');
  const [currentPeople, setCurrentPeople] = useState<IShortPerson[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [maxPages, setMaxPages] = useState(1000);
  const [isLoaded, setLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSection = (section: 'unrequited' | 'contacts') => async () => {
    setCurrentSection(section);
    setLoaded(false);

    const { people, pages } = await likesAPI[
      section === 'unrequited' ? 'unrequitedShort' : 'contactsShort'
    ]({}, { page: 1, quality: 'high' });

    if (!people) {
      setLoaded(true);

      return;
    }

    setCurrentPeople(people);
    setMaxPages(pages);
    setCurrentPage(2);

    setLoaded(true);
  };
  const handleOpenInvitation = personID => async () => {
    const person = await profileAPI.person(
      {},
      { id: personID, section: 'all' },
    );

    dispatch(
      showModal({
        component: PersonInformationModal,
        options: {},
        props: {
          person,
          section: 'all',
          place: { id: placeID, title: placeName },
          hasEmptyPaddings: true,
        },
      }),
    );
  };
  const onLoadPeople = async () => {
    setIsLoading(true);
    if (currentPage > maxPages) {
      setLoaded(true);
      setIsLoading(false);

      return;
    }

    if (!currentPeople.length) {
      setLoaded(false);
      setCurrentPage(1);
      setIsLoading(false);
    }

    const { people, pages } = await likesAPI[
      currentSection === 'unrequited' ? 'unrequitedShort' : 'contactsShort'
    ]({}, { page: currentPage, quality: 'high' });
    if (!people) {
      setLoaded(true);
      setIsLoading(false);

      return;
    }
    setCurrentPeople(prevState => [...prevState, ...people]);
    setMaxPages(pages);
    setCurrentPage(prevState => prevState + 1);

    setLoaded(true);
    setIsLoading(false);
  };

  useEffect(() => {
    onLoadPeople();
  }, []);

  if (!isLoaded) {
    return (
      <div style={{ height: '70svh' }}>
        <SectionsWrapper>
          <TitleText>{t('title', { placeName })}</TitleText>
          <Sections
            t={t}
            sections={sections}
            accesses={accesses}
            currentSection={currentSection}
            onPress={handleSection}
            hasPadding
          />
        </SectionsWrapper>
        <Loader size={120} />
      </div>
    );
  }

  if (!currentPeople.length) {
    return (
      <>
        <SectionsWrapper>
          <TitleText>{t('title', { placeName })}</TitleText>
          <Sections
            t={t}
            sections={sections}
            accesses={accesses}
            currentSection={currentSection}
            onPress={handleSection}
            hasPadding
          />
        </SectionsWrapper>
        <EmptyList
          label={
            t[
              `empty_list_${
                currentSection === 'contacts' ? 'contacts' : 'likes'
              }`
            ]
          }
        />
      </>
    );
  }

  return (
    <div style={{ maxHeight: 'calc(100svh - 170px)', width: '100%' }}>
      <SectionsWrapper>
        <TitleText>{t('title', { placeName })}</TitleText>
        <Sections
          t={t}
          sections={sections}
          accesses={accesses}
          currentSection={currentSection}
          onPress={handleSection}
          hasPadding
        />
      </SectionsWrapper>
      <Container>
        <Wrapper
          style={{
            overflow: 'scroll !important',
          }}
          loader={<></>}
          hasMore={currentPage <= maxPages}
          dataLength={currentPeople.length}
          next={onLoadPeople}>
          {currentPeople.map((person: IShortPerson, index) => (
            <CardWrapper
              key={person.userId}
              onClick={handleOpenInvitation(person.userId)}>
              <MiniCard person={person} />
            </CardWrapper>
          ))}
        </Wrapper>

        {currentPage < maxPages && (
          <Button onClick={onLoadPeople} disabled={isLoading}>
            {!isLoading ? 'Еще' : <Loader size={50} />}
          </Button>
        )}
      </Container>
    </div>
  );
};

export const CardWrapper = styled.div`
  transition: all 250ms ease-in-out;
  width: calc(50vw - 20px);

  &:active {
    scale: 0.95;
  }

  @media (min-width: 1024px) {
    width: ${desktopCardWidth};
  }
`;
