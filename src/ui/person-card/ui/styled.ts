import styled, { css } from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';
import { ifProp } from 'styled-tools';
import { MainText, SmallText, TinyText } from '@/shared/ui';

const calculateModalHeight = () => {
  const svh = typeof window !== 'undefined' ? window.innerHeight * 0.5 : 420;
  const width = typeof window !== 'undefined' ? window.innerWidth : 420;

  return width > 1024
    ? '40svh'
    : svh < 420
      ? '460px'
      : typeof window !== 'undefined' &&
          window.Telegram?.WebApp?.initData &&
          ['ios', 'android'].includes(window.Telegram?.WebApp.platform)
        ? '54svh'
        : '64svh';
};

export const isFullscreen =
  typeof window !== 'undefined' &&
  window.Telegram?.WebApp?.initData &&
  ['ios', 'android'].includes(window.Telegram?.WebApp?.platform);

const calculateHeight = () => {
  if (typeof window === 'undefined') {
    return 0;
  }

  const width = window.innerWidth;

  return width > 1024
    ? 'calc(100svh - 200px)'
    : window.Telegram?.WebApp?.initData &&
        ['ios', 'android'].includes(window.Telegram?.WebApp.platform)
      ? 'calc(100svh - 226px)'
      : 'calc(100svh - 144px)';
};

const calculatePromoHeight = () => {
  if (typeof window === 'undefined') {
    return 0;
  }

  const width = window.innerWidth;

  return width > 1024
    ? 'calc(100svh - 200px)'
    : window.Telegram?.WebApp?.initData &&
        ['ios', 'android'].includes(window.Telegram?.WebApp.platform)
      ? 'calc(100svh - 226px)'
      : 'calc(100svh - 226px)';
};
const calculateGradientHeight = () => {
  const width = typeof window !== 'undefined' ? window.innerWidth : 420;

  return width > 1024 ? 'calc(100svh - 200px)' : 'calc(100svh - 250px)';
};
export const modalCardHeight = calculateModalHeight();
export const cardHeight = () => calculateHeight();
export const promoHeight = () => calculatePromoHeight();
export const gradientHeight = calculateGradientHeight();
export const desktopCardWidth = '250px';
export const desktopCardHeight = '330px';

export const Card = styled.div<{
  $hasReducedHeight: boolean;
  $isModalMode: boolean;
  $isBoosted?: boolean;
}>`
  border-radius: ${ifProp('$isModalMode', '16px 16px 0px 0px', '16px')};
  align-self: center;
  min-height: ${ifProp(
    '$hasReducedHeight',
    'calc(100svh - 174px)',
    ifProp('$isModalMode', modalCardHeight, '100%'),
  )};
  max-height: ${ifProp(
    '$hasReducedHeight',
    'calc(100svh - 174px)',
    ifProp('$isModalMode', modalCardHeight, '100%'),
  )};
  z-index: 4;
  position: relative;
  overflow: hidden;
  transition: all 150ms ease;

  ${ifProp(
    '$isModalMode',
    css`
      width: 100vw;
    `,
  )};

  @media (min-width: 1024px) {
    width: 100%;
    max-height: none;
  }
`;

export const CardInfo = styled.div<{
  $isModalMode?: boolean;
  $isSelfUser?: boolean;
}>`
  padding: 16px 16px ${ifProp('$isSelfUser', '16', '100')}px;
  position: absolute;
  width: ${ifProp('$isModalMode', 'calc(100vw - 32px)', 'calc(100vw - 48px)')};
  height: ${ifProp('$isModalMode', modalCardHeight, gradientHeight)};
  bottom: ${ifProp('$isModalMode', '0', '4px')};
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0) 51.12%,
    rgba(0, 0, 0, 0.8) 99.12%
  );
  z-index: 1;
  border-radius: ${ifProp('$isModalMode', '16px 16px 0 0', '16px')};
  pointer-events: none;

  @media (min-width: 1024px) {
    width: -webkit-fill-available;
  }
`;

export const Subscription = styled.button`
  justify-content: center;
  align-items: center;
  border: transparent;
  pointer-events: all;
  align-self: flex-start;
  background-color: transparent;
  padding: 0;
  z-index: 5;
`;
export const Booster = styled.div`
  border-radius: 1000px;
  background: linear-gradient(180deg, #9d87ff 5.77%, #8266ff 82.21%);
  display: flex;
  width: 20px;
  height: 40px;
  padding: 0 10px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  position: absolute;
  z-index: 5;
  left: 16px;
  top: 24px;
  pointer-events: all;
`;
export const CardName = styled.h1`
  display: flex;
  align-items: center;
  gap: 5px;
  color: #fff;
  font-family: Gilroy-Bold, sans-serif;
  font-size: 28px;
  line-height: 34px;
  margin: 0 !important;
  max-width: calc(100vw - 75px);
  pointer-events: all;
`;

export const CardDescription = styled(MainText)`
  max-width: calc(100vw - 115px);
  pointer-events: all;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 14px;
`;

export const ReadyToMeetBlock = styled.button`
  background: rgba(0, 0, 0, 0.34);
  border-radius: 100px;
  border: 0;
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 0px 12px;
  height: 24px;
  align-self: flex-start;
  margin: 8px 0;
  z-index: 5;
`;

export const ReadyToMeetText = styled(SmallText)`
  color: white;
  font-size: 14px;
  line-height: 14px;
  font-family: Gilroy-Bold, sans-serif;
  text-transform: uppercase;
`;
export const CardInfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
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
export const Typography = styled.p`
  color: #fff;
  font-family: Gilroy-Medium, sans-serif;
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%;
  margin: 0;
`;

const buttonStyles = css`
  display: flex;
  position: absolute;
  z-index: 5;
  right: 16px;
  bottom: 100px;
  justify-content: center;
  width: 40px;
  height: 40px;
  align-items: center;
  padding: 8px;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.34);
  border: transparent;
  pointer-events: all;
`;
export const ArrowButton = styled.button`
  ${buttonStyles};

  @media (min-width: 1024px) {
    right: 50px;
    bottom: 156px;
  }
`;

export const ZoomButton = styled(ArrowButton)`
  bottom: 144px;

  @media (min-width: 1024px) {
    display: flex;
    right: 50px;
    bottom: 110px;
  }
`;

export const GoBackButton = styled(ArrowButton)`
  bottom: ${ifProp('hasReducedHeight', 100, 100)}px;
  position: absolute;

  @media (min-width: 1024px) {
    display: flex;
    right: 50px;
    bottom: 100px;
  }
`;
export const GoBackTooltip = styled.div`
  background-color: ${color('surfaceBrand')};
  position: absolute;
  bottom: ${ifProp('hasReducedHeight', 100, 100)}px;
  z-index: 6;
  right: 16px;
  padding: 6px;
  border-radius: 10px;

  @media (min-width: 1024px) {
    display: flex;
    right: 50px;
  }
`;

export const TooltipText = styled(TinyText)`
  color: ${color('textButton')};
  z-index: 7;
  font-family: Gilroy-Light, sans-serif;
`;
export const ArrowIcon = styled(Image)`
  transition: all 250ms ease;
  pointer-events: none;
`;

export const DesktopDescriptionContainer = styled.div`
  display: none;
`;

export const DesktopWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;

  @media (min-width: 1024px) {
    max-width: 600px;
  }
`;
