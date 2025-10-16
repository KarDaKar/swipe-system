import styled from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';
import { ifProp, prop } from 'styled-tools';
import { SmallText } from '@/shared/ui';

export const TaskContainer = styled.div`
  display: flex;
  flex-direction: column;
  transition: all 0.1s ease-in-out;

  &:active {
    scale: 0.97;
  }
`;
export const Container = styled.div<{ isActive: boolean }>`
  width: calc(100% - 18px);
  min-height: 32px;
  position: relative;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  padding: 8px;
  border-radius: 16px;
  border: 1px solid ${color('surfaceBackgroundSupporting')};
  background-color: ${color('surfaceLight')};
  transition: all 0.1s ease-in-out;
  z-index: 1;
`;

export const AmountContainer = styled.div`
  position: absolute;
  right: 0px;
  top: 0;
  padding: 4px 12px;
  color: white;
  background: ${color('surfaceSuccess')};
  border-radius: 0 16px 0 16px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const RewardWrapper = styled.div`
  border-radius: 16px 0 0 16px;
  padding: 8px 8px;
  margin: -8px 0 -8px -8px;
  height: 64px;
  width: 64px;
  align-items: center;
  justify-content: center;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  position: relative;
  text-align: center;
`;

export const RewardImage = styled(Image)`
  max-width: 64px;
  object-fit: contain;
`;

export const RewardText = styled(SmallText)`
  font-size: 13px;
  line-height: 13px;
  font-family: Gilroy-Medium, sans-serif;
  color: ${prop('color', color('surfaceBrand'))};
`;

export const ArrowContainer = styled.div`
  display: flex;
  border-radius: 12px;
  padding: 8px;
  align-self: flex-start;
  background: ${color('surfaceBackgroundAuxiliary')};
  align-items: center;
`;

export const TaskWrapper = styled.div`
  gap: 10px;
  flex: 1;
  display: flex;
  flex-direction: column;
`;
export const TaskText = styled(SmallText)<{ isCompleted?: boolean }>`
  color: ${color('textMain')};
  font-family: Gilroy-Semibold, sans-serif;
  line-height: 18px;
`;
