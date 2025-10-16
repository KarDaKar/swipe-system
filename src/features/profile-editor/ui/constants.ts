import * as Yup from 'yup';
import { array, number, object, string } from 'yup';
import { Gender } from '@/shared/types/user';
import { LocalizedField } from '@/shared/types/profile';

const nameRegex = /^[A-Za-zА-Яа-яЁё]+([\s-][A-Za-zА-Яа-яЁё]+)*$/;

export const validationSchema = object().shape({
  name: string()
    .min(2, 'Имя должно содержать не менее двух букв')
    .max(20, 'Имя не больше 20 символов')
    .matches(nameRegex, 'Допустимы только символы из латиницы или кириллицы'),
  age: number()
    .min(18, 'Только для взрослых :)')
    .max(60, 'Слишком большой возраст'),
  city: object().required('Обязательное поле'),
  about: string()
    .min(8, 'Описание не менее 8 символов')
    .max(250, 'Длина не должна превышать 250 символов'),
  growth: number().max(220, 'Введи реальный рост'),
  weight: number().max(160, 'Введи реальный вес'),
  goals: array().max(2, 'Максимум две цели'),
  wishes: Yup.array().max(3, 'Максимум три желания'),
});

export const initialValues = {
  userId: '',
  name: '',
  age: '',
  city: '',
  district: '',
  gender: Gender.MALE,
  about: '',
  instagram: '',
  growth: '',
  weight: '',
  goals: [] as LocalizedField[],
  wishes: [] as LocalizedField[],
  religion: '',
  zodiacSign: '',
  kids: '',
  accommodation: '',
  income: '',
  interests: [] as LocalizedField[],
};
