import styled from 'styled-components';
import { color } from '@/shared/lib/themes';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
export const OptionsWrapper = styled.div`
  max-height: 55svh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const District = styled.div`
  padding-bottom: 5px;
  border-bottom-width: 1px;
  border-bottom-color: ${color('surfaceBorder')};

  &:hover {
    cursor: pointer;
    scale: 0.98;
  }
`;
