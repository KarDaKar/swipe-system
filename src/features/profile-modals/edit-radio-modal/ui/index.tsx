import { FC } from 'react';
import { Formik } from 'formik';
import { ObjectSchema } from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { Button, RadioButton, SectionText } from '@/shared/ui';
import { IFormValues } from '@/shared/types/profile';
import { profileT } from '@/features/profile-modals/translations';
import { hideModal } from '@/entities/modal';
import { ButtonsWrapper, ErrorText, OptionsWrapper, Wrapper } from './styled';
import { useTranslation } from 'react-i18next';

interface EditRadioModalProps {
  name: string;
  utils: {
    initialValues: IFormValues;
    validationSchema: ObjectSchema<IFormValues>;
    label: string;
  };
  onFinishEdit: (
    name: string,
    value: string,
    reduxValue: { label: string; value: number },
  ) => void;
}

export const EditRadioModal: FC<EditRadioModalProps> = ({
  name,
  utils,
  onFinishEdit,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('profile', { keyPrefix: 'modals.edit' });

  const options = useSelector(state => state.profile.options[name]);

  const { initialValues, validationSchema, label } = utils;

  const onSubmit = async (values: typeof initialValues) => {
    const selectedValue = values[name]; // string
    const selectedObject = options.find(
      option => option.value === selectedValue,
    );

    await onFinishEdit(name, selectedValue, selectedObject);

    dispatch(hideModal());
  };

  return (
    <>
      <Formik
        onSubmit={onSubmit}
        initialValues={initialValues}
        validationSchema={validationSchema}>
        {({ handleSubmit, errors, isValid, isSubmitting }) => (
          <Wrapper>
            <SectionText>{label}</SectionText>
            <OptionsWrapper>
              {options.map(option => (
                <RadioButton
                  key={option.value}
                  label={option.label}
                  option={option.value}
                  name={name}>
                  {option.label}
                </RadioButton>
              ))}
            </OptionsWrapper>
            {errors[name] && <ErrorText>{errors[name]}</ErrorText>}
            <ButtonsWrapper>
              <Button
                onClick={handleSubmit}
                disabled={!isValid || isSubmitting}>
                {t('button_save')}
              </Button>
            </ButtonsWrapper>
          </Wrapper>
        )}
      </Formik>
    </>
  );
};
