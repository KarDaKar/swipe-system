import styled from 'styled-components';
import Image from 'next/image';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';
import { SecondaryText, TinyText } from '@/shared/ui';
import {
  modalCardHeight,
  cardHeight,
  isFullscreen,
} from '@/ui/person-card/ui/styled';

export const CardContainer = styled.div`
  display: flex;
  justify-content: center;
  position: relative;
  height: ${cardHeight()};
  margin: -8px -8px 0;

  @media (min-width: 1024px) {
    height: 69svh;
  }
`;

export const InfoContainer = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  background: rgba(255, 255, 255, 0.15);
  padding: 4px 8px;
  border-radius: 16px;

  max-width: 100%;
`;

export const ActionRow = styled.div`
  display: flex;
  justify-content: ${ifProp('isSpacedBetween', 'space-between', 'center')};
  gap: ${ifProp('isSpacedBetween', '8', '16')}px;
  position: absolute;
  bottom: -4px;
  width: calc(100vw - ${ifProp('isModalMode', '16', '32')}px);
  left: 0;
  border-radius: 0 0 ${ifProp('isModalMode', '0', '16')}px
    ${ifProp('isModalMode', '0', '16')}px;
  z-index: 2;
  padding: 16px 8px 16px;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 4.49%, #000 78.8%);

  @media (min-width: 1024px) {
    width: -webkit-fill-available;
  }
`;
export const ActionsAnimatedRow = styled.div`
  display: flex;
  justify-content: ${ifProp('isSpacedBetween', 'space-between', 'center')};
  align-items: flex-end;
  width: calc(100vw - ${ifProp('isModalMode', '15', '32')}px);
  gap: ${ifProp('isSpacedBetween', '8', '16')}px;
`;
export const ActionContainer = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: center;
  align-items: center;
  gap: 4px;

  transition: all 250ms ease;

  &:active {
    scale: 0.97;
  }

  @media (min-width: 1024px) {
    width: 100%;
  }
`;

export const ActionDiscountMarker = styled.div`
  position: absolute;
  top: 4px;
  right: 2px;
  overflow: visible;
  border: 1px solid ${color('surfaceBrand')};
  background: ${color('surfaceSuccess')};
  color: white;
  border-radius: 50%;
  min-width: 12px;
  height: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Action = styled.button<{
  $primary?: boolean;
  $swipe?: string;
}>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: ${ifProp('$primary', '64px', '56px')};
  height: ${ifProp('$primary', '64px', '56px')};

  border-radius: 100px;
  background: ${color('surfaceStatic')};
  border: none;
  padding: 0;
  box-shadow: 0 0 10px 0 rgba(37, 36, 53, 0.1);
  margin: 0;
  transition: all 250ms ease;
  pointer-events: all;

  &:active {
    scale: 0.97;
  }

  &:hover {
    cursor: pointer;
    scale: 1.01;
  }
`;

export const Emoji = styled.span`
  font-size: inherit;
  -webkit-text-fill-color: white;
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  //padding-top: 40px;

  @media (min-width: 1024px) {
    margin-top: 0;
  }
`;

export const DescContainer = styled.section<{
  $visible: boolean;
}>`
  border-radius: 0 0 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0 -5px;
  max-height: ${ifProp(
    '$isPageMode',
    'calc(100svh - 160px)',
    isFullscreen ? 'calc(100svh - 120px)' : 'calc(100svh - 120px)',
  )};
  padding: ${ifProp('$isModalMode', '0 16px 32px', '16px')};
  transition: all 350ms ease;
  overflow: scroll;
  overflow-x: hidden;

  @media (min-width: 1024px) {
    width: 100%;
    border-radius: 0 16px 16px 0;
    flex: 1;
    padding: ${ifProp('$isModalMode', '0 16px 32px', '10px 16px 10px 32px')};
  }
`;

export const PersonNameWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-self: flex-start;
  align-self: center;
  justify-content: center;
  gap: 30px;
  max-width: 100vw;
`;

export const SocialsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const PlaceButtonText = styled(SecondaryText)`
  max-width: calc(100vw - 64px);
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  color: ${color('textButton')};
`;
export const SocialsContainer = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 8px;
`;
export const DescriptionPart = styled.div`
  display: flex;
  flex-direction: column;
  background: ${color('surfaceLight')};
  border-radius: 10px;
  padding: 10px 14px;
  gap: 6px;
`;
export const DescriptionLabel = styled.label`
  color: ${color('textSecondary')};
  font-family: Gilroy-Medium, sans-serif;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;

  @media (max-height: 650px) {
    font-size: 13px;
  }
`;

export const DescriptionText = styled.p`
  color: ${color('textMain')};
  font-family: Gilroy-Medium, sans-serif;
  font-size: 14px;
  font-style: normal;
  margin: 0;
  display: flex;
  white-space: pre-line;

  @media (max-height: 650px) {
    font-size: 14px;
  }
`;

export const FeedAdContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 5px;
  justify-content: space-between;
  align-items: center;
  max-width: 100%;
`;

export const FeedAdText = styled(TinyText)`
  max-width: calc(100vw - 220px);
`;

export const FeedAdButton = styled.div`
  background: ${color('surfaceBackgroundSecondary')};
  padding: 8px 12px;
  border-radius: 10px;
`;

export const WishContainer = styled.div`
  display: flex;
  padding: 4px 8px;
  height: 20px;
  align-items: center;
  gap: 4px;
  border-radius: 12px;
  width: fit-content;
  background: ${ifProp(
    '$isMutual',
    color('surfaceBrand'),
    color('surfaceBackground'),
  )};
  border: 1px solid
    ${ifProp('$isMutual', color('surfaceBrand'), color('surfaceBackground'))};
`;

export const WishesWrapper = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 4px;
`;

export const WishTypo = styled.label`
  font-family: Gilroy-Regular, sans-serif;
  font-size: 14px;
  color: ${ifProp('$isMutual', color('textButton'), color('textMain'))};
`;

export const SocialButton = styled.button`
  display: flex;
  padding: 8px 10px;
  border-radius: 12px;
  align-items: center;
  gap: 4px;
  border: 1px solid ${color('surfaceBackgroundSecondary')};
  background: ${color('surfaceBackgroundSecondary')};
  align-self: flex-start;
  transition: all 250ms ease;

  &:hover {
    cursor: pointer;
    transform: scale(0.98);
  }

  &:active {
    transform: scale(0.9);
  }
`;

export const SocialTypo = styled.p<{ $big?: boolean }>`
  display: flex;
  gap: 8px;
  align-items: center;
  font-family: Gilroy-Medium, sans-serif;
  font-size: ${ifProp('$big', '20px', '14px')};
  font-style: normal;
  font-weight: 600;
  margin: 0;
  color: ${color('textMain')};
  pointer-events: none;
`;

export const Photo = styled(Image)<{
  $hasReducedHeight: boolean;
  $isModalMode?: boolean;
}>`
  object-fit: cover;
  background-color: ${color('surfaceBrand')};
  overflow: hidden;
  min-width: ${ifProp('$isModalMode', '100vw', 'calc(100vw - 16px)')};
  max-width: ${ifProp('$isModalMode', '100vw', 'calc(100vw - 16px)')};
  border-radius: ${ifProp('$isModalMode', '16px 16px 0 0', '16px')};
  transition: all 250ms ease;
  pointer-events: none;

  min-height: ${props =>
    props.$hasReducedHeight
      ? 'calc(100svh - 178px)'
      : ifProp('$isModalMode', modalCardHeight, cardHeight())};
  max-height: ${props =>
    props.$hasReducedHeight
      ? 'calc(100svh - 178px)'
      : ifProp('$isModalMode', modalCardHeight, cardHeight())};

  @media (min-width: 1024px) {
    min-width: 100%;
    max-width: 100%;
    min-height: ${ifProp('$isModalMode', '60svh', cardHeight())};
    max-height: ${ifProp('$isModalMode', '60svh', cardHeight())};
  }
`;

export const PhotoPlaceholder = styled.div<{
  $hasReducedHeight: boolean;
  $isModalMode?: boolean;
}>`
  min-height: ${props =>
    props.$hasReducedHeight
      ? 'calc(100svh - 140px)'
      : ifProp('$isModalMode', modalCardHeight, cardHeight())};
  max-height: ${props =>
    props.$hasReducedHeight
      ? 'calc(100svh - 330px)'
      : ifProp('$isModalMode', modalCardHeight, cardHeight())};
  object-fit: cover;
  min-width: calc(100vw - 16px);
  width: 100%;
  background: ${color('surfaceBrand')};
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 16px;

  @media (min-width: 1024px) {
    min-width: 100%;
  }
`;

export const NoPhotos = styled.h2`
  display: flex;
  align-items: center;
  gap: 5px;
  font-family: Gilroy-Bold, sans-serif;
  font-size: 32px;
  margin: 0 !important;
  color: #fff;
`;
