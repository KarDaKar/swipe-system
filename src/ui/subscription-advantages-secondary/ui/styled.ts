import styled, { css } from 'styled-components';
import { color } from '@/shared/lib/themes';
import { MainText, SectionText, SmallText, TinyText } from '@/shared/ui';
import { rgba } from 'polished';

export const SubscriptionContainer = styled.div`
  gap: 20px;
  overflow: hidden;
`;

export const Carousel = styled.div`
  display: flex;
  gap: 12px;
  overflow: auto;
  z-index: 1;
`;

const advantagesStyles = css`
  background: ${color('surfaceBrand')};
  backdrop-filter: blur(1.5px);
  border-radius: 16px;
  z-index: 1;

  display: flex;
  flex-direction: column;
  justify-content: space-between;

  width: 250px;
  min-height: 305px;
  flex: 1;
  padding: 12px;
  gap: 8px;
`;
export const AdvantagesContainer = styled.div`
  ${advantagesStyles};
`;

export const PremiumContainer = styled.div`
  ${advantagesStyles};

  background: linear-gradient(105deg, #674ce0 45.5%, #ff5a91 100%);
`;
export const Advantage = styled.div`
  display: flex;
  flex-direction: row;
  max-width: 100%;
  align-items: center;
  gap: 8px;
`;

export const TitleContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
`;
export const SubscriptionTitle = styled(MainText)`
  color: ${color('textButton')};
  font-family: Gilroy-Semibold;
  line-height: 30px;
`;

export const SubscriptionDescription = styled(TinyText)`
  color: ${p => rgba(color('textButton')(p), 0.4)};
`;

export const CardHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
export const PriceContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;
export const PriceText = styled(SectionText)`
  color: ${color('textButton')};
`;
export const AdvantageDescription = styled(SmallText)`
  color: ${color('textButton')};
  max-width: 190px;
`;

export const CardButton = styled.div`
  background: ${p => rgba(color('surfaceBackdrop')(p), 0.34)};
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
`;
export const CardButtonText = styled(SmallText)`
  color: ${color('textButton')};
`;
