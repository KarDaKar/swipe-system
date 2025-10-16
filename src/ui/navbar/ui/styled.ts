import styled from 'styled-components';
import { ifProp, prop } from 'styled-tools';
import { motion } from 'framer-motion';
import { rgba } from 'polished';
import Link from 'next/link';
import { color } from '@/shared/lib/themes';
import { SmallText } from '@/shared/ui';
import Image from 'next/image';

export const Wrapper = styled.nav<{ $isFullNavbar: boolean }>`
  display: flex;
  justify-content: ${ifProp('$isFullNavbar', 'space-between', 'center')};
  align-items: center;
  background: ${ifProp('$isTransparent', 'transparent', 'inherit')};
  padding: 0px 16px 0;
  margin-bottom: 2px;
  height: 60px;
  z-index: 30;
  width: 100%;
  position: sticky;
  left: 0;
  top: 0px;

  @media (min-width: 1024px) {
    position: fixed;
    z-index: 20;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 600px;
    padding: 0;
    margin-left: 0;
  }
`;

export const BalanceContainer = styled.div`
  display: flex;
  padding: 4px 12px;
  height: 32px;
  justify-content: center;
  align-items: center;
  gap: 6px;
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
export const BalanceText = styled(SmallText)`
  color: ${color('textMain')};
`;
export const IconsWrapper = styled.div`
  display: flex;
  gap: 8px;
`;
export const IconContainer = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 12px;
  background: transparent;
  border-color: transparent;
  border-width: 0;
  background: ${prop('color')};
  position: relative;
  transition: all 250ms ease;

  &:hover {
    cursor: pointer;
  }

  &:active {
    transform: scale(0.97);
  }
`;

export const Indicator = styled.div`
  background: ${color('surfaceBrand')};
  position: absolute;
  top: 6px;
  right: 6px;
  width: 12px;
  height: 12px;
  border-radius: 10px;
  z-index: 2;
`;
export const BurgerContainer = styled(motion.div)`
  opacity: 0;
  position: fixed;
  width: 300px;
  height: 100vh;
  padding: 16px;
  top: 0;
  left: 0;
  z-index: 21;
  background: ${color('surfaceLight')};
  display: flex;
  flex-direction: column;

  @media (min-width: 1024px) {
    width: 300px;
  }
`;

export const BurgerContent = styled(motion.div)`
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  padding-top: 0px;
  gap: 8px;
  font-size: 20px;
  color: white;
`;

export const BurgerHeader = styled.div`
  display: flex;
  justify-content: center;
  width: 90%;
`;

export const CloseButton = styled.button`
  background: transparent;
  border: none;
  position: absolute;
  padding: 0;
  top: 96px;
  right: 16px;

  z-index: 10;
`;

export const SocialBlock = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 10px;
`;

export const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  width: 40px;
  border-radius: 12px;
  background: ${color('surfaceBackgroundSecondary')};
  color: ${color('textMain')};
  font-family: Gilroy-Regular, sans-serif;
  font-size: 15px;
`;
export const SettingWrapper = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  width: 100%;
`;
export const SettingsLabel = styled.button`
  color: ${color('textMain')};
  font-family: Gilroy-Semibold, sans-serif;
  font-size: 16px;
  background: transparent;
  border: none;
  padding: 0;
`;

export const DrawerBottomWrapper = styled.div`
  padding: 10px;
  margin-top: 12px;
`;
export const ChangeThemeWrapper = styled.div`
  display: flex;
  flex-direction: row;
  background: ${color('surfaceBackgroundSecondary')};
  border-radius: 40px;
  padding: 4px;
  align-items: center;
  justify-content: space-between;
`;

export const ThemeWrapper = styled.div<{
  $isActive: boolean;
}>`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  flex: 1;
  height: 30px;
  justify-content: center;
  background: ${ifProp('$isActive', color('surfaceLight'), 'transparent')};
  padding: 4px 12px;
  border-radius: 32px;
`;

export const Avatar = styled(Image)`
  width: 64px;
  height: 64px;
  border-radius: 64px;
  object-fit: cover;
`;

export const AvatarContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const PersonTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;
