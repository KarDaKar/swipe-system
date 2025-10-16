import { useDispatch } from 'react-redux';
import { array, mixed, object, string } from 'yup';
import { Field, FormikContext, useFormik } from 'formik';
import { PlacesPhotoSection } from '@/features/place-photo-section';
import {
  BirthdayWrapper,
  ErrorText,
  Input,
  ShortInput,
} from '@/features/account-form/ui/styled';
import styled, { useTheme } from 'styled-components';
import { showModal } from '@/entities/modal';
import { SelectCityModal } from '@/ui/select-city-modal';
import { Button, SectionText } from '@/shared/ui';
import { DynamicSections } from '@/ui/dynamic-sections';
import { useEffect, useState } from 'react';
import { Nullable } from '@/shared/types/global';
import { placesAPI } from '@/app/places/api';

const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
const dateRegex = /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])$/;

const getValidationSchema = (category: number) => {
  return object().shape({
    title: string().required('Название обязательно'),
    description: string().required('Описание обязательно'),
    photos: array()
      .of(mixed().nullable())
      .min(1, 'Добавьте хотя бы одну фотографию')
      .length(3, 'Должно быть 3 слота для фото'),
    city: string().trim().required('Город обязателен'),
    street: string().trim().required('Улица обязательна'),
    building: string().trim().required('Дом обязателен'),
    time: object().shape({
      day:
        category === 1
          ? string()
              .required('Дата обязательна')
              .matches(dateRegex, 'Формат даты: ДД.ММ')
          : string().notRequired(),
      time:
        category === 1
          ? string()
              .required('Время обязательно')
              .matches(timeRegex, 'Формат времени: ЧЧ:ММ')
          : string().notRequired(),
    }),
  });
};

export const PlaceConstructor = () => {
  const dispatch = useDispatch();
  const { colors } = useTheme();

  const [categories, setCategories] = useState([]);
  const [currentCategoryId, setCurrentCategoryId] =
    useState<Nullable<number>>(null);

  const onSubmit = async values => {
    console.log(values);
  };

  const value = useFormik({
    initialValues: {
      title: '',
      description: '',
      category: 0,
      photos: Array.from({ length: 3 }, () => null),
      city: '',
      street: '',
      building: '',
      time: { day: null, time: null },
    },
    validationSchema: getValidationSchema(currentCategoryId),
    enableReinitialize: true,
    onSubmit,
  });

  const handleShowCitiesModal = () => {
    dispatch(
      showModal({
        component: SelectCityModal,
        props: {
          onSelectCity: selectedCity =>
            value.setFieldValue('city', selectedCity),
        },
      }),
    );
  };

  const handleSection = (newCategoryId: number) => async () => {
    if (newCategoryId === currentCategoryId) {
      return;
    }

    setCurrentCategoryId(newCategoryId);
    await value.setFieldValue('category', newCategoryId);
  };

  const onLoadCategories = async () => {
    const { categories: loadedCategories } = await placesAPI.getCategories();

    setCategories(loadedCategories);
    await value.setFieldValue('category', loadedCategories[0].id);
  };

  const renderError = (fieldName: string) => {
    const error = value.errors[fieldName as keyof typeof value.errors];
    const touched = value.touched[fieldName as keyof typeof value.touched];

    if (error && (touched || value.submitCount > 0)) {
      return <ErrorText>{error as string}</ErrorText>;
    }
    return null;
  };

  useEffect(() => {
    onLoadCategories();
  }, []);

  useEffect(() => {
    value.setFormikState(prevState => ({
      ...prevState,
      validationSchema: getValidationSchema(value.values.category),
    }));
  }, [value.values.category]);

  return (
    <FormikContext.Provider value={value}>
      <FormContainer>
        <div>
          <PlacesPhotoSection value={value} />
          <FormInputs>
            <SectionText style={{ fontSize: '16px' }}>
              Укажи категорию
            </SectionText>
            <DynamicSections
              sections={categories}
              currentSection={value.values.category}
              onPress={handleSection}
            />
            <SectionText style={{ fontSize: '16px' }}>
              Заполни данные
            </SectionText>
            <Container>
              <Field
                name="title"
                placeholder="Название"
                as={Input}
                style={{ background: colors.surfaceLight }}
              />
              {renderError('title')}

              <Field
                name="description"
                placeholder="Описание"
                as={Input}
                style={{ background: colors.surfaceLight }}
              />
              {renderError('description')}

              <div
                onClick={handleShowCitiesModal}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '16px',
                  borderRadius: '16px',
                  backgroundColor: colors.surfaceLight,
                  color:
                    value.values.city === ''
                      ? colors.textSecondary
                      : colors.textMain,
                }}>
                {value.values.city === '' ? 'Город' : value.values.city}
              </div>
              {renderError('city')}

              <Field
                name="street"
                placeholder="Улица"
                as={Input}
                style={{ background: colors.surfaceLight }}
              />
              {renderError('street')}

              <Field
                name="building"
                placeholder="Дом"
                as={Input}
                style={{ background: colors.surfaceLight }}
              />
              {renderError('building')}
              {value.values.category === 1 && (
                <BirthdayWrapper>
                  <Field
                    name="time.day"
                    placeholder="Дата (ДД.ММ)"
                    as={ShortInput}
                    type="tel"
                    inputMode="numeric"
                    maxLength={5}
                    style={{ background: colors.surfaceLight }}
                    onChange={e => {
                      const rawValue = e.target.value.replace(/\D/g, '');
                      let formatted = rawValue;
                      if (rawValue.length > 2) {
                        formatted = `${rawValue.slice(0, 2)}.${rawValue.slice(
                          2,
                          4,
                        )}`;
                      }
                      value.setFieldValue('time.day', formatted);
                    }}
                    onBlur={e => {
                      const digits = e.target.value.replace(/\D/g, '');
                      if (digits.length >= 3) {
                        const day = digits.slice(0, 2).padStart(2, '0');
                        const month = digits.slice(2, 4).padStart(2, '0');
                        value.setFieldValue('time.day', `${day}.${month}`);
                      }
                    }}
                  />
                  <Field
                    name="time.time"
                    placeholder="Время (ЧЧ:ММ)"
                    as={ShortInput}
                    type="tel"
                    inputMode="numeric"
                    maxLength={5}
                    style={{ background: colors.surfaceLight }}
                    onChange={e => {
                      const rawValue = e.target.value.replace(/\D/g, '');
                      let formatted = rawValue;
                      if (rawValue.length > 2) {
                        formatted = `${rawValue.slice(0, 2)}:${rawValue.slice(
                          2,
                          4,
                        )}`;
                      }
                      value.setFieldValue('time.time', formatted);
                    }}
                    onBlur={e => {
                      const digits = e.target.value.replace(/\D/g, '');
                      if (digits.length >= 3) {
                        const hours = digits.slice(0, 2).padStart(2, '0');
                        const minutes = digits.slice(2, 4).padStart(2, '0');
                        value.setFieldValue('time.time', `${hours}:${minutes}`);
                      }
                    }}
                  />
                </BirthdayWrapper>
              )}
              {(value.touched.time?.day || value.submitCount > 0) &&
                (value.errors.time?.day || value.errors.time?.time) && (
                  <ErrorText>
                    {value.errors.time.day || value.errors.time.time}
                  </ErrorText>
                )}
            </Container>
          </FormInputs>
        </div>
        <Button onClick={value.handleSubmit}>Отправить на модерацию</Button>
      </FormContainer>
    </FormikContext.Provider>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: calc(100svh - 520px);
  overflow: scroll;
`;

const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: calc(100svh - 170px);
  padding-bottom: 10px;
`;
const FormInputs = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
