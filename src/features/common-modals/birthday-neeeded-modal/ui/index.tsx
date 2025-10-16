import {
  Button,
  MainText,
  SecondaryText,
  SectionText,
  SmallText,
} from '@/shared/ui';
import {
  BirthdayWrapper,
  ErrorText,
  ShortInput,
} from '@/features/account-form/ui/styled';
import { initialValues } from '@/features/account-form/ui/constants';
import { FormikContext, useFormik } from 'formik';
import { number, object } from 'yup';
import styled from 'styled-components';
import { snakeCase } from 'tiny-case';
import { profileAPI } from '@/app/(profile)/profile/api';
import { updateUser } from '@/entities/profile';
import { toastService } from '@/shared/lib/toast';
import { profileT } from '@/features/profile-modals/translations';
import { hideModal } from '@/entities/modal';
import { setPromotionActive } from '@/entities/matching';
import { useDispatch } from 'react-redux';

const validationSchema = object({
  birthday: object()
    .shape({
      day: number()
        .typeError('Некорректный день')
        .required('Введи свою дату рождения')
        .min(1, 'Некорректный день')
        .max(31, 'Некорректный день'),
      month: number()
        .typeError('Некорректный месяц')
        .required('Введи дату рождения')
        .min(1, 'Некорректный месяц')
        .max(12, 'Некорректный месяц'),
      year: number()
        .typeError('Некорректный год')
        .required('Введи свою дату рождения')
        .min(
          new Date().getFullYear() - 60,
          'Ограничение по возрасту — не более 60 лет',
        )
        .max(new Date().getFullYear(), 'Некорректный год'),
    })
    .test('is-18-or-older', 'Тебе должно быть не менее 18 лет', values => {
      const { day, month, year } = values || {};
      if (!day || !month || !year) return false;

      const birthDate = new Date(year, month - 1, day);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      const isBirthdayPassed =
        today.getMonth() > birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() &&
          today.getDate() >= birthDate.getDate());

      return age > 18 || (age === 18 && isBirthdayPassed);
    })

    .test('valid-date', 'Некорректная дата рождения', values => {
      if (!values || !values.day || !values.month || !values.year) {
        return false;
      }
      const { day, month, year } = values;
      const date = new Date(year, month - 1, day);
      return (
        date.getDate() === Number(day) &&
        date.getMonth() === month - 1 &&
        date.getFullYear() === Number(year)
      );
    }),
});

export const BirthdayNeededModal = () => {
  const dispatch = useDispatch();

  const onFinishEdit = async (key: string, newValue) => {
    const formData = new FormData();

    formData.append('birthday', JSON.stringify(newValue));

    await profileAPI.updateUser(formData);

    dispatch(updateUser({ [key]: newValue }));

    await toastService.show({
      type: 'success',
      title: 'Отлично!',
      description: `Поле  ${
        profileT.modals.edit.labels[snakeCase(key)]
      } успешно изменено`,
    });
    dispatch(hideModal());
    dispatch(setPromotionActive(false));
  };

  const onSubmit = async () => {
    await onFinishEdit('birthday', value.values.birthday);
  };

  const value = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  return (
    <Container>
      <InputContainer>
        <SectionText>Подробный анализ совместимости</SectionText>
        <SmallText>
          Анализ формируется на основе данных из твоего профиля
        </SmallText>
      </InputContainer>

      <InputContainer>
        <MainText>Заполни дату рождения:</MainText>
        <FormikContext.Provider value={value}>
          <BirthdayWrapper>
            <ShortInput
              name="birthday.day"
              value={value.values.birthday.day}
              placeholder="День"
              type="tel"
              inputMode="numeric"
              maxLength={2}
              onChange={e => {
                const newValue = e.target.value.replace(/\D/g, '');
                value.setFieldValue('birthday.day', newValue);
              }}
              onBlur={e => {
                if (e.target.value) {
                  value.setFieldValue(
                    'birthday.day',
                    e.target.value.padStart(2, '0'),
                  );
                }
              }}
            />

            <ShortInput
              name="birthday.month"
              value={value.values.birthday.month}
              placeholder="Месяц"
              type="tel"
              inputMode="numeric"
              maxLength={2}
              onChange={e => {
                const newValue = e.target.value.replace(/\D/g, '');
                value.setFieldValue('birthday.month', newValue);
              }}
              onBlur={e => {
                if (e.target.value) {
                  value.setFieldValue(
                    'birthday.month',
                    e.target.value.padStart(2, '0'),
                  );
                }
              }}
            />

            <ShortInput
              value={value.values.birthday.year}
              name="birthday.year"
              placeholder="Год"
              type="tel"
              inputMode="numeric"
              maxLength={4}
              onChange={e => {
                const newValue = e.target.value.replace(/\D/g, '');
                value.setFieldValue('birthday.year', newValue);
              }}
            />
          </BirthdayWrapper>
          {(value.errors.birthday?.day ||
            value.errors.birthday?.month ||
            value.errors.birthday?.year) && (
            <ErrorText>
              {value.errors.birthday.day ||
                value.errors.birthday.month ||
                value.errors.birthday.year}
            </ErrorText>
          )}

          <Button
            onClick={value.handleSubmit}
            disabled={value.isSubmitting || !value.isValid}>
            Сохранить
          </Button>
        </FormikContext.Provider>
      </InputContainer>
    </Container>
  );
};

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
