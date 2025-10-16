import styled from 'styled-components';
import InfiniteScroll from 'react-infinite-scroll-component';
import {
  desktopCardHeight,
  desktopCardWidth,
} from '@/ui/person-card/ui/styled';
import { ifProp } from 'styled-tools';
import { miniCardHeight } from '@/ui/mini-card/ui/styled';

export const Container = styled.div`
  width: 100%;
  margin-bottom: 0;
`;

export const Wrapper = styled(InfiniteScroll)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-auto-rows: ${miniCardHeight};
  grid-auto-flow: row;
  gap: 4px;
  margin: 0 -12px 100px;

  @media (min-width: 1024px) {
    margin-top: 0;
    gap: 8px;
    grid-template-columns: repeat(auto-fill, ${desktopCardWidth});
    grid-auto-rows: ${desktopCardHeight};
    justify-content: space-evenly;
  }
`;

export const CardWrapper = styled.div<{ isBig?: boolean }>`
  width: 100%;
  height: ${miniCardHeight};
  grid-row: ${ifProp('isBig', 'span 2', 'span 1')};

  @media (min-width: 1024px) {
    width: ${desktopCardWidth};
    height: ${desktopCardHeight};
    grid-row: span 1;
  }
`;
