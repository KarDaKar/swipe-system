import { mixed, object } from 'yup';

export const initialValues = {
  video: null,
};

export const validationSchema = object().shape({
  video: mixed().required(),
});
