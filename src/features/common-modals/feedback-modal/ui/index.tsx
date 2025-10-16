import React from 'react';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import styled, { css } from 'styled-components';
import { Button, SectionText, SmallText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import { profileAPI } from '@/app/(profile)/profile/api';
import { Field, Form, Formik } from 'formik';
import { object, string } from 'yup';

export const FeedbackModal = ({ type, onSend }) => {
  const [t] = useTranslation('bonuses', { keyPrefix: 'promo.feedback.modal' });

  const validationSchema = object().shape({
    comment: string().max(500),
  });

  return (
    <Wrapper>
      <Image
        src={require('./feedback-logo.png')}
        width={56}
        height={56}
        alt="logo"
      />
      <SectionText>{t('title')}</SectionText>
      <SmallText>{t('description')}</SmallText>

      <Formik
        initialValues={{ comment: '' }}
        validationSchema={validationSchema}
        onSubmit={async (values, { setSubmitting, resetForm }) => {
          try {
            await profileAPI.feedback({
              action: type, // 'like' | 'dislike'
              ...(values.comment ? { comment: values.comment } : {}),
            });
            onSend?.();
            resetForm();
          } finally {
            setSubmitting(false);
          }
        }}>
        {({ isSubmitting, handleSubmit }) => (
          <Form
            style={{
              width: 'calc(100% - 8px)',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              alignItems: 'center',
            }}>
            <Field
              as={TextArea}
              name="comment"
              placeholder={t('placeholder')}
            />
            <Button
              type="submit"
              disabled={isSubmitting}
              onClick={handleSubmit}>
              {t('send')}
            </Button>
          </Form>
        )}
      </Formik>
    </Wrapper>
  );
};
const Wrapper = styled.div`
  display: flex;
  gap: 20px;
  padding-top: 20px;
  flex-direction: column;
  align-items: center;
  margin-bottom: 24px;
  text-align: center;
`;

const InputStyles = css`
  display: flex;
  padding: 12px;
  border-radius: 12px;
  background: ${color('surfaceLight')};
  border: 1px solid rgba(37, 36, 53, 0.1);
  transition: all 0.25s ease;
  font-family: Gilroy-Medium, sans-serif;
  font-size: 16px;
  color: ${color('textMain')};

  &:hover {
    border: 1px solid ${color('surfaceBrand')};
  }

  &:active {
    border: 1px solid ${color('surfaceBrand')};
  }

  &:focus {
    box-shadow: 0 0 0 1px ${color('surfaceBrand')};
    outline: none;
  }

  &::placeholder {
    color: ${color('textMain')};
    opacity: 0.4;
  }
`;

const TextArea = styled.textarea<{ $error?: boolean }>`
  ${InputStyles};

  width: calc(100% - 16px);
  font-family: Gilroy-Medium, sans-serif;
  font-size: 16px !important;
  min-height: 40px;
  align-items: flex-start;
  justify-content: flex-start;
  resize: none;
  border: ${props =>
    props.$error ? '1px solid #E33223' : '1px solid rgba(37, 36, 53, 0.10)'};
`;
