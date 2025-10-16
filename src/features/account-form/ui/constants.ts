import { array, mixed, number, object, string } from 'yup';

const nameRegex = /^[A-Za-zА-Яа-яЁё]+([\s-][A-Za-zА-Яа-яЁё]+)*$/;

export const getValidationSchema = (currentStep, currentSubStep, t) => {
  return object().shape({
    name:
      currentStep === 0
        ? string()
            .required(t('validation.name.required'))
            .min(2, t('validation.name.min'))
            .max(20, t('validation.name.max'))
            .matches(nameRegex, t('validation.name.invalid'))
        : string(),
    birthday:
      currentStep === 0 && currentSubStep === 1
        ? object()
            .shape({
              day: number()
                .typeError(t('validation.birthday.invalidDay'))
                .required(t('validation.birthday.required'))
                .min(1, t('validation.birthday.invalidDay'))
                .max(31, t('validation.birthday.invalidDay')),
              month: number()
                .typeError(t('validation.birthday.invalidMonth'))
                .required(t('validation.birthday.required'))
                .min(1, t('validation.birthday.invalidMonth'))
                .max(12, t('validation.birthday.invalidMonth')),
              year: number()
                .typeError(t('validation.birthday.invalidYear'))
                .required(t('validation.birthday.required'))
                .min(
                  new Date().getFullYear() - 60,
                  t('validation.birthday.tooOld'),
                )
                .max(
                  new Date().getFullYear(),
                  t('validation.birthday.invalidYear'),
                ),
            })
            .test(
              'is-18-or-older',
              t('validation.birthday.tooYoung'),
              values => {
                const { day, month, year } = values || {};
                if (!day || !month || !year) {
                  return false;
                }
                const birthDate = new Date(year, month - 1, day);
                const today = new Date();
                const age = today.getFullYear() - birthDate.getFullYear();
                const isBirthdayPassed =
                  today.getMonth() > birthDate.getMonth() ||
                  (today.getMonth() === birthDate.getMonth() &&
                    today.getDate() >= birthDate.getDate());
                return age > 18 || (age === 18 && isBirthdayPassed);
              },
            )
            .test(
              'valid-date',
              t('validation.birthday.invalidFullDate'),
              values => {
                if (!values || !values.day || !values.month || !values.year) {
                  return false;
                }
                const { day, month, year } = values;
                const date = new Date(year, month - 1, day);
                return (
                  date.getDate() === day &&
                  date.getMonth() === month - 1 &&
                  date.getFullYear() === year
                );
              },
            )
        : object(),
    city:
      currentStep === 1 && currentSubStep === 0
        ? object().required(t('validation.city.required'))
        : object(),
    gender: number(),
    // growth:
    //   currentStep === 1 && currentSubStep === 0
    //     ? number().required(t('validation.growth.required')).min(140).max(220)
    //     : number().min(140).max(220),
    // instagram: string().min(2).max(80),
    // interests:
    //   currentStep === 1 && currentSubStep === 2
    //     ? array().required(t('validation.interests.required')).min(2).max(5)
    //     : array().max(5),
    // wishes:
    //   currentStep === 1 && currentSubStep === 3
    //     ? array().required(t('validation.wishes.required')).min(1).max(3)
    //     : array().max(3),
    photos:
      currentStep === 1 && currentSubStep === 1
        ? array()
            .of(
              mixed().test(
                'fileType',
                t('validation.photos.invalidType'),
                file => {
                  if (!file) return false;
                  const allowedTypes = [
                    'image/jpeg',
                    'image/png',
                    'image/heic',
                    'image/heif',
                    'image/webp',
                  ];

                  const allowedExtensions = [
                    'jpg',
                    'jpeg',
                    'png',
                    'heic',
                    'heif',
                    'webp',
                  ];

                  const fileType = (file.type || '').toLowerCase();
                  const fileName = (file.name || '').toLowerCase();
                  const fileExt = fileName.split('.').pop();

                  // если MIME совпадает или расширение совпадает → ок
                  if (allowedTypes.includes(fileType)) {
                    return true;
                  }
                  if (fileExt && allowedExtensions.includes(fileExt)) {
                    return true;
                  }

                  return false;
                },
              ),
            )
            .min(1, t('validation.photos.min'))
            .transform(originalValue =>
              originalValue.filter(file => file !== null),
            )
            .required(t('validation.photos.required'))
        : mixed(),
  });
};

export const initialValues = {
  name: '',
  about: '',
  gender: null,
  birthday: { day: '', month: '', year: '' },
  city: '',
  // instagram: '',
  // growth: '',
  // interests: [],
  // wishes: [],
  photos: Array.from({ length: 6 }, () => null),
};
