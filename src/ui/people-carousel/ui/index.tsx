import { FC } from 'react';
import Image from 'next/image';
import { IShortPerson } from '@/shared/types/matching';
import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { SmallText } from '@/shared/ui';
import { usePersonCard } from '@/shared/lib/hooks';
import { showModal } from '@/entities/modal';
import { commonModals } from '@/features/common-modals';
import { useDispatch } from 'react-redux';
import { smallTextStyle } from '@/shared/ui/small-text';

interface IPeopleCarouselProps {
  people: IShortPerson[];
  isAnswer?: boolean;
  section?: string;
  onClick?: (personId: number) => void;
}

export const PeopleCarousel: FC<IPeopleCarouselProps> = ({
  people,
  isAnswer = false,
  section = 'guests',
  onClick = null,
}) => {
  const dispatch = useDispatch();
  const onOpenCard = usePersonCard();

  const handleAnswer = person => {
    dispatch(
      showModal({
        component: commonModals.invitationAnswer,
        props: {
          person,
          invitation: person.inviteData ?? person.findCompanyData,
        },
      }),
    );
  };

  if (!people?.length) {
    return (
      <Wrapper>
        <SmallText>Пока что тут пусто</SmallText>
      </Wrapper>
    );
  }
  return (
    <Wrapper>
      {people.map(person => (
        <PersonContainer
          key={person.userId}
          onClick={
            isAnswer
              ? () => handleAnswer(person)
              : onClick !== null
                ? () => onClick(person.userId)
                : onOpenCard(person.userId, section)
          }>
          <PersonAvatar
            src={person.photo}
            width={100}
            height={100}
            alt={person.name}
          />
          {person.online && <OnlineIndicator />}
          <PersonName>{person.name}</PersonName>
        </PersonContainer>
      ))}
    </Wrapper>
  );
};

export const PersonContainer = styled.div`
  gap: 4px;
  align-items: center;
  width: 64px;
  transition: all 250ms ease;

  position: relative;

  &:active {
    transform: scale(0.97);
  }
`;

export const PersonAvatar = styled(Image)`
  width: 64px;
  height: 64px;
  border-radius: 64px;
  background: ${color('surfaceBrand')};
  object-fit: cover;
`;

export const PersonName = styled.p`
  ${smallTextStyle};

  text-align: center;
  width: 100%;
  max-width: 64px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 14px;
`;

export const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  gap: 8px;
  overflow: auto;
`;

export const OnlineIndicator = styled.div`
  position: absolute;
  bottom: 24px;
  right: 4px;
  background: ${color('surfaceSuccess')};
  border: 1px solid ${color('surfaceBackground')};
  width: 12px;
  height: 12px;
  border-radius: 8px;
`;
