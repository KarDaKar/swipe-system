import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ReactSlider from 'react-slider';
import { useTranslation } from 'react-i18next';
import { useFormik, FormikContext, Form } from 'formik';
import {
  Button,
  Loader,
  Switch,
  MainText,
  SectionText,
  TinyText,
  RadioButton,
} from '@/shared/ui';
import { hideModal, showModal } from '@/entities/modal';
import { setGlobalFilter } from '@/entities/matching';
import { matchingAPI } from '@/app/people/api';
import { Gender } from '@/shared/types/user';
import { IFilter } from '@/shared/types/matching';
import {
  Container,
  HeaderTypo,
  SwitchWrapper,
  Wrapper,
} from '@/features/people/ui/styled';
import {
  AgeLabelContainer,
  AgeText,
  AgeWrapper,
  ContactSection,
} from '@/features/common-modals/profile-advertisement-modal/ui/styled';
import { commonModals } from '@/features/common-modals';
import { SelectCityModal } from '@/ui/select-city-modal';
import {
  FakeInput,
  InputContainer,
  LabelText,
} from '@/features/profile-editor/ui/styled';
import { useTheme } from 'styled-components';
import { profileAPI } from '@/app/(profile)/profile/api';
import { updateUser } from '@/entities/profile';

export const Filter = () => {
  const dispatch = useDispatch();
  const [t] = useTranslation('matching', {
    keyPrefix: 'modals.filter',
  });
  const { colors } = useTheme();

  const user = useSelector(state => state.profile.user);

  const [loading, setLoading] = useState(true);

  const onSubmit = async (values: typeof initialValues) => {
    try {
      await matchingAPI.changeFilter({
        gender: values.gender,
        age: values.age,
        global_search: values.globalSearch,
        verified_only: values.verifiedOnly,
        subscribed_only: values.subscribedOnly,
      });

      const cityChanged = values.city?.value !== user.city;

      if (cityChanged) {
        const formData = new FormData();
        formData.append('city', values.city.value);

        const { userStatus, photosStatus, updatedPhotos } =
          await profileAPI.updateUser(formData);

        dispatch(
          updateUser({
            userStatus,
            photosStatus,
            photos: updatedPhotos,
            city: values.city,
          }),
        );
      }

      dispatch(hideModal());
      dispatch(setGlobalFilter(values));
    } catch (error) {
      console.error('Failed to update filters:', error);
    }
  };

  const defaultValues = {
    gender: Gender.FEMALE,
    age: [18, 60],
    city: user.city,
    globalSearch: false,
    verifiedOnly: false,
    subscribedOnly: false,
  };

  const options = [
    { gender: Gender.MALE, label: 'male' },
    { gender: Gender.FEMALE, label: 'female' },
  ];

  const [initialValues, setInitialValues] = useState<IFilter>(defaultValues);

  const value = useFormik({
    initialValues,
    onSubmit,
  });

  const { values, setFieldValue, setValues, handleSubmit } = value;

  const onLoadFilter = async () => {
    setLoading(true);
    const currentFilter = await matchingAPI.filter(
      {},
      {},
      {
        onSoftRefresh: newFilter =>
          setValues({
            ...newFilter,
            city: user.city,
          }),
      },
    );

    await setValues({ ...currentFilter, city: user.city });

    setLoading(false);
  };

  const handleShowCitiesModal = () => {
    dispatch(
      showModal({
        component: SelectCityModal,
        props: {
          onSelectCity: selectedCity => {
            value.setFieldValue('city', selectedCity);
          },
        },
      }),
    );
  };

  const handlePaywall = async () => {
    dispatch(
      showModal({
        component: commonModals.advancedFilter,
        props: {},
        options: {},
      }),
    );
  };

  useEffect(() => {
    onLoadFilter();
  }, []);

  if (loading) {
    return <Loader size={100} />;
  }

  return (
    <Container>
      <Wrapper>
        <div>
          <SectionText>{t('title')}</SectionText>
          <TinyText>{t('warning')}</TinyText>
        </div>
        {!loading && (
          <FormikContext.Provider value={value}>
            <Form
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}>
              <HeaderTypo style={{ alignSelf: 'flex-start' }}>
                {t('gender')}
              </HeaderTypo>
              {options.map(({ gender, label }) => (
                <RadioButton
                  label={t(label)}
                  option={gender}
                  name="gender"
                  key={gender}>
                  {t(label)}
                </RadioButton>
              ))}

              <InputContainer>
                <LabelText>{t('city')}</LabelText>
                <FakeInput
                  onClick={handleShowCitiesModal}
                  style={{
                    color: colors.textMain,
                  }}>
                  {values.city.label}
                </FakeInput>
              </InputContainer>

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

              {/* <SwitchWrapper*/}
              {/*  onClick={() =>*/}
              {/*    setFieldValue('globalSearch', !values.globalSearch)*/}
              {/*  }>*/}
              {/*  <HeaderTypo>{t('global_search')}</HeaderTypo>*/}
              {/*  <div style={{ pointerEvents: 'none' }}>*/}
              {/*    <Switch*/}
              {/*      name="globalSearch"*/}
              {/*      isActive={values.globalSearch}*/}
              {/*      handleToggle={() => null}*/}
              {/*    />*/}
              {/*  </div>*/}
              {/* </SwitchWrapper>*/}

              {typeof initialValues.verifiedOnly === 'boolean' && (
                <SwitchWrapper
                  // isDisabled={!user.currentSubscription}
                  onClick={
                    // user.currentSubscription
                    //   ?
                    () => setFieldValue('verifiedOnly', !values.verifiedOnly)
                    // : handlePaywall
                  }>
                  <HeaderTypo>{t('verified_only')}</HeaderTypo>
                  <div style={{ pointerEvents: 'none' }}>
                    <Switch
                      name="verifiedOnly"
                      isActive={values.verifiedOnly}
                      handleToggle={() => null}
                    />
                  </div>
                </SwitchWrapper>
              )}

              <SwitchWrapper
                // isDisabled={!user.currentSubscription}
                onClick={
                  // user.currentSubscription
                  //   ?
                  () => setFieldValue('subscribedOnly', !values.subscribedOnly)
                  // : handlePaywall
                }>
                <HeaderTypo>{t('subscribed_only')}</HeaderTypo>
                <div style={{ pointerEvents: 'none' }}>
                  <Switch
                    name="subscribedOnly"
                    handleToggle={() => null}
                    isActive={values.subscribedOnly}
                  />
                </div>
              </SwitchWrapper>
            </Form>
            <Button onClick={handleSubmit}>{t('button_save')}</Button>
          </FormikContext.Provider>
        )}
      </Wrapper>
    </Container>
  );
};
