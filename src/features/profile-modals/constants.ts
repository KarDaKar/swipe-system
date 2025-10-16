import { IFormValues } from '@/shared/types/profile';
import { IUser } from '@/shared/types/global';
import { array, number, object, string } from 'yup';
import { TFunction } from 'i18next';

export const formContent = (values: IFormValues, user: IUser, t: TFunction) => {
  return {
    name: {
      initialValues: { name: values.name ?? user.name },
      validationSchema: object().shape({
        name: string()
          .trim()
          .required(t('modals.edit.errors.required'))
          .min(2, t('modals.edit.errors.name.too_short'))
          .max(20, t('modals.edit.errors.name.too_long')),
      }),
      label: t('modals.edit.labels.name'),
      placeholder: t('modals.edit.placeholders.name'),
    },
    age: {
      initialValues: { age: user.age.toString() },
      validationSchema: object().shape({
        age: number()
          .required(t('modals.edit.errors.required'))
          .min(18, t('modals.edit.errors.age.too_young'))
          .max(55, t('modals.edit.errors.age.too_old')),
      }),
      label: t('modals.edit.labels.age'),
      placeholder: t('modals.edit.labels.age'),
    },
    about: {
      initialValues: { about: values.about ?? user.about },
      validationSchema: object().shape({
        about: string()
          .trim()
          .required(t('modals.edit.errors.required'))
          .min(8, t('modals.edit.errors.about.too_short'))
          .max(150, t('modals.edit.errors.about.too_long')),
      }),
      label: t('modals.edit.labels.about'),
      placeholder: t('modals.edit.placeholders.about'),
    },
    accommodation: {
      initialValues: {
        accommodation: user.accommodation?.value,
      },
      validationSchema: object().shape({
        accommodation: string().required(
          t('modals.edit.errors.radio_required'),
        ),
      }),
      label: t('modals.edit.labels.accommodation'),
    },
    city: {
      initialValues: { city: null },
    },
    district: {
      label: t('modals.edit.labels.district'),
    },
    gender: {
      initialValues: { gender: user.gender },
      label: t('modals.edit.labels.gender'),
    },
    goals: {
      initialValues: { goals: user.goals.map(element => element.value) },
      validationSchema: object().shape({
        goals: array()
          .required(t('modals.edit.errors.goals.required'))
          .min(1, t('modals.edit.errors.goals.required'))
          .max(2, t('modals.edit.errors.goals.max')),
      }),
      limit: 2,
      label: t('modals.edit.labels.goals'),
    },
    growth: {
      initialValues: { growth: user.growth },
      validationSchema: object().shape({
        growth: number()
          .required(t('modals.edit.errors.required'))
          .min(120, t('modals.edit.errors.growth.incorrect_growth'))
          .max(250, t('modals.edit.errors.growth.incorrect_growth')),
      }),
      label: t('modals.edit.labels.growth'),
      placeholder: t('modals.edit.placeholders.growth'),
    },
    income: {
      initialValues: { income: user.income?.value },
      validationSchema: object().shape({
        income: string().required(t('modals.edit.errors.radio_required')),
      }),
      label: t('modals.edit.labels.income'),
    },
    instagram: {
      initialValues: { instagram: values.instagram ?? user.instagram },
      validationSchema: object().shape({
        instagram: string().required(t('modals.edit.errors.required')),
      }),
      label: t('modals.edit.labels.instagram'),
      placeholder: t('modals.edit.placeholders.instagram'),
    },
    kids: {
      initialValues: { kids: user.kids?.value },
      validationSchema: object().shape({
        kids: string().required(t('modals.edit.errors.radio_required')),
      }),
      label: t('modals.edit.labels.kids'),
    },
    weight: {
      initialValues: { weight: user.weight },
      validationSchema: object().shape({
        weight: number()
          .required(t('modals.edit.errors.required'))
          .min(35, t('modals.edit.errors.weight.incorrect_weight'))
          .max(200, t('modals.edit.errors.weight.incorrect_weight')),
      }),
      label: t('modals.edit.labels.weight'),
      placeholder: t('modals.edit.placeholders.weight'),
    },
    wishes: {
      initialValues: { wishes: user.wishes.map(element => element.value) },
      validationSchema: object().shape({
        wishes: array()
          .required(t('modals.edit.errors.wishes.required'))
          .min(1, t('modals.edit.errors.wishes.required')),
      }),
      limit: 3,
      label: t('modals.edit.labels.wishes'),
    },
    interests: {
      initialValues: {
        interests: user.interests
          ? user.interests.map(element => element.value)
          : [],
      },
      validationSchema: object().shape({
        interests: array()
          .required(t('modals.edit.errors.interests.required'))
          .min(1, t('modals.edit.errors.interests.required')),
      }),
      limit: 10,
      label: t('modals.edit.labels.interests'),
    },
    zodiacSign: {
      initialValues: { zodiacSign: user.zodiacSign },
      validationSchema: object().shape({
        zodiacSign: string().required(t('modals.edit.errors.radio_required')),
      }),
      label: t('modals.edit.labels.zodiac_sign'),
    },
    religion: {
      initialValues: { religion: user.religion?.value },
      validationSchema: object().shape({
        religion: string().required(t('modals.edit.errors.radio_required')),
      }),
      label: t('modals.edit.labels.religion'),
    },
  };
};
