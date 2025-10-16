import { FC, Fragment, useEffect, useState } from 'react';
import { Formik } from 'formik';
import { AxiosError } from 'axios';
import ReactSlider from 'react-slider';
import {
  Button,
  MainText,
  SecondaryText,
  SectionText,
  SegmentControl,
  SmallText,
} from '@/shared/ui';
import { useDispatch, useSelector } from 'react-redux';
import { useTheme } from 'styled-components';
import { Gender } from '@/shared/types/user';
import { showModal } from '@/entities/modal';
import { shopAPI } from '@/features/shop/api';
import { commonModals } from '@/features/common-modals';
import { CoinIcon } from '@/shared/ui/static/icons/coin-icon';
import { AdvertisementIcon } from './static/icons';
import { initialValues } from './constants';
import {
  ButtonsWrapper,
  OptionsWrapper,
  Wrapper,
  ContactSection,
  TextContainer,
  Header,
  Option,
  OptionPriceContainer,
  AgeWrapper,
  AgeText,
  AgeLabelContainer,
} from './styled';
import { toastService } from '@/shared/lib/toast';
import { useTranslation } from 'react-i18next';
import { IProduct } from '@/shared/types/global';

export const ProfileAdvertisementModal: FC = () => {
  const dispatch = useDispatch();
  const [t] = useTranslation('shop', {
    keyPrefix: 'modals.profile_advertisement',
  });

  const { colors } = useTheme();
  const balance = useSelector(state => state.profile.user.balance);

  const [isLoaded, setLoaded] = useState(false);
  const [peopleOptions, setPeopleOptions] = useState<IProduct[]>([]);

  const genderOptions: string[] = [
    Gender[Gender.MALE].toLowerCase(),
    Gender[Gender.FEMALE].toLowerCase(),
    Gender[Gender.ALL].toLowerCase(),
  ];

  const onSubmit = async values => {
    try {
      await shopAPI.checkAdvertisement({
        id: values.id,
        gender: values.gender,
        age: values.age,
      });

      dispatch(
        showModal({
          component: commonModals.paymentOptions,
          props: {
            balance,
            price: peopleOptions.find(option => option.id === values.id)
              ?.amount,
            purchaseType: 'advertise',
            requestBody: {
              id: values.id,
              gender: values.gender,
              age: values.age,
            },
          },
          options: {},
        }),
      );
    } catch (e: AxiosError) {
      if (e.response.status === 428) {
        await toastService.show({
          description: t('errors.no_corresponding_people.description'),
          title: t('errors.no_corresponding_people.title'),
          type: 'error',
        });
      }
    }
  };

  const onLoadAdvertisementOptions = async () => {
    setLoaded(false);

    const currentOptions = await shopAPI.advertisement(
      {},
      {},
      { alwaysCache: true },
    );
    setPeopleOptions(currentOptions);

    setLoaded(true);
  };

  useEffect(() => {
    onLoadAdvertisementOptions();
  }, []);

  if (!isLoaded) {
    return (
      <div>
        <Wrapper>
          <Header>
            <TextContainer>
              <SectionText>{t('title')}</SectionText>
              <SmallText>{t('description')}</SmallText>
            </TextContainer>
            <AdvertisementIcon color={colors.surfaceBrand} />
          </Header>
        </Wrapper>
      </div>
    );
  }

  return (
    <div>
      <Formik
        initialValues={initialValues(peopleOptions[0].id)}
        onSubmit={onSubmit}>
        {({ handleSubmit, isSubmitting, values, setFieldValue }) => {
          const handleClearAge = () => {
            setFieldValue('age', [18, 60]);
          };

          return (
            <Wrapper>
              <Header>
                <TextContainer>
                  <SectionText>{t('title')}</SectionText>
                  <SmallText>{t('description')}</SmallText>
                </TextContainer>
                <AdvertisementIcon color={colors.surfaceBrand} />
              </Header>
              <ContactSection>
                <SecondaryText>{t('gender_label')}</SecondaryText>

                <SegmentControl
                  sections={genderOptions}
                  currentSegment={genderOptions.indexOf(values.gender)}
                  currentSegmentValue={genderOptions[values.gender]}
                  t={t}
                  onSection={value =>
                    setFieldValue('gender', genderOptions.indexOf(value))
                  }
                />
              </ContactSection>
              <ContactSection>
                <AgeLabelContainer>
                  <MainText>{t('age_range')}</MainText>
                  <AgeWrapper>
                    <AgeText>{values.age.join('–')}</AgeText>
                  </AgeWrapper>
                </AgeLabelContainer>
                <ReactSlider
                  className="horizontal-slider"
                  thumbClassName="example-thumb"
                  trackClassName="example-track"
                  defaultValue={[values.age[0], values.age[1]]}
                  min={18}
                  max={60}
                  onChange={value => {
                    setFieldValue('age', [value[0], value[1]]);
                  }}
                  pearling
                  minDistance={1}
                />
              </ContactSection>
              <ContactSection>
                <SecondaryText>{t('options_label')}</SecondaryText>

                <OptionsWrapper>
                  {peopleOptions.map(({ id, amount, label }) => (
                    <Option
                      key={id}
                      isActive={id === values.id}
                      onClick={() => setFieldValue('id', id)}>
                      <Fragment>
                        <SecondaryText>
                          {t('option_label', { label })}
                        </SecondaryText>
                      </Fragment>
                      <OptionPriceContainer>
                        <SecondaryText> {amount}</SecondaryText>
                        <CoinIcon color={colors.surfaceContrast} />
                      </OptionPriceContainer>
                    </Option>
                  ))}
                </OptionsWrapper>
              </ContactSection>
              <ButtonsWrapper>
                <Button
                  hasCallout
                  price={
                    peopleOptions.find(option => option.id === values.id)
                      ?.amount
                  }
                  onClick={handleSubmit}
                  disabled={isSubmitting}>
                  {t('button_proceed')}
                </Button>
              </ButtonsWrapper>
            </Wrapper>
          );
        }}
      </Formik>
    </div>
  );
};
