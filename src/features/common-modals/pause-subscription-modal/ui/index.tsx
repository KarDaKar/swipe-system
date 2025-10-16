import { useDispatch } from 'react-redux';
import { AxiosError } from 'axios';
import { Button, SectionText, SmallText } from '@/shared/ui';
import { updateUser } from '@/entities/profile';
import { paymentAPI } from '@/app/payment-methods/api';
import { hideModal } from '@/entities/modal';
import { toastService } from '@/shared/lib/toast';
import { ButtonsWrapper, Wrapper } from './styled';
import { useTranslation } from 'react-i18next';

export const PauseSubscriptionModal = () => {
  const dispatch = useDispatch();
  const [t] = useTranslation('payment', {
    keyPrefix: 'modals.pause_subscription',
  });

  const handlePauseSubscription = async () => {
    try {
      await paymentAPI.pause();
      await toastService.show({
        type: 'success',
        title: 'Подписка приостановлена',
        description: 'Автосписания будут прекращены',
      });
      dispatch(updateUser({ currentSubscription: null }));
      dispatch(hideModal());
    } catch (e: AxiosError) {
      toastService.show({
        type: 'error',
        title: 'Отменить подписку не удалось',
        description: 'Произошла ошибка',
      });
    }
  };

  const onClose = () => dispatch(hideModal());

  return (
    <div>
      <Wrapper>
        <SectionText>{t('title')}</SectionText>
        <SmallText>{t('description')}</SmallText>
      </Wrapper>
      <ButtonsWrapper>
        <Button
          isSmall
          buttonTheme="secondary"
          onClick={handlePauseSubscription}>
          {t('button_pause')}
        </Button>
        <Button isSmall onClick={onClose}>
          {t('button_cancel')}
        </Button>
      </ButtonsWrapper>
    </div>
  );
};
