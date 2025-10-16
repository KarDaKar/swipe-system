import styled, { css } from 'styled-components';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';
import { rgba } from 'polished';
import { SmallText } from '@/shared/ui';

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  width: 100%;
  justify-content: center;
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: auto;
`;

export const RadioWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
  flex-flow: row wrap;
`;
export const Radio = styled.button<{ $big?: boolean; $isChosen?: boolean }>`
  display: flex;
  padding: 12px 24px;
  min-width: ${ifProp('$big', '95%', '46%')};
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex: 1;
  border-radius: 16px;
  border: ${ifProp('$isChosen', '2px solid #6e50e1', '2px solid transparent')};
  background: ${color('surfaceLight')};
  color: ${color('textMain')};
  font-family: Gilroy-Medium, sans-serif;
  font-size: 14px;
  transition: border 250ms ease;

  &:active {
    transform: scale(0.98);
    border: 2px solid #6e50e1;
  }

  &:hover {
    cursor: pointer;
  }
`;
export const HeaderTypo = styled.label`
  color: ${color('textMain')};
  text-align: center;
  font-family: Gilroy-Bold, sans-serif;
  font-size: 16px;
`;

export const NavigationalPanel = styled.div`
  display: flex;
  width: ${ifProp('isRelative', 'calc(100vw - 16px)', 'calc(100vw - 48px)')};
  margin-left: -8px;
  justify-content: flex-start;
  gap: 8px;
  position: ${ifProp('isRelative', 'relative', 'absolute')};
  top: ${ifProp('hasOffset', '90', ifProp('isRelative', '0', '40'))}px;
  left: ${ifProp('isRelative', '0', '24')}px;
  z-index: 21;

  @media (min-width: 1024px) {
    width: 32vw;
  }
`;

export const NavigationSection = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
`;
export const Section = styled.button<{}>`
  display: flex;
  flex-direction: row;
  height: 40px;
  min-width: 100px;
  gap: 4px;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-radius: 12px;
  border-width: 0;
  border-color: transparent;
  box-shadow: none;
  background: ${ifProp(
    'isTranslucent',
    p => rgba(color('surfaceBackdrop')(p), 0.34),
    color('surfaceBackgroundSecondary'),
  )};
`;
export const CategoryText = styled(SmallText)<{ isTranslucent: boolean }>`
  color: ${ifProp('isTranslucent', color('textButton'), color('textMain'))};
  font-family: Gilroy-Medium, sans-serif;
`;

export const TopWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 500px;
  margin-top: 8px;

  @media(min-width: 600px) {
    align-self: center;
    width: 100%;
  }
`;

export const TopHeadline = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
`;

export const BoostButton = styled.div`
  background: ${color('surfaceBrand')};
  padding: 8px 12px;
  border-radius: 10px;
  color: ${color('textButton')};
  font-size: 14px;
`;
export const IconContainer = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0px 10px;
  gap: 4px;
  height: 40px;
  background: ${ifProp(
    'isTranslucent',
    p => rgba(color('surfaceBackdrop')(p), 0.34),
    color('surfaceBackgroundSecondary'),
  )};
  border-radius: 12px;
  border-color: transparent;
  border-width: 0;
`;

export const DesktopWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 8px;

  @media (min-width: 1024px) {
    margin-top: -40px;
    gap: 20px;
  }
`;

export const SwitchWrapper = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;

  ${ifProp(
    'isDisabled',
    css`
      opacity: 0.6;
    `,
  )}
`;
