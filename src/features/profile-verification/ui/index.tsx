import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Field, FieldProps, Form, FormikContext, useFormik } from 'formik';
import * as Yup from 'yup';
import { apiURL } from '@/app/apiConfig';
import { Loader } from '@/shared/ui';
import like from 'public/verification-example.png';
import plus from 'public/plus.svg';
import AddPhoto from 'public/Add photo.svg';
import { SubmitButton } from '@/features/account-form/ui/styled';
import {
  Container,
  DescriptionText,
  ExampleImage,
  HeaderText,
  PhotoZone,
  Zone,
} from './styled';

export const ProfileVerification = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const initialValues: any = {};
  const validationSchema = Yup.object().shape({
    photo: Yup.mixed().required('Фото обязательно'),
  });
  let userID: any = null;
  if (typeof window !== 'undefined') {
    userID = window.localStorage.getItem('userID');
  }
  const onSubmit = async (values: typeof initialValues) => {
    const formData = new FormData();

    formData.append('photo', values.photo);
    if (userID) formData.append('user_id', userID);
    const sendUserData = async () => {
      setIsLoading(true);
      try {
        await fetch(`${apiURL}/webapp/api/profile/verification`, {
          method: 'post',
          headers: new Headers({}),
          body: formData,
        });

        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        router.push('/profile');
      }
    };
    await sendUserData();
  };

  const value = useFormik({
    initialValues: { photo: null },
    validationSchema,
    onSubmit,
  });

  return (
    <FormikContext.Provider value={value}>
      <Form>
        {isLoading ? (
          <Loader size={200} />
        ) : (
          <Container>
            <HeaderText>Верификация</HeaderText>

            <DescriptionText>
              Для того, чтобы пройти верификацию тебе нужно прислать фотографию
              как на примере ниже:
            </DescriptionText>
            <ExampleImage src={like} alt="Пример" />

            <DescriptionText>
              Загрузи свою фотографию, где видно лицо и палец вверх:
            </DescriptionText>

            <Field name="photo" type="file">
              {({ field }: FieldProps) => (
                <div>
                  <input
                    style={{ display: 'none' }}
                    type="file"
                    id="photo"
                    accept="image/*"
                    onChange={event => {
                      value.setFieldValue(
                        'photo',
                        event.currentTarget.files
                          ? event.currentTarget.files[0]
                          : undefined,
                      );
                    }}
                    src={
                      field.value ? URL.createObjectURL(field.value) : AddPhoto
                    }
                  />
                  <Zone htmlFor="photo">
                    {field.value ? (
                      <PhotoZone
                        src={URL.createObjectURL(field.value)}
                        alt="photo"
                      />
                    ) : (
                      <Image src={plus} alt="photo" />
                    )}
                  </Zone>
                </div>
              )}
            </Field>

            <SubmitButton disabled={!(value.isValid && value.dirty)}>
              Отправить
            </SubmitButton>
          </Container>
        )}
      </Form>
    </FormikContext.Provider>
  );
};
