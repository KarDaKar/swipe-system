import styled from 'styled-components';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';
import { LinkText, MainText, SmallText } from '@/shared/ui';

export const ChecksWrapper = styled.div`
  gap: 8px;
`;

export const BenefitText = styled(SmallText)`
  color: ${color('textMain')};
`;
export const PointWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: flex-start;
  max-width: 90%;
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const MarginWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const HeadlineWrapper = styled.div`
  gap: 8px;
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: row;
  justify-content: space-between;
`;

export const TermsWrapper = styled.div`
  width: 100%;
  display: flex;
  align-self: center;
  overflow-x: auto;
  gap: 8px;
  white-space: nowrap;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  padding: 8px 0;
  gap: 8px;
  border-top-width: 1px;
  border-bottom-width: 1px;
  border-bottom-color: ${color('surfaceBorder')};
  border-top-color: ${color('surfaceBorder')};
`;

export const Option = styled.button<{ isActive: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  background: ${color('surfaceLight')};
  border-width: 1px;
  border-color: ${ifProp('isActive', color('surfaceBrand'), 'transparent')};
  border-radius: 8px;
`;

export const PriceText = styled(MainText)`
  font-family: Gilroy-Semibold;
`;

export const ShowBenefitsText = styled(LinkText)`
  color: ${color('textBrand')};
  text-decoration-color: ${color('surfaceBrand')};
`;
