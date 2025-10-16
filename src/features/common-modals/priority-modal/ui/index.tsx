import { FC, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import { format } from 'date-fns';
import { useTheme } from 'styled-components';
import { useTranslation } from 'react-i18next';
import { commonModals } from '@/features/common-modals';
import { IProduct, Nullable } from '@/shared/types/global';
import {
  Button,
  MainText,
  SecondaryText,
  SectionText,
  SmallText,
} from '@/shared/ui';
import { hideModal, showModal } from '@/entities/modal';
import { shopAPI } from '@/features/shop/api';
import { CoinIcon } from '@/shared/ui/static/icons/coin-icon';
import { PriorityIcon } from './static/icons';
import {
  ButtonsWrapper,
  OptionsWrapper,
  Wrapper,
  ContactSection,
  TextContainer,
  Option,
  OptionPriceContainer,
  CancelText,
  SaleWrapper,
  SaleText,
  SaleContainer,
  HeaderContainer,
} from './styled';
import { SmallCoinIcon } from '@/ui/task/ui/static/icons';

export const PriorityModal: FC = () => {
  const dispatch = useDispatch();
  const [t] = useTranslation('shop', {
    keyPrefix: 'modals.priority_in_dating_search',
  });

  const { colors } = useTheme();
  const balance = useSelector(state => state.profile.user.balance);

  const [isLoaded, setLoaded] = useState(false);
  const [priorityOptions, setPriorityOptions] = useState<IProduct[]>([]);
  const [serviceEnd, setServiceEnd] = useState<Nullable<number>>(null);

  const onSubmit = async (values: { id: number }) => {
    dispatch(
      showModal({
        component: commonModals.paymentOptions,
        props: {
          balance,
          price: priorityOptions.find(option => option.id === values.id)
            ?.amount,
          purchaseType: 'buyPriority',
          requestBody: {
            id: values.id,
          },
        },
        options: {},
      }),
    );
  };

  const onLoadPriority = async () => {
    setLoaded(false);

    const { terms, serviceEnd } = await shopAPI.priority(
      {},
      {},
      { alwaysCache: true },
    );
    setPriorityOptions(terms);

    if (serviceEnd) {
      setServiceEnd(serviceEnd);
    }

    setLoaded(true);
  };

  useEffect(() => {
    onLoadPriority();
  }, []);

  if (!isLoaded) {
    return (
      <div>
        <Wrapper>
          <HeaderContainer>
            <TextContainer>
              <SectionText>{t('title')}</SectionText>
              <SmallText>{t('description')}</SmallText>
            </TextContainer>
            <PriorityIcon color={colors.surfaceBrand} />
          </HeaderContainer>
        </Wrapper>
      </div>
    );
  }

  return (
    <div>
      <Formik initialValues={{ id: priorityOptions[0].id }} onSubmit={onSubmit}>
        {({ handleSubmit, isSubmitting, setFieldValue, values }) => (
          <Wrapper>
            <HeaderContainer>
              <TextContainer>
                <SectionText>{t('title')}</SectionText>
                <SmallText>{t('description')}</SmallText>
              </TextContainer>
              <PriorityIcon color={colors.surfaceBrand} />
            </HeaderContainer>

            {serviceEnd && (
              <MainText>
                Текущая услуга действительна до{' '}
                {format(serviceEnd * 1000, 'dd.MM.yyy HH:MM')}
              </MainText>
            )}

            <ContactSection>
              <MainText>{t('options_label')}</MainText>
              <OptionsWrapper>
                {priorityOptions.map(({ amount, label, id }, index) => (
                  <Option
                    isActive={values.id === id}
                    onClick={() => setFieldValue('id', id)}
                    key={id}
                    name="id">
                    <SaleContainer>
                      <SecondaryText>
                        {t('option_label', { term: label })}
                      </SecondaryText>
                      {index === priorityOptions.length - 1 ? (
                        <SaleWrapper>
                          <SaleText>{t('marketing_label')}</SaleText>
                        </SaleWrapper>
                      ) : null}
                    </SaleContainer>

                    <OptionPriceContainer>
                      <SecondaryText>{amount}</SecondaryText>
                      <SmallCoinIcon color={colors.surfaceContrast} />
                    </OptionPriceContainer>
                  </Option>
                ))}
              </OptionsWrapper>
            </ContactSection>

            <ButtonsWrapper>
              <Button onClick={handleSubmit} disabled={isSubmitting}>
                {t('button_proceed')}
              </Button>
              <CancelText onClick={() => dispatch(hideModal())}>
                {t('button_cancel')}
              </CancelText>
            </ButtonsWrapper>
          </Wrapper>
        )}
      </Formik>
    </div>
  );
};
