import styled from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';
import { MainText, SmallText } from '@/shared/ui';
import { prop } from 'styled-tools';

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 16px;
  min-height: 90vh;
  width: calc(100vw - 32px);

  @media (min-width: 1024px) {
    max-width: 1000px;
    width: 100%;
  }
`;

export const BalanceContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  border-radius: 16px;
  padding: 8px 16px;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: calc(100vw - 50px);
  align-self: center;
  background: ${color('surfaceLight')};

  @media (min-width: 1024px) {
    max-width: 500px;
    align-self: flex-start;
  }
`;

export const SmallBoldText = styled(SmallText)`
  font-family: Gilroy-Semibold, sans-serif;
  color: ${color('textMain')};
`;
export const BalanceWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;
export const ButtonWrapper = styled.div`
  display: flex;
  flex-flow: column;
  background: ${color('surfaceBackground')};
  gap: 8px;
  height: 83svh;
  overflow: auto;
  margin: 0 -16px 0 0;

  @media (min-width: 1024px) {
    height: 900px;
    margin: 0;
  }
`;

export const ServicesWrapper = styled.div`
  display: flex;
  flex-direction: column;

  overflow: auto;
  overflow-x: hidden;
  width: calc(100vw - 32px);
  gap: 8px;
  margin: -16px -8px 50px 0;
  padding: 16px 8px 0 0;
  @media (min-width: 1024px) {
    max-width: initial;
    width: 100%;
    flex-flow: row wrap;
    gap: 24px;
  }
`;

export const ButtonIcon = styled(Image)`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  right: 0;
  transition: all 250ms ease;
`;
export const BalanceButton = styled.button`
  display: flex;
  padding: 8px 12px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 12px;
  color: ${color('textButton')};
  box-shadow: 0 0 10px 0 rgba(37, 36, 53, 0.1);
  border: transparent;
  background: ${color('surfaceBrand')};
  font-size: 12px;
  font-weight: 700;
  transition: all 0.25s ease;

  &:hover {
    cursor: pointer;

    ${ButtonIcon} {
      transform: translateX(10px);
    }
  }

  &:active {
    transform: scale(0.9);
  }
`;

export const ColoredTypo = styled(MainText)`
  font-family: Unbounded, sans-serif;
  font-style: normal;
  font-weight: 700;
`;

export const InputLabel = styled.label`
  padding: 0;
  color: ${color('textMain')};
  opacity: 0.4;
`;

export const ArrowContainer = styled.div`
  display: flex;
  align-items: center;
`;
export const RewardText = styled(SmallText)`
  font-size: 13px;
  line-height: 13px;
  font-family: Gilroy-Regular, sans-serif;
  color: ${prop('color', color('surfaceBrand'))};
`;

export const SegmentControlContainer = styled.div`
  width: calc(100vw - 32px);

  @media(min-width: 1024px) {
    width: 100%;
  }
`