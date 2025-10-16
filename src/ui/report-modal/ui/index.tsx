import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AxiosError } from 'axios';
import { Formik } from 'formik';
import { useDispatch } from 'react-redux';
import {
  Button,
  Loader,
  RadioButton,
  SectionText,
  SmallText,
} from '@/shared/ui';
import { profileAPI } from '@/app/(profile)/profile/api';
import { hideModal, showModal } from '@/entities/modal';
import { commonModals } from '@/features/common-modals';
import { initialValues } from './constants';
import {
  ButtonsWrapper,
  Container,
  OptionsWrapper,
  TextWrapper,
  Wrapper,
} from './styled';
import { toastService } from '@/shared/lib/toast';

interface ReportModalProps {
  userId: string;
  setSwipeType: () => void;
  setSwipeTrigger: () => void;
}

export const ReportModal: FC<ReportModalProps> = ({
  userId,
  setSwipeType,
  setSwipeTrigger,
}) => {
  const [options, setOptions] = useState([]);
  const dispatch = useDispatch();
  const [t] = useTranslation('matching', {
    keyPrefix: 'modals.report',
  });

  const onSubmit = async ({ cause }: typeof initialValues) => {
    try {
      await profileAPI.report({ cause }, { userId });
      dispatch(hideModal('force'));

      dispatch(
        showModal({
          component: commonModals.successfulReport,
          props: {},
          options: {},
        }),
      );
      setSwipeType?.('left');
      setSwipeTrigger?.(Date.now());
    } catch (e: AxiosError) {
      await toastService.show({
        title: t('failed_report_title'),
        description: t('failed_report_description'),
        type: 'error',
      });
    }
  };

  const onLoadOptions = async () => {
    const { reports } = await profileAPI.reportCauses(
      {},
      {},
      { alwaysCache: true },
    );
    setOptions(reports);
  };

  useEffect(() => {
    onLoadOptions();
  }, []);

  return (
    <>
      <Formik onSubmit={onSubmit} initialValues={initialValues}>
        {({ handleSubmit, isValid, isSubmitting }) => (
          <Container>
            <Wrapper>
              <TextWrapper>
                <SectionText>{t('title')}</SectionText>
                <SmallText>{t('description')}</SmallText>
              </TextWrapper>

              <OptionsWrapper>
                {options.length > 0 ? (
                  options?.map(({ id, title }) => (
                    <RadioButton
                      label={title}
                      option={id}
                      name="cause"
                      key={id}>
                      {title}
                    </RadioButton>
                  ))
                ) : (
                  <Loader size={30} />
                )}
              </OptionsWrapper>
            </Wrapper>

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
