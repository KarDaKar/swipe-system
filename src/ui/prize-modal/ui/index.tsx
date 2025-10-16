import React from 'react';
import Image from 'next/image';
import { useDispatch } from 'react-redux';
import styled, { useTheme } from 'styled-components';
import { Button, SecondaryText, SectionText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import { hideModal } from '@/entities/modal';
import { useTranslation } from 'react-i18next';
import { CompanyIcon } from '@/shared/lib/toast/static/icons';
import { InviteIcon, SuperLikeIcon } from '@/features/card-swiper/ui/icons';
import { RewardImage } from '@/ui/prize/ui/styled';
import { profileAPI } from '@/app/(profile)/profile/api';
import { toastService } from '@/shared/lib/toast';

export const PrizeModal = ({ prize, isFreeSpin }) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();

  const [t] = useTranslation('bonuses', {
    keyPrefix: 'gaming_activities.prize',
  });

  const handleCollectReward = async () => {
    if (prize.status === 1) return;

    try {
      await profileAPI.collectPrize(
        {},
        {
          prizeUniqueId: prize.prizeUniqueId,
        },
      );
    } catch (error: any) {
      const statusCode = error?.response?.status;

      if (statusCode === 424) {
        toastService.show({
          type: 'error',
          title: 'У тебя уже есть подписка',
          description: 'Активировать новый приз с подпиской нельзя.',
        });
      } else if (statusCode === 423) {
        toastService.show({
          type: 'error',
          title: 'Ошибка при сборе приза',
          description:
            'Приз не найден, уже был собран ранее или принадлежит другому пользователю.',
        });
      } else {
        toastService.show({
          type: 'error',
          title: 'Не удалось собрать приз',
          description: 'Попробуй позже или обратись в поддержку.',
        });
      }
    }

    dispatch(hideModal('force'));
  };

  const renderPrize = type => {
    if (type === 'coins') {
      return (
        <RewardBanner
          src={require('./static/coins.webp')}
          width={1000}
          height={1000}
          alt="ultra"
        />
      );
    }

    if (type === 'ultra_sub') {
      return (
        <RewardBanner
          src={require('./static/ultra.webp')}
          width={1000}
          height={1000}
          alt="ultra"
        />
      );
    }

    if (type === 'vip_sub') {
      return (
        <RewardBanner
          src={require('./static/vip.webp')}
          width={1000}
          height={1000}
          alt="ultra"
        />
      );
    }

    if (type === 'likes_view') {
      return (
        <RewardBanner
          src={require('./static/like.webp')}
          width={1000}
          height={1000}
          alt="ultra"
        />
      );
    }
    if (type === 'free_telegram') {
      return (
        <RewardBanner
          src={require('./static/telegram.webp')}
          width={1000}
          height={1000}
          alt="ultra"
        />
      );
    }

    if (type === 'free_feed_company') {
      return (
        <div style={{ zIndex: 2 }}>
          <CompanyIcon color={colors.surfaceBrand} />
        </div>
      );
    }

    if (type === 'free_super_like') {
      return (
        <RewardBanner
          src={require('./static/like.webp')}
          width={1000}
          height={1000}
          alt="ultra"
        />
      );
    }
    if (type === 'free_boost') {
      return (
        <div style={{ zIndex: 2 }}>
          <svg width="32" height="32" viewBox="0 0 64 64" fill="none">
            <path
              opacity="0.4"
              d="M48 54.6667H45.3333V54C45.3333 51.0667 42.9333 48.6667 40 48.6667H34V42.56C33.3333 42.64 32.6667 42.6667 32 42.6667C31.3333 42.6667 30.6667 42.64 30 42.56V48.6667H24C21.0667 48.6667 18.6667 51.0667 18.6667 54V54.6667H16C14.9067 54.6667 14 55.5733 14 56.6667C14 57.76 14.9067 58.6667 16 58.6667H48C49.0933 58.6667 50 57.76 50 56.6667C50 55.5733 49.0933 54.6667 48 54.6667Z"
              fill={colors.surfaceBrand}
            />
            <path
              opacity="0.4"
              d="M14.723 31.04C12.963 30.3733 11.4163 29.28 10.1897 28.0533C7.70967 25.3067 6.08301 22.0267 6.08301 18.1867C6.08301 14.3467 9.09634 11.3333 12.9363 11.3333H14.4297C13.7363 12.7467 13.3363 14.32 13.3363 16V24C13.3363 26.5067 13.8163 28.88 14.723 31.04Z"
              fill={colors.surfaceBrand}
            />
            <path
              opacity="0.4"
              d="M57.9212 18.1867C57.9212 22.0267 56.2946 25.3067 53.8146 28.0533C52.5879 29.28 51.0413 30.3733 49.2812 31.04C50.1879 28.88 50.6679 26.5067 50.6679 24V16C50.6679 14.32 50.2679 12.7467 49.5746 11.3333H51.0679C54.9079 11.3333 57.9212 14.3467 57.9212 18.1867Z"
              fill={colors.surfaceBrand}
            />
            <path
              d="M39.9997 5.33334H23.9997C18.1063 5.33334 13.333 10.1067 13.333 16V24C13.333 34.32 21.6797 42.6667 31.9997 42.6667C42.3197 42.6667 50.6663 34.32 50.6663 24V16C50.6663 10.1067 45.893 5.33334 39.9997 5.33334ZM39.573 22.5333L37.9197 24.56C37.653 24.8533 37.4663 25.44 37.493 25.84L37.653 28.4533C37.7597 30.0533 36.613 30.88 35.1197 30.2933L32.693 29.3333C32.3197 29.2 31.6797 29.2 31.3063 29.3333L28.8797 30.2933C27.3863 30.88 26.2397 30.0533 26.3463 28.4533L26.5063 25.84C26.533 25.44 26.3463 24.8533 26.0797 24.56L24.4263 22.5333C23.3863 21.3067 23.8397 19.9467 25.3863 19.5467L27.9197 18.9067C28.3197 18.8 28.7997 18.4267 29.013 18.08L30.4263 15.8933C31.3063 14.5333 32.693 14.5333 33.573 15.8933L34.9863 18.08C35.1997 18.4267 35.6797 18.8 36.0797 18.9067L38.613 19.5467C40.1597 19.9467 40.613 21.3067 39.573 22.5333Z"
              fill={colors.surfaceBrand}
            />
            <path
              opacity="0.4"
              d="M39.5723 22.5337L37.919 24.5604C37.6523 24.8537 37.4657 25.4404 37.4923 25.8404L37.6523 28.4537C37.759 30.0537 36.6123 30.8804 35.119 30.2937L32.6923 29.3337C32.319 29.2004 31.679 29.2004 31.3057 29.3337L28.879 30.2937C27.3857 30.8804 26.239 30.0537 26.3457 28.4537L26.5057 25.8404C26.5323 25.4404 26.3457 24.8537 26.079 24.5604L24.4257 22.5337C23.3857 21.307 23.839 19.947 25.3857 19.547L27.919 18.907C28.319 18.8004 28.799 18.427 29.0123 18.0804L30.4257 15.8937C31.3057 14.5337 32.6923 14.5337 33.5723 15.8937L34.9857 18.0804C35.199 18.427 35.679 18.8004 36.079 18.907L38.6123 19.547C40.159 19.947 40.6123 21.307 39.5723 22.5337Z"
              fill={colors.surfaceBrand}
            />
          </svg>
        </div>
      );
    }

    if (type === 'gift_bear') {
      return (
        <img
          style={{ width: '128px', zIndex: 2 }}
          src="https://idwyjbqan6cqi.mediwall.org/static_gifts/5170233102089322756/2x/000.png"
          alt=""
        />
      );
    }

    if (type === 'gift_diamond') {
      return (
        <img
          style={{ width: '128px', zIndex: 2 }}
          src="https://idwyjbqan6cqi.mediwall.org/static_gifts/5170521118301225164/2x/000.png"
          alt=""
        />
      );
    }

    if (type === 'premium') {
      return (
        <RewardImage
          style={{ height: '128px', width: '128px' }}
          src={require('./static/premium.png')}
          width={100}
          height={100}
          alt=""
        />
      );
    }
    if (type === 'free_invite') {
      return (
        <div style={{ zIndex: 2 }}>
          <InviteIcon color={colors.surfaceBrand} />;
        </div>
      );
    }

    return null;
  };

  const descriptionText = t(`${prize.type}_description`, {
    count: prize.amount,
    reward:
      prize.type === 'coins'
        ? t('coins', { count: prize.amount })
        : prize.amount,
  });

  return (
    <Container>
      <Wrapper>
        {/* <Rays src={require('./static/header.webp')} alt="Лучи" />*/}
        <HalfCircle />
        <Box src={require('./static/gift.webp')} alt="Коробка" />
      </Wrapper>
      {renderPrize(prize.type)}

      <SectionText>
        {isFreeSpin
          ? 'Такой могла бы быть твоя награда!'
          : 'Поздравляем! Твоя награда'}
      </SectionText>
      <SecondaryText
        style={{
          textAlign: 'center',
          color: isFreeSpin ? colors.textSecondary : colors.textMain,
        }}>
        {descriptionText}
      </SecondaryText>
      <ButtonWrapper>
        <Button onClick={() => dispatch(hideModal('force'))}>Продолжить</Button>
        {!isFreeSpin && prize.type !== 'coins' && (
          <Button onClick={handleCollectReward} buttonTheme="secondary">
            Активировать
          </Button>
        )}
      </ButtonWrapper>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;
const Wrapper = styled.div`
  top: -150px;
  position: absolute;
  width: 100%;
  height: 160px;
  display: flex;
  justify-content: center;
  align-items: flex-end;
`;

const HalfCircle = styled.div`
  position: absolute;
  bottom: 0;
  width: 140px;
  height: 70px;
  background: ${color('surfaceBackground')};
  border-top-left-radius: 100px;
  border-top-right-radius: 100px;
  z-index: 2;
`;

const Rays = styled(Image)`
  position: absolute;
  bottom: -20px; // немного выше полукруга
  width: 250px;
  height: auto;
  z-index: 1;
`;

const Box = styled(Image)`
  position: absolute;
  bottom: 10px;
  width: 120px;
  height: auto;
  z-index: 3;
`;

const ButtonWrapper = styled.div`
  margin: 24px 0 32px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const RewardBanner = styled(Image)`
  width: 100%;
  height: auto;
  object-fit: contain;
`;
