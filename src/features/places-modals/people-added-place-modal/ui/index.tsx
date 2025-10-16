import { FC, useEffect, useState } from 'react';
import styled from 'styled-components';
import Image from 'next/image';
import { IShortPerson } from '@/shared/types/matching';
import { useDispatch } from 'react-redux';
import { hideModal, showModal } from '@/entities/modal';
import { placesAPI } from '@/app/places/api';
import { Button, SectionText, SmallText } from '@/shared/ui';
import InfiniteScroll from 'react-infinite-scroll-component';
import { profileAPI } from '@/app/(profile)/profile/api';
import { PersonInformationModal } from '@/features/person-information-modal';
import { IPlace } from '@/shared/types/places';
import { color } from '@/shared/lib/themes';
import { useTranslation } from 'react-i18next';
import { AxiosError } from 'axios';
import { toastService } from '@/shared/lib/toast';

interface PeopleAddedPlaceModalProps {
  place: IPlace;
}

export const PeopleAddedPlaceModal: FC<PeopleAddedPlaceModalProps> = ({
  place,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('places', {
    keyPrefix: 'modals.people_added_place',
  });

  const [currentPeople, setCurrentPeople] = useState<IShortPerson[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [maxPages, setMaxPages] = useState(1000);
  const [isLoaded, setLoaded] = useState(false);

  const handleOpenInvitation = personID => async () => {
    try {
      const person = await profileAPI.person(
        {},
        { id: personID, section: 'all' },
      );

      dispatch(
        showModal({
          component: PersonInformationModal,
          options: {},
          props: { person, place, hasEmptyPaddings: true },
        }),
      );
    } catch (e: AxiosError) {
      if (e.response.status === 423) {
        await toastService.show({
          title: 'Не удалось открыть анкету',
          description:
            'Твоя анкета не размещена - ты не можешь смотреть другие анкеты',
          type: 'error',
        });
        dispatch(hideModal());
      }
      if (e.response.status === 450) {
        await toastService.show({
          title: 'Не удалось открыть анкету',
          description: 'Данный пользователь заблокирован',
          type: 'error',
        });
        dispatch(hideModal());
      }
    }
  };
  const onLoadPeople = async () => {
    if (currentPage > maxPages) {
      return;
    }
    setLoaded(false);

    const { people, pages } = await placesAPI.peopleAddedPlace(
      {},
      { placeID: place.id, page: currentPage },
    );

    setCurrentPeople(prevState => [...prevState, ...people]);
    setMaxPages(pages);
    setCurrentPage(prevState => prevState + 1);
    setLoaded(true);
  };

  useEffect(() => {
    onLoadPeople();
  }, []);

  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        maxHeight: '82svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <TitleText>{t('title')}</TitleText>
      <Container>
        <Wrapper
          loader={<></>}
          dataLength={currentPeople.length}
          next={onLoadPeople}
          hasMore={currentPage <= maxPages}>
          {currentPeople.map((person: IShortPerson) => (
            <PersonContainer
              key={person.userId}
              onClick={handleOpenInvitation(person.userId)}>
              <PersonAvatar
                src={person.photo}
                width={150}
                height={150}
                alt={person.name}
              />
              <PersonName>{person.name}</PersonName>
            </PersonContainer>
          ))}
        </Wrapper>
      </Container>
      {currentPage <= maxPages && isLoaded && (
        <Button onClick={onLoadPeople}>{t('more')}</Button>
      )}
    </div>
  );
};

const TitleText = styled(SectionText)`
  text-align: center;
`;

const Container = styled.div`
  overflow: auto;
  margin-top: 12px;
  //height: 60svh;
  display: flex;
  align-self: center;
`;
const Wrapper = styled(InfiniteScroll)`
  display: flex;
  flex-flow: row wrap;
  align-items: center;
  align-self: center;
  justify-self: center;
  justify-content: center;
  gap: 12px;
  width: auto;
`;

export const PersonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  width: 64px;
`;

export const PersonAvatar = styled(Image)`
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 64px;
  background: ${color('surfaceBrand')};
`;

export const PersonName = styled(SmallText).attrs({})`
  text-align: center;
  max-width: 64px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;
