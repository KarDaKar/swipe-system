import React, { FC } from 'react';
import { animated } from '@react-spring/web';
import styled, { css } from 'styled-components';
import { cardHeight } from '@/ui/person-card/ui/styled';
import { DislikeIcon, LikeEffectIcon } from '@/shared/ui/static/icons';

interface SwipeEffectProps {
  likeOpacity: any;
  dislikeOpacity: any;
  isRelative?: boolean;
  color: string;
}

export const SwipeEffect: FC<SwipeEffectProps> = ({
  likeOpacity,
  dislikeOpacity,
  isRelative,
  color,
}) => {
  const isMobileTelegram =
    typeof window !== 'undefined' &&
    window.Telegram?.WebApp.initData &&
    ['ios', 'android'].includes(window.Telegram?.WebApp.platform);

  const top = isMobileTelegram ? '-80px' : '4px';

  return (
    <>
      <animated.div
        style={{
          top,
          left: 4,
          position: isRelative ? 'relative' : 'absolute',
          pointerEvents: 'none',
          overflow: 'clip',
          opacity: likeOpacity,
          zIndex: 40,
        }}>
        <LikeWrapper>
          <LikeEffectIcon color={color} />
        </LikeWrapper>
      </animated.div>

      <animated.div
        style={{
          top,
          left: 4,
          position: 'absolute',
          pointerEvents: 'none',
          opacity: dislikeOpacity,
          zIndex: 40,
        }}>
        <DislikeWrapper>
          <DislikeIcon />
        </DislikeWrapper>
      </animated.div>
    </>
  );
};
const effectStyles = css`
  display: flex;
  overflow: hidden;
  pointer-events: none;
  height: ${cardHeight()};
  top: 0;
  left: 0;
  width: calc(100vw - 16px);
  justify-content: center;
  align-items: center;
  border-radius: 16px;

  @media(min-width: 600px) {
    bottom: 0;
  }

  @media (min-width: 1024px) {
    max-width: 600px;
  }
`;
const LikeWrapper = styled.div`
  ${effectStyles};

  background: linear-gradient(
    180deg,
    rgba(20, 219, 20, 0) 53.54%,
    rgba(20, 219, 20, 0.4) 99.12%
  );
`;

const DislikeWrapper = styled.div`
  ${effectStyles};

  background: linear-gradient(
    180deg,
    rgba(141, 141, 145, 0) 53.54%,
    rgba(141, 141, 145, 0.8) 99.12%
  );
`;
