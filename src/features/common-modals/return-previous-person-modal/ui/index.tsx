import { FC } from 'react';
import { useDispatch } from 'react-redux';
import { Button, SecondaryText, SmallText } from '@/shared/ui';
import { commonModals } from '@/features/common-modals';
import { hidePopup } from '@/entities/popup';
import { showModal } from '@/entities/modal';
import {
  Wrapper,
  ButtonsWrapper,
  ButtonsRow,
  TitleText,
  TextWrapper,
} from './styled';

interface ReturnPreviousPersonModalProps {
  goBack: () => void;
  isMissedLike: boolean;
}

export const ReturnPreviousPersonModal: FC<ReturnPreviousPersonModalProps> = ({
  goBack,
  isMissedLike,
}) => {
  const dispatch = useDispatch();

  const onClose = () => dispatch(hidePopup());
  const t = {
    title: 'Возврат назад',
    description: 'Ты сможешь вернуться к предыдущей анкете ',
    instruction:
      'Возврат к предыдущей анкете доступен <0>бесплатно</0> при наличии <0>подписки</0>',
    button_to_shop: 'В магазин',
    button_proceed: 'Оплатить',
    errors: {
      low_balance: {
        title: 'Не удалось поставить суперлайк',
        description: 'Недостаточно монет на балансе',
      },
      payment_failed: {
        title: 'Не удалось поставить суперлайк',
        description:
          'Оплата картой не прошла. Пожалуйста, попробуйте еще раз или выберите другую карту',
      },
    },
  };

  const handleConfirm = async () => {
    onClose();

    dispatch(
      showModal({
        component: commonModals.paymentProcess,
        props: {
          requestBody: {
            purchaseID: 1,
            payment_type: 'coin',
          },
          onPurchase: goBack,
          purchaseType: `return${isMissedLike ? 'Missed' : 'Previous'}Person`,
        },
        options: {},
      }),
    );
  };

  return (
    <Wrapper>
      <TextWrapper>
        <TitleText>{t.title}</TitleText>
        <SecondaryText>{t.description}</SecondaryText>
        <SmallText>
          Возврат к предыдущей анкете доступен бесплатно при наличии подписки
        </SmallText>
      </TextWrapper>

      <ButtonsWrapper>
        <ButtonsRow>
          <Button onClick={handleConfirm} hasCallout price={100}>
            {t.button_proceed}
          </Button>
        </ButtonsRow>
      </ButtonsWrapper>
    </Wrapper>
  );
};
