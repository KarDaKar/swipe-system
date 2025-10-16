import { FC, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Field, Formik } from 'formik';
import { ObjectSchema } from 'yup';
import { Button, SectionText, SmallText } from '@/shared/ui';
import { profileT } from '@/features/profile-modals/translations';
import {
  ButtonsWrapper,
  ClickableText,
  DescriptionText,
  TextContainer,
  Wrapper,
} from './styled';
import { hideModal } from '@/entities/modal';
import { Input, TextArea } from '@/features/profile-editor/ui/styled';

interface EditFieldModalProps {
  name: string;
  isModerationField: boolean;
  utils: {
    initialValues: { name: string };
    validationSchema: ObjectSchema<{ name: string }>;
    label: string;
    placeholder: string;
  };
  isMultiline?: boolean;
  setFieldValue: (name: string, value: string) => void;
  onFinishEdit: (name: string, value: string, value: string) => void;
}

export const EditFieldModal: FC<EditFieldModalProps> = ({
  name,
  isModerationField,
  utils,
  isMultiline,
  setFieldValue,
  onFinishEdit,
}) => {
  const dispatch = useDispatch();
  const t = profileT.modals.edit;

  const [platform, setPlatform] = useState<'ios' | 'android' | null>(null);

  const { initialValues, validationSchema, placeholder, label } = utils;

  const keyboardType =
    name === 'growth' || name === 'weight' || name === 'age'
      ? 'number-pad'
      : 'default';

  const onSubmit = async (values: typeof initialValues) => {
    dispatch(hideModal());

    if (values[name] === initialValues[name]) {
      return;
    }

    if (!isModerationField) {
      onFinishEdit(name, values[name], values[name]);

      return;
    }

    setFieldValue(name, values[name]);
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Telegram?.WebApp?.platform) {
      setPlatform(window.Telegram.WebApp?.platform);
    }
  }, []);
  return (
    <>
      <Formik
        onSubmit={onSubmit}
        initialValues={initialValues}
        validationSchema={validationSchema}>
        {({ handleSubmit, isValid, isSubmitting, errors }) => (
          <Wrapper isIOS={false}>
            <TextContainer>
              <SectionText>{label}</SectionText>
              {isModerationField && (
                <DescriptionText>{t.is_moderation_field}</DescriptionText>
              )}
            </TextContainer>
            <Field
              name={name}
              placeholder={placeholder}
              keyboardType={keyboardType}
              autoFocus={platform !== 'ios'}
              as={isMultiline ? TextArea : Input}
              multiline={isMultiline}
            />
            {errors[name] ? <SmallText>{errors[name]}</SmallText> : null}
            <ButtonsWrapper>
              <Button
                onClick={handleSubmit}
                disabled={!isValid || isSubmitting}>
                {t.button_save}
              </Button>
              <ClickableText onClick={() => dispatch(hideModal())}>
                {t.button_cancel}
              </ClickableText>
            </ButtonsWrapper>
          </Wrapper>
        )}
      </Formik>
    </>
  );
};
