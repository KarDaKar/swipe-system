import { FC } from 'react';
import Image from 'next/image';
import { IShortPerson } from '@/shared/types/matching';
import styled, { useTheme } from 'styled-components';
import { MainText } from '@/shared/ui';
import { Place } from '@/ui/place';
import { IPlace } from '@/shared/types/places';
import { color } from '@/shared/lib/themes';
import { Gender } from '@/shared/types/user';
import { useDispatch, useSelector } from 'react-redux';
import { CheckIcon } from '@/ui/user-card/ui/static/icons';
import { ContactWrapper } from '@/features/common-modals/invitation-answer-modal/ui/styled';
import { SocialButton, SocialTypo } from '@/features/card-swiper/ui/styled';
import Link from 'next/link';
import telegram from 'public/telegram-purple.svg';
import { useTranslation } from 'react-i18next';
import { setCurrentChat } from '@/entities/socket';
import { chatAPI } from '@/shared/lib/api/chat-api';
import { toastService } from '@/shared/lib/toast';
import { useRouter } from 'next/navigation';

interface IDate extends IShortPerson {
  inviteData?: IPlace;
  findCompanyData?: IPlace;
}

interface IDateCard {
  person: IDate;
  onClick: () => void;
  isCompany?: boolean;
}

enum DateDirection {
  PERSON_INVITE,
  USER_INVITE,
}

enum DateStatus {
  PENDING,
  ACCEPTED,
}

export const DateCard: FC<IDateCard> = ({
  person,
  onClick,
  isCompany = false,
}) => {
  const dispatch = useDispatch();
  const { push } = useRouter();

  const { colors } = useTheme();
  const [t] = useTranslation('likes', { keyPrefix: 'date_card' });

  const user = useSelector(state => state.profile.user);
  const invite = person.inviteData ?? person.findCompanyData;

  const handleOpenChat = (id: number) => () => {
    dispatch(setCurrentChat(null));
    push(`/chats/${id}`);
  };

  const handleCheckChat = async userId => {
    try {
      const { chatId } = await chatAPI.checkChat({}, { userId });

      if (chatId) {
        handleOpenChat(chatId)();
        return;
      }

      const { chatId: createdChatId } = await chatAPI.createChat(
        { type: 'mutual' },
        { personID: userId, type: 'mutual' },
      );

      handleOpenChat(createdChatId)();
    } catch (error) {
      if (error.response?.status === 423) {
        await toastService.show({
          title: 'Ошибка',
          description: 'Твоя анкета не размещена',
          type: 'error',
        });
      }
    }
  };

  const renderTitle = () => {
    if (!invite) return '';

    const isIncoming = isCompany
      ? invite.type === DateDirection.PERSON_INVITE
      : invite.type === DateDirection.USER_INVITE;
    const isAccepted = isCompany
      ? !invite.isAccept
      : invite.status === DateStatus.ACCEPTED;

    const placeTitle = invite.title || t('place_unknown');
    const genderKey = person.gender === Gender.FEMALE ? 'female' : 'male';
    const userGenderKey = user.gender === Gender.FEMALE ? 'female' : 'male';

    if (isCompany) {
      if (isIncoming) {
        return isAccepted
          ? t(`company.you_joined.${userGenderKey}`, {
              name: person.name,
              place: placeTitle,
            })
          : t('company.they_looking', {
              name: person.name,
              place: placeTitle,
            });
      } else {
        return t(`company.they_joined.${genderKey}`, {
          name: person.name,
          place: placeTitle,
        });
      }
    }

    if (isIncoming) {
      return isAccepted
        ? t(`date.they_invited.${genderKey}_accepted`, {
            name: person.name,
            place: placeTitle,
          })
        : t(`date.they_invited.${genderKey}`, {
            name: person.name,
            place: placeTitle,
          });
    } else {
      return t(`date.you_invited.${userGenderKey}`, {
        name: person.name,
        place: placeTitle,
      });
    }
  };

  return (
    <Container>
      <PersonContainer onClick={onClick}>
        <PersonAvatar
          src={person.photo}
          width={100}
          height={100}
          alt={person.name}
        />

        <DateInformation>
          {renderTitle()}{' '}
          {invite.status === DateStatus.ACCEPTED && (
            <CheckIcon color={colors.surfaceSuccess} />
          )}
        </DateInformation>
      </PersonContainer>
      <Place place={person.inviteData ?? person.findCompanyData} isShortPlace />
      {invite.status === DateStatus.ACCEPTED && (
        <ContactWrapper>
          <SocialButton onClick={() => handleCheckChat(person.userId)}>
            <Image src={telegram} alt="соцсеть" />
            <SocialTypo>Написать</SocialTypo>
          </SocialButton>
        </ContactWrapper>
      )}
    </Container>
  );
};

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px;
  gap: 12px;
  background: ${color('surfaceLight')};
  border-radius: 16px;
`;

export const PersonContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const PersonAvatar = styled(Image)`
  width: 44px;
  height: 44px;
  border-radius: 40px;
  border: 1px solid ${color('surfaceBrand')};
  object-fit: cover;
`;

export const DateInformation = styled(MainText)`
  font-family: Gilroy-Semibold, sans-serif;
  color: ${color('textMain')};
  width: calc(100% - 50px);
`;
