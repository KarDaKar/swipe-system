import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Image from 'next/image';
import styled, { keyframes, useTheme } from 'styled-components';
import { profileAPI } from '@/app/(profile)/profile/api';
import { hideModal, showModal } from '@/entities/modal';
import {
  Button,
  HeadlineText,
  MainText,
  SectionText,
  SmallText,
} from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import { Swiper, SwiperSlide } from 'swiper/react';
import { ifProp } from 'styled-tools';
import { updateUser } from '@/entities/profile';
import { CheckIcon } from '@/ui/user-card/ui/static/icons';
import { toastService } from '@/shared/lib/toast';
import { useTranslation } from 'react-i18next';
import { handleVerificationLinking } from '@/app/apiConfig';

enum DAILY_BONUS_STATUS {
  DISABLED,
  LOW_RATING,
  ALREADY_COLLECTED,
  ALLOWED,
}

const PAUSE_TIME = 15_000;
export const useEntryBonus = () => {
  const dispatch = useDispatch();
  const user = useSelector(state => state.profile.user);

  useEffect(() => {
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

    setTimeout(() => {
      if (!user) {
        return;
      }

      onLoadBonus();
    }, PAUSE_TIME);
  }, [dispatch]);
};

export const EntryBonusModal = ({ bonusData, instruction }) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const [t] = useTranslation('common', { keyPrefix: 'daily' });

  const swiperRef = useRef(null);

  const [currentlyCollecting, setCurrentlyCollecting] = useState(null);
  const [rewards, setRewards] = useState(bonusData.rewards);

  const handleCollect = day => async () => {
    try {
      setCurrentlyCollecting(day);
      const { balance } = await profileAPI.collectBonus();
      dispatch(updateUser({ balance }));

      setCurrentlyCollecting(null);
      setRewards(prevRewards =>
        prevRewards.map(reward =>
          reward.day === day ? { ...reward, isCollected: true } : reward,
        ),
      );
      await toastService.show({
        title: t('toast.success.title'),
        description: t('toast.success.description'),
        type: 'success',
      });
    } catch (e) {
      if (e.response?.status === 423) {
        await toastService.show({
          title: t('toast.error.title'),
          description: t('toast.error.message'),
          type: 'error',
        });
      }
    }
  };

  const handleProfile = () => {
    handleVerificationLinking();
    dispatch(hideModal());
  };

  useEffect(() => {
    if (swiperRef.current) {
      const indexToScroll = Math.max(bonusData.day - 2, 0);
      swiperRef.current.slideTo(indexToScroll, 500);
    }
  }, [bonusData.day]);

  return (
    <ModalWrapper>
      <SectionText>{t('title')}</SectionText>
      <SmallText>{t('description')}</SmallText>

      <Swiper
        style={{ margin: '12px -16px 0 0' }}
        onSwiper={swiper => (swiperRef.current = swiper)}
        spaceBetween={10}
        slidesPerView={'auto'}>
        {rewards.map(reward => (
          <SwiperSlide
            key={reward.day}
            style={{
              minWidth: '140px',
              maxWidth: '140px',
              width: 'fit-content',
              marginRight: reward.day === 14 ? '32px' : '0',
            }}>
            <RewardItem
              isCollected={reward.isCollected}
              isToday={bonusData.day === reward.day}>
              <DayText isCollected={reward.isCollected}>
                {bonusData.day === reward.day
                  ? t('today')
                  : t('day', { count: reward.day })}
                {reward.isCollected ? (
                  <CheckIcon color={colors.surfaceStatic} />
                ) : null}
              </DayText>
              <div style={{ position: 'absolute', top: '32px' }}>
                <Effects
                  color={
                    reward.isCollected
                      ? colors.surfaceSuccess
                      : colors.surfaceBrand
                  }
                />
              </div>
              <Image
                src={require('@/shared/ui/static/images/dushcoin.png')}
                width={32}
                height={32}
                alt="coin"
              />
              <RewardAmount
                collecting={currentlyCollecting === reward.day}
                isCollected={reward.isCollected}>
                {reward.money}
              </RewardAmount>
            </RewardItem>
          </SwiperSlide>
        ))}
      </Swiper>
      {instruction ? (
        <InstructionWrapper>
          <SmallText style={{ color: colors.textError }}>
            {t('instruction')}
          </SmallText>
          <Button onClick={handleProfile}>{t('goToProfile')}</Button>
        </InstructionWrapper>
      ) : (
        bonusData.status === 1 && (
          <Button
            onClick={handleCollect(bonusData.day)}
            disabled={
              currentlyCollecting ||
              rewards.find(r => r.day === bonusData.day)?.isCollected
            }>
            {currentlyCollecting ? t('collecting') : t('collectBonus')}
          </Button>
        )
      )}
    </ModalWrapper>
  );
};

const shake = keyframes`
    0% {
        transform: translateX(0);
    }
    25% {
        transform: translateX(-5px);
    }
    50% {
        transform: translateX(5px);
    }
    75% {
        transform: translateX(-5px);
    }
    100% {
        transform: translateX(0);
    }
`;

const ModalWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-radius: 16px;
  width: calc(100vw - 32px);

  max-width: 600px;
`;

const DayText = styled(MainText)`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 4px 0;
  border-radius: 16px 16px 0 0;
  gap: 4px;
  color: ${ifProp('isCollected', color('textButton'), color('textButton'))};
  background: ${ifProp(
    'isCollected',
    color('surfaceSuccess'),
    color('surfaceBrand'),
  )};
  width: 100%;
  font-family: Gilroy-Semibold, sans-serif;
`;

const RewardItem = styled.div`
  display: flex;
  position: relative;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;
  width: 140px;
  border-radius: 16px;
  transition: all 250ms ease;
  background: ${color('surfaceLight')};
`;

const RewardAmount = styled(HeadlineText)`
  font-size: 28px;
  line-height: 28px;
  font-weight: bold;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
  font-family: Gilroy-Bold, sans-serif;
  animation: ${props => (props.collecting ? shake : 'none')} 0.5s ease infinite;
  color: ${ifProp('isCollected', color('textSuccess'), color('textBrand'))};
  margin-bottom: 12px;
`;

const InstructionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Effects = ({ color }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="140"
    height="104"
    viewBox="0 0 140 104"
    fill="none">
    <path
      opacity="0.2"
      d="M55.6973 8.8991L53.9052 11.7982L55.6973 14.6973L52.7982 12.9052L49.8991 14.6973L51.6912 11.7982L49.8991 8.8991L52.7982 10.6912L55.6973 8.8991Z"
      fill={color}
    />
    <path
      opacity="0.2"
      d="M90.8991 9.8991L92.6912 12.7982L90.8991 15.6973L93.7982 13.9052L96.6973 15.6973L94.9052 12.7982L96.6973 9.8991L93.7982 11.6912L90.8991 9.8991Z"
      fill={color}
    />
    <path
      opacity="0.2"
      d="M46.8571 28.619L43.3836 34.238L46.8571 39.857L41.238 36.3836L35.619 39.857L39.0925 34.238L35.619 28.619L41.238 32.0925L46.8571 28.619Z"
      fill={color}
    />
    <path
      opacity="0.2"
      d="M106.857 28.619L103.384 34.238L106.857 39.857L101.238 36.3836L95.619 39.857L99.0925 34.238L95.619 28.619L101.238 32.0925L106.857 28.619Z"
      fill={color}
    />
    <path
      opacity="0.2"
      d="M118.222 10.2219L122.686 17.4438L118.222 24.6657L125.444 20.2014L132.666 24.6657L128.201 17.4438L132.666 10.2219L125.444 14.6862L118.222 10.2219Z"
      fill={color}
    />
    <path
      opacity="0.2"
      d="M6.91702 11.917L11.1929 18.834L6.91702 25.7511L13.834 21.4752L20.7511 25.7511L16.4752 18.834L20.7511 11.917L13.834 16.1929L6.91702 11.917Z"
      fill={color}
    />
  </svg>
);
