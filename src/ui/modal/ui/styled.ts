import styled from 'styled-components';
import { ifProp } from 'styled-tools';
import { motion } from 'framer-motion';
import { color } from '@/shared/lib/themes';
import { SmallText } from '@/shared/ui';

export const Wrap = styled(motion.div)`
  background: rgba(37, 36, 53, 0.3);
  backdrop-filter: blur(2px);
  position: fixed;
  width: 100%;
  height: 100%;
  z-index: 13;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Content = styled(motion.div)<{
  $hasTabBar?: boolean;
  $big?: boolean;
  $report?: boolean;
  $rating?: boolean;
}>`
  border-radius: 24px 24px 0 0;
  background: ${color('surfaceLight')};
  position: absolute;
  bottom: 0;
  display: flex;
  width: calc(100% - 35px);
  padding: 20px 16px;
  flex-direction: column;
  justify-content: center;
  align-items: ${ifProp('$report', 'center', '')};
  gap: 6px;
  flex-shrink: 0;

  @media (min-width: 1024px) {
    border-radius: 16px;
    position: relative;
    max-width: 570px;
    align-items: ${ifProp('$rating', 'flex-start', 'center')};
  }
`;

export const CloseButton = styled.div`
  position: absolute;
  width: 32px;
  height: 32px;
  margin: 0;
  right: 0;
  top: -55px;
  border: none;
  cursor: pointer;
  border-radius: 10px;
  background: ${color('surfaceLight')};
  display: flex;
  padding: 4px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;

  &:hover {
    color: rgba(0, 0, 0, 1);
  }
`;

export const ReportHeader = styled.header`
  display: flex;
  gap: 20px;
  justify-content: center;
  color: ${color('textMain')};
  font-family: Gilroy-Bold, sans-serif;
  font-size: 20px;
  font-weight: 700;
`;
export const ReportTypography = styled(SmallText)``;

export const CancelButton = styled.button`
  width: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8356d8;
  border: 1px solid #8356d8;
  background: transparent;
  padding: 14px;
  border-radius: 8px;
  font-family: Gilroy-Semibold, sans-serif;
  font-size: 14px;
  font-weight: 600;
  margin: 0;

  max-width: 240px;
`;

export const ButtonsWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 8px;
`;
