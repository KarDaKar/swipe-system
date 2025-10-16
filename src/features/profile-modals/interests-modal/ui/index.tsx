import styled from 'styled-components';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';
import { useDispatch, useSelector } from 'react-redux';
import { Button, MainText, SectionText, SmallText } from '@/shared/ui';
import { hideModal } from '@/entities/modal';
import { Formik, useField, FormikContext } from 'formik';
import { IFormValues } from '@/shared/types/profile';
import { ObjectSchema } from 'yup';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';

interface InterestsModalProps {
  name: string;
  utils: {
    initialValues: IFormValues;
    validationSchema: ObjectSchema<IFormValues>;
    label: string;
  };
  onFinishEdit: (name: string, value: string) => void;
}

export const InterestsModal: FC<InterestsModalProps> = ({
  onFinishEdit,
  utils,
}) => {
  const dispatch = useDispatch();

  const [t] = useTranslation('profile');

  const options = useSelector(state => state.profile.options.interests);

  const { initialValues, validationSchema, label, limit } = utils;

  const words = text => {
    const matches = text.match(/([A-ZА-Я][a-zа-я]*)/g) || [];
    return matches.map((word, index) =>
      index === 0 ? word : word.toLowerCase(),
    );
  };

  const onSubmit = async (values: typeof initialValues) => {
    const selectedValues = values.interests;

    const allOptions = Object.values(options).flat();
    const selectedObjects = allOptions.filter(option =>
      selectedValues.includes(option.value),
    );

    onFinishEdit('interests', selectedValues, selectedObjects);
    dispatch(hideModal());
  };

  return (
    <Formik
      onSubmit={onSubmit}
      initialValues={initialValues}
      validationSchema={validationSchema}>
      {({ handleSubmit, isSubmitting, values, isValid }) => (
        <Container>
          <div>
            <SectionText>{t('modals.edit.labels.interests')}</SectionText>
            <SmallText>
              {t('modals.edit.labels.counter', {
                selected: values.interests.length,
                limit: utils.limit,
              })}
            </SmallText>
          </div>
          {Object.keys(options).map(key => (
            <Section key={key}>
              <MainText>{words(key).join(' ')}</MainText>
              <InterestsWrapper>
                {options[key].map(option => (
                  <InterestCheckbox
                    key={option.value}
                    option={option.value}
                    label={option.label}
                    isLimited={values.interests.length >= limit}
                  />
                ))}
              </InterestsWrapper>
            </Section>
          ))}
          <ButtonWrapper>
            <Button onClick={handleSubmit} disabled={!isValid || isSubmitting}>
              {t('button_save')}
            </Button>
          </ButtonWrapper>
        </Container>
      )}
    </Formik>
  );
};

export const AuthInterestsModal: FC<InterestsModalProps> = ({
  value,
  utils,
}) => {
  const [t] = useTranslation('profile');

  const options = useSelector(state => state.profile.options?.interests);

  const words = text => {
    const matches = text.match(/([A-ZА-Я][a-zа-я]*)/g) || [];
    return matches.map((word, index) =>
      index === 0 ? word : word.toLowerCase(),
    );
  };

  if (!options || options.length === 0) {
    return (
      <Container>
        <TitleContainer>
          <SectionText>Интересы</SectionText>
        </TitleContainer>
      </Container>
    );
  }
  return (
    <FormikContext.Provider value={value}>
      <Container>
        <TitleContainer>
          <SectionText>{t('modals.edit.labels.interests')}</SectionText>
          <SmallText>
            {t('modals.edit.labels.counter', {
              selected: value.values.interests.length,
              limit: utils.limit,
            })}
          </SmallText>
        </TitleContainer>
        {Object.keys(options).map(key => (
          <Section key={key}>
            <MainText>{words(key).join(' ')}</MainText>
            <InterestsWrapper>
              {options[key].map(option => (
                <InterestCheckbox
                  key={option.value}
                  option={option.value}
                  label={option.label}
                  isLimited={value.values.interests.length >= utils.limit}
                />
              ))}
            </InterestsWrapper>
          </Section>
        ))}
      </Container>
    </FormikContext.Provider>
  );
};
export const InterestCheckbox = ({ option, label, isLimited }) => {
  const [field, _, helpers] = useField('interests');

  const handleToggleInterest = async value => {
    if (typeof window !== 'undefined' && window.Telegram.WebApp) {
      window.Telegram.WebApp.HapticFeedback.selectionChanged();
    }

    let isChosen = field.value.includes(value);

    if (!isChosen && isLimited) {
      return;
    }

    if (!isChosen) {
      helpers.setValue([...field.value, value]);

      return;
    }

    helpers.setValue(
      field.value.filter((val: string | number) => val !== value),
    );
  };

  return (
    <Interest
      onClick={() => handleToggleInterest(option)}
      key={option}
      $isActive={field.value.includes(option)}
      $isDisabled={isLimited && !field.value.includes(option)}>
      {label}
    </Interest>
  );
};

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-height: calc(100svh - 210px);
  margin-bottom: 70px;
  overflow: auto;
`;

export const TitleContainer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
`;

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const InterestsWrapper = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 6px;
`;

export const Interest = styled.div`
  border: 1px solid
    ${ifProp('$isActive', color('surfaceBrand'), color('surfaceBorder'))};
  padding: 8px 12px;
  border-radius: 16px;
  background: ${ifProp(
    '$isActive',
    color('surfaceLight'),
    color('surfaceBackground'),
  )};
  color: ${color('textMain')};
  font-size: 13px;
  line-height: 16px;

  transition: all 250ms ease;
  opacity: ${ifProp('$isDisabled', 0.5, 1)};

  &:active {
    transform: scale(0.97);
  }
`;

export const ButtonWrapper = styled.div`
  display: flex;
  background: ${color('surfaceLight')};
  border-radius: 16px 16px 0 0;
  position: fixed;
  height: 50px;
  margin-left: -16px;
  padding: 16px;
  width: calc(100vw - 32px);
  bottom: 0;

  @media (min-width: 1024px) {
    width: auto;
    align-self: center;
  }
`;
