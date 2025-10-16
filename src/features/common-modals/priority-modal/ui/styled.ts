import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { ifProp } from 'styled-tools';
import { SmallText, TinyText } from '@/shared/ui';

export const HeaderContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 16px;
`;
export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: calc(100vw - 100px);
`;

export const ButtonsWrapper = styled.div`
  flex-direction: column;
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const CancelText = styled(SmallText)`
  color: ${color('textBrand')};
  padding: 10px;
`;

export const ContactSection = styled.div`
  padding-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
export const OptionsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const SaleContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 16px;
  align-items: center;
`;

export const SaleWrapper = styled.div`
  background: ${color('surfaceSuccess')};
  border-radius: 12px;
  padding: 2px 8px;
  align-items: center;
  justify-content: center;
`;

export const SaleText = styled(TinyText)`
  color: ${color('textButton')};
`;

export const Option = styled.div<{ isActive: boolean }>`
  background-color: ${color('surfaceLight')};
  border-radius: 16px;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
  border: 1px solid ${ifProp('isActive', color('surfaceBrand'), 'transparent')};
  transition: all 250ms ease;

  &:active {
    transform: scale(0.97);
  }
`;

export const OptionPriceContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 4px;
  align-items: center;
`;
