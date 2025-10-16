import styled, { css } from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';
import { MainText, SectionText, SmallText, TinyText } from '@/shared/ui';
import { rgba } from 'polished';
import { ifProp } from 'styled-tools';
import { Swiper } from 'swiper/react';

export const SubscriptionContainer = styled.div`
  background: ${color('surfaceBrand')};
  padding: 12px 16px;
  width: calc(100vw - 64px);
  display: flex;
  flex-direction: column;
  position: relative;
  border-radius: 16px;
  gap: 8px;
  overflow: hidden;

  @media (min-width: 1024px) {
    width: 450px;
  }
`;

export const Carousel = styled(Swiper)`
  display: flex;
  gap: 12px;
  overflow-x: auto;
  z-index: 1;
`;

export const AdvantagesContainer = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(1.5px);
  border-radius: 16px;
  z-index: 1;
  flex: 1;
  display: flex;
  flex-direction: column;
  position: relative;
  width: calc(100vw - 120px);
  max-width: 400px;
  min-height: 280px;
  padding: 12px 16px;
  gap: 12px;
  overflow: visible;

  @media (min-width: 1024px) {
    width: 400px;
  }
`;

export const SubscriptionHeadline = styled(SectionText)`
  color: ${color('textButton')};
`;

const labelStyles = css`
  margin-top: -24px;
  display: flex;
  z-index: 10;
  flex-direction: row;
  gap: 4px;
  align-items: center;
  align-self: center;
  background: ${color('surfaceStatic')};
  border-radius: 100px;
  padding: 0 12px;
`;
export const SubscriptionLabel = styled.div`
  ${labelStyles};
`;

export const PremiumWrapper = styled.div`
  ${labelStyles};

  background: linear-gradient(105deg, #674ce0 45.5%, #ff5a91 100%);
`;

export const LabelText = styled(MainText)<{ isPremium?: boolean }>`
  color: ${ifProp('isPremium', color('textButton'), color('textBrand'))};
  font-size: 14px;
  font-family: Gilroy-Bold;
`;
export const Advantage = styled.div`
  display: flex;
  flex-direction: row;
  max-width: 100%;
  align-items: center;
  gap: 8px;
`;

export const IconWrapper = styled.div`
  border-radius: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  width: 40px;
  background: ${p => rgba(color('surfaceStatic')(p), 0.2)};
`;

export const AdvantageTitle = styled(SmallText)`
  color: ${color('textButton')};
  font-family: Gilroy-Semibold;
`;

export const AdvantageDescription = styled(TinyText)`
  color: ${color('textButton')};
  font-size: 13px;

  max-width: calc(100vw - 180px);
`;

export const BackgroundImage = styled(Image)`
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
`;
