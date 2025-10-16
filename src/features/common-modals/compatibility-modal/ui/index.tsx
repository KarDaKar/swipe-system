import { FC, useEffect, useState, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled, { useTheme } from 'styled-components';
import { Button, Loader, SectionText, MainText } from '@/shared/ui';
import { profileAPI } from '@/app/(profile)/profile/api';
import { toastService } from '@/shared/lib/toast';
import { IPerson } from '@/shared/types/matching';
import { CompatibilityIcon } from '@/shared/ui/static/icons';
import { color } from '@/shared/lib/themes';
import { TelegramIcon } from '@/features/common-modals/mutual-like-modal/ui/static/icons';
import { commonModals } from '@/features/common-modals';
import { SwiperType } from '@/app/people/api';
import { showModal } from '@/entities/modal';
import { useTranslation } from 'react-i18next';

export const CompatibilityModal: FC<{
  person: IPerson;
  section: SwiperType;
  isShort?: boolean;
}> = ({ person, section, isShort }) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('matching', { keyPrefix: 'modals.compatibility' });

  const user = useSelector(state => state.profile.user);
  const socket = useSelector(state => state.socket.socket);
  const { colors } = useTheme();

  const [compatibilityText, setCompatibilityText] = useState('');
  const [percentage, setPercentage] = useState<number | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isDetailed, setIsDetailed] = useState(false);
  const [messageHeight, setMessageHeight] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);

  const messageQueue = useRef<string[]>([]);
  const isProcessing = useRef(false);

  const processQueue = useCallback(() => {
    if (isProcessing.current) return;
    if (messageQueue.current.length === 0) return;

    isProcessing.current = true;
    setIsTyping(true);

    const processNext = () => {
      if (messageQueue.current.length === 0) {
        isProcessing.current = false;
        setIsTyping(false);
        return;
      }

      const nextChunk = messageQueue.current.shift();
      setCompatibilityText(prev => prev + nextChunk);

      setTimeout(processNext, 60);
    };

    processNext();
  }, []);

  const handleStreaming = useCallback(
    data => {
      if (data.start) {
        setCompatibilityText('');
        setPercentage(null);
        messageQueue.current = [];
        isProcessing.current = false;
        setIsTyping(false);
        return;
      }

      if (data.end) {
        setIsStreaming(false);
        setPercentage(data.percent);
        return;
      }

      messageQueue.current.push(data.content);
      processQueue();
    },
    [processQueue],
  );

  const handleTelegram = () => {
    if (
      person.contacts?.includes('username') &&
      typeof window !== 'undefined'
    ) {
      window.open(`https://t.me/${person.username}`, '_blank');
      return;
    }
    dispatch(
      showModal({
        component: commonModals.purchaseContact,
        options: {},
        props: { contact: 1, person, section },
      }),
    );
  };

  const handleDetailedAnalysis = async () => {
    if (!user?.birthday) {
      dispatch(
        showModal({
          component: commonModals.birthdayNeeded,
          props: {},
          options: {},
        }),
      );
      return;
    }

    setIsDetailed(true);
    setCompatibilityText('');
    setPercentage(undefined);
    messageQueue.current = [];
    isProcessing.current = false;
    setIsTyping(false);

    try {
      const response = await profileAPI.generate(
        {},
        { type: 'detailed_mutual', userId: person.userId },
      );

      if (response.streaming && socket) {
        setIsStreaming(true);
        socket.off('user_check_mutual', handleStreaming); // перестраховка
        socket.on('user_check_mutual', handleStreaming);
      } else {
        setIsStreaming(false);
        setCompatibilityText(response.content);
        setPercentage(response.percent);
      }
    } catch (error) {
      await toastService.show({
        type: 'error',
        title: 'Ошибка',
        description: 'Не удалось загрузить детальный анализ',
      });
    }
  };

  const generateCompatibility = async (
    type: 'mutual' | 'detailed_mutual' | 'small_mutual',
  ) => {
    try {
      const response = await profileAPI.generate(
        {},
        { type, userId: person.userId },
      );

      if (response.streaming && socket) {
        setIsStreaming(true);
        setCompatibilityText('');
        socket.off('user_check_mutual', handleStreaming);
        socket.on('user_check_mutual', handleStreaming);
      } else {
        setIsStreaming(false);
        setCompatibilityText(response.content);
        setPercentage(response.percent);
      }
    } catch (error) {
      await toastService.show({
        type: 'error',
        title: 'Ошибка',
        description: 'Не удалось загрузить совместимость',
      });
    }
  };

  useEffect(() => {
    if (isShort) {
      generateCompatibility('small_mutual');
      return;
    }
    if (!isDetailed) {
      generateCompatibility('mutual');
    }

    return () => {
      socket?.off('user_check_mutual', handleStreaming);
    };
  }, [person.userId, socket, isDetailed]);

  useEffect(() => {
    if ((isStreaming || isTyping) && messageRef.current) {
      messageRef.current.scrollTo({
        top: messageRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [compatibilityText, isStreaming]);

  useEffect(() => {
    if (messageRef.current) {
      const newHeight = messageRef.current.scrollHeight;
      const maxHeight = window.innerHeight <= 750 ? 260 : 420;
      setMessageHeight(Math.min(newHeight, maxHeight));
    }
  }, [compatibilityText]);

  return (
    <Container>
      <CaptureContainer ref={modalRef}>
        <Header>
          <Avatar src={user.photos[0].photo} alt={user.name} />
          <CompatibilityIcon color={colors.surfaceBrand} />
          <Avatar src={person.photos[0]} alt={person.name} />
        </Header>

        <PercentContainer>
          <HeaderText>{t('title')}</HeaderText>
          <PercentageText>
            {percentage ? `${percentage}%` : <Loader size={22} />}
          </PercentageText>
        </PercentContainer>

        <MessageSection ref={messageRef} height={messageHeight}>
          {!compatibilityText ? (
            <MessageText>
              {isDetailed
                ? t('generating_detailed_analysis')
                : t('generating_analysis')}
              <LoadingDots />
            </MessageText>
          ) : (
            <MessageText
              dangerouslySetInnerHTML={{
                __html: compatibilityText
                  .replace(/\n\n/g, '<br /><br />')
                  .replace(/\n/g, '<br />'),
              }}
            />
          )}
        </MessageSection>
      </CaptureContainer>

      <Button onClick={handleTelegram}>
        <TelegramIcon color={colors.surfaceStatic} />
        {person.contacts?.includes('username')
          ? person.username
          : t('button_telegram')}
      </Button>
      {!isDetailed && (
        <Button
          onClick={handleDetailedAnalysis}
          buttonTheme="auxiliary"
          disabled={isStreaming || isTyping}>
          <CompatibilityIcon color={colors.surfaceBrand} />
          {t('button_details')}
        </Button>
      )}
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-height: calc(100svh - 100px);
  background: ${color('surfaceBackground')};

  @media(min-width: 1024px) {
    width: 100%;
  }
`;

const CaptureContainer = styled.div`
  display: flex;
  flex-direction: column;
  max-height: calc(100svh - 160px);
  gap: 16px;
`;

const Avatar = styled.img`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 8px;
`;

const HeaderText = styled(SectionText)`
  text-align: center;
`;

const MessageSection = styled.div`
  background: ${color('surfaceLight')};
  border-radius: 16px;
  padding: 16px;
  height: auto;
  max-height: ${({ height }) => height}px;
  overflow: scroll;
  transition: max-height 0.2s ease;

  @media (max-height: 750px) {
    max-height: 260px;
  }
`;

const PercentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
`;

const PercentageText = styled(MainText)`
  color: ${color('textBrand')};
  font-size: 16px;
`;

const MessageText = styled(MainText)`
  font-family: Gilroy-Light, sans-serif;
`;

const LoadingDots = styled.span`
  &::after {
    content: ' ';
    display: inline-block;
    width: 1ch;
    text-align: left;
    animation: dots 1.5s steps(3, end) infinite;
  }

  @keyframes dots {
    0% {
      content: ' ';
    }
    33% {
      content: '.';
    }
    66% {
      content: '..';
    }
    100% {
      content: '...';
    }
  }
`;
