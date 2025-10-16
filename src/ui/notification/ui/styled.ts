import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { TinyText } from '@/shared/ui';

export const Container = styled.div`
  width: 100%;
  padding: 16px 0;
  gap: 16px;
  justify-content: space-between;
  display: flex;
  align-items: center;
  border-bottom-width: 1px;
  border-bottom-color: ${color('surfaceEdge')};
  transition: all 250ms ease-in-out;

  &:active {
    scale: 0.95;
  }
`;

export const IconWrapper = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 8;
`;

export const ContentText = styled(TinyText)`
  color: ${color('textMain')};
`;
