import { FC, useState } from 'react';
import { INotification, NotificationTypes } from '@/shared/types/notifications';
import { Button, MainText } from '@/shared/ui';
import { IPerson } from '@/shared/types/matching';
import { placesAPI } from '@/app/places/api';
import { hideModal, showModal } from '@/entities/modal';
import { PersonInformationModal } from '@/features/person-information-modal';
import { useDispatch } from 'react-redux';
import { placesModals } from '@/features/places-modals';
import { useRouter } from 'next/navigation';
import { updateLikesSection } from '@/entities/matching';
import { Gender } from '@/shared/types/user';
import {
  ButtonsWrapper,
  ClickableText,
  DescriptionText,
  Photo,
  TitleText,
  Wrapper,
} from './styled';
import { useTranslation } from 'react-i18next';
import { TelegramWrapper } from '@/features/common-modals/mutual-like-modal/ui/styled';
import { TelegramIcon } from '@/features/common-modals/mutual-like-modal/ui/static/icons';
import { setCurrentChat } from '@/entities/socket';
import { chatAPI } from '@/shared/lib/api/chat-api';
import { toastService } from '@/shared/lib/toast';
import { useTheme } from 'styled-components';

interface ActiveInvitationModalProps {
  notification: INotification;
  person: IPerson;
}

export const ActiveInvitationModal: FC<ActiveInvitationModalProps> = ({
  notification,
  person,
}) => {
  const dispatch = useDispatch();
  const { push } = useRouter();
  const [t] = useTranslation('places', {
    keyPrefix: 'modals.active_invitation',
  });

  const { colors } = useTheme();

  const onClose = () => dispatch(hideModal());

  const { place, inviteId } = notification;
  const [success, setSuccess] = useState<boolean>(false);

  const handleAnswer = (answer: 'confirm' | 'cancel') => async () => {
    if (answer === 'cancel') {
      onClose();
      return;
    }

    if (notification.type === NotificationTypes.ACTIVE_INVITATION) {
      await placesAPI.answer({}, { inviteId, answer });

      push('/likes');
      dispatch(updateLikesSection('invites'));

      onClose();
      return;
    }

    await placesAPI.answerCompany({
      place_id: place.id,
      person_id: person.userId,
    });

    setSuccess(true);
  };

  const handleOpenPerson = () => {
    dispatch(
      showModal({
        component: PersonInformationModal,
        props: { person, hasEmptyPaddings: true },
      }),
    );
  };

  const handleOpenPlace = async () => {
    const currentPlace = await placesAPI.place({}, { placeID: place.id });

    dispatch(
      showModal({
        component: placesModals.place,
        props: { place: currentPlace, hasPaddings: false },
      }),
    );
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

  return (
    <>
      <Wrapper>
        <TitleText>{t('title')}</TitleText>

        <Photo
          src={person.photos[0]}
          alt={person.name}
          width={300}
          height={300}
        />
        <DescriptionText>
          <ClickableText onClick={handleOpenPerson}>
            {person.name}
          </ClickableText>
          {notification.type === NotificationTypes.ACTIVE_INVITATION
            ? t(
                `description_${
                  person.gender === Gender.MALE ? 'male' : 'female'
                }`,
                { name: '' },
              )
            : t('looking_for_company')}
        </DescriptionText>
        <DescriptionText onClick={handleOpenPlace}>
          Место встречи - <ClickableText> {place.name}</ClickableText>
        </DescriptionText>
        {success || !notification.isAccept ? (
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
            <ClickableText onClick={handleAnswer('cancel')}>
              {t('button_cancel')}
            </ClickableText>
          </>
        )}
      </Wrapper>
    </>
  );
};
