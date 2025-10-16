import { FC } from 'react';
import { useTheme } from 'styled-components';
import { ICreditCard } from '@/shared/types/payment';
import { RemoveIcon } from '@/features/credit-card/ui/static/icons';
import { cardTypeIcon } from './constants';
import { Container, Wrapper, CardText } from './styled';

interface CreditCardProps {
  isActive?: boolean;
  card: ICreditCard;
  onSelectCard: (card: ICreditCard) => () => void;

  onRemoveCard?(): void;

  hasActionsWithCard?: boolean;
}

export const CreditCard: FC<CreditCardProps> = ({
  isActive,
  onSelectCard,
  onRemoveCard,
  card,
  hasActionsWithCard,
}) => {
  const Icon = cardTypeIcon[card.type.toLowerCase()];
  const { colors } = useTheme();

  return (
    <Container isActive={isActive} onClick={onSelectCard(card)}>
      <Wrapper>
        <Icon />

        {hasActionsWithCard && (
          <div style={{}} onClick={onRemoveCard}>
            <RemoveIcon color={colors.surfaceError} />
          </div>
        )}
      </Wrapper>
      <CardText>•••• {card.lastDigits}</CardText>
    </Container>
  );
};
