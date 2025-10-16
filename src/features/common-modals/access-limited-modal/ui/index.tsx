import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useTheme } from 'styled-components';
import { Button, SectionText, SmallText } from '@/shared/ui';
import { hideModal } from '@/entities/modal';
import { actions, icons } from './constants';
import {
  Container,
  Wrapper,
  ButtonWrapper,
  TextContainer,
  LinkText,
} from './styled';

interface AccessLimitedModalProps {
  limitCause: string;
}

export const AccessLimitedModal: FC<AccessLimitedModalProps> = ({
  limitCause,
}) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();

  const [t] = useTranslation('matching', {
    keyPrefix: `limits.${limitCause.toLowerCase()}`,
  });
  const router = useRouter();

  const Icon = icons[limitCause.toLowerCase()];

  const onClose = () => dispatch(hideModal());

  const handleModalAction = () => {
    router.push(actions[limitCause.toLowerCase()]);

    onClose();
  };

  return (
    <Container>
      <Wrapper>
        <TextContainer>
          <SectionText>{t('title')}</SectionText>
          <SmallText>{t('description')}</SmallText>
        </TextContainer>
        <Icon color={colors.surfaceBrand} />
      </Wrapper>
      <ButtonWrapper>
        <Button onClick={handleModalAction}>{t('button_action')}</Button>

        <LinkText onClick={onClose}>{t('button_cancel')}</LinkText>
      </ButtonWrapper>
    </Container>
  );
};
