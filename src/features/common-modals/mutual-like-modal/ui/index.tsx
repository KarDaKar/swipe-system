import { FC } from 'react';
import { TelegramIcon } from './static/icons';
import { ModalSystemProps } from '@/shared/types/modal';
import { IPerson } from '@/shared/types/matching';
import { MainText } from '@/shared/ui';
import { useTheme } from 'styled-components';
import { toastService } from '@/shared/lib/toast';
import {
  Wrapper,
  TextWrapper,
  TitleText,
  Avatar,
  TelegramWrapper,
  BasicCard,
  DescriptionText,
  PinnedText,
} from './styled';
import { setCurrentChat } from '@/entities/socket';
import { chatAPI } from '@/shared/lib/api/chat-api';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { hideModal } from '@/entities/modal';

interface MutualLikeModalProps extends ModalSystemProps {
  person: IPerson;
}

export const MutualLikeModal: FC<MutualLikeModalProps> = ({ person }) => {
  const dispatch = useDispatch();
  const { push } = useRouter();

  const t = {
    title: 'Взаимная симпатия!',
    description: 'Вы и <0>{{ name }}</0> нравитесь друг другу',
    telegram: '{{ username }}',
    instruction: 'Самое время начать общение',
    button_to_likes: 'В симпатии',
    button_what_to_say: 'Как начать диалог?',
  };

  const { colors } = useTheme();

  const { name, photos, userId } = person;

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
    <Wrapper>
      <Avatar src={photos[0]} width={500} height={500} alt={name} />
      <BasicCard>
        <TitleText>{t.title}</TitleText>
        <TextWrapper>
          <PinnedText>
            <DescriptionText>Ты и {name} нравитесь друг другу</DescriptionText>
            <DescriptionText>{t.instruction}</DescriptionText>
          </PinnedText>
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
              onClick={() => handleCheckChat(userId)}
              target="_blank"
              rel="noopener noreferrer">
              <TelegramIcon color={colors.surfaceContrast} />
              <MainText>Написать в чате</MainText>
            </TelegramWrapper>
          </div>
        </TextWrapper>
      </BasicCard>
    </Wrapper>
  );
};

export const CopyIcon = ({ color }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none">
    <path
      d="M16 12.9V17.1C16 20.6 14.6 22 11.1 22H6.9C3.4 22 2 20.6 2 17.1V12.9C2 9.4 3.4 8 6.9 8H11.1C14.6 8 16 9.4 16 12.9Z"
      fill={color}
    />
    <path
      opacity="0.4"
      d="M17.0998 2H12.8998C9.44976 2 8.04977 3.37 8.00977 6.75H11.0998C15.2998 6.75 17.2498 8.7 17.2498 12.9V15.99C20.6298 15.95 21.9998 14.55 21.9998 11.1V6.9C21.9998 3.4 20.5998 2 17.0998 2Z"
      fill={color}
    />
  </svg>
);
