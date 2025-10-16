import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { hideModal } from '@/entities/modal';
import { useDispatch } from 'react-redux';
import { Button, RadioButton, SectionText, SmallText } from '@/shared/ui';
import { settingsAPI } from '@/shared/lib/api/settings-api';
import { Nullable } from '@/shared/types/global';
import { Formik } from 'formik';
import { toastService } from '@/shared/lib/toast';

export const initialValues = (currentAgeLimit: number[]) => ({
  limit: currentAgeLimit,
});

const t = {
  title: 'Ограничение возраста',
  description:
    'Ты можешь ограничить по возрастной категории пользователей, которым будет показываться твоя анкета в поиске.',
  options: [
    {
      label: 'Все',
      key: [18, 60],
    },
    {
      label: '18-25 лет',
      key: [18, 25],
    },
    {
      label: '26-35 лет',
      key: [26, 35],
    },
    {
      label: '36-50 лет',
      key: [36, 50],
    },
    {
      label: '51-60 лет',
      key: [51, 60],
    },
  ],
  button_cancel: 'Отмена',
  button_save: 'Сохранить',
};
export const AgeLimitsModal = () => {
  const dispatch = useDispatch();

  const [currentAgeLimit, setCurrentAgeLimit] =
    useState<Nullable<number[]>>(null);

  const onSubmit = async ({ limit }: { limit: number[] }) => {
    await settingsAPI.changeAgeLimit({ age_limit: limit });
    await toastService.show({
      type: 'success',
      title: 'Успешно',
      description: 'Новый фильтр применен!',
    });
    dispatch(hideModal());
  };

  const onLoadCurrentLimit = async () => {
    const { ageLimit } = await settingsAPI.ageLimit();
    setCurrentAgeLimit(ageLimit);
  };

  useEffect(() => {
    onLoadCurrentLimit();
  }, []);

  if (!currentAgeLimit) {
    return (
      <Wrapper>
        <TextWrapper>
          <SectionText>{t.title}</SectionText>
          <SmallText>{t.description}</SmallText>
        </TextWrapper>
      </Wrapper>
    );
  }

  return (
    <Formik initialValues={initialValues(currentAgeLimit)} onSubmit={onSubmit}>
      {({ handleSubmit, isSubmitting }) => (
        <Wrapper>
          <TextWrapper>
            <SectionText>{t.title}</SectionText>
            <SmallText>{t.description}</SmallText>
          </TextWrapper>
          <OptionsWrapper>
            {t.options.map(option => (
              <RadioButton
                hasMultipleValues
                key={option.key.join()}
                name="limit"
                option={option.key}
                label={option.label}
              />
            ))}
          </OptionsWrapper>
          <ButtonsWrapper>
            <Button
              isSmall
              onClick={() => dispatch(hideModal())}
              buttonTheme="secondary">
              {t.button_cancel}
            </Button>
            <Button isSmall onClick={handleSubmit} disabled={isSubmitting}>
              {t.button_save}
            </Button>
          </ButtonsWrapper>
        </Wrapper>
      )}
    </Formik>
  );
};

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 8px;
`;

export const OptionsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
