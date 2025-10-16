import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import styled, { css, useTheme } from 'styled-components';
import { ifProp } from 'styled-tools';
import { Button, SectionText } from '@/shared/ui';
import { StarIcon, UltraIcon, VipIcon } from '@/shared/ui/static/icons';
import { color } from '@/shared/lib/themes';
import { shopAPI } from '@/features/shop/api';
import { showModal } from '@/entities/modal';
import { SubscriptionModal } from '@/ui/subscription-modal';
import { SubscriptionType } from '@/shared/types/global';
import { useTelegramDetection } from '@/shared/lib/hooks';

export const ViewLikeModal = () => {
  const dispatch = useDispatch();
  const [t] = useTranslation('likes', { keyPrefix: 'view_like_modal' });
  const { colors } = useTheme();

  const isTelegramMiniApp = useTelegramDetection();

  const [selected, setSelected] = useState(1);
  const [currentPrices, setCurrentPrices] = useState<
    { id: number; price: number }[]
  >([]);

  const handleSubmit = async () => {
    switch (selected) {
      // case 0:
      //   try {
      //     const { link } = await shopAPI.buyLikeViewWithStars();
      //     if (typeof window !== 'undefined') {
      //       window.Telegram.WebApp.openInvoice(link);
      //     }
      //   } catch (err) {
      //     console.error('Ошибка при открытии Telegram инвойса:', err);
      //   }
      //   break;
      case 1:
        dispatch(
          showModal({
            component: SubscriptionModal,
            props: {
              subscription: {
                name: 'VIP',
                type: SubscriptionType.BASIC,
                isTopSeller: false,
                id: 1,
              },
            },
          }),
        );
        break;
      case 2:
        dispatch(
          showModal({
            component: SubscriptionModal,
            props: {
              subscription: {
                name: 'ULTRA',
                type: SubscriptionType.PREMIUM,
                isTopSeller: true,
                id: 2,
              },
            },
          }),
        );
        break;
    }
  };

  const onLoadPrices = async () => {
    const prices = await shopAPI.subscriptionPrices();
    setCurrentPrices(prices);
  };

  useEffect(() => {
    onLoadPrices();
  }, []);

  return (
    <Wrapper>
      <SectionText>{t('title')}</SectionText>
      <Subtitle>{t('subtitle')}</Subtitle>

      <Options>
        <OptionBox selected={selected === 1} onClick={() => setSelected(1)}>
          <OptionTitle>
            {t('option.vip.title')} <VipIcon color={colors.surfaceBrand} />
          </OptionTitle>
          <OptionDesc>{t('option.vip.desc')}</OptionDesc>
          {currentPrices.length > 0 ? (
            <Price>
              {currentPrices.find(el => el.id === 1).price}{' '}
              {isTelegramMiniApp ? <StarIcon /> : ' ₽'}{' '}
              <Unit>{t('unit.week')}</Unit>
            </Price>
          ) : null}
        </OptionBox>

        <OptionBox selected={selected === 2} onClick={() => setSelected(2)}>
          <OptionTitle>
            {t('option.ultra.title')} <UltraIcon color={colors.surfaceBrand} />
            <Badge>{t('option.ultra.badge')}</Badge>
          </OptionTitle>
          <OptionDesc>{t('option.ultra.desc')}</OptionDesc>
          {currentPrices.length > 0 ? (
            <Price>
              {currentPrices.find(el => el.id === 2).price}{' '}
              {isTelegramMiniApp ? <StarIcon /> : ' ₽'}{' '}
              <Unit>{t('unit.week')}</Unit>
            </Price>
          ) : null}
        </OptionBox>
      </Options>

      <Bottom>
        <Button
          onClick={handleSubmit}
          hasCallout
          hasCoinsAsPayment={false}
          isTelegramMiniApp={isTelegramMiniApp}
          disabled={currentPrices.length === 0}
          price={currentPrices?.find(el => el.id === selected)?.price}
          hasStars={isTelegramMiniApp}>
          {t('button')}
        </Button>
      </Bottom>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  border-radius: 16px;
  max-width: 400px;
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: ${color('textSecondary')};
  margin: 4px 0 20px;
`;

const Options = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const OptionBox = styled.div`
  padding: 16px;
  border-radius: 12px;
  background: ${color('surfaceLight')};
  border: 1px solid transparent;
  transition: all 150ms ease-in-out;

  &:active {
    transform: scale(0.98);
  }

  ${ifProp(
    'selected',
    css`
      border: 1px solid #7d5fff;
      box-shadow: 0 0 0 1px #7d5fff;
    `,
  )}
`;

const OptionTitle = styled.div`
  font-size: 16px;
  font-family: Gilroy-Semibold, sans-serif;
  display: flex;
  align-items: center;
  gap: 6px;
  color: ${color('textMain')};
`;

const OptionDesc = styled.p`
  font-size: 14px;
  margin: 8px 0 16px;
  color: ${color('textMain')};
  font-family: Gilroy-Light, sans-serif;
`;

const Price = styled.span`
  margin-left: auto;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 4px;
  color: ${color('textMain')};
  font-family: Gilroy-Bold, sans-serif;
`;

const Unit = styled.span`
  color: ${color('textSecondary')};
  font-size: 12px;
  font-family: Gilroy-Light, sans-serif;
`;

const Badge = styled.span`
  border-radius: 16px;
  background: #00a300;
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  margin-left: 4px;
`;

const Bottom = styled.div`
  margin-top: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
