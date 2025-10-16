import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { Button, SectionText, SmallText } from '@/shared/ui';
import { hideModal } from '@/entities/modal';
import { color } from '@/shared/lib/themes';

export const TelegramShareDescription = () => {
  const dispatch = useDispatch();
  const [t] = useTranslation('matching', {
    keyPrefix: 'modals.telegram_share_description',
  });

  return (
    <Container>
      <TextContainer>
        <TitleText>{t('title')}</TitleText>
        <DescriptionText>{t('description')}</DescriptionText>
        <DescriptionText>{t('profile_ready_description')}</DescriptionText>
      </TextContainer>

      <Button onClick={() => dispatch(hideModal())}>
        {t('continue_search')}
      </Button>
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

export const TitleText = styled(SectionText)`
  font-size: 16px;
  line-height: 18px;
`;

export const DescriptionText = styled(SmallText)`
  font-size: 16px;
  line-height: 18px;
  color: ${color('textMain')};
`;
