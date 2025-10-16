import Image from 'next/image';
import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { Button, SectionText, SmallText } from '@/shared/ui';
import { useCountdown } from '@/shared/lib/hooks';
import { hideModal, showModal } from '@/entities/modal';
import { SubscriptionModal } from '@/ui/subscription-modal';
import { SubscriptionType } from '@/shared/types/global';
import { useDispatch } from 'react-redux';
import { useMemo } from 'react';
import { updateMatchingSection } from '@/entities/matching';
import { useRouter } from 'next/navigation';

export const LikesLimitedModal = ({ expiresAt = 3600 }) => {
  const dispatch = useDispatch();
  const { push } = useRouter();

  const { hours, minutes, seconds } = useCountdown(expiresAt);

  const formatTime = () => {
    if (hours > 0) {
      return `${hours} ч ${minutes} мин ${seconds} сек`;
    }
    if (minutes > 0) {
      return `${minutes} мин ${seconds} сек`;
    }
    return `${seconds} сек`;
  };

  const handleGoToOnline = () => {
    dispatch(updateMatchingSection('online'));
    push('/people');

    dispatch(hideModal());
  };

  const removeLimit = () => {
    dispatch(
      showModal({
        component: SubscriptionModal,
        props: {
          subscription: {
            name: 'ULTRA',
            type: SubscriptionType.PREMIUM,
            isTopSeller: true,
            id: SubscriptionType.PREMIUM,
          },
        },
      }),
    );
  };

  return (
    <Container>
      <Graphics
        src={require('./static/hearts.webp')}
        width={500}
        height={400}
        alt="like"
      />
      <SectionText style={{ margin: '12px 0 24px' }}>
        Ты лайкаешь слишком часто, будь избирательнее!
      </SectionText>
      <SmallText>Новые лайки откроем через</SmallText>
      <Timer>{formatTime()}</Timer>
      <ButtonContainer>
        <Button onClick={removeLimit}>Снять ограничение</Button>
        <Button buttonTheme="auxiliary" onClick={handleGoToOnline}>
          Посмотреть, кто онлайн
        </Button>
      </ButtonContainer>
    </Container>
  );
};

const Graphics = styled(Image)`
  width: 100%;
  height: 100px;
  object-fit: contain;
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const Timer = styled.div`
  padding: 8px 16px;
  margin-top: 8px;
  margin-bottom: 36px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${color('surfaceBackgroundSecondary')};
  color: ${color('textMain')};
`;

const ButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 8px;
  margin-bottom: 24px;
`;
