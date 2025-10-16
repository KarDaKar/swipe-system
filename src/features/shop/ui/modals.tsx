import { Formik, Form, Field } from 'formik';
import { useTranslation } from 'react-i18next';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import styled, { useTheme } from 'styled-components';
import { hideModal, showModal } from '@/entities/modal';
import {
  Input,
  PrefixedInputContainer,
} from '@/features/profile-editor/ui/styled';
import {
  Button,
  LinkText,
  MainText,
  SecondaryText,
  SectionText,
  TinyText,
} from '@/shared/ui';
import { rgba } from 'polished';
import { color } from '@/shared/lib/themes';
import { InstructionWrapper } from '@/ui/promotional-card/ui/styled';
import { SmallCoinIcon } from '@/features/payment-options/ui/static/icons';
import { mainTextStyle } from '@/shared/ui/main-text';
import { shopAPI } from '@/features/shop/api';
import { handlePaymentSupport } from '@/app/apiConfig';
import { useTelegramDetection } from '@/shared/lib/hooks';
import { useEffect } from 'react';
import { commonModals } from '@/features/common-modals';

const DepositBalanceSchema = Yup.object().shape({
  amount: Yup.number()
    .typeError('Сумма должна быть числом')
    .min(500, 'Минимальный платёж 500 монет')
    .test(
      'divisible-by-10',
      'Сумма должна быть кратна 10',
      value => value % 10 === 0,
    )
    .required('Сумма обязательна для заполнения'),
});

const coinsInstructions = [
  { type: 'top' },
  { type: 'feed' },
  { type: 'contact' },
  { type: 'superLike' },
];
export const DepositBalanceModal = () => {
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const [t] = useTranslation('shop', {
    keyPrefix: 'modals.deposit_balance',
  });

  const userID = useSelector(state => state.profile.user.userId);
  const conversionRate = useSelector(state => state.profile.user.importantData);

  const isTelegramMiniApp = useTelegramDetection();

  const handleSubmit = values => {
    dispatch(hideModal());
    dispatch(
      showModal({
        component: commonModals.paymentOptions,
        props: {
          purchaseType: 'deposit',
          requestBody: { amount: values.amount },
          price: values.amount,
        },
        options: {},
      }),
    );
  };

  const handleTelegramPayment = async values => {
    try {
      const { link } = await shopAPI.getTelegramPaymentLink({
        user_id: userID,
        amount: values.amount,
      });

      if (typeof window === 'undefined') {
        return;
      }

      window.Telegram.WebApp.openInvoice(link);
    } catch (err) {
      console.error('Ошибка при открытии Telegram инвойса:', err);
    }
  };

  const socket = useSelector(state => state.socket.socket);
  const userId = useSelector(state => state.profile.user.userId);
  useEffect(() => {
    if (!socket) {
      return;
    }
    socket.emit('user_opened', {
      userId,
      section: 'deposit_balance',
    });
  }, [socket]);

  return (
    <Container>
      <SectionText>{t('title')}</SectionText>
      <Formik
        initialValues={{ amount: 1000 }}
        validationSchema={DepositBalanceSchema}
        onSubmit={handleSubmit}>
        {({ errors, isValid, isSubmitting, handleSubmit, values }) => (
          <Wrapper>
            <HeaderContainer>
              <InputContainer>
                <PrefixedInputContainer>
                  <Prefix>
                    <SmallCoinIcon color={colors.surfaceEdge} />
                  </Prefix>
                  <Field
                    name="amount"
                    as={Input}
                    $inputWidth="100%"
                    maxLength={6}
                    hasIcon
                    placeholder=""
                    inputMode="numeric"
                    autoFocus
                  />
                </PrefixedInputContainer>
                {errors.amount && (
                  <div style={{ paddingLeft: '12px' }}>
                    <TinyText>{errors.amount}</TinyText>
                  </div>
                )}
              </InputContainer>
              {
                <WarningText>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none">
                    <path
                      opacity="0.4"
                      d="M18.1337 13.2665L12.8004 3.6665C12.0837 2.37484 11.092 1.6665 10.0004 1.6665C8.90871 1.6665 7.91705 2.37484 7.20038 3.6665L1.86704 13.2665C1.19204 14.4915 1.11704 15.6665 1.65871 16.5915C2.20038 17.5165 3.26704 18.0248 4.66704 18.0248H15.3337C16.7337 18.0248 17.8004 17.5165 18.342 16.5915C18.8837 15.6665 18.8087 14.4832 18.1337 13.2665Z"
                      fill="#F53333"
                    />
                    <path
                      d="M10 12.2917C9.65833 12.2917 9.375 12.0083 9.375 11.6667V7.5C9.375 7.15833 9.65833 6.875 10 6.875C10.3417 6.875 10.625 7.15833 10.625 7.5V11.6667C10.625 12.0083 10.3417 12.2917 10 12.2917Z"
                      fill="#F53333"
                    />
                    <path
                      d="M9.99999 14.9998C9.94999 14.9998 9.89166 14.9915 9.83332 14.9831C9.78332 14.9748 9.73332 14.9581 9.68332 14.9331C9.63332 14.9165 9.58332 14.8915 9.53332 14.8581C9.49166 14.8248 9.44999 14.7915 9.40832 14.7581C9.25832 14.5998 9.16666 14.3831 9.16666 14.1665C9.16666 13.9498 9.25832 13.7331 9.40832 13.5748C9.44999 13.5415 9.49166 13.5081 9.53332 13.4748C9.58332 13.4415 9.63332 13.4165 9.68332 13.3998C9.73332 13.3748 9.78332 13.3581 9.83332 13.3498C9.94166 13.3248 10.0583 13.3248 10.1583 13.3498C10.2167 13.3581 10.2667 13.3748 10.3167 13.3998C10.3667 13.4165 10.4167 13.4415 10.4667 13.4748C10.5083 13.5081 10.55 13.5415 10.5917 13.5748C10.7417 13.7331 10.8333 13.9498 10.8333 14.1665C10.8333 14.3831 10.7417 14.5998 10.5917 14.7581C10.55 14.7915 10.5083 14.8248 10.4667 14.8581C10.4167 14.8915 10.3667 14.9165 10.3167 14.9331C10.2667 14.9581 10.2167 14.9748 10.1583 14.9831C10.1083 14.9915 10.05 14.9998 9.99999 14.9998Z"
                      fill="#F53333"
                    />
                  </svg>
                  {!isTelegramMiniApp
                    ? t('card_only_warning')
                    : 'Подписку нельзя оплатить душкоинами'}
                </WarningText>
              }
            </HeaderContainer>

            <InstructionContainer>
              <InstructionHeadline>
                {t('instruction_title')}
              </InstructionHeadline>
              {coinsInstructions.map(instruction => {
                const icons = {
                  feed: FeedIcon,
                  top: TopIcon,
                  contact: ContactIcon,
                  superLike: SuperLikeIcon,
                };

                const Icon = icons[instruction.type] ?? FeedIcon;
                return (
                  <InstructionWrapper key={instruction.type}>
                    <Icon color={colors.surfaceBrand} />
                    <StyledInstructionText>
                      {t(`instructions.${instruction.type}`)}
                    </StyledInstructionText>
                  </InstructionWrapper>
                );
              })}
            </InstructionContainer>

            {isTelegramMiniApp ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  alignItems: 'center',
                }}>
                <Button
                  type="button"
                  disabled={!isValid || isSubmitting}
                  hasCallout={Boolean(values.amount)}
                  hasCoinsAsPayment={false}
                  isTelegramMiniApp
                  price={Math.ceil(
                    +values.amount / conversionRate?.costMoneyInStars,
                  )}
                  onClick={() => handleTelegramPayment(values)}>
                  {t('button_telegram')}
                </Button>
                <LinkText
                  style={{ fontSize: '18px' }}
                  onClick={handlePaymentSupport}>
                  {t('trouble')}
                </LinkText>
              </div>
            ) : (
              <Button
                type="submit"
                disabled={!isValid || isSubmitting}
                hasCallout={Boolean(values.amount)}
                hasCoinsAsPayment={false}
                isTelegramMiniApp={isTelegramMiniApp}
                price={Math.ceil(+values.amount / conversionRate?.costMoney)}
                onClick={handleSubmit}>
                {t('button_deposit')}
              </Button>
            )}
          </Wrapper>
        )}
      </Formik>
    </Container>
  );
};

const Container = styled.div`
  //height: calc(100svh - 170px);
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (min-width: 1024px) {
    height: auto;
  }
`;

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:last-child {
    padding-left: 12px;
  }
`;

export const Prefix = styled.span`
  left: 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  pointer-events: none;
  position: absolute;

  ${mainTextStyle};
`;

const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
const Wrapper = styled(Form)`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const InstructionContainer = styled.div`
  margin: 14px 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
const WarningText = styled.div`
  color: ${color('textError')};
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
  background-color: ${p => rgba(color('surfaceError')(p), 0.1)};
  padding: 4px 12px;
  border-radius: 32px;
  font-size: 14px;
`;
const InstructionHeadline = styled(MainText)`
  font-family: Gilroy-Bold, sans-serif;
`;

export const StyledInstructionText = styled(SecondaryText)`
  font-family: Gilroy-Light, sans-serif;
`;

const TopIcon = ({ color }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none">
    <path
      opacity="0.4"
      d="M18 20.5H17V20.25C17 19.15 16.1 18.25 15 18.25H12.75V15.96C12.5 15.99 12.25 16 12 16C11.75 16 11.5 15.99 11.25 15.96V18.25H9C7.9 18.25 7 19.15 7 20.25V20.5H6C5.59 20.5 5.25 20.84 5.25 21.25C5.25 21.66 5.59 22 6 22H18C18.41 22 18.75 21.66 18.75 21.25C18.75 20.84 18.41 20.5 18 20.5Z"
      fill={color}
    />
    <path
      opacity="0.4"
      d="M5.52125 11.64C4.86125 11.39 4.28125 10.98 3.82125 10.52C2.89125 9.49 2.28125 8.26 2.28125 6.82C2.28125 5.38 3.41125 4.25 4.85125 4.25H5.41125C5.15125 4.78 5.00125 5.37 5.00125 6V9C5.00125 9.94 5.18125 10.83 5.52125 11.64Z"
      fill={color}
    />
    <path
      opacity="0.4"
      d="M21.7205 6.82C21.7205 8.26 21.1105 9.49 20.1805 10.52C19.7205 10.98 19.1405 11.39 18.4805 11.64C18.8205 10.83 19.0005 9.94 19.0005 9V6C19.0005 5.37 18.8505 4.78 18.5905 4.25H19.1505C20.5905 4.25 21.7205 5.38 21.7205 6.82Z"
      fill={color}
    />
    <path
      d="M15 2H9C6.79 2 5 3.79 5 6V9C5 12.87 8.13 16 12 16C15.87 16 19 12.87 19 9V6C19 3.79 17.21 2 15 2ZM14.84 8.45L14.22 9.21C14.12 9.32 14.05 9.54 14.06 9.69L14.12 10.67C14.16 11.27 13.73 11.58 13.17 11.36L12.26 11C12.12 10.95 11.88 10.95 11.74 11L10.83 11.36C10.27 11.58 9.84 11.27 9.88 10.67L9.94 9.69C9.95 9.54 9.88 9.32 9.78 9.21L9.16 8.45C8.77 7.99 8.94 7.48 9.52 7.33L10.47 7.09C10.62 7.05 10.8 6.91 10.88 6.78L11.41 5.96C11.74 5.45 12.26 5.45 12.59 5.96L13.12 6.78C13.2 6.91 13.38 7.05 13.53 7.09L14.48 7.33C15.06 7.48 15.23 7.99 14.84 8.45Z"
      fill={color}
    />
    <path
      opacity="0.4"
      d="M14.8397 8.44965L14.2197 9.20965C14.1197 9.31965 14.0497 9.53965 14.0597 9.68965L14.1197 10.6696C14.1597 11.2696 13.7297 11.5796 13.1697 11.3596L12.2597 10.9996C12.1197 10.9496 11.8797 10.9496 11.7397 10.9996L10.8297 11.3596C10.2697 11.5796 9.83975 11.2696 9.87975 10.6696L9.93975 9.68965C9.94975 9.53965 9.87975 9.31965 9.77975 9.20965L9.15975 8.44965C8.76975 7.98965 8.93975 7.47965 9.51975 7.32965L10.4697 7.08965C10.6197 7.04965 10.7997 6.90965 10.8797 6.77965L11.4097 5.95965C11.7397 5.44965 12.2597 5.44965 12.5897 5.95965L13.1197 6.77965C13.1997 6.90965 13.3797 7.04965 13.5297 7.08965L14.4797 7.32965C15.0597 7.47965 15.2297 7.98965 14.8397 8.44965Z"
      fill={color}
    />
  </svg>
);

const FeedIcon = ({ color }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none">
    <path
      d="M11.9985 3.66992V20.3299L11.1985 21.2399C10.0885 22.4999 9.17855 22.1599 9.17855 20.4799V13.2799H6.08855C4.68855 13.2799 4.29855 12.4199 5.22855 11.3699L11.9985 3.66992Z"
      fill={color}
    />
    <path
      opacity="0.4"
      d="M18.77 12.6299L12 20.3299V3.6699L12.8 2.7599C13.91 1.4999 14.82 1.8399 14.82 3.5199V10.7199H17.91C19.31 10.7199 19.7 11.5799 18.77 12.6299Z"
      fill={color}
    />
  </svg>
);

const ContactIcon = ({ color }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none">
    <path
      opacity="0.4"
      d="M7.37 22H16.62C19.31 22 21.49 19.82 21.49 17.13V8.37C21.49 5.68 19.31 3.5 16.62 3.5H7.37C4.68 3.5 2.5 5.68 2.5 8.37V17.12C2.5 19.82 4.68 22 7.37 22Z"
      fill={color}
    />
    <path
      d="M8.28906 6.29C7.86906 6.29 7.53906 5.95 7.53906 5.54V2.75C7.53906 2.34 7.86906 2 8.28906 2C8.70906 2 9.03906 2.34 9.03906 2.75V5.53C9.03906 5.95 8.70906 6.29 8.28906 6.29Z"
      fill={color}
    />
    <path
      d="M15.7109 6.29C15.2909 6.29 14.9609 5.95 14.9609 5.54V2.75C14.9609 2.33 15.3009 2 15.7109 2C16.1309 2 16.4609 2.34 16.4609 2.75V5.53C16.4609 5.95 16.1309 6.29 15.7109 6.29Z"
      fill={color}
    />
    <path
      d="M14.7794 13.71H7.35938C6.93938 13.71 6.60938 13.37 6.60938 12.96C6.60938 12.55 6.94938 12.21 7.35938 12.21H14.7794C15.1994 12.21 15.5294 12.55 15.5294 12.96C15.5294 13.37 15.1994 13.71 14.7794 13.71Z"
      fill={color}
    />
    <path
      d="M11.9994 17.4199H7.35938C6.93938 17.4199 6.60938 17.0799 6.60938 16.6699C6.60938 16.2499 6.94938 15.9199 7.35938 15.9199H11.9994C12.4194 15.9199 12.7494 16.2599 12.7494 16.6699C12.7494 17.0799 12.4194 17.4199 11.9994 17.4199Z"
      fill={color}
    />
  </svg>
);

const SuperLikeIcon = ({ color }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none">
    <path
      d="M22 8.6901C22 9.8801 21.81 10.9801 21.48 12.0001H2.52C2.19 10.9801 2 9.8801 2 8.6901C2 5.6001 4.49 3.1001 7.56 3.1001C9.37 3.1001 10.99 3.9801 12 5.3301C13.01 3.9801 14.63 3.1001 16.44 3.1001C19.51 3.1001 22 5.6001 22 8.6901Z"
      fill={color}
    />
    <path
      opacity="0.4"
      d="M21.4795 12C19.8995 17 15.0295 19.99 12.6195 20.81C12.2795 20.93 11.7195 20.93 11.3795 20.81C8.96953 19.99 4.09953 17 2.51953 12H21.4795Z"
      fill={color}
    />
  </svg>
);
