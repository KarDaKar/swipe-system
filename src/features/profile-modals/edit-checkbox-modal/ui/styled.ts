import styled from 'styled-components';
import { SecondaryText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';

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
  gap: 8px;
`;

export const ErrorText = styled(SecondaryText)`
  color: ${color('textError')};
`;

export const DescriptionText = styled(SecondaryText)`
  color: ${color('textSecondary')};
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
