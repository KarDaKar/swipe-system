import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { SecondaryText } from '@/shared/ui';

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: calc(100vw - 100px);
`;
export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
export const HeadlineContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;

export const ButtonsContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
`;
export const CancelText = styled(SecondaryText)`
  color: ${color('textBrand')};
`;
export const WarningText = styled(SecondaryText)`
  color: ${color('textSecondary')};
`;
export const DescriptionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
export const IconWrapper = styled.div`
  background-color: ${color('surfaceLight')};
  border-radius: 40px;
  width: 32px;
  height: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;
export const Paragraph = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  width: 100%;
  gap: 8px;
`;

export const AdvantageContainer = styled.div`
  display: flex;
  flex-direction: column;
  max-width: calc(100vw - 90px);
`;
