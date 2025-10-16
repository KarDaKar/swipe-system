import styled, { css } from 'styled-components';
import Image from 'next/image';
import { rgba } from 'polished';
import {
  HeadlineText,
  MainText,
  SecondaryText,
  SectionText,
} from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import { promoHeight } from '@/ui/person-card/ui/styled';
import { secondaryTextStyle } from '@/shared/ui/secondary-text';

export const BackgroundContainer = styled.div<{
  $isService: boolean;
  $isSubscription: boolean;
}>`
  position: relative;
  z-index: 20;
  width: calc(100vw - 16px);
  border-radius: 16px;
  height: ${promoHeight()};

  @media (min-width: 1024px) {
    height: ${promoHeight()};
    background: ${color('surfaceBackground')};
  }
`;
const containerStyles = css`
  height: ${promoHeight()};
  z-index: 20;
  width: calc(100vw - 16px);
  border-radius: 16px;
  background: linear-gradient(
    139deg,
    #8234ff 0%,
    #995aff 55.23%,
    #7028e4 145.35%
  );

  @media (min-width: 1024px) {
    width: 32vw;
    height: ${promoHeight()};
  }
`;
export const Container = styled.div`
  ${containerStyles};
`;

export const ServiceCard = styled.div`
  ${containerStyles};

  background: linear-gradient(166deg, #2575fc 0%, #6a11cb 84.13%);
`;

export const WarningContainer = styled.div`
  ${containerStyles};

  background: #252435;
`;

export const SubscriptionContainer = styled.div`
  ${containerStyles};
`;
export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: calc(${promoHeight()} - 16px);
  z-index: 3;
`;

export const ButtonWrapper = styled.div`
  padding: 0 24px;
  z-index: 3;

  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Layout = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  z-index: 2;
`;

export const HeadlineContainer = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  position: relative;
`;
export const TitleText = styled(HeadlineText)`
  color: ${color('textButton')};
  font-size: 40px;
  font-family: Gilroy-Semibold, sans-serif;
  line-height: 40px;
  text-align: left;
  margin-top: 32px;
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 3;
  max-width: calc(100vw - 64px);

  @media (max-height: 700px) {
    font-size: 32px;
    line-height: 32px;
  }
`;

export const InstructionsContainer = styled.div`
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  z-index: 3;
`;

export const Instructions = styled.div`
  display: flex;
  flex-direction: column;
  max-height: calc(100svh - 400px);
  overflow: scroll;
  gap: 16px;
`;

export const CloseButton = styled.div`
  background: ${p => rgba(color('surfaceStatic')(p), 0.15)};
  border-radius: 12px;
  width: 40px;
  height: 40px;
  position: absolute;
  z-index: 2;
  right: -12px;
  top: -12px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const StyledMainText = styled(MainText)`
  color: ${color('textButton')};
  font-family: Gilroy-Bold, sans-serif;
`;

export const StyledSecondaryText = styled.span`
  ${secondaryTextStyle};

  color: ${color('textButton')};
  font-size: 18px;
  z-index: 3;
`;

export const StyledInstructionText = styled(SecondaryText)`
  color: ${color('textButton')};
  font-size: 20px;

  font-family: Gilroy-Regular, sans-serif;
  z-index: 3;
`;

export const StyledSectionText = styled(SectionText)`
  display: flex;
  align-items: flex-start;
  gap: 4px;
  color: ${color('textButton')};
  font-size: 20px;

  z-index: 3;

  svg {
    margin-top: 4px;
  }
`;

export const StyledWarningText = styled.span`
  ${secondaryTextStyle};

  color: ${color('textButton')};
  font-size: 16px;
  font-family: Gilroy-Light, sans-serif;
  z-index: 3;
`;

export const InstructionWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
`;

export const InstructionElement = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: flex-start;
`;

export const InstructionTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  max-width: calc(100vw - 120px);
  gap: 4px;
`;
export const InstructionIcon = styled.div`
  background: ${p => rgba(color('surfaceStatic')(p), 0.15)};

  border-radius: 50px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 44px;
  width: 44px;
`;

export const ImageWrapper = styled(Image)`
  width: calc(100vw - 16px);
  border-radius: 16px;
  position: absolute;
  top: 0px;
  left: 0px;
  height: ${promoHeight()};
  object-fit: cover;
  z-index: 1;
  pointer-events: none;

  @media (min-width: 1024px) {
    width: 32vw;
    height: ${promoHeight()};
  }
`;

export const CopyButton = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
  justify-content: center;
  padding: 0px 24px;
  height: 58px;
  background: ${p => rgba(color('surfaceBackdrop')(p), 0.34)};
  border-radius: 50px;

  transition: all 0.25s ease-in-out;

  &:active {
    transform: scale(0.97);
  }
`;

export const ReferralLinkText = styled.span`
  max-width: calc(100vw - 70px);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: white;
  font-family: Gilroy-Bold, sans-serif;
`;
