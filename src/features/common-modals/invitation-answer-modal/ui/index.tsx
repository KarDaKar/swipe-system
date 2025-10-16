import { FC, useEffect, useState } from 'react';
import { Button, MainText, SmallText } from '@/shared/ui';
import { IPerson } from '@/shared/types/matching';
import { placesAPI } from '@/app/places/api';
import { hideModal } from '@/entities/modal';
import { useDispatch } from 'react-redux';
import {
  ButtonsWrapper,
  ClickableText,
  DescriptionText,
  PersonContainer,
  Photo,
  TitleText,
  Wrapper,
} from './styled';
import { Nullable } from '@/shared/types/global';
import { IPlace } from '@/shared/types/places';
import { Place } from '@/ui/place';
import { usePersonCard } from '@/shared/lib/hooks';
import { useTranslation } from 'react-i18next';
import { TelegramWrapper } from '@/features/common-modals/mutual-like-modal/ui/styled';
import { TelegramIcon } from '@/features/common-modals/mutual-like-modal/ui/static/icons';
import { setCurrentChat } from '@/entities/socket';
import { chatAPI } from '@/shared/lib/api/chat-api';
import { toastService } from '@/shared/lib/toast';
import { useRouter } from 'next/navigation';
import { useTheme } from 'styled-components';

interface ActiveInvitationModalProps {
  invitation: unknown;
  person: IPerson;
}

export const InvitationAnswerModal: FC<ActiveInvitationModalProps> = ({
  invitation,
  person,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('places', {
    keyPrefix: 'modals.active_invitation',
  });

  const onClose = () => dispatch(hideModal());
  const onOpenPerson = usePersonCard();
  const { placeId, inviteId } = invitation;
  const [success, setSuccess] = useState<boolean>(false);
  const [place, setPlace] = useState<Nullable<IPlace>>(null);

  const { push } = useRouter();
  const { colors } = useTheme();

  const handleAnswer = (answer: 'confirm' | 'cancel') => async () => {
    if (answer === 'cancel') {
      onClose();
      return;
    }

    if (!invitation.isAccept) {
      await placesAPI.answer({}, { inviteId, answer });

      onClose();
      return;
    }

    await placesAPI.answerCompany({
      place_id: placeId,
      person_id: person.userId,
    });

    setSuccess(true);
  };

  const handleOpenPlace = async () => {
    const currentPlace = await placesAPI.place({}, { placeID: placeId });

    setPlace(currentPlace);
  };

  const handleOpenChat = (id: number) => () => {
    dispatch(setCurrentChat(null));
    dispatch(hideModal('force'));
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

  useEffect(() => {
    handleOpenPlace();
  }, []);
  return (
    <>
      <Wrapper>
        <TitleText>{t('title')}</TitleText>
        <PersonContainer onClick={onOpenPerson(person.userId, 'invites')}>
          <Photo
            src={person.photos[0]}
            alt={person.name}
            width={300}
            height={300}
          />
          <DescriptionText>
            <ClickableText>
              {person.name}, {person.age}
            </ClickableText>
            <SmallText>
              {!invitation.isAccept
                ? t('person_invited')
                : t('looking_for_company')}
            </SmallText>
          </DescriptionText>
        </PersonContainer>

        {place && <Place place={place} hasButtons={false} />}
        {success || !invitation.isAccept ? (
          <div
            style={{
              display: 'flex',
              width: '100%',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}>
            <TelegramWrapper
              style={{ background: colors.surfaceBackgroundSecondary }}
              onClick={() => handleCheckChat(person.userId)}
              target="_blank"
              rel="noopener noreferrer">
              <TelegramIcon color={colors.surfaceContrast} />
              <MainText>Написать в чате</MainText>
            </TelegramWrapper>
          </div>
        ) : (
          <>
            <ButtonsWrapper>
              <Button onClick={handleAnswer('confirm')}>
                {t('button_confirm')}
              </Button>
            </ButtonsWrapper>
          </>
        )}
      </Wrapper>
    </>
  );
};
