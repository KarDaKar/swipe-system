'use client';

import Image from 'next/image';
import { Bounce, toast, ToastContainer } from 'react-toastify';
import { object, string } from 'yup';
import { Formik, FormikHelpers } from 'formik';
import styled, { createGlobalStyle } from 'styled-components';
import Logo from '../../../public/logo.svg';
import { Button } from '@/shared/ui';
import { StyledComponentsRegistry } from '@/app/registry';

const initialValues = {
  name: '',
  phone: '',
  telegram: '',
  description: '',
};

const validationSchema = () =>
  object().shape({
    name: string()
      .matches(
        /^([a-zA-Zа-яА-ЯёЁ]+(([-\s][a-zA-Zа-яА-ЯёЁ])*?)){2,20}$/,
        'Имя не валидно',
      )
      .required('Поле обязательно для заполнения'),
    phone: string()
      .matches(/^\+\d+$/, 'Номер телефона не валиден')
      .required('Поле обязательно для заполнения'),
    telegram: string().required('Поле обязательно для заполнения'),
    description: string().required('Поле обязательно для заполнения'),
  });

export default function Home() {
  const onSubmit = async (
    values: typeof initialValues,
    helpers: FormikHelpers<typeof initialValues>,
  ) => {
    try {
      await fetch('/api/delete-account', {
        method: 'POST',
        headers: {
          'Content-Type': 'text/json',
        },
        cache: 'no-cache',
        body: JSON.stringify(values),
      });

      toast.success('Заявка отправлена. Ожидайте ответа!');

      helpers.resetForm();
    } catch (e) {}
  };

  return (
    <StyledComponentsRegistry>
      <ToastContainer
        toastClassName="toast"
        position="top-center"
        hideProgressBar
        closeOnClick
        autoClose={3000}
        draggable
        transition={Bounce}
        containerId={1}
        style={{ padding: '0 20px', marginTop: '10px' }}
      />
      <GlobalStyle />
      <Container>
        <Image src={Logo} alt="logo" />
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmit}>
          {({ handleSubmit, setFieldValue, values, errors, touched }) => (
            <FormContainer>
              <Section>
                <TextInputContainer>
                  <TextInputWrapper>
                    <TextInput
                      value={values.name}
                      placeholder="Имя из приложения*"
                      onChange={e => setFieldValue('name', e.target.value)}
                    />
                  </TextInputWrapper>
                  {touched.name && errors.name && (
                    <ErrorText>{errors.name}</ErrorText>
                  )}
                </TextInputContainer>
                <TextInputContainer>
                  <TextInputWrapper>
                    <TextInput
                      value={values.phone}
                      placeholder="Номер телефона из приложения*"
                      onChange={e => setFieldValue('phone', e.target.value)}
                    />
                  </TextInputWrapper>
                  {touched.phone && errors.phone && (
                    <ErrorText>{errors.phone}</ErrorText>
                  )}
                </TextInputContainer>
                <TextInputContainer>
                  <TextInputWrapper>
                    <TextInput
                      value={values.telegram}
                      placeholder="Ваш телеграм*"
                      onChange={e => setFieldValue('telegram', e.target.value)}
                    />
                  </TextInputWrapper>
                  {touched.telegram && errors.telegram && (
                    <ErrorText>{errors.telegram}</ErrorText>
                  )}
                </TextInputContainer>
                <TextInputContainer>
                  <TextInputWrapper>
                    <TextInput
                      value={values.description}
                      placeholder="Что пошло не так?*"
                      onChange={e =>
                        setFieldValue('description', e.target.value)
                      }
                    />
                  </TextInputWrapper>
                  {touched.description && errors.description && (
                    <ErrorText>{errors.description}</ErrorText>
                  )}
                </TextInputContainer>
              </Section>
              <Section>
                <Button onClick={handleSubmit}>Отправить заявку</Button>
                <DescriptionText>
                  Запрос обрабатывается в течении 24 часов
                  {'\n\n'}
                  <span>
                    По вопросам поддержки писать на адрес:{' '}
                    <a href="mailto:Datingsoul@mail.ru" target="_blank">
                      Datingsoul@mail.ru
                    </a>
                  </span>
                </DescriptionText>
              </Section>
            </FormContainer>
          )}
        </Formik>
      </Container>
    </StyledComponentsRegistry>
  );
}

const Container = styled.div`
  max-width: 450px;
  width: 100%;
  margin: 64px auto;
  padding: 0 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  img {
    width: 167px;
    height: 134px;
  }

  & > :not(:first-child) {
    margin-top: 47px;
  }
`;

const FormContainer = styled.div`
  padding: 32px 24px;
  border-radius: 30px;
  background: #eaeaea;
  width: 90%;
  display: flex;
  flex-direction: column;

  & > :not(:first-child) {
    margin-top: 24px;
  }
`;

const DescriptionText = styled.p`
  font-family: Gilroy-Regular, sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 17px;
  text-align: center;
  color: #7e7e7e;
  white-space: pre-wrap;
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;

  button {
    max-width: 100%;
    border: none;
    color: #fff;
    background-color: #8356d8 !important;
  }

  & > :not(:first-child) {
    margin-top: 16px;
  }
`;

const TextInputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 16px 24px;
  width: 100%;
  height: 54px;
  position: relative;
  border-radius: 8px;
  background: #ffffff;
`;

const TextInputContainer = styled.div`
  display: flex;
  flex-direction: column;

  & > :not(:first-child) {
    margin-top: 6px;
  }
`;

const TextInput = styled.input`
  width: 100%;
  background: transparent;
  height: 100%;
  border: none;

  font-family: Gilroy-Regular, sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #000;

  &::placeholder {
    font-family: Gilroy-Regular, sans-serif;
    font-size: 14px;
    font-weight: 500;
    color: #7e7e7e;
  }
`;

const ErrorText = styled.p`
  font-family: Gilroy-Regular, sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #b60000;
`;

const Footer = styled.div`
  position: relative;
  max-width: 1360px;
  width: 100%;
  margin: 0 auto;
  padding: 24px 20px;

  text-align: center;
  font-family: Gilroy-Regular, sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 17px;
  color: #fff;

  &::after {
    position: absolute;
    content: '';
    width: 100%;
    height: 100%;
    background-color: #000;
    left: 0;
    top: 0;
  }
`;

const GlobalStyle = createGlobalStyle`
    html, body {
        scroll-behavior: smooth;
    }

    * {
        margin: 0;
        padding: 0;
        outline: none;
        box-sizing: border-box;
    }

    html {
        overflow-x: hidden;
    }

    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }

    body {
        overflow-x: hidden;
        font-family: 'Gilroy-Regular', sans-serif;
        background-color: #6e50e1;
    }

    article, aside, dialog, figcaption, figure, footer, header, hgroup, main, nav, section {
        display: block;
    }

    a {
        color: #6e50e1;
        text-decoration: none;
        background-color: transparent;
        word-break: break-word;
        -webkit-text-decoration-skip: objects;
    }

    h1, h2, h3, h4, h5, h6 {
        margin: 0;
        color: inherit;
        font-weight: inherit;
        font-size: inherit;
    }

    p {
        margin: 0;
    }

    img {
        vertical-align: middle;
        border-style: none;
    }

    ol,
    ul {
        margin: 0;
        padding: 0;
    }

    table {
        border-collapse: collapse;
    }

    input, button, select, textarea {
        margin: 0;
        font-family: inherit;
        font-size: inherit;
        line-height: inherit;
        user-select: text;
        color: inherit;
        outline: none;
    }

    button {
        user-select: none;
        tab-index: 0;
    }

    textarea {
        overflow: auto;
        resize: vertical;
        appearance: none
    }

    a, button, input, label, select, textarea {
        touch-action: manipulation;
    }

    input {
        appearance: none
    }

    a,
    button,
    [type="button"],
    [type="reset"],
    [type="submit"] {
        cursor: pointer;
    }

    button, input {
        overflow: visible;
        padding: 0;
    }

    button, select {
        text-transform: none;
    }

    svg:not(:root) {
        overflow: hidden;
    }

    button,
    html [type="button"],
    [type="reset"],
    [type="submit"] {
        -webkit-appearance: button;
    }


    button::-moz-focus-inner,
    [type="button"]::-moz-focus-inner,
    [type="reset"]::-moz-focus-inner,
    [type="submit"]::-moz-focus-inner {
        padding: 0;
        border-style: none;
    }

    input[type="radio"],
    input[type="checkbox"] {
        box-sizing: border-box;
        padding: 0;
    }

    input[type="date"],
    input[type="time"],
    input[type="datetime-local"],
    input[type="month"] {
        -webkit-appearance: listbox;
    }

    [type="number"]::-webkit-inner-spin-button,
    [type="number"]::-webkit-outer-spin-button {
        height: auto;
    }

`;
