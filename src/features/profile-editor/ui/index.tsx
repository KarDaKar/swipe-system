import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { snakeCase } from 'tiny-case';
import { Field, FormikContext, useFormik } from 'formik';
import { useTheme } from 'styled-components';
import errorIcon from 'public/error.svg';
import { IUser, UserStatus } from '@/shared/types/profile';
import { Gender } from '@/shared/types/user';
import { showModal } from '@/entities/modal';
import { profileAPI } from '@/app/(profile)/profile/api';
import { loadOptions, loadProfile, updateUser } from '@/entities/profile';
import { PhotoModal } from '@/ui/photo-modal';
import { SplashScreen } from '@/ui/splash-screen';
import { SelectCityModal } from '@/ui/select-city-modal';
import { profileModals } from '@/features/profile-modals';
import { formContent } from '@/features/profile-modals/constants';
import { Loader, MainText, SmallText, Switch, TinyText } from '@/shared/ui';
import { initialValues, validationSchema } from './constants';
import {
  ButtonWrapper,
  ConfirmButton,
  Container,
  DangerText,
  Error,
  ErrorIcon,
  ErrorLabel,
  ErrorText,
  ErrorWrapper,
  FakeInput,
  FieldHeadline,
  FormContainer,
  FullRadioButton,
  Input,
  InputContainer,
  InputRow,
  LabelText,
  Prefix,
  PrefixedInputContainer,
} from './styled';
import { toastService } from '@/shared/lib/toast';
import { settingsModals } from '@/ui/navbar/modals';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import {
  Indicator,
  SwitchContainer,
  SwitchLabel,
  SwitchTitle,
} from '@/ui/user-card/ui/styled';
import { commonModals } from '@/features/common-modals';

interface RootState {
  profile: {
    user: IUser | null;
  };
}

export const ProfileEditor = () => {
  const { colors } = useTheme();
  const { push } = useRouter();
  const dispatch = useDispatch();
  const [t] = useTranslation('profile');
  const userData = useSelector((state: RootState) => state.profile.user);

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isLoaded, setLoaded] = useState(false);
  const [options, setOptions] = useState(null);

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

  const onFinishEdit = async (
    key: string,
    serverValue: string | string[],
    reduxValue: any, // может быть { label, value } или массив таких объектов
  ) => {
    const formData = new FormData();
    formData.append(snakeCase(key), serverValue);

    await profileAPI.updateUser(formData);

    dispatch(updateUser({ [key]: reduxValue }));

    await toastService.show({
      type: 'success',
      title: t('success.title', { name: t(`labels.${snakeCase(key)}`) }),
      description: t('success.description'),
    });
  };

  const onSubmit = async () => {
    await onUpdateUser();

    setHasUnsavedChanges(false);
  };

  const value = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  const { values, touched, errors, handleSubmit } = value;

  const handleOpenEditRadioModal = (name: string) => () => {
    if (!options) {
      return;
    }

    dispatch(
      showModal({
        component: profileModals.editRadio,
        options: {},
        props: {
          name,
          utils: formContent(values, userData, t)[name],
          onFinishEdit,
        },
      }),
    );
  };

  const handleOpenEditCheckBoxModal = (name: string) => () => {
    if (!options) {
      return;
    }

    dispatch(
      showModal({
        component: profileModals.editCheckbox,
        options: {},
        props: {
          name,
          utils: formContent(values, userData, t)[name],
          onFinishEdit,
        },
      }),
    );
  };

  const handleOpenFieldModal = (name: string) => {
    if (!options) {
      return;
    }
    dispatch(
      showModal({
        component: profileModals.editField,
        props: {
          name,
          utils: formContent(values, userData, t)[name],
          onFinishEdit,
          isMultiline: name === 'about',
        },
      }),
    );
  };
  const handleOpenInterestsModal = () => {
    if (!options) {
      return;
    }

    dispatch(
      showModal({
        component: profileModals.interests,
        props: {
          name: 'interests',
          utils: formContent(values, userData, t).interests,
          onFinishEdit,
        },
      }),
    );
  };

  const isUserReady = useSelector(state => state.profile.user.readyToMeet);
  const isUserActivated = userData.userStatus === UserStatus.PLACED;

  const handleShowReadyDescription = () => {
    dispatch(
      showModal({
        component: commonModals.readyToMeetDescription,
        props: {},
        options: {},
      }),
    );
  };

  const handleToggleReady = async () => {
    dispatch(updateUser({ readyToMeet: !isUserReady }));

    await profileAPI.toggleReadyToMeet({
      ready_to_meet: !isUserReady,
    });
  };

  const onLoadOptions = async () => {
    const options = await profileAPI.getOptions();

    setOptions(options);

    dispatch(loadOptions(options as string[]));
  };

  const onLoadUser = async () => {
    const profile = await profileAPI.getUser({}, {}, { forceRefresh: true });

    dispatch(loadProfile({ user: profile }));
  };

  const onUpdateUser = async () => {
    if (userData.userStatus === UserStatus.MODERATION) {
      await toastService.show({
        title: t('toasts.moderation_title'),
        description: t('toasts.moderation_description'),
        type: 'information',
      });

      return;
    }
    try {
      const updatedUser = new FormData();

      Object.keys(values).forEach(key => {
        if (values[key] === userData[key]) {
          return;
        }

        const valueToAppend =
          key === 'city' && values[key]?.value !== undefined
            ? values[key].value
            : values[key];

        updatedUser.append(snakeCase(key), valueToAppend);
      });

      const { userStatus, photosStatus, updatedPhotos } =
        await profileAPI.updateUser(updatedUser);

      dispatch(updateUser({ userStatus, photosStatus, photos: updatedPhotos }));

      if (userStatus === UserStatus.MODERATION) {
        toastService.show({
          title: t('toasts.success_title'),
          description: t('toasts.success_description'),
          type: 'success',
        });
        return;
      }

      await onLoadUser();

      toastService.show({
        title: t('toasts.success_title'),
        description: t('toasts.success_description'),
        type: 'success',
      });
    } catch (error) {
      await toastService.show({
        type: 'error',
        title: t('toasts.error_title'),
        description: t('toasts.error_description'),
      });

      console.error('Error fetching user data:', error);
    }
  };

  const handleShowTelegramDescription = () => {
    dispatch(
      showModal({
        component: commonModals.telegramShareDescription,
        props: {},
        options: {},
      }),
    );
  };

  const handleWrongSubmit = () => {
    if (!(value.isValid && value.dirty)) {
      toastService.show({
        title: t('toasts.invalid_data_title'),
        description: t('toasts.invalid_data_description'),
        type: 'error',
      });
    }

    handleSubmit();
  };

  const handleToggleTelegram = async () => {
    try {
      await profileAPI.toggleTelegramSharing({
        share_telegram: !userData.shareTelegram,
        v: 2,
      });
      dispatch(updateUser({ shareTelegram: !userData.shareTelegram }));

      toastService.show({
        title: 'Успешно',
        description: 'Мы изменили твои настройки приватности',
        type: 'success',
      });
    } catch (error) {
      if (error.response.status === 428) {
        dispatch(
          showModal({
            component: commonModals.emptyUsername,
            props: {},
            options: {},
          }),
        );
      }
      toastService.show({
        title: 'Ошибка',
        description: 'Не удалось изменить настройки приватности',
        type: 'success',
      });
    }
  };

  const handleManageAccount = async () => {
    const userStatus = userData.userStatus;
    switch (userStatus) {
      case UserStatus.MODERATION:
      case UserStatus.PLACED: {
        if (userData.shareTelegram) {
          dispatch(
            showModal({
              component: commonModals.deactivateProfileWarning,
              props: { handleToggleTelegram },
              options: {},
            }),
          );

          return;
        }

        dispatch(
          showModal({
            component: settingsModals.manageAccount,
            props: {},
            options: {},
          }),
        );

        break;
      }
      case UserStatus.CREATED: {
        const { userStatus: newUserStatus } = await profileAPI.changeUserStatus(
          {
            user_status: UserStatus.MODERATION,
          },
        );

        dispatch(updateUser({ userStatus: newUserStatus }));

        toastService.show({
          type: 'success',
          title: t('manage.on_account_title'),
          description: t('manage.on_account_title'),
        });

        break;
      }
      case UserStatus.RECHECK: {
        toastService.show({
          type: 'error',
          title: t('manage.unresolved_cause_title'),
          description: t('manage.unresolved_cause_description'),
        });

        push('/profile');

        break;
      }
      case UserStatus.DECLINED:
      case UserStatus.BANNED: {
        toastService.show({
          type: 'error',
          title: t('manage.unavailable_account_title'),
          description: t('unavailable_account_description'),
        });

        break;
      }
    }
  };

  useEffect(() => {
    if (!userData?.name) {
      return;
    }

    setLoaded(true);

    const transformedData = {
      name: userData.name ?? '',
      age: userData.age?.toString() ?? 0,
      city: userData.city,
      district: userData.district,
      gender: userData.gender,
      about: userData.about === null ? '' : userData.about,
      religion: userData.religion ?? '',
      zodiacSign: userData.zodiacSign ?? '',
      kids: userData.kids ?? '',
      income: userData.income ?? '',
      accommodation: userData.accommodation,
      instagram: userData.instagram === 'Нет' ? '' : userData.instagram,
      growth: userData.growth ? userData.growth.toString() : '',
      weight: userData.weight ? userData.weight.toString() : '',
      goals: userData.goals,
      wishes: userData.wishes,
      interests: userData.interests ?? [],
    };

    value.setValues(transformedData);
  }, [userData]);

  useEffect(() => {
    if (!userData?.name) {
      return;
    }

    const transformedData = {
      name: userData.name,
      age: userData.age.toString(),
      city: userData.city,
      district: userData.district,
      gender: userData.gender,
      about: userData.about === null ? '' : userData.about,
      religion: userData.religion ?? '',
      zodiacSign: userData.zodiacSign ?? '',
      kids: userData.kids ?? '',
      income: userData.income ?? '',
      accommodation: userData.accommodation,
      instagram: userData.instagram === 'Нет' ? '' : userData.instagram,
      growth: userData.growth ? userData.growth.toString() : '',
      weight: userData.weight ? userData.weight.toString() : '',
      goals: userData.goals,
      wishes: userData.wishes,
      interests: userData.interests ?? [],
    };
    setHasUnsavedChanges(
      JSON.stringify(values) !== JSON.stringify(initialValues) &&
        JSON.stringify(values) !== JSON.stringify(transformedData),
    );
  }, [values]);

  useEffect(() => {
    onLoadOptions();
  }, []);

  if (!isLoaded) {
    return <SplashScreen $layer />;
  }

  if (!userData || !options) {
    return (
      <div style={{ marginTop: '20svh' }}>
        <Loader size={120} />
      </div>
    );
  }

  return (
    <Container style={{ marginBottom: hasUnsavedChanges ? '80px' : '20px' }}>
      <PhotoModal userPhotos={userData.photos} />
      <FormikContext.Provider value={value}>
        <FormContainer>
          <InputContainer>
            <FieldHeadline>
              <LabelText>{t('labels.about')}</LabelText>
            </FieldHeadline>
            <FakeInput
              onClick={() => handleOpenFieldModal('about')}
              style={{
                color: values.about ? colors.textMain : colors.textSecondary,
              }}>
              {values.about
                ? values.about === ''
                  ? t('placeholders.about')
                  : values.about
                : t('placeholders.about')}
            </FakeInput>
          </InputContainer>

          {/* {errors.about ? (*/}
          {/*  <Error>*/}
          {/*    <ErrorIcon src={errorIcon} alt="Ошибка" />*/}
          {/*    <ErrorWrapper>*/}
          {/*      <ErrorLabel>Некорректное описание</ErrorLabel>*/}
          {/*      <ErrorText>{errors.about}</ErrorText>*/}
          {/*    </ErrorWrapper>*/}
          {/*  </Error>*/}
          {/* ) : null}*/}
          <InputContainer>
            <LabelText>{t('labels.name')}</LabelText>
            <Field
              as={Input}
              name="name"
              $error={touched.name && errors.name}
            />
          </InputContainer>
          {errors.name ? (
            <Error>
              <ErrorIcon src={errorIcon} alt="Ошибка" />
              <ErrorWrapper>
                <ErrorLabel>Некорректное имя</ErrorLabel>
                <ErrorText>{errors.name}</ErrorText>
              </ErrorWrapper>
            </Error>
          ) : null}
          <InputContainer>
            <LabelText>{t('labels.age')}</LabelText>
            <Field
              as={Input}
              name="age"
              inputMode="decimal"
              $error={errors.age}
            />
          </InputContainer>

          {errors.age ? (
            <Error>
              <ErrorIcon src={errorIcon} alt="Ошибка" />
              <ErrorWrapper>
                <ErrorLabel>Неподходящий возраст</ErrorLabel>
                <ErrorText>{errors.age}</ErrorText>
              </ErrorWrapper>
            </Error>
          ) : null}

          <InputContainer>
            <LabelText>{t('labels.city')}</LabelText>
            <FakeInput
              onClick={handleShowCitiesModal}
              style={{
                color:
                  values.city === '' ? colors.textSecondary : colors.textMain,
              }}>
              {values.city === '' ? t('placeholders.city') : values.city.label}
            </FakeInput>
          </InputContainer>

          <InputContainer>
            <LabelText>{t('labels.gender')}</LabelText>
            <InputRow>
              <FullRadioButton
                $isChosen={values.gender === Gender.MALE}
                onClick={() => value.setFieldValue('gender', Gender.MALE)}>
                👨 {t('labels.male')}
              </FullRadioButton>
              <FullRadioButton
                $isChosen={values.gender === Gender.FEMALE}
                onClick={() => value.setFieldValue('gender', Gender.FEMALE)}>
                👩 {t('labels.female')}
              </FullRadioButton>
            </InputRow>
          </InputContainer>

          <InputContainer>
            <FieldHeadline>
              <LabelText>{t('labels.interests')}</LabelText>
            </FieldHeadline>
            <FakeInput onClick={handleOpenInterestsModal}>
              {values.interests.length > 0 ? (
                values.interests.map(wish => (
                  <TinyText
                    key={wish.value}
                    style={{
                      display: 'flex',
                      backgroundColor: colors.surfaceBackgroundSecondary,
                      borderRadius: 12,
                      padding: '4px 8px',
                      color:
                        values.interests.length > 0
                          ? colors.textMain
                          : colors.textSecondary,
                    }}>
                    {typeof wish === 'string' ? wish : wish.label}
                  </TinyText>
                ))
              ) : (
                <div
                  style={{
                    color: colors.textSecondary,
                  }}>
                  {t('placeholders.interests')}
                </div>
              )}
            </FakeInput>
          </InputContainer>

          <InputContainer>
            <FieldHeadline>
              <LabelText>{t('labels.goals')}</LabelText>
            </FieldHeadline>
            <FakeInput onClick={handleOpenEditCheckBoxModal('goals')}>
              {values.goals.length > 0 ? (
                values.goals.map(goal => (
                  <TinyText
                    key={goal.value}
                    style={{
                      backgroundColor: colors.surfaceBackgroundSecondary,
                      borderRadius: 12,
                      padding: '4px 8px',
                      color: colors.textMain,
                    }}>
                    {goal.label}
                  </TinyText>
                ))
              ) : (
                <div
                  style={{
                    color: colors.textSecondary,
                  }}>
                  Зачем ты знакомишься
                </div>
              )}
            </FakeInput>
          </InputContainer>

          <InputContainer>
            <LabelText>{t('labels.wishes')}</LabelText>
            <FakeInput onClick={handleOpenEditCheckBoxModal('wishes')}>
              {values.wishes.length > 0 ? (
                values.wishes.map(wish => (
                  <TinyText
                    key={wish.value}
                    style={{
                      display: 'flex',
                      backgroundColor: colors.surfaceBackgroundSecondary,
                      borderRadius: 12,
                      padding: '4px 8px',
                      color:
                        values.wishes.length > 0
                          ? colors.textMain
                          : colors.textSecondary,
                    }}>
                    {wish.label}
                  </TinyText>
                ))
              ) : (
                <div
                  style={{
                    color: colors.textSecondary,
                  }}>
                  Что ты хочешь получить от знакомства
                </div>
              )}
            </FakeInput>
          </InputContainer>

          <InputContainer>
            <FieldHeadline>
              <LabelText>{t('labels.instagram')}</LabelText>
            </FieldHeadline>
            <PrefixedInputContainer>
              <Prefix>instagram.com/</Prefix>
              <Field
                as={Input}
                hasPrefix
                placeholder="username"
                name="instagram"
                $inputWidth="90%"
              />
            </PrefixedInputContainer>
          </InputContainer>

          <InputContainer>
            <FieldHeadline>
              <LabelText>{t('labels.height')}</LabelText>
            </FieldHeadline>
            <Field
              as={Input}
              name="growth"
              maxLength={3}
              inputMode="decimal"
              placeholder={t('placeholders.default')}
            />
          </InputContainer>

          {errors.growth ? (
            <Error>
              <ErrorIcon src={errorIcon} alt="Ошибка" />
              <ErrorWrapper>
                <ErrorLabel>Неподходящий рост</ErrorLabel>
                <ErrorText>{errors.growth}</ErrorText>
              </ErrorWrapper>
            </Error>
          ) : null}
          <InputContainer>
            <LabelText>{t('labels.weight')}</LabelText>
            <Field
              as={Input}
              name="weight"
              maxLength={3}
              inputMode="decimal"
              placeholder="Не указано"
            />
          </InputContainer>

          {errors.weight ? (
            <Error>
              <ErrorIcon src={errorIcon} alt="Ошибка" />
              <ErrorWrapper>
                <ErrorLabel>Неподходящий вес</ErrorLabel>
                <ErrorText>{errors.weight}</ErrorText>
              </ErrorWrapper>
            </Error>
          ) : null}

          <InputContainer>
            <LabelText>{t('labels.religion')}</LabelText>
            <FakeInput
              onClick={handleOpenEditRadioModal('religion')}
              style={{
                color: !values.religion
                  ? colors.textSecondary
                  : colors.textMain,
              }}>
              {values.religion === ''
                ? t('labels.religion')
                : values.religion.label}
            </FakeInput>
          </InputContainer>
          <InputContainer>
            <LabelText>{t('labels.zodiac_sign')}</LabelText>
            <FakeInput
              onClick={handleOpenEditRadioModal('zodiacSign')}
              style={{
                color: !values.zodiacSign
                  ? colors.textSecondary
                  : colors.textMain,
              }}>
              {userData.zodiacSign
                ? t(
                    typeof userData.zodiacSign === 'object'
                      ? userData.zodiacSign.label
                      : userData.zodiacSign,
                  )
                : t('labels.zodiac_sign')}
            </FakeInput>
          </InputContainer>

          <InputContainer>
            <LabelText>{t('labels.kids')}</LabelText>
            <FakeInput
              onClick={handleOpenEditRadioModal('kids')}
              style={{
                color: !values.kids ? colors.textSecondary : colors.textMain,
              }}>
              {values.kids === '' ? t('labels.kids') : values.kids.label}
            </FakeInput>
          </InputContainer>

          <InputContainer>
            <LabelText>{t('labels.accommodation')}</LabelText>
            <FakeInput
              onClick={handleOpenEditRadioModal('accommodation')}
              style={{
                color: !values.accommodation
                  ? colors.textSecondary
                  : colors.textMain,
              }}>
              {!values.accommodation
                ? t('placeholders.accommodation')
                : values.accommodation.label}
            </FakeInput>
          </InputContainer>

          <InputContainer>
            <LabelText>{t('labels.income')}</LabelText>
            <FakeInput
              onClick={handleOpenEditRadioModal('income')}
              style={{
                color: !values.income ? colors.textSecondary : colors.textMain,
              }}>
              {!values.income ? t('placeholders.default') : values.income.label}
            </FakeInput>
          </InputContainer>
        </FormContainer>
        {hasUnsavedChanges && (
          <ButtonWrapper>
            <ConfirmButton
              onClick={value.isValid ? handleSubmit : handleWrongSubmit}
              $isDisabled={!value.isValid || value.isSubmitting}>
              {t('button_save')}
            </ConfirmButton>
          </ButtonWrapper>
        )}

        {![UserStatus.RECHECK, UserStatus.DECLINED, UserStatus.BANNED].includes(
          userData.userStatus,
        ) && (
          <InputContainer onClick={handleToggleTelegram}>
            <LabelText>Приватность</LabelText>
            <SwitchContainer
              onClick={handleToggleTelegram}
              style={{ width: 'calc(100vw - 54px)', padding: '12px' }}>
              <SwitchLabel>
                <MainText>Показывать мой Телеграм</MainText>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onClick={e => {
                    e.stopPropagation();
                    e.preventDefault();
                    handleShowTelegramDescription();
                  }}>
                  <svg width="20" height="21" viewBox="0 0 20 21" fill="none">
                    <path
                      opacity=".6"
                      d="M9.99996 19.4577C5.05829 19.4577 1.04163 15.441 1.04163 10.4993C1.04163 5.55768 5.05829 1.54102 9.99996 1.54102C14.9416 1.54102 18.9583 5.55768 18.9583 10.4993C18.9583 15.441 14.9416 19.4577 9.99996 19.4577ZM9.99996 2.79102C5.74996 2.79102 2.29163 6.24935 2.29163 10.4993C2.29163 14.7493 5.74996 18.2077 9.99996 18.2077C14.25 18.2077 17.7083 14.7493 17.7083 10.4993C17.7083 6.24935 14.25 2.79102 9.99996 2.79102Z"
                      fill="#674CE0"
                    />
                    <path
                      opacity=".6"
                      d="M10 11.9577C9.65833 11.9577 9.375 11.6743 9.375 11.3327V7.16602C9.375 6.82435 9.65833 6.54102 10 6.54102C10.3417 6.54102 10.625 6.82435 10.625 7.16602V11.3327C10.625 11.6743 10.3417 11.9577 10 11.9577Z"
                      fill="#674CE0"
                    />
                    <path
                      opacity=".6"
                      d="M9.99996 14.6664C9.89163 14.6664 9.78329 14.6414 9.68329 14.5997C9.58329 14.5581 9.49163 14.4997 9.40829 14.4247C9.33329 14.3414 9.27496 14.2581 9.23329 14.1497C9.19163 14.0497 9.16663 13.9414 9.16663 13.8331C9.16663 13.7247 9.19163 13.6164 9.23329 13.5164C9.27496 13.4164 9.33329 13.3247 9.40829 13.2414C9.49163 13.1664 9.58329 13.1081 9.68329 13.0664C9.88329 12.9831 10.1166 12.9831 10.3166 13.0664C10.4166 13.1081 10.5083 13.1664 10.5916 13.2414C10.6666 13.3247 10.725 13.4164 10.7666 13.5164C10.8083 13.6164 10.8333 13.7247 10.8333 13.8331C10.8333 13.9414 10.8083 14.0497 10.7666 14.1497C10.725 14.2581 10.6666 14.3414 10.5916 14.4247C10.5083 14.4997 10.4166 14.5581 10.3166 14.5997C10.2166 14.6414 10.1083 14.6664 9.99996 14.6664Z"
                      fill="#674CE0"
                    />
                  </svg>
                </div>
              </SwitchLabel>
              <Switch
                name="share-telegram"
                isActive={userData.shareTelegram}
                handleToggle={console.log}
              />
            </SwitchContainer>
            <SwitchContainer
              onClick={handleToggleReady}
              style={{
                opacity: isUserActivated ? 1 : 0.6,
                width: 'calc(100vw - 54px)',
                padding: '12px',
              }}>
              <SwitchLabel>
                <Indicator isActive={isUserReady} />
                <SwitchTitle>{t('ready_to_meet')}</SwitchTitle>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onClick={e => {
                    e.stopPropagation();
                    e.preventDefault();
                    handleShowReadyDescription();
                  }}>
                  <svg width="20" height="21" viewBox="0 0 20 21" fill="none">
                    <path
                      opacity=".6"
                      d="M9.99996 19.4577C5.05829 19.4577 1.04163 15.441 1.04163 10.4993C1.04163 5.55768 5.05829 1.54102 9.99996 1.54102C14.9416 1.54102 18.9583 5.55768 18.9583 10.4993C18.9583 15.441 14.9416 19.4577 9.99996 19.4577ZM9.99996 2.79102C5.74996 2.79102 2.29163 6.24935 2.29163 10.4993C2.29163 14.7493 5.74996 18.2077 9.99996 18.2077C14.25 18.2077 17.7083 14.7493 17.7083 10.4993C17.7083 6.24935 14.25 2.79102 9.99996 2.79102Z"
                      fill="#674CE0"
                    />
                    <path
                      opacity=".6"
                      d="M10 11.9577C9.65833 11.9577 9.375 11.6743 9.375 11.3327V7.16602C9.375 6.82435 9.65833 6.54102 10 6.54102C10.3417 6.54102 10.625 6.82435 10.625 7.16602V11.3327C10.625 11.6743 10.3417 11.9577 10 11.9577Z"
                      fill="#674CE0"
                    />
                    <path
                      opacity=".6"
                      d="M9.99996 14.6664C9.89163 14.6664 9.78329 14.6414 9.68329 14.5997C9.58329 14.5581 9.49163 14.4997 9.40829 14.4247C9.33329 14.3414 9.27496 14.2581 9.23329 14.1497C9.19163 14.0497 9.16663 13.9414 9.16663 13.8331C9.16663 13.7247 9.19163 13.6164 9.23329 13.5164C9.27496 13.4164 9.33329 13.3247 9.40829 13.2414C9.49163 13.1664 9.58329 13.1081 9.68329 13.0664C9.88329 12.9831 10.1166 12.9831 10.3166 13.0664C10.4166 13.1081 10.5083 13.1664 10.5916 13.2414C10.6666 13.3247 10.725 13.4164 10.7666 13.5164C10.8083 13.6164 10.8333 13.7247 10.8333 13.8331C10.8333 13.9414 10.8083 14.0497 10.7666 14.1497C10.725 14.2581 10.6666 14.3414 10.5916 14.4247C10.5083 14.4997 10.4166 14.5581 10.3166 14.5997C10.2166 14.6414 10.1083 14.6664 9.99996 14.6664Z"
                      fill="#674CE0"
                    />
                  </svg>
                </div>
              </SwitchLabel>
              <Switch handleToggle={() => null} isActive={isUserReady} />
            </SwitchContainer>
          </InputContainer>
        )}

        {![UserStatus.RECHECK, UserStatus.DECLINED, UserStatus.BANNED].includes(
          userData.userStatus,
        ) && (
          <div
            onClick={handleManageAccount}
            style={{
              display: 'flex',
              justifyContent: 'center',
              flex: 1,
              width: '100%',
              marginTop: '16px',
            }}>
            <DangerText>
              {t(
                `manage.${
                  [
                    UserStatus.RECHECK,
                    UserStatus.DECLINED,
                    UserStatus.BANNED,
                    UserStatus.CREATED,
                  ].includes(userData.userStatus)
                    ? 'account_turn_on'
                    : 'account_turn_off'
                }`,
              )}
            </DangerText>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flex: 1,
            width: '100%',
            marginTop: '16px',
          }}>
          <SmallText>ID: {userData.userId}</SmallText>
        </div>
      </FormikContext.Provider>
    </Container>
  );
};
