import { FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import { Button } from '@/shared/ui';
import { commonModals } from '@/features/common-modals';
import {
  BackgroundLogo,
  Container,
  PromotionalTerms,
  StyledButtonText,
  TitleText,
} from './styled';
import { hidePopup } from '@/entities/popup';
import { hideModal, showModal } from '@/entities/modal';
import { shopAPI } from '@/features/shop/api';
import { useTelegramMiniApp } from '@/shared/lib/hooks';
import { SubscriptionPromo } from '@/ui/subscription-advantages';

export const PromotionModal: FC = ({ prices }) => {
  const dispatch = useDispatch();

  const { isTelegramMiniApp } = useTelegramMiniApp();

  const user = useSelector(state => state.profile.user);

  const onSubmit = async values => {
    dispatch(hidePopup());
    dispatch(hideModal());

    if (!isTelegramMiniApp) {
      dispatch(
        showModal({
          component: commonModals.paymentOptions,
          props: {
            purchaseType: 'subscribe',
            term: 7,
            price: 49,
            nextPrice: prices[values.id - 1],
            requestBody: {
              id: values.id === 1 ? 1 : 2,
              purchaseID: values.id,
            },
          },
          options: {},
        }),
      );
      return;
    }
    try {
      const { link } = await shopAPI.buySubscriptionWithStars(
        {},
        {
          user_id: user.userId,
          term: 7,
          subscription: values.id,
        },
      );

      if (typeof window === 'undefined') {
        return;
      }

      window.Telegram.WebApp.openInvoice(link);
    } catch (err) {
      console.error('Ошибка при открытии Telegram инвойса:', err);
    }
  };

  return (
    <Formik initialValues={{ id: 2 }} onSubmit={onSubmit}>
      {({ handleSubmit }) => (
        <Container>
          <BackgroundLogo
            src={require('./static/images/background-logo.png')}
            width={200}
            height={200}
            alt="logo"
          />
          <TitleText>НЕДЕЛЯ ПОДПИСКИ ULTRA ЗА 49 РУБЛЕЙ</TitleText>
          <SubscriptionPromo isShort />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <Button buttonTheme="inverted" onClick={handleSubmit}>
              <StyledButtonText>Попробовать</StyledButtonText>
            </Button>
            <PromotionalTerms>
              Доступ предоставляется в рамках подписки “Ультра”. В последний
              день доступа к сервису будет списана абонентская плата
            </PromotionalTerms>
          </div>
        </Container>
      )}
    </Formik>
  );
};
