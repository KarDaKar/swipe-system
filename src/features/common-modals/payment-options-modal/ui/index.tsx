import { FC, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Nullable, PurchaseType } from '@/shared/types/global';
import { Button, CheckBox, SectionText, SmallText } from '@/shared/ui';
import { commonModals } from '@/features/common-modals';
import { PaymentOptions } from '@/features/payment-options';
import { hideModal, showModal } from '@/entities/modal';
import {
  Wrapper,
  LabelWrapper,
  TextWrapper,
  Highlight,
  PriceWrapper,
} from './styled';
import { useTelegramDetection } from '@/shared/lib/hooks';
import { useTranslation } from 'react-i18next';
import { StarIcon } from '@/shared/ui/static/icons';
import { SmallCoinIcon } from '@/ui/prize/ui/static/icons';

interface PaymentOptionsModal {
  balance?: number;
  price: number;
  nextPrice?: number;
  requestBody: unknown;
  purchaseType: PurchaseType;
  term?: number;
  onPurchase?: unknown;
  hasActionsWithCard?: boolean;
}

export const PaymentOptionsModal: FC<PaymentOptionsModal> = ({
  balance = null,
  price,
  nextPrice,
  requestBody = {},
  purchaseType,
  term,
  onPurchase,
  hasActionsWithCard,
}) => {
  const dispatch = useDispatch();

  const isTelegramMiniApp = useTelegramDetection();

  const [t] = useTranslation('payment', {
    keyPrefix: 'modals.payment_options',
  });

  const { card } = useSelector(state => state.card);
  const conversionRate = useSelector(state => state.profile.user.importantData);

  const [paymentMethod, setPaymentMethod] = useState<Nullable<'coin' | 'card'>>(
    balance ? 'coin' : card ? 'card' : null,
  );

  const [firstCheckBoxActive, setFirstCheckBoxActive] =
    useState<boolean>(false);
  const [secondCheckBoxActive, setSecondCheckBoxActive] =
    useState<boolean>(false);

  const handleOpenPolicy = () => {
    if (typeof window === 'undefined') {
      return;
    }
    window.open(
      'https://telegra.ph/Polzovatelskoe-soglashenie-11-15-3?clckid=7da976ff',
    );
  };

  const isDisabled =
    !paymentMethod || (paymentMethod === 'coin' && balance! < price);
  const handleConfirmPayment = () => {
    if (isDisabled) {
      return;
    }

    dispatch(hideModal());

    dispatch(
      showModal({
        component: commonModals.paymentProcess,
        props: {
          requestBody: {
            ...requestBody,
            payment_type: paymentMethod,
          },
          purchaseType,
          onPurchase,
        },
        options: {},
      }),
    );
  };

  return (
    <div>
      <Wrapper>
        <div>
          <TextWrapper>
            <SectionText>{t('title')}</SectionText>
          </TextWrapper>
          {!isTelegramMiniApp && (
            <LabelWrapper>
              <SmallText>{t('cards_title')}</SmallText>
            </LabelWrapper>
          )}
        </div>
        <PaymentOptions
          card={card}
          hasActionsWithCard={hasActionsWithCard}
          onChangePaymentMethod={setPaymentMethod}
          paymentMethod={paymentMethod}
          balance={balance}
          hasBalanceOption={balance !== null}
        />

        {purchaseType === 'subscribe' && term >= 30 ? (
          <SmallText>
            Нажимая &#34;Оформить&#34; вы даете согласие на продление подписки в
            конце выбранного периода
          </SmallText>
        ) : null}
        {purchaseType === 'subscribe' && term < 30 && term !== 1 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <CheckBox
              isChosen={firstCheckBoxActive}
              onToggle={() => setFirstCheckBoxActive(prevState => !prevState)}>
              {() => (
                <div style={{ maxWidth: 'calc(100vw - 60px' }}>
                  <SmallText>
                    Нажимая &#34;Оформить&#34;, вы принимаете{' '}
                    <Highlight onClick={handleOpenPolicy}>
                      Договор оферты
                    </Highlight>{' '}
                    и обработки персональных данных
                  </SmallText>
                </div>
              )}
            </CheckBox>
            <CheckBox
              isChosen={secondCheckBoxActive}
              onToggle={() => setSecondCheckBoxActive(prevState => !prevState)}>
              {() => (
                <div style={{ maxWidth: 'calc(100vw - 60px' }}>
                  <SmallText>
                    Даете согласие на автоматическое продление подписки.
                    Следующее списание в размере{' '}
                    {/* цена за скидочную подписку*/}
                    {price === 49 ? nextPrice : price} ₽ произойдет через {term}{' '}
                    {term == 1 ? 'день' : 'дней'} после оформления
                  </SmallText>
                </div>
              )}
            </CheckBox>
          </div>
        ) : null}

        <Button
          onClick={handleConfirmPayment}
          disabled={
            isDisabled ||
            (purchaseType === 'subscribe' &&
              term < 30 &&
              term !== 1 &&
              (!firstCheckBoxActive || !secondCheckBoxActive))
          }>
          {purchaseType === 'subscribe' ? (
            `Оформить подписку за ${price} ₽ `
          ) : (
            <PriceWrapper>
              {t('button_confirm_payment', {
                price:
                  paymentMethod === 'coin'
                    ? price
                    : Math.ceil(
                        price /
                          (isTelegramMiniApp
                            ? conversionRate.costMoneyInStars
                            : conversionRate.costMoney),
                      ),
              })}
              {paymentMethod === 'coin' ? (
                <SmallCoinIcon />
              ) : isTelegramMiniApp ? (
                <StarIcon />
              ) : (
                ' ₽'
              )}
            </PriceWrapper>
          )}
        </Button>
      </Wrapper>
    </div>
  );
};
