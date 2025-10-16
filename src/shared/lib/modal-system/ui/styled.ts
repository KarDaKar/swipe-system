import styled from 'styled-components';
import { ifProp } from 'styled-tools';
import { motion } from 'framer-motion';
import { color } from '@/shared/lib/themes';

export const Wrap = styled(motion.div)`
  background: rgba(37, 36, 53, 0.6);
  backdrop-filter: blur(2px);
  position: fixed;
  height: 100%;
  width: 100vw;
  z-index: 35;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (min-width: 1024px) {
    width: 100%;
    align-items: end;
  }
`;

export const Content = styled(motion.div)<{
  $hasEmptyPaddings?: boolean;
}>`
  border-radius: 16px 16px 0 0;
  background: ${color('surfaceBackground')};
  position: absolute;
  bottom: 0;
  display: flex;
  min-width: calc(100% - 40px);
  max-width: 100vw;
  padding: ${ifProp('$hasEmptyPaddings', '0', '16px')};
  overflow: visible;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  flex-shrink: 0;

  @media (min-width: 1024px) {
    border-radius: 16px;
    position: relative;
    min-width: 100px;
    max-width: 600px;
    width: auto;
    align-items: center;
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  width: 40px;
  height: 40px;
  margin: 0;
  right: 0;
  top: -40px;
  z-index: 30;
  border: none;
  cursor: pointer;
  border-radius: 12px;
  background: ${color('surfaceBackground')};

  display: flex;
  padding: 4px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`;
