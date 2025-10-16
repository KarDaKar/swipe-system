import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { MainText } from '@/shared/ui';

export const Wrapper = styled.div`
  border-bottom-width: 1px;
  border-bottom-color: ${color('surfaceBorder')};
  display: flex;
  flex: 1;

  transition: all 250ms ease;

  &:active {
    transform: scale(0.97);
  }
`;

export const SectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  background-color: ${color('surfaceBackground')};
`;

export const TitleText = styled(MainText)`
  font-size: 14px;
  color: ${color('textSecondary')};
  font-family: Gilroy-Light, sans-serif;
`;

export const Container = styled.div`
  height: 72svh;

`