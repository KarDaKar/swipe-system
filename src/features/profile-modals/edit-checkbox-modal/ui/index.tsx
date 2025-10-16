import { FC } from 'react';
import { Formik } from 'formik';
import { ObjectSchema } from 'yup';
import { IFormValues } from '@/shared/types/profile';
import { Button, CheckBoxField, SectionText } from '@/shared/ui';
import {
  ButtonsWrapper,
  DescriptionText,
  ErrorText,
  OptionsWrapper,
  TextContainer,
  Wrapper,
} from './styled';
import { hideModal } from '@/entities/modal';
import { useDispatch, useSelector } from 'react-redux';
import { profileT } from '@/features/profile-modals/translations';
import { useTranslation } from 'react-i18next';

interface EditCheckBoxModalProps {
  name: string;
  utils: {
    initialValues: IFormValues;
    validationSchema: ObjectSchema<IFormValues>;
    label: string;
    limit: number;
  };
  onFinishEdit: (
    name: string,
    value: string,
    reduxValue: { label: string; value: number },
  ) => void;
}

export const EditCheckBoxModal: FC<EditCheckBoxModalProps> = ({
  name,
  utils,
  onFinishEdit,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('profile', { keyPrefix: 'modals.edit' });
  const options = useSelector(state => state.profile.options[name]);

  const { initialValues, validationSchema, label, limit } = utils;

  const onSubmit = async (values: typeof initialValues) => {
    const selectedValues = values[name]; // string[]
    const selectedObjects = options.filter(option =>
      selectedValues.includes(option.value),
    );

    await onFinishEdit(name, selectedValues, selectedObjects);

    dispatch(hideModal());
  };

  return (
    <>
      <Formik
        initialValues={initialValues}
        onSubmit={onSubmit}
        validationSchema={validationSchema}>
        {({ handleSubmit, errors, values, isValid, isSubmitting }) => (
          <Wrapper>
            <TextContainer>
              <SectionText>{label}</SectionText>
              <DescriptionText>{t(`descriptions.${name}`)}</DescriptionText>
            </TextContainer>
            <OptionsWrapper>
              {options.map(option => (
                <CheckBoxField
                  key={option.value}
                  name={name}
                  label={option.label}
                  option={option.value}
                  isDisabled={values[name].length === limit}>
                  {option.label}
                </CheckBoxField>
              ))}
            </OptionsWrapper>
            {errors[name] && <ErrorText>{errors[name]}</ErrorText>}
            <ButtonsWrapper>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting || !isValid}>
                {t('button_save')}
              </Button>
            </ButtonsWrapper>
          </Wrapper>
        )}
      </Formik>
    </>
  );
};
