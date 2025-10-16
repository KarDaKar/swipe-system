import styled from 'styled-components';
import { color } from '@/shared/lib/themes';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Header = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: calc(100vw - 70px);
`;
export const PriceWrapper = styled.div`
  border-top-width: 1px;
  border-bottom-width: 1px;
  border-bottom-color: ${color('surfaceBorder')};
  border-top-color: ${color('surfaceBorder')};
  padding: 12px 0;
  display: flex;
  flex-direction: row;
  gap: 4px;
  align-items: center;
`;
