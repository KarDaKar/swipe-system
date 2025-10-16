import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import { useTheme } from 'styled-components';
import { Formik } from 'formik';
import { placesAPI } from '@/app/places/api';
import {
  Button,
  MainText,
  RadioButton,
  SectionText,
  SmallText,
} from '@/shared/ui';
import { hideModal, showModal } from '@/entities/modal';
import { loadProfileInformation, updateUser } from '@/entities/profile';
import { UltraIcon } from '@/shared/ui/static/icons';
import { ButtonText } from '@/shared/ui/button';
import { SubscriptionType } from '@/shared/types/global';
import {
  AdTextContainer,
  MethodsContainer,
  SubscriptionHeadline,
  SubscriptionAdBlock,
  ButtonsContainer,
  AdButton,
  Container,
  Header,
  TextContainer,
} from './styled';
import { commonModals } from '@/features/common-modals';
import { shopAPI } from '@/features/shop/api';
import { toastService } from '@/shared/lib/toast';
import { useTranslation } from 'react-i18next';

export const initialValues = {
  methodId: null,
};

export const CompanyModal = ({ placeID }) => {
  const dispatch = useDispatch();
  const { push } = useRouter();
  const { colors } = useTheme();
  const [t] = useTranslation('places', { keyPrefix: 'modals.search_company' });

  const currentSubscription = useSelector(
    state => state.profile.user.currentSubscription,
  );
  const balance = useSelector(state => state.profile.user.balance);

  const [methods, setMethods] = useState<{
    isFree: boolean;
    price: number;
    data: { id: number; title: string }[];
  }>({
    isFree: false,
    price: 0,
    data: [],
  });
  const [hasActiveSearch, setHasActiveSearch] = useState<boolean>(false);

  const handleClose = () => {
    dispatch(hideModal());
  };

  const handleGoToShop = () => {
    push('/shop');
    handleClose();
  };

  const onLoadFindCompanyMethods = async () => {
    const loadedMethods = await placesAPI.getFindCompanyMethods(
      {},
      {},
      { alwaysCache: false },
    );

    setMethods(loadedMethods);
  };

  const onLookForCompany = async values => {
    if (hasActiveSearch) {
      return;
    }
    const requestBody = {
      method_id: values.methodId,
      purchaseID: placeID,
    };

    if (methods.isFree) {
      try {
        await shopAPI.findCompany(
          {
            method_id: values.methodId,
            purchaseID: placeID,
          },
          { id: placeID },
        );
        dispatch(loadProfileInformation());
        await toastService.show({
          title: 'Отлично!',
          description: 'Мы отправили твое приглашение',
          type: 'success',
        });
        dispatch(hideModal());
      } catch (e) {
        if (e.response.status === 423) {
          await toastService.show({
            title: 'Ошибка',
            description: 'Твоя анкета не размещена',
            type: 'error',
          });
        }
      }
      return;
    }

    dispatch(
      showModal({
        component: commonModals.paymentOptions,
        props: {
          balance,
          price: methods.price,
          purchaseType: 'findCompany',
          requestBody,
        },
        options: {},
      }),
    );
  };

  useEffect(() => {
    onLoadFindCompanyMethods();
  }, []);

  return (
    <Formik initialValues={initialValues} onSubmit={onLookForCompany}>
      {({ values, isSubmitting, handleSubmit }) => (
        <Container>
          <Header>
            <TextContainer>
              <SectionText>{t('title')}</SectionText>
              <SmallText>{t('description')}</SmallText>
            </TextContainer>
          </Header>
          {currentSubscription?.id !== SubscriptionType.PREMIUM ? (
            <SubscriptionAdBlock>
              <AdTextContainer>
                <SubscriptionHeadline>
                  {t('free_with_ultra')}{' '}
                  <UltraIcon color={colors.surfaceBrand} />
                </SubscriptionHeadline>
                <SmallText>{t('once_a_day')}</SmallText>
              </AdTextContainer>
              <AdButton onClick={handleGoToShop}>
                <ButtonText>{t('subscribe_button')}</ButtonText>
              </AdButton>
            </SubscriptionAdBlock>
          ) : null}
          <MethodsContainer>
            <MainText>Кому отправляем</MainText>
            {methods.data.map(method => (
              <RadioButton
                key={method.id}
                name="methodId"
                option={method.id}
                label={method.title}>
                {method.title}
              </RadioButton>
            ))}
          </MethodsContainer>

          <ButtonsContainer>
            <Button
              hasCallout
              price={methods?.isFree ? 0 : methods?.price}
              disabled={!values.methodId || isSubmitting}
              onClick={handleSubmit}>
              {t('send_invitation_button')}
            </Button>
          </ButtonsContainer>
        </Container>
      )}
    </Formik>
  );
};
