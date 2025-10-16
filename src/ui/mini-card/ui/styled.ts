import styled from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';
import { ifProp } from 'styled-tools';
import { SmallText } from '@/shared/ui';
import {
  desktopCardHeight,
  desktopCardWidth,
} from '@/ui/person-card/ui/styled';
import { rgba } from 'polished';

export const miniCardHeight = '220px';

export const Card = styled.div`
  border-radius: 20px;
  width: 100%;
  min-height: ${ifProp(
    'isBig',
    `calc(${miniCardHeight} * 2 + 4px)`,
    miniCardHeight,
  )};
  max-height: ${ifProp(
    'isBig',
    `calc(${miniCardHeight} * 2 + 4px)`,
    miniCardHeight,
  )};
  position: relative;
  transition: all 250ms ease;

  &:hover {
    cursor: pointer;
  }

  &:active {
    transform: scale(0.97);
  }

  @media (min-width: 1024px) {
    width: ${desktopCardWidth};
    min-height: ${desktopCardHeight};
    max-height: ${desktopCardHeight};
  }
`;

export const Photo = styled(Image)`
  border-radius: 20px;
  width: 100%;
  min-height: inherit;
  max-height: inherit;
  object-fit: cover;
  background: ${color('surfaceBrand')};

  @media (min-width: 1024px) {
    width: ${desktopCardWidth};
    min-height: ${desktopCardHeight};
    max-height: ${desktopCardHeight};
  }
`;

export const PhotoPlaceholder = styled.div`
  border-radius: 20px;
  min-height: ${ifProp(
    'isBig',
    `calc(${miniCardHeight} * 2 + 4px)`,
    miniCardHeight,
  )};
  max-height: inherit;
  object-fit: cover;

  background: ${color('surfaceBrand')};
  display: flex;
  justify-content: center;
  align-items: center;

  @media (min-width: 1024px) {
    min-width: ${desktopCardWidth};
    max-width: ${desktopCardWidth};
    height: ${desktopCardHeight};
  }
`;

export const NoPhotos = styled.h2`
  display: flex;
  align-items: center;
  padding: 5px;
  gap: 5px;
  font-family: Gilroy-Bold, sans-serif;
  font-size: 24px;
  margin: 0 !important;
  color: #fff;
`;

export const CardName = styled.h1`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #fff;
  font-family: Gilroy-Bold, sans-serif;
  font-size: 18px;
  margin: 0;
`;

export const Typography = styled.p`
  display: flex;
  gap: 4px;
  align-items: center;
  color: #fff;
  font-family: Gilroy-Medium, sans-serif;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  margin: 2px 0 0;
  max-width: calc(50vw - 72px);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const NameWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;
export const Subscription = styled.label`
  position: absolute;
  left: 8px;
  top: 8px;
  color: white;
  font-family: Gilroy-Bold, sans-serif;
  font-size: 12px;
  display: flex;
  padding: 8px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 40px;
  background: ${ifProp(
    '$isPremium',
    'linear-gradient(105deg, #674CE0 45.5%, #FF5A91 100%)',
    color('surfaceBrand'),
  )};

  margin: 0;
`;

export const EmotionWrapper = styled.label<{ $hasOffset?: boolean }>`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  top: 8px;
  left: ${ifProp('$hasOffset', '45px', '8px')};
  border-radius: 50px;
  width: 32px;
  height: 32px;
  background: ${color('surfaceStatic')};
`;

export const CardInfo = styled.div`
  padding: 8px;
  position: absolute;
  border-radius: 20px;
  width: calc(100% - 16px);
  height: 200px;
  bottom: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  justify-content: flex-end;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0) 51.12%,
    rgba(0, 0, 0, 0.8) 99.12%
  );

  @media (min-width: 1024px) {
    width: calc(100% - 16px);
  }
`;

export const UnlockButton = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;

  border: none;
  border-radius: 20px;
  background: ${p => rgba(color('surfaceStatic')(p), 0.34)};
  display: flex;
  align-items: center;
  font-size: 14px;
  font-family: Gilroy-Medium, sans-serif;
  color: white;
  padding: 0 12px;
  height: 32px;
  gap: 4px;
`;

export const CardInfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  width: 100%;
`;
export const SuperLikeWrapper = styled.div`
  width: calc(50vw - 20px);
  position: absolute;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  top: -5px;
  z-index: 3;

  @media (min-width: 1024px) {
    width: ${desktopCardWidth};
  }
`;
export const SuperLikeLabel = styled.div`
  border-radius: 100px;
  padding: 2px 10px;
  display: flex;
  align-items: center;
  justify-content: center;

  background: linear-gradient(90deg, #7028e4 0%, #e5b2ca 100%);
`;

export const SuperLikeText = styled(SmallText)`
  color: ${color('textButton')};
`;

export const OnlineIndicator = styled.div`
  background: ${color('surfaceSuccess')};
  width: 8px;
  height: 8px;
  border-radius: 8px;
`;
