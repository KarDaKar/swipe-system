import { FC, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Formik } from 'formik';
import { AxiosError } from 'axios';
import { ICause } from '@/shared/types/global';
import { Button, RadioButton, SectionText } from '@/shared/ui';
import { updateUser } from '@/entities/profile';
import { UserStatus } from '@/shared/types/profile';
import { profileAPI } from '@/app/(profile)/profile/api';
import { toastService } from '@/shared/lib/toast';
import { hideModal } from '@/entities/modal';
import { initialValues } from './constants';
import {
  ButtonsContainer,
  CausesContainer,
  Container,
  DescriptionText,
  TextContainer,
} from './styled';

export const ManageAccountModal: FC = () => {
  const dispatch = useDispatch();

  const [t] = useTranslation('settings', {
    keyPrefix: 'modals.manage_account',
  });

  const [isLoaded, setLoaded] = useState(false);
  const [causes, setCauses] = useState<ICause[]>([]);

  const onSubmit = async (values: typeof initialValues) => {
    try {
      const { userStatus } = await profileAPI.changeUserStatus({
        cause: values.causeId,
        user_status: UserStatus.CREATED,
      });

      dispatch(updateUser({ userStatus }));

      dispatch(hideModal());

      await toastService.show({
        type: 'success',
        title: t('offed_account_title'),
        description: t('offed_account_description'),
      });
    } catch (error: AxiosError) {
      await toastService.show({
        type: 'error',
        title: 'Не удалось отключить анкету',
        description: 'Что-то пошло не так',
      });
    }
  };

  const onLoadCauses = async () => {
    if (isLoaded) {
      return;
    }

    const loadedCauses = await profileAPI.getDeactivateAccountCauses();

    setCauses(loadedCauses.causes);
    setLoaded(true);
  };

  useEffect(() => {
    onLoadCauses();
  }, []);

  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {({ values, isSubmitting, handleSubmit }) => (
        <div>
          <Container>
            <TextContainer>
              <SectionText>{t('title')}</SectionText>
              <DescriptionText>{t('description')}</DescriptionText>
            </TextContainer>
            <CausesContainer>
              {causes.map(cause => (
                <RadioButton
                  key={cause.id}
                  name="causeId"
                  option={cause.id}
                  label={cause.title}>
                  {cause.title}
                </RadioButton>
              ))}
            </CausesContainer>
            <ButtonsContainer>
              <Button
                isSmall
                buttonTheme="secondary"
                onClick={() => dispatch(hideModal())}>
                Отмена
              </Button>
              <Button
                isSmall
                disabled={!values.causeId || isSubmitting}
                onClick={handleSubmit}>
                Отправить
              </Button>
            </ButtonsContainer>
          </Container>
        </div>
      )}
    </Formik>
  );
};
