import { object, string } from 'yup';

export const initialValues = {
  message: '',
  contact: 0,
  isPremium: false,
  audience: 0,
};
export const validationSchema = t =>
  object().shape({
    message: string()
      .min(8, t('message_field_required'))
      .max(140, t('message_field_error'))
      .required(t('message_field_required')),
  });
