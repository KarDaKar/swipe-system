import styled, { css } from 'styled-components';
import Image from 'next/image';
import { MainText, SectionText, SmallText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import { ifProp } from 'styled-tools';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  background: ${color('surfaceBackground')};
  gap: 4px;
  margin-top: 8px;

  @media (min-width: 1024px) {
    max-width: 500px;
  }
`;
export const CardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  border-radius: 16px;
  margin: -12px -16px 16px;

  @media (min-width: 1024px) {
    flex-flow: column wrap;
    margin: -12px -16px 16px;
  }
`;
export const SectionContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  border-radius: 16px;
  background: ${color('surfaceLight')};
`;
export const ProfileBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border-radius: 16px;
  background: ${color('surfaceLight')};
`;
export const VerificationText = styled(MainText)`
  color: ${color('textButton')};
`;

export const SectionHeadline = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const ContactsContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
export const Container = styled.div`
  width: 72px;
  z-index: 2;
  overflow: visible;
  position: relative;
`;

export const ProfileHeadline = styled(SectionText)`
  font-size: 16px;
  line-height: 18px;
`;
export const BrandText = styled(MainText)`
  color: ${color('textBrand')};
`;

export const NameWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  flex-direction: row;
`;
export const EditPhotoWrapper = styled.div`
  position: relative;
  display: flex;
  z-index: 10;
  overflow: visible;
  justify-content: center;
  width: 40px;
  height: 40px;
  align-items: center;
  border-radius: 12px;
  background: ${color('surfaceBackgroundSecondary')};

  transition: all 250ms ease;

  &:hover {
    cursor: pointer;
  }

  &:active {
    transform: scale(0.97);
  }
`;

export const ModerationIndicator = styled.div`
  background: ${color('surfaceError')};
  position: absolute;
  top: 6px;
  right: 6px;
  width: 12px;
  height: 12px;
  border-radius: 10px;
  z-index: 2;
`;
export const Name = styled(SectionText)`
  color: ${color('textMain')};
  align-self: flex-start;
  font-size: 20px;
  line-height: 24px;
`;

export const Photo = styled(Image)`
  width: 100%;
  height: 72px;
  border-radius: 100px;
  background: ${color('surfaceBrand')};
  object-fit: cover;
`;

const subscriptionStyles = css`
  display: flex;
  flex-direction: row;
  align-items: center;
  align-self: flex-start;
  justify-content: center;
  gap: 4px;
  border-radius: 100px;
  background: ${color('surfaceBrand')};
  z-index: 1;
  line-height: 24px;
  padding: 2px 8px;
`;
export const SubscriptionWrapper = styled.div`
  ${subscriptionStyles};
`;

export const SubscriptionTitleWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;
export const PremiumWrapper = styled.div`
  ${subscriptionStyles};

  background: linear-gradient(105deg, #674ce0 45.5%, #ff5a91 100%);
`;

export const SubscriptionText = styled(SmallText)`
  color: ${color('textButton')};
  line-height: 23px;
  text-transform: uppercase;

  font-family: Gilroy-Bold;
`;

export const UserStatisticsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  justify-content: center;
`;

export const StatsRow = styled.div`
  display: flex;
  flex-flow: row wrap;
  width: 100%;
  justify-content: space-between;
  gap: 4px;
`;
export const StatisticsButton = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  gap: 4px;
  height: 44px;
  max-height: 44px;
  padding: 0 16px;
  border-radius: 16px;
  background: ${color('surfaceLight')};
`;

export const StatisticsLeftPart = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;
export const StatisticsLabel = styled(SmallText)`
  font-family: Gilroy-Bold;
`;
export const StatisticsText = styled(SmallText)`
  color: ${color('textMain')};
  font-family: Gilroy-Bold, sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ServicesContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  overflow: auto;
  margin: -16px -16px 0 0;
  padding-top: 15px;
`;

export const SwitchContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: calc(100vw - 32px);
  background: ${color('surfaceLight')};
  border-radius: 16px;
  padding: 16px;

  @media (min-width: 1024px) {
    max-width: 500px;
  }
`;

export const SwitchLabel = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
  max-width: calc(100vw - 100px);
`;

export const Indicator = styled.div`
  height: 12px;
  width: 12px;
  border-radius: 12px;
  background: ${ifProp(
    'isActive',
    color('surfaceSuccess'),
    color('surfaceDisabled'),
  )};

  transition: background 0.2s ease;
`;

export const SwitchTitle = styled(SectionText)`
  font-size: 16px;
  line-height: 18px;
  font-family: Gilroy-Medium, sans-serif;
`;
