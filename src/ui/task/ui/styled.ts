import styled from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';
import { ifProp, prop } from 'styled-tools';
import { SmallText, TinyText } from '@/shared/ui';

export const TaskContainer = styled.div`
  display: flex;
  flex-direction: column;
  transition: all 0.1s ease-in-out;

  &:active {
    scale: 0.97;
  }
`;
export const Container = styled.div<{ isActive: boolean }>`
  min-height: 32px;
  position: relative;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  padding: 8px 12px;
  border-radius: 12px;
  background-color: ${color('surfaceLight')};
  transition: all 0.1s ease-in-out;
  z-index: 1;
`;

export const RewardWrapper = styled.div`
  border-radius: 12px 0px 0px 12px;
  padding: 12px;
  //height: 64px;
  //width: 64px;
  height: calc(100% - 24px);
  position: absolute;
  margin-left: -12px;
  align-items: center;
  justify-content: center;
  display: flex;
  flex-direction: column;
`;

export const RewardImage = styled(Image)`
  max-width: 64px;
  object-fit: contain;
`;

export const RewardTextContainer = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

export const RewardText = styled(SmallText)`
  font-size: 13px;
  line-height: 13px;
  font-family: Gilroy-Regular, sans-serif;
  color: ${prop('color', color('surfaceBrand'))};
`;

export const ArrowContainer = styled.div`
  display: flex;
  border-radius: 12px;
  padding: 8px;
  background: ${color('surfaceBackgroundAuxiliary')};
  align-items: center;
`;
export const CheckmarkWrapper = styled.div`
  position: absolute;
  height: 24px;
  width: 24px;
  top: 0;
  right: 0;
  border-radius: 0px 12px 0px 10px;
`;

export const TaskWrapper = styled.div`
  gap: 10px;
  flex: 1;
  display: flex;
  flex-direction: column;
`;
export const TaskText = styled(SmallText)<{ isCompleted?: boolean }>`
  color: ${color('textMain')};
  font-family: Gilroy-Medium, sans-serif;
  line-height: 18px;
`;

export const ProgressBar = styled.div`
  position: absolute;
  bottom: 0;
  left: 1px;
  height: 8px;
  border-radius: 0 0px 12px 12px;
  background-color: ${color('surfaceBrandLight')};
  width: calc(100% - 1px);
  display: flex;
  align-items: center;
`;

export const FilledProgressBar = styled.div<{ progress: number }>`
  height: 8px;
  border-radius: ${props =>
    props.progress === 100 ? '0 0px 12px 12px' : '0 0 0px 12px'};
  background-color: ${color('surfaceBrand')};
  opacity: 0.7;
  display: flex;
  width: ${prop('progress')}%;
`;

export const ProgressWrapper = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
`;

export const PartnerLogo = styled(Image)`
  height: 32px;
  width: 32px;
  border-radius: 8px;
  object-fit: сover;
`;
