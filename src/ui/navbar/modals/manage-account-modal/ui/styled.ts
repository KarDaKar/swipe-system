import styled from 'styled-components';
import { SecondaryText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';

export const CausesContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const ButtonsContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const DescriptionText = styled(SecondaryText)`
  color: ${color('textSecondary')};
`;
