import { FC, useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';
import { useTheme } from 'styled-components';
import { ITask, TaskStatus } from '@/shared/types/tasks';
import { useDispatch } from 'react-redux';
import { updateUser } from '@/entities/profile';
import { updateLikesSection, updateMatchingSection } from '@/entities/matching';
import { showModal } from '@/entities/modal';
import { bonusesAPI } from '@/shared/lib/api/bonuses-api';
import { profileAPI } from '@/app/(profile)/profile/api';
import { EntryBonusModal } from '@/shared/lib/hooks/use-entry-bonus';
import { toastService } from '@/shared/lib/toast';
import {
  ArrowContainer,
  CheckmarkWrapper,
  Container,
  FilledProgressBar,
  PartnerLogo,
  ProgressBar,
  ProgressWrapper,
  RewardText,
  RewardWrapper,
  TaskContainer,
  TaskText,
  TaskWrapper,
} from './styled';
import { GeolocationAccess } from '@/features/geolocation-access';
import { renderPromotionImages } from '@/ui/task/ui/render-image';

import { Loader } from '@/shared/ui';

enum DAILY_BONUS_STATUS {
  DISABLED,
  LOW_RATING,
  ALREADY_COLLECTED,
  ALLOWED,
}

interface TaskProps {
  task: ITask;

  onCollect(): void;
}

export const Task: FC<TaskProps> = ({ task, onCollect }) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('bonuses', { keyPrefix: 'challenges' });
  const { colors } = useTheme();
  const { push } = useRouter();

  const [isChallengeLoading, setIsChallengeLoading] = useState(false);

  const { title, progress: taskCompletion, status, prize, actionUrl } = task;

  const progress = Math.min(
    100,
    (taskCompletion.current / taskCompletion.required) * 100,
  );

  const onCheck = async () => {
    const response = await bonusesAPI.check({}, { id: task.id });
    if (response.status === TaskStatus.READY) {
      await handleCollectReward();
    } else {
      toastService.show({
        type: 'error',
        title: 'Задание не выполнено',
        description: 'Пока что не удалось подтвердить выполнение задания',
      });
    }
  };

  const onAdNotFound = () => {
    toastService.show({
      type: 'error',
      title: 'Реклама не найдена',
      description: 'К сожалению, пока нет доступной рекламы',
    });
  };

  const handleGoToTask = useCallback(() => {
    if (['advert', 'adsgram'].includes(task.type)) {
      if (isChallengeLoading) {
        return;
      }
      setIsChallengeLoading(true);

      setTimeout(() => {
        setIsChallengeLoading(false);
        onAdNotFound();
      }, 5000);

      if (task.type === 'adsgram') {
        // showAd();
      }
      return;
    }

    if (task.linkUrl) {
      if (typeof window === 'undefined') {
        return;
      }

      window?.open(task.linkUrl, '_blank');

      if (task.type === 'link_reward') {
        handleCollectReward();
      }

      return;
    }

    if (task.type === 'daily_bonus') {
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
            toastService.show({
              type: 'information',
              title: 'Ты уже получал бонус',
              description: 'Вернись завтра или выполни другие челленджи',
            });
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

  const handleCollectReward = async () => {
    if (task.type === 'daily_bonus') {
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
            toastService.show({
              type: 'information',
              title: 'Ты уже получал бонус',
              description: 'Вернись завтра или выполни другие челленджи',
            });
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

    const { balance } = await bonusesAPI.collect({}, { id: task.id });
    dispatch(updateUser({ balance }));

    onCollect();
  };

  return (
    <TaskContainer
      style={{ opacity: status === TaskStatus.COLLECTED ? 0.4 : 1 }}
      onClick={
        status === TaskStatus.DEFAULT
          ? handleGoToTask
          : status === TaskStatus.READY
            ? handleCollectReward
            : undefined
      }>
      <Container isActive={status !== TaskStatus.COLLECTED}>
        {task.logo && (
          <RewardWrapper
            style={{
              transition: 'background 0.3s ease',
              backgroundColor: colors.surfaceBackgroundAuxiliary,
            }}>
            <PartnerLogo
              src={task.logo}
              width={32}
              height={32}
              alt="partner-logo"
            />
          </RewardWrapper>
        )}
        {status === TaskStatus.READY && (
          <CheckmarkWrapper
            style={{
              backgroundColor: colors.surfaceSuccess,
            }}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none">
              <path
                d="M10.5814 15.5796C10.3814 15.5796 10.1914 15.4996 10.0514 15.3596L7.22141 12.5296C6.93141 12.2396 6.93141 11.7596 7.22141 11.4696C7.51141 11.1796 7.99141 11.1796 8.28141 11.4696L10.5814 13.7696L15.7214 8.62961C16.0114 8.33961 16.4914 8.33961 16.7814 8.62961C17.0714 8.91961 17.0714 9.39961 16.7814 9.68961L11.1114 15.3596C10.9714 15.4996 10.7814 15.5796 10.5814 15.5796Z"
                fill="white"
              />
            </svg>
          </CheckmarkWrapper>
        )}

        <TaskWrapper style={{ paddingLeft: task.logo ? '50px' : '0' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingRight: '20px',
            }}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}>
              {!isChallengeLoading ? (
                <TaskText isCompleted={status === TaskStatus.COLLECTED}>
                  {title}
                </TaskText>
              ) : (
                <Loader size={20} />
              )}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 4,
                }}>
                {renderPromotionImages(task.awardsType)}

                <RewardText
                  style={{
                    fontSize: '14px',
                    fontFamily: 'Gilroy-Bold, sans-serif',
                  }}
                  color={
                    status === TaskStatus.COLLECTED
                      ? colors.textMain
                      : colors.textMain
                  }>
                  +
                  {['vip', 'ultra'].includes(task.awardsType)
                    ? t('reward_days', { count: task.awardsCount })
                    : task.awardsType === 'likes'
                      ? t('reward_like', { count: task.awardsCount })
                      : task.awardsCount}
                </RewardText>
              </div>
            </div>
            {task.status === TaskStatus.READY && (
              <ArrowContainer>
                <RewardText
                  style={{ fontSize: '12px' }}
                  color={colors.textBrand}>
                  {t('button_collect')}
                </RewardText>
              </ArrowContainer>
            )}
            {task.status !== TaskStatus.READY && task.needCheck && (
              <ArrowContainer
                onClick={e => {
                  e.preventDefault();
                  e.stopPropagation();
                  onCheck();
                }}>
                <RewardText
                  style={{ fontSize: '12px' }}
                  color={colors.textBrand}>
                  Проверить
                </RewardText>
              </ArrowContainer>
            )}
          </div>
          <ProgressWrapper>
            <ProgressBar>
              <FilledProgressBar progress={progress} />
            </ProgressBar>
          </ProgressWrapper>
        </TaskWrapper>
      </Container>
    </TaskContainer>
  );
};
