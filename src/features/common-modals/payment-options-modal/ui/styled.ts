import styled from 'styled-components';
import { color } from '@/shared/lib/themes';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0px;
`;

export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const LabelWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 5px;
  align-items: center;
  margin-top: 8px;
`;

export const Highlight = styled.span`
  color: ${color('textBrand')};
  font-weight: bold;
`;

export const PriceWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;
