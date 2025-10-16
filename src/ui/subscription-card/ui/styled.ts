import styled, { css } from 'styled-components';
import { rgba } from 'polished';
import { ifProp, prop } from 'styled-tools';
import { color } from '@/shared/lib/themes';
import {
  MainText,
  SecondaryText,
  SectionText,
  SmallText,
  TinyText,
} from '@/shared/ui';
import { mainTextStyle } from '@/shared/ui/main-text';

const itemStyles = css`
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: space-between;
  padding: 12px 12px 0;
  border-radius: 16px;
`;

export const Container = styled.div<{ isFullWidth?: boolean }>`
  ${itemStyles};

  background: ${color('surfaceBrand')};
`;

export const CardContainer = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  gap: 16px;
  width: ${ifProp('isSingular', 'calc(100vw - 24px)', 'calc(100% - 16px)')};

  ${ifProp(
    'isSingular',
    css`
      height: calc(100svh - 190px);
    `,
  )};

  ${ifProp(
    'isShort',
    css`
      height: auto;
    `,
  )};

  @media (min-width: 1024px) {
    width: 450px;
  }
`;

export const AdvantagesContainer = styled.div.attrs({})<{
  isFullHeight?: boolean;
}>`
  height: calc(100svh - 600px);
  overflow: auto;
  margin-bottom: 70px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  touch-action: pan-y;

  ${ifProp(
    'isFullHeight',
    css`
      height: calc(100svh - 444px);

      margin-bottom: 60px;
    `,
  )};
`;
export const GradientContainer = styled.div`
  ${itemStyles};

  background: linear-gradient(105deg, #674ce0 45.5%, #ff5a91 100%);
`;

export const ButtonWrapper = styled.div`
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: calc(100vw - 48px);
  bottom: 0px;
  gap: 8px;

  @media (min-width: 1024px) {
    width: 450px;
  }
`;

export const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 5;
`;
export const LabelContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;

export const Wrapper = styled.div.attrs({})`
  display: flex;
  overflow: auto;
  padding: 8px;
  align-items: flex-end;
  justify-content: flex-start;
  border-radius: 16px;
  gap: 4px;
  background: ${p => rgba(color('surfaceStatic')(p), 0.15)};
`;

export const LabelWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 4px;
  height: 24px;
  align-items: center;
`;

export const TagWrapper = styled.div`
  background: ${p => rgba(color('surfaceStatic')(p), 0.15)};
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4px 8px;
`;

export const Label = styled(SectionText)`
  color: ${color('textButton')};
  line-height: 24px;
  margin-top: 2px;
`;

export const TagText = styled(TinyText)`
  color: ${color('textButton')};
  font-family: Gilroy-Regular;
  font-size: 10px;
`;

export const SubscriptionDescription = styled(SmallText)`
  color: ${color('textButton')};
`;

export const SubscriptionDescriptionSecondary = styled(SmallText)`
  color: ${p => rgba(color('textButton')(p), 0.45)};
  margin: 12px 0 8px;
  z-index: 2;
`;
export const PriceLabel = styled(TinyText)`
  color: ${color('textButton')};
  text-align: center;
  white-space: nowrap;
`;

export const BestPriceLabel = styled.div`
  position: absolute;
  top: -6px;
  height: 12px;
  padding: 0 8px;
  overflow: visible;
  background: ${color('surfaceSuccess')};
  color: white;
  font-size: 10px;
  border-radius: 4px;
  min-width: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const PriceTag = styled.div`
  background: ${p => rgba(color('surfaceBackdrop')(p), 0.34)};
  border-radius: 12px;
  padding: 8px;
  align-items: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;

  border: 3px solid
    ${ifProp(
      'isActive',
      p => rgba(color('surfaceStatic')(p), 0.65),
      'transparent',
    )};

  transition: all 250ms ease;

  &:hover {
    cursor: pointer;
  }

  &:active {
    transform: scale(0.97);
  }
`;

export const PriceText = styled.span`
  ${mainTextStyle};

  display: flex;
  gap: 4px;
  font-size: 14px;
  line-height: 14px;
  align-items: center;
  justify-content: center;

  color: ${color('textButton')};
  font-family: Gilroy-Bold, sans-serif;
`;

export const Advantage = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
`;

export const AdvantageTitle = styled(MainText)`
  font-family: Gilroy-Bold;
`;
export const AdvantageDescription = styled(SecondaryText)`
  color: ${color('textSecondary')};
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: calc(100vw - 100px);

  @media (min-width: 1024px) {
    width: 400px;
  }
`;

export const SubscriptionIcon = styled.div`
  background: ${p => rgba(color('surfaceStatic')(p), 0.15)};
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 100px;
`;
export const IconContainer = styled.div`
  padding: 4px;
  width: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  border-radius: 100px;
  background: ${p => rgba(color('surfaceBrand')(p), 0.2)};
`;
