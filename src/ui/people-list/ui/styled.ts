import styled from 'styled-components';
import Image from 'next/image';
import InfiniteScroll from 'react-infinite-scroll-component';
import {
  desktopCardHeight,
  desktopCardWidth,
} from '@/ui/person-card/ui/styled';
import { color } from '@/shared/lib/themes';
import { rgba } from 'polished';

export const Container = styled.div`
  width: 100%;
  margin-bottom: 0;
`;
export const Wrapper = styled(InfiniteScroll)`
  display: flex;
  gap: 8px;
  margin-bottom: 100px;

  @media (min-width: 1024px) {
    margin-top: 0px;
    gap: 25px;
    align-items: flex-start;
    justify-content: space-evenly;
  }
`;

export const CardWrapper = styled.div`
  width: calc(50vw - 20px);
  height: 220px;

  @media (min-width: 1024px) {
    width: ${desktopCardWidth};
    height: ${desktopCardHeight};
  }
`;

export const SuperLikeWrapper = styled.div`
  display: flex;
  width: calc(100vw - 32px);
  background: ${color('surfaceBrand')};
  border-radius: 20px;
  gap: 16px;

  position: relative;
  overflow: hidden;

  @media (min-width: 1024px) {
    width: 100%;
  }
`;

export const SuperLikeInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 0;
  max-width: calc(50vw - 50px);
  z-index: 1;
`;
export const SuperLikeTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const SuperLikeGraphic = styled(Image)`
  position: absolute;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;

  object-fit: cover;
`;
export const SuperLikeButton = styled.button`
  border: none;
  color: white;
  width: 100%;
  font-size: 14px;
  padding: 10px 24px;
  max-width: 160px;
  border-radius: 12px;
  align-items: center;
  justify-content: center;
  background: ${p => rgba(color('surfaceBackdrop')(p), 0.34)};
`;
