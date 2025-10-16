import Image from 'next/image';
import styled, { css } from 'styled-components';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';
import { MainText, SectionText, TinyText } from '@/shared/ui';

export const Container = styled.div`
  display: flex;
  position: fixed;
  bottom: 0;
  padding: -10px 20px 10px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  border-radius: 24px 24px 0 0;
  background: ${color('surfaceLight')};
  box-shadow: 0 0 10px 0 rgba(37, 36, 53, 0.05);
  height: 76px;
  width: 100%;
  transition: bottom 0.3s ease;
  z-index: 22;

  @media (max-width: 365px) {
    justify-content: space-around;
  }

  @media (min-width: 1024px) {
    width: 600px;
    left: 50%;
    transform: translateX(-50%);
    padding: 0;
  }
`;

export const IndicatorContainer = styled.div<{
  $isPrimary?: boolean;
  $isAvatar?: boolean;
}>`
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  justify-content: flex-end;
  font-family: Gillroy-Medium, sans-serif;
  position: relative;
  flex: 1;
  margin-bottom: 10px;

  transition: all 250ms ease;

  &:active {
    transform: scale(0.97);
  }

  ${ifProp(
    '$isPrimary',
    css`
      background: ${color('surfaceBrand')};
      box-shadow: 0 0 10px 1px ${color('surfaceBrand')};
      border-radius: 45px;
      padding: 7px;
      max-width: 40px;
    `,
  )};

  @media (min-width: 1024px) {
    ${ifProp(
      '$isPrimary',
      css`
        width: 64px;
      `,
    )};
  }
`;

export const Avatar = styled(Image)<{ $isActive: boolean }>`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;

  ${ifProp(
    '$isActive',
    css`
      border: 2px solid ${color('surfaceBrand')};
    `,
  )};

  @media (min-width: 1024px) {
    height: 28px;
    width: 28px;
  }
`;

export const TabBarText = styled(SectionText)`
  font-size: 10px;
  line-height: 10px;
  position: relative;
  color: ${ifProp('$isActive', color('textMain'), color('textSecondary'))};

  @media (min-width: 1024px) {
    display: flex;
    line-height: 20px;
    font-weight: 500;
    font-size: 14px;
  }
`;

export const MatchingText = styled(SectionText)`
  display: none;

  @media (min-width: 1024px) {
    display: flex;
    font-weight: 500;
    font-size: 14px;
  }
  color: ${color('textButton')};
`;

export const NameText = styled(MainText)`
  font-size: 10px;
  line-height: 10px;
  color: ${ifProp('$isActive', color('textMain'), color('textSecondary'))};

  @media (min-width: 1024px) {
    line-height: 17px;
    display: flex;
    font-size: 14px;
  }
`;

export const CounterWrapper = styled.div`
  z-index: 1;
  position: absolute;
  right: 20px;
  top: -5px;
  background: ${color('surfaceError')};
  padding: 0 4px;
  height: 15px;
  min-width: 15px;
  border-radius: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const WarningWrapper = styled.div`
  z-index: 1;
  position: absolute;
  right: 16px;
  top: 0;
  background: ${color('surfaceSuccess')};
  height: 8px;
  width: 8px;
  border-radius: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ModerationWrapper = styled.div`
  z-index: 1;
  position: absolute;
  right: 24px;
  top: -5px;
  background: ${color('surfaceError')};
  height: 16px;
  width: 16px;
  border-radius: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const CounterText = styled(TinyText)`
  font-size: 10px;
  line-height: 16px;

  color: ${color('textButton')};
`;
