import { object, string } from 'yup';
import { validDate, validFormat } from '../lib/helpers';

export const cardMask = [
  /\d/,
  /\d/,
  /\d/,
  /\d/,
  ' ',
  /\d/,
  /\d/,
  /\d/,
  /\d/,
  ' ',
  /\d/,
  /\d/,
  /\d/,
  /\d/,
  ' ',
  /\d/,
  /\d/,
  /\d/,
  /\d/,
];

export const periodMask = [/\d/, /\d/, '/', /\d/, /\d/];

export const initialValues = {
  holder: '',
  card: '',
  period: '',
  cvv: '',
};

export const validationSchema = t =>
  object().shape({
    holder: string().max(32, t.error).required(t.error),
    card: string().required(t.error).min(16, t.error).max(22, t.error),
    period: string()
      .required(t.error)
      .test('valid-format', t.error, validFormat)
      .test('valid-date', t.error, validDate),
    cvv: string().min(3, t.error).required(t.error),
  });
