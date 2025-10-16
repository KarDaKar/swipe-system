import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { Button, SectionText, SmallText } from '@/shared/ui';
import { hideModal, showModal } from '@/entities/modal';
import { Gender } from '@/shared/types/user';
import { settingsModals } from '@/ui/navbar/modals';

export const DeactivateProfileWarningModal = ({ handleToggleTelegram }) => {
  const dispatch = useDispatch();
  const gender = useSelector(state => state.profile.user?.gender);

  const [t] = useTranslation('settings', {
    keyPrefix: 'modals.deactivate_profile_warning',
  });

  return (
    <Container>
      <TextContainer>
        <TitleText>
          {t(`title.${Gender[gender].toLocaleLowerCase()}`)}
        </TitleText>
        <DescriptionText>{t('description')}</DescriptionText>
      </TextContainer>

      <ButtonWrapper>
        <Button
          onClick={() => {
            handleToggleTelegram();
            dispatch(hideModal());
          }}>
          {t('hide_telegram')}
        </Button>
        <Button
          buttonTheme="auxiliary"
          onClick={() => {
            dispatch(hideModal());
            dispatch(
              showModal({
                component: settingsModals.manageAccount,
                props: {},
                options: {},
              }),
            );
          }}>
          {t('deactivate_profile')}
        </Button>
      </ButtonWrapper>
    </Container>
  );
};

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 20px;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const ButtonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 24px 0;
`;
export const TitleText = styled(SectionText)`
  font-size: 16px;
  line-height: 18px;
`;

export const DescriptionText = styled(SmallText)`
  font-size: 16px;
  line-height: 18px;
`;
