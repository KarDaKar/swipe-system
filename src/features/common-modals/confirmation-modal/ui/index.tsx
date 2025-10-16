import { FC, useState } from 'react';
import { useDispatch } from 'react-redux';
import { hidePopup } from '@/entities/popup';
import { Button, Loader, SmallText } from '@/shared/ui';
import {
  ButtonsContainer,
  Container,
  TextContainer,
  TitleText,
} from './styled';

interface Props {
  title: string;
  description: string;
  buttonCancelText: string;
  buttonConfirmText: string;

  onConfirm(): void | Promise<void>;
}

export const ConfirmationModal: FC<Props> = ({
  title,
  description,
  buttonCancelText,
  buttonConfirmText,
  onConfirm,
}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    try {
      setLoading(true);

      // Поддержка async/await
      await Promise.resolve(onConfirm());

      dispatch(hidePopup());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <TextContainer>
        <TitleText>{title}</TitleText>
        <SmallText>{description}</SmallText>
      </TextContainer>
      <ButtonsContainer>
        <Button
          isSmall
          buttonTheme="secondary"
          onClick={() => dispatch(hidePopup())}
          disabled={loading}>
          {buttonCancelText}
        </Button>
        <Button isSmall onClick={handleConfirm} disabled={loading}>
          {loading ? <Loader size={16} /> : buttonConfirmText}
        </Button>
      </ButtonsContainer>
    </Container>
  );
};
