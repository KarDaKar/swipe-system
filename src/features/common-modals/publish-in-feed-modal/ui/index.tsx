import { FC, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Field, Formik } from 'formik';
import { AxiosError } from 'axios';
import { useTheme } from 'styled-components';
import { Nullable } from '@/shared/types/global';
import { toastService } from '@/shared/lib/toast';
import { Gender } from '@/shared/types/user';
import {
  Button,
  RadioButton,
  SectionText,
  SegmentControl,
  SmallText,
  Switch,
  TinyText,
} from '@/shared/ui';
import { commonModals } from '@/features/common-modals';
import { hideModal, showModal } from '@/entities/modal';
import { shopAPI } from '@/features/shop/api';
import { TextArea } from '@/features/profile-editor/ui/styled';
import { FeedIcon } from './static';
import { initialValues, validationSchema } from './constants';
import {
  Wrapper,
  OptionsWrapper,
  DescriptionText,
  GraphicsImage,
  SwitchWrapper,
  SwitchContainer,
  PremiumSwitchContainer,
  SwitchDescription,
  TextContainer,
  HeaderContainer,
} from './styled';

export const PublishInFeedModal: FC = () => {
  const dispatch = useDispatch();
  const [t] = useTranslation('shop', {
    keyPrefix: 'modals.publish_in_feed',
  });

  const { colors } = useTheme();
  const user = useSelector(state => state.profile.user);

  const [currentPrice, setCurrentPrice] = useState<Nullable<number>>(null);
  const [isPublishLimited, setPublishLimited] = useState(false);

  const baseOptions: string[] = t('options', { returnObjects: true });
  const alwaysVisibleOption = t('no_contact_option');

  const options: string[] = user.instagram
    ? [...baseOptions, alwaysVisibleOption]
    : [...baseOptions.slice(0, 1), alwaysVisibleOption];

  const genderOptions: string[] = [
    Gender[Gender.ALL].toLowerCase(),
    Gender[Gender.MALE].toLowerCase(),
    Gender[Gender.FEMALE].toLowerCase(),
  ];

  const onSubmit = async (values: typeof initialValues) => {
    const requestBody = {
      message: values.message,
      contact: values.contact,
      is_premium: values.isPremium,
      audience: values.audience,
    };
    // if (currentPrice.free > 0 && !values.isPremium) {
    if (currentPrice.free > 0) {
      await shopAPI.publish({
        message: values.message,
        contact: values.contact,
        is_premium: values.isPremium,
        audience: values.audience,
      });

      await toastService.show({
        type: 'success',
        title: t('toast.success_title'),
        description: t('toast.success_description'),
      });
      dispatch(hideModal());

      return;
    }

    dispatch(hideModal('force'));

    dispatch(
      showModal({
        component: commonModals.paymentOptions,
        props: {
          balance: user.balance,
          price: values.isPremium
            ? currentPrice.premiumCost
            : currentPrice.cost,
          purchaseType: 'publish',
          requestBody,
        },
        options: {},
      }),
    );
  };

  const onLoadPublishPrice = async () => {
    setCurrentPrice(null);

    try {
      const prices = await shopAPI.publishPrice({}, {}, { alwaysCache: true });
      setCurrentPrice(prices);
    } catch (e: AxiosError) {
      setCurrentPrice(e.response.data);

      if (e.response.status === 432) {
        setPublishLimited(true);

        await toastService.show({
          type: 'information',
          title: t('errors.already_pending.title'),
          description: t('errors.already_pending.description'),
        });
      }
    }
  };

  useEffect(() => {
    onLoadPublishPrice();
  }, []);

  return (
    <div style={{ maxHeight: 'calc(100svh - 150px)', paddingBottom: '40px' }}>
      <Formik
        onSubmit={onSubmit}
        initialValues={initialValues}
        validationSchema={validationSchema(t)}>
        {({
          handleSubmit,
          isSubmitting,
          isValid,
          setFieldValue,
          values,
          errors,
        }) => (
          <Wrapper>
            <HeaderContainer>
              <TextContainer>
                <SectionText>{t('title')}</SectionText>
                <SmallText>{t('description')}</SmallText>
              </TextContainer>
              <FeedIcon color={colors.surfaceBrand} />
            </HeaderContainer>
            <Field
              as={TextArea}
              name="message"
              placeholder={t('message_field_description')}
              multiline
            />
            {errors.message && <TinyText>{errors.message}</TinyText>}
            <SwitchContainer>
              <SmallText>{t('who_sees_message')}</SmallText>
              <SegmentControl
                sections={genderOptions}
                currentSegment={values.audience}
                currentSegmentValue={genderOptions[values.audience]}
                t={t}
                onSection={value =>
                  setFieldValue('audience', genderOptions.indexOf(value))
                }
              />
            </SwitchContainer>

            <SwitchContainer>
              <DescriptionText>{t('vip_message')}</DescriptionText>

              <SwitchWrapper
                onClick={() => setFieldValue('isPremium', !values.isPremium)}>
                <GraphicsImage
                  src={require('@/shared/ui/static/images/accented-message.png')}
                  width={500}
                  height={200}
                  alt="премиум-выделение"
                />
                <PremiumSwitchContainer>
                  <SwitchDescription>{t('vip_description')}</SwitchDescription>
                  <div style={{ pointerEvents: 'none' }}>
                    <Switch name="globalSearch" isActive={values.isPremium} />
                  </div>
                </PremiumSwitchContainer>
              </SwitchWrapper>
            </SwitchContainer>

            <>
              <DescriptionText>
                {t('contact_field_description')}
              </DescriptionText>
              <OptionsWrapper>
                {options.map((label: string, index: number) => {
                  const option = label === t('no_contact_option') ? 3 : index;
                  return (
                    <RadioButton
                      key={label}
                      option={option}
                      label={label}
                      name="contact">
                      {label}
                    </RadioButton>
                  );
                })}
              </OptionsWrapper>
            </>

            <Button
              hasCallout
              price={
                currentPrice
                  ? currentPrice?.free
                    ? 0
                    : values.isPremium
                      ? currentPrice.premiumCost
                      : currentPrice.cost
                  : 0
              }
              onClick={handleSubmit}
              disabled={isSubmitting || !isValid || isPublishLimited}>
              {t('button_proceed')}
            </Button>
          </Wrapper>
        )}
      </Formik>
    </div>
  );
};
