import React, { FC, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { Button, MainText, SecondaryText, SectionText } from '@/shared/ui';
import { ITask } from '@/shared/types/tasks';
import { useRouter } from 'next/navigation';
import { updateLikesSection, updateMatchingSection } from '@/entities/matching';
import { useDispatch } from 'react-redux';
import { CoinIcon } from '@/shared/ui/static/icons';
import { color } from '@/shared/lib/themes';
import { hideModal, showModal } from '@/entities/modal';
import { RewardImage } from '@/ui/task/ui/styled';
import { profileAPI } from '@/app/(profile)/profile/api';
import { EntryBonusModal } from '@/shared/lib/hooks/use-entry-bonus';
import Lottie from 'lottie-react';
import { GeolocationAccess } from '@/features/geolocation-access';

enum DAILY_BONUS_STATUS {
  DISABLED,
  LOW_RATING,
  ALREADY_COLLECTED,
  ALLOWED,
}

const renderPromotionImages = type => {
  if (type === 'money') {
    return <Lottie animationData={require('./dushcoin.json')} loop autoplay />;
  }

  if (type === 'ultra') {
    return (
      <RewardImage
        src={require('./ultra.png')}
        width={100}
        height={100}
        alt="ultra"
      />
    );
  }

  if (type === 'vip') {
    return (
      <RewardImage
        src={require('./vip.png')}
        width={100}
        height={100}
        alt="ultra"
      />
    );
  }

  if (type === 'likes') {
    return (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path
          d="M16.44 3.1001C14.63 3.1001 13.01 3.98008 12 5.33008C10.99 3.98008 9.37 3.1001 7.56 3.1001C4.49 3.1001 2 5.60009 2 8.69009C2 9.88009 2.19 10.9801 2.52 12.0001C4.1 17.0001 8.97 19.9901 11.38 20.8101C11.72 20.9301 12.28 20.9301 12.62 20.8101C15.03 19.9901 19.9 17.0001 21.48 12.0001C21.81 10.9801 22 9.88009 22 8.69009C22 5.60009 19.51 3.1001 16.44 3.1001Z"
          fill="red"
        />
      </svg>
    );
  }
  if (type === 'telegram') {
    return (
      <RewardImage
        src={require('./contact.png')}
        width={100}
        height={100}
        alt="ultra"
      />
    );
  }

  return null;
};
export const ChallengeModal: FC<{ task: ITask }> = ({ task }) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('bonuses', {
    keyPrefix: 'challenges.reward_information',
  });
  const { push } = useRouter();
  const rewardText = t(`${task.awardsType}_prize`, {
    count: task.awardsCount,
  });

  const descriptionText = t(`${task.awardsType}_description`, {
    count: task.awardsCount,
    reward:
      task.awardsType === 'money'
        ? t('coins', { count: task.awardsCount })
        : task.awardsCount,
  });

  const handleGoToTask = useCallback(() => {
    if (task.linkUrl) {
      if (typeof window === 'undefined') {
        return;
      }

      window?.open(task.linkUrl, '_blank');
      return;
    }

    if (task.type === 'daily') {
      const onLoadBonus = async () => {
        try {
          const bonusData = await profileAPI.getEntryBonus(
            {},
            {},
            { forceRefresh: true },
          );

          if (
            [
              DAILY_BONUS_STATUS.ALREADY_COLLECTED,
              DAILY_BONUS_STATUS.DISABLED,
            ].includes(bonusData.allowed)
          ) {
            return;
          }

          dispatch(
            showModal({
              component: EntryBonusModal,
              props: {
                bonusData,
                instruction:
                  bonusData.allowed === DAILY_BONUS_STATUS.LOW_RATING
                    ? 'Подтверди свою личность, чтобы получать ежедневный бонус'
                    : null,
              },
            }),
          );
        } catch (error) {
          console.error('Failed to fetch entry bonus:', error);
        }
      };

      onLoadBonus();
      return;
    }

    if (!task.actionUrl) return;

    try {
      const cleanUrl = task.actionUrl.replace('soul://', '');
      const [path, rawQuery] = cleanUrl.split('?');
      const query = Object.fromEntries(new URLSearchParams(rawQuery));

      switch (path) {
        case 'matching':
          if (query.type === 'nearby') {
            dispatch(
              showModal({
                component: GeolocationAccess,
                props: {},
                options: {},
              }),
            );

            return;
          }
          dispatch(updateMatchingSection?.(query.type));
          push('/people');
          break;

        case 'profile':
          push('/profile');
          break;

        case 'feed':
          push('/feed');
          break;

        case 'places':
          push('/places');
          break;

        case 'likes':
          dispatch(updateLikesSection?.(query.type));
          push('/likes');
          break;

        case 'friends':
          push('profile/friends');
          break;

        default:
          console.warn('Unknown task action path:', path);
          break;
      }
    } catch (e) {
      console.error('Error parsing action_url:', e);
    }
  }, [task]);

  return (
    <Container>
      <SectionText>{t('title')}</SectionText>
      <RewardContainer>
        <PrizeBlock>
          {renderPromotionImages(task.awardsType)}
          <PrizeText>{rewardText}</PrizeText>
        </PrizeBlock>
        <DescriptionText>{descriptionText}</DescriptionText>
      </RewardContainer>
      <ButtonWrapper>
        <Button onClick={handleGoToTask}>{t('go_to_task')}</Button>
      </ButtonWrapper>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`;

const DescriptionText = styled(SecondaryText)`
  font-family: Gilroy-Semibold, sans-serif;
`;

const PrizeText = styled(MainText)`
  font-family: Gilroy-Bold, sans-serif;
  color: ${color('surfaceBrand')};
`;

const PrizeBlock = styled.div`
  border-radius: 12px 12px;
  padding: 8px 8px;
  height: 64px;
  min-width: 64px;
  align-items: center;
  justify-content: space-between;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 13px;
  position: relative;
  text-align: center;
  background: ${color('surfaceBackgroundAuxiliary')};
`;
const RewardContainer = styled.div`
  display: flex;
  padding: 8px 40px 8px 8px;
  align-items: center;
  gap: 12px;
  align-self: stretch;
  background: ${color('surfaceLight')};
  border-radius: 12px;
`;
const ButtonWrapper = styled.div`
  padding: 16px 16px 32px;
  width: 100%;
`;
