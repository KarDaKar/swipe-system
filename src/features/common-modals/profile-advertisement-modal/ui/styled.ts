import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { TinyText } from '@/shared/ui';
import { ifProp } from 'styled-tools';

export const Wrapper = styled.div.attrs({})`
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: calc(100svh - 150px);
`;
export const Header = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const TextContainer = styled.div`
  width: calc(100vw - 100px);
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (min-width: 1024px) {
    width: 500px;
  }
`;

export const Option = styled.div<{ isActive: boolean }>`
  background-color: ${color('surfaceLight')};
  border-radius: 16px;
  padding: 16px;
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

export const ButtonsWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 8px;
  margin: 24px 0;
`;

export const OptionsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const ContactSection = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 8px;
  gap: 8px;
  border-top-width: 1px;
  border-top-color: ${color('surfaceBorder')};
`;

export const AgeText = styled(TinyText)`
  color: ${color('textButton')};
  line-height: 18px;
`;

export const AgeLabelContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const AgeWrapper = styled.div`
  background-color: ${color('surfaceBrand')};
  display: flex;
  flex-direction: row;
  padding: 2px 8px;
  border-radius: 100px;
  align-items: center;
  gap: 4px;
`;
