import { object, string } from 'yup';

export const initialValues = {
  placeName: '',
};

export const validationSchema = t =>
  object().shape({
    placeName: string().required(t.required).max(50, t.too_long),
  });
