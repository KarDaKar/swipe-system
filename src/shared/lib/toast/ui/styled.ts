import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { SecondaryText, SmallText } from '@/shared/ui';

const toastWidth = 'calc(100vw -32px)';
const textWidth = 'calc(100vw - 132px)';

export const Container = styled.div<{ isError: boolean }>`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: ${toastWidth}px;
  align-items: center;
  background-color: ${color('surfaceLight')};
  border-radius: 8px;
  padding: 8px;
  position: relative;
  margin-top: 88px;
`;

export const Plug = styled.div<{ backgroundColor: string }>`
  position: absolute;
  left: 0;
  border-top-left-radius: 8px;
  border-bottom-left-radius: 8px;
  background: ${({ backgroundColor }) => backgroundColor};
  height: 100%;
  width: 8px;
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  margin-left: 8px;
`;

export const IconWrapper = styled.div`
  padding: 8px 0 8px 8px;
  border-radius: 8px;
`;

export const TextWrapper = styled.div`
  max-width: ${textWidth}px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const TitleText = styled(SecondaryText)`
  color: ${color('textMain')};
  line-height: 15px;
  font-family: Gilroy-Bold;
`;

export const DescriptionText = styled(SmallText)`
  line-height: 16px;
  color: ${color('textMain')};
`;

export const CloseIconWrapper = styled.div`
  padding: 5px;
  margin: 8px;
  cursor: pointer;
`;
