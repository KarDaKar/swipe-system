import styled from 'styled-components';
import { ifProp } from 'styled-tools';
import { motion } from 'framer-motion';
import { color } from '@/shared/lib/themes';

export const Wrap = styled(motion.div)`
  background: rgba(37, 36, 53, 0.6);
  backdrop-filter: blur(2px);
  position: fixed;
  width: 100%;
  height: 100%;
  z-index: 40;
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
  background: ${color('surfaceBackground')};
  bottom: 0;
  display: flex;
  width: calc(100% - 80px);
  padding: 16px;
  flex-direction: column;
  justify-content: center;
  align-items: ${ifProp('$report', 'center', '')};
  gap: 6px;
  flex-shrink: 0;

  border-radius: 16px;
  position: relative;
  align-items: ${ifProp('$rating', 'flex-start', 'center')};

  @media (min-width: 1024px) {
    max-width: 500px;
    width: auto;
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  width: 36px;
  height: 36px;
  margin: 0;
  right: 0;
  top: -55px;
  border: none;
  cursor: pointer;
  border-radius: 10px;
  background: ${color('surfaceBackground')};

  display: flex;
  padding: 4px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`;
