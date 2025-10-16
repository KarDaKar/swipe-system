import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AxiosError } from 'axios';
import { Field, Formik } from 'formik';
import { useDispatch } from 'react-redux';
import { Button, RadioButton, SectionText, SmallText } from '@/shared/ui';
import { profileAPI } from '@/app/(profile)/profile/api';
import { hideModal } from '@/entities/modal';
import {
  ButtonsWrapper,
  Container,
  OptionsWrapper,
  TextWrapper,
  Wrapper,
} from './styled';
import { toastService } from '@/shared/lib/toast';
import { TextArea } from '@/features/account-form/ui/styled';

interface ReportModalProps {
  chatID: string;
}

export const initialValues = {
  cause: 1,
  cause_description: '',
};

export const ChatReportModal: FC<ReportModalProps> = ({ chatID }) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('matching', {
    keyPrefix: 'modals.report',
  });

  const [causes, setCauses] = useState([]);

  const onSubmit = async (values: typeof initialValues) => {
    try {
      await profileAPI.reportChat(
        { cause: values.cause, cause_description: values.cause_description },
        { chatID },
      );
      dispatch(hideModal('force'));

      await toastService.show({
        title: 'Жалоба успешно отправлена',
        description: 'Скоро мы ее рассмотрим',
        type: 'success',
      });
    } catch (e: AxiosError) {
      toastService.show({
        title: 'Не удалось отправить жалобу',
        type: 'error',
        description: 'Произошла ошибка',
      });
    }
  };

  const onLoadCauses = async () => {
    const { reports } = await profileAPI.chatReportsCauses();
    setCauses(reports);
  };

  useEffect(() => {
    onLoadCauses();
  }, []);
  return (
    <>
      <Formik onSubmit={onSubmit} initialValues={initialValues}>
        {({ handleSubmit, isValid, isSubmitting, values }) => (
          <Container>
            <Wrapper>
              <TextWrapper>
                <SectionText>Жалоба на чат</SectionText>
                <SmallText>{t('description')}</SmallText>
              </TextWrapper>

              <OptionsWrapper>
                {causes.map(({ id, title }) => (
                  <RadioButton label={title} option={id} name="cause" key={id}>
                    {title}
                  </RadioButton>
                ))}
              </OptionsWrapper>
            </Wrapper>

            {values.cause === 0 ? (
              <Field
                as={TextArea}
                name="cause_description"
                placeholder="Опиши причину"
              />
            ) : null}

            <ButtonsWrapper>
              <Button
                isSmall
                onClick={() => dispatch(hideModal())}
                buttonTheme="secondary">
                {t('button_cancel')}
              </Button>
              <Button
                isSmall
                onClick={handleSubmit}
                disabled={!isValid || isSubmitting}>
                {t('button_report')}
              </Button>
            </ButtonsWrapper>
          </Container>
        )}
      </Formik>
    </>
  );
};
