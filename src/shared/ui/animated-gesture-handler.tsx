import React, {
  FC,
  Children,
  useCallback,
  useEffect,
  useRef,
  PropsWithChildren,
} from 'react';
import { useDispatch } from 'react-redux';
import { useSpring, animated, to as springTo } from '@react-spring/web';
import styled, { useTheme } from 'styled-components';
import { useGesture } from '@use-gesture/react';
import { showModal } from '@/entities/modal';
import { commonModals } from '@/features/common-modals';
import { SwipeEffect } from '@/shared/ui/swipe-effect';

const preventTouchMove = () => {
  if (typeof window === 'undefined' || !window.Telegram) return;
  window.Telegram.WebApp.disableVerticalSwipes();
};

interface AnimatedGestureHandlerProps extends PropsWithChildren {
  onSwipeEnd?: (key: string) => void;
  onSwipeLeft?: (id) => void;
  onSwipeRight?: (id) => void;
  isRelative?: boolean;
  isLikeDisabled?: boolean;
  swipeType: null | 'left' | 'right';
  swipeTrigger: number | null;
}

const SWIPE_THRESHOLD = 120;

export const AnimatedGestureHandler: FC<AnimatedGestureHandlerProps> = ({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeEnd,
  swipeType,
  swipeTrigger,
  isRelative = false,
  isLikeDisabled = false,
}) => {
  const { colors } = useTheme();

  const dispatch = useDispatch();

  const [topStyles, topApi] = useSpring(() => ({ x: 0 }));

  // --- Текущий список карточек (без локального stack/useState)
  const items = Children.toArray(children) as React.ReactElement[];

  const keyOf = (el: React.ReactElement) =>
    String((el as any).props?.person?.userId ?? 0);

  // --- topKeyRef читаем из items, без локального стейта
  const currentTopKey = items.length ? keyOf(items[items.length - 1]) : null;
  const topKeyRef = useRef<string | null>(currentTopKey);
  useEffect(() => {
    // если top поменялся (родитель удалил верхнюю карточку),
    // сбрасываем пружины ДЛЯ НОВОЙ top, не трогая DOM прошлого top
    if (topKeyRef.current !== currentTopKey) {
      topApi.start({ x: 0, immediate: true });
      // tiltApi.start({ tilt: 0, immediate: true });
      topKeyRef.current = currentTopKey;
    }
  }, [currentTopKey, topApi]);

  // --- handleAnimationComplete: не сбрасываем springs, чтобы не мигать
  const handleAnimationComplete = useCallback(
    (key: string) => {
      onSwipeEnd?.(key); // parent удалит этот key; наш эффект выше мягко подготовит новую top

      if (!onSwipeEnd) {
        topApi.start({ x: 0, config: { tension: 300, friction: 30 } });
      }
    },
    [onSwipeEnd],
  );

  // --- Эффект для внешнего триггера
  useEffect(() => {
    if (!swipeType || !swipeTrigger) return;
    const topKey = topKeyRef.current;
    if (!topKey) return;

    const width = typeof window !== 'undefined' ? window.innerWidth : 800;

    // --- блокируем анимацию вправо при isLikeDisabled
    if (swipeType === 'right' && isLikeDisabled) return;

    const targetX = (swipeType === 'right' ? 1 : -1) * (width + 100);

    topApi.start({
      x: targetX,
      config: { tension: 300, friction: 30 },
      onRest: () => handleAnimationComplete(topKey),
    });
  }, [swipeType, swipeTrigger, isLikeDisabled]);

  const bind = useGesture({
    onDrag: ({ down, movement: [mx] }) => {
      const topKey = topKeyRef.current;

      if (!topKey) return;

      preventTouchMove();

      topApi.start({ x: down ? mx : 0, immediate: down });
    },

    onDragEnd: ({ movement: [mx] }) => {
      const topKey = topKeyRef.current;
      if (!topKey) return;

      const width = typeof window !== 'undefined' ? window.innerWidth : 800;
      const swipedRight = mx > SWIPE_THRESHOLD;
      const swipedLeft = mx < -SWIPE_THRESHOLD;

      // --- свайп вправо запрещён, если isLikeDisabled === true
      if (swipedRight && !isLikeDisabled) {
        onSwipeRight?.(topKey);

        topApi.start({
          x: width + 200,
          config: { tension: 300, friction: 30 },
          onRest: () => handleAnimationComplete(topKey),
        });
        return;
      }

      if (swipedRight && isLikeDisabled) {
        if (typeof window === 'undefined') {
          return;
        }

        dispatch(
          showModal({
            component: commonModals.likesLimited,
            props: {
              expiresAt: window.localStorage.getItem('timeTillNextLike'),
            },
            options: {},
          }),
        );
      }
      if (swipedLeft) {
        onSwipeLeft?.(topKey);
        topApi.start({
          x: -width - 200,
          config: { tension: 300, friction: 30 },
          onRest: () => handleAnimationComplete(topKey),
        });

        return;
      }

      // --- если свайп невалидный или лайк заблокирован → откат
      topApi.start({ x: 0, config: { tension: 300, friction: 30 } });
    },
  });

  const renderButtonEffect = useCallback(() => {
    const likeOpacity = swipeType === 'right' ? 1 : 0;
    const dislikeOpacity = swipeType === 'left' ? 1 : 0;
    if (!swipeType || !swipeTrigger) return;

    return (
      <SwipeEffect
        likeOpacity={likeOpacity}
        dislikeOpacity={dislikeOpacity}
        isRelative={isRelative}
        color={colors.surfaceStatic}
      />
    );
  }, [topStyles.x, isRelative]);

  const renderEffect = useCallback(() => {
    const likeOpacity = topStyles.x.to((v: number) => (v > 5 ? v / 75 : 0));
    const dislikeOpacity = topStyles.x.to((v: number) =>
      v < -5 ? Math.abs(v) / 75 : 0,
    );

    return (
      <SwipeEffect
        likeOpacity={likeOpacity}
        dislikeOpacity={dislikeOpacity}
        isRelative={isRelative}
        color={colors.surfaceStatic}
      />
    );
  }, [topStyles.x, isRelative]);

  return (
    <Container>
      {items.map((el, i) => {
        const k = keyOf(el);
        const isTop = i === items.length - 1;

        return (
          <animated.div
            key={k}
            {...(isTop ? bind() : {})}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              zIndex: 10,
              touchAction: isTop ? 'none' : undefined,
              pointerEvents: isTop ? 'auto' : 'none',
              willChange: 'transform',

              transform: isTop
                ? springTo(
                    [topStyles.x],
                    (x: number) => `translate3d(${x}px, 0, 0) rotate(${0}deg)`,
                  )
                : 'translateY(0)',
            }}>
            {el}
            {isTop && renderEffect()}
            {isTop && renderButtonEffect()}
          </animated.div>
        );
      })}
    </Container>
  );
};

const Container = styled.div`
  overflow: hidden;
  width: calc(100vw - 8px);
  height: calc(100vh - 120px);
  position: absolute;
  top: 0;

  @media (min-width: 1024px) {
    width: 100%;
  }
`;
