import { FC } from 'react';
import { useTheme } from 'styled-components';
import { ICreditCard } from '@/shared/types/payment';
import { Nullable } from '@/shared/types/global';
import { SmallText } from '@/shared/ui';
import { AddCreditCard } from '@/features/add-credit-card';
import { CreditCard } from '@/features/credit-card';
import { AddIcon } from './static/icons';
import {
  Container,
  Wrapper,
  Section,
  BalanceText,
  BalanceContainer,
  LabelWrapper,
  DepositBalanceContainer,
} from './styled';
import { loadPaymentCredentials } from '@/entities/card';
import { hidePopup, showPopup } from '@/entities/popup';
import { loadProfileInformation } from '@/entities/profile';
import { useDispatch } from 'react-redux';
import { showModal } from '@/entities/modal';
import { DepositBalanceModal } from '@/features/shop/ui/modals';
import { paymentAPI } from '@/app/payment-methods/api';
import { commonModals } from '@/features/common-modals';
import { useTelegramDetection } from '@/shared/lib/hooks';
import { useTranslation } from 'react-i18next';
import { SmallCoinIcon } from '@/ui/task/ui/static/icons';

interface PaymentOptionsProps {
  hasBalanceOption?: boolean;
  balance?: number;
  card: ICreditCard;
  paymentMethod: Nullable<'coin' | 'card'>;
  onChangePaymentMethod: (selectedMethod: 'card' | 'coin') => void;
  hasActionsWithCard?: boolean;
}

export const PaymentOptions: FC<PaymentOptionsProps> = ({
  hasBalanceOption = false,
  balance,
  card,
  paymentMethod,
  onChangePaymentMethod,
  hasActionsWithCard = false,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('payment');
  const { colors } = useTheme();

  const isTelegramMiniApp = useTelegramDetection();

  const handleSelectCard = () => () => {
    onChangePaymentMethod('card');
  };
  const handlePayWithCoins = () => {
    onChangePaymentMethod('coin');
  };

  const handleDepositBalance = () => {
    dispatch(
      showModal({
        component: DepositBalanceModal,
        props: {},
        options: {},
      }),
    );
  };

  const handleConfirmRemoveCard = () => {
    dispatch(
      showPopup({
        component: commonModals.confirmation,
        props: {
          title: t('modals.remove_card.title'),
          description: t('modals.remove_card.description'),
          buttonCancelText: t('modals.remove_card.button_cancel'),
          buttonConfirmText: t('modals.remove_card.button_confirm'),
          onConfirm: async () => {
            await paymentAPI.delete();

            dispatch(loadPaymentCredentials());
            dispatch(loadProfileInformation());
            dispatch(hidePopup());
          },
        },
      }),
    );
  };

  return (
    <Container>
      {!isTelegramMiniApp && (
        <Wrapper>
          <AddCreditCard t={t} />
          {card && (
            <CreditCard
              isActive={paymentMethod === 'card'}
              card={card}
              onSelectCard={handleSelectCard}
              onRemoveCard={handleConfirmRemoveCard}
              hasActionsWithCard={hasActionsWithCard}
            />
          )}
        </Wrapper>
      )}
      {hasBalanceOption && (
        <Section>
          <LabelWrapper>
            <SmallText>{t('modals.payment_options.d_coin_title')}</SmallText>
          </LabelWrapper>
          <Wrapper>
            <BalanceContainer
              isActive={paymentMethod === 'coin'}
              onClick={handlePayWithCoins}>
              <LabelWrapper>
                <BalanceText>{balance.toLocaleString('ru-RU')}</BalanceText>
                <SmallCoinIcon color={colors.surfaceContrast} />
              </LabelWrapper>
            </BalanceContainer>
            <DepositBalanceContainer onClick={handleDepositBalance}>
              <AddIcon />
            </DepositBalanceContainer>
          </Wrapper>
        </Section>
      )}
    </Container>
  );
};
