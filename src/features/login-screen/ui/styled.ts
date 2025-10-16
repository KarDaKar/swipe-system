import styled, { css } from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';

export const PageLayout = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const TextStyles = css`
  color: ${color('textMain')};
  text-align: center;
  line-height: 160%;
`;
export const HeaderText = styled.h1`
  ${TextStyles};

  font-family: Unbounded, sans-serif;
  font-size: 28px;
  line-height: 130%;
  font-style: normal;
  font-weight: 400;
  margin: 32px 0;
`;
export const HeaderLastWord = styled.span`
  ${TextStyles};
  font-weight: 700;
  background: -webkit-linear-gradient(
    107.98deg,
    #8356d8 52.18%,
    #6c4fe1 66.28%,
    #9f94e9 85.83%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;
export const DescriptionText = styled.p`
  ${TextStyles};
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  margin: 0;
`;

export const MediumText = styled.p`
  ${TextStyles};
  z-index: 1;
  font-size: 14px;
  text-wrap: nowrap;
  font-style: normal;
  font-weight: 500;
  display: flex;
  align-items: center;
`;

export const SmallText = styled.p`
  ${TextStyles};
  font-size: 12px;
`;

export const Container = styled.div`
  display: flex;
  margin: 35px 0;
  flex-direction: column;
  align-items: center;
`;

export const ButtonContainer = styled.div``;

export const LoginIcon = styled(Image)`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  right: 3px;
`;

export const SocialRow = styled.div`
  display: flex;
  gap: 12px;
`;
export const SocialIcon = styled.div`
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${color('surfaceBackgroundSecondary')};
  border-radius: 16px;
  transition: all 250ms ease;

  &:active {
    transform: scale(1.1);
  }
`;

export const SocialIconBlack = styled(SocialIcon)`
  border: 1px solid ${color('surfaceContrast')};
`;
