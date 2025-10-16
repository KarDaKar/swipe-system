import styled, { css } from 'styled-components';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';
import { MainText, SmallText, TinyText } from '@/shared/ui';
import { rgba } from 'polished';
import Image from 'next/image';

export const Wrapper = styled.div<{
  hasSubscription: boolean;
  isAccentedMessage: boolean;
}>`
  position: relative;
  width: 100%;
  border-radius: 16px;
  z-index: 8;
  overflow: hidden;

  background-color: ${ifProp(
    'isAccentedMessage',
    color('surfaceBrand'),
    color('surfaceLight'),
  )};

  transition: all 250ms ease;

  @media (min-width: 1024px) {
    max-width: 500px;
  }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  padding: 12px 16px;
  gap: 8px;
`;

export const Avatar = styled(Image)`
  width: ${ifProp('$isSmall', '44px', '64px')};
  height: ${ifProp('$isSmall', '44px', '64px')};
  border-radius: 100px;
  object-fit: cover;
  border-color: ${color('surfaceBrand')};
  border-width: 1px;
  background-color: ${color('surfaceBrand')};
  transition: all 250ms ease;

  &:active {
    transform: scale(0.97);
  }
`;

export const MessageHeader = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  justify-content: space-between;
  align-items: center;
  max-width: 100%;
`;

export const AvatarContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  position: relative;
`;

export const OnlineIndicator = styled.div`
  position: absolute;
  bottom: 0px;
  left: ${ifProp('$hasOffset', 32, 44)}px;
  background: ${color('surfaceSuccess')};
  border: 1px solid ${color('surfaceBackground')};
  width: 12px;
  height: 12px;
  border-radius: 8px;
`;

export const NameContainer = styled.div<{ $isTop?: boolean }>`
  display: flex;
  align-items: flex-start;
`;

export const TextContainer = styled.div<{ $isTop?: boolean }>`
  max-width: calc(100vw - ${ifProp('$isTop', '140', '200')}px);

  ${ifProp(
    '$isTop',
    css`
      display: flex;
      flex-direction: column;
      gap: 6px;
    `,
  )}
`;

export const InfoContainer = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

export const InfoLabel = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 4px 8px;
  border-radius: 10px;
  background: ${color('surfaceBackgroundSecondary')};
`;
export const ContactButton = styled.a`
  background-color: ${ifProp(
    'isAccentedMessage',
    p => rgba(color('surfaceBackdrop')(p), 0.35),
    color('surfaceBackgroundSecondary'),
  )};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  text-decoration: none;
  z-index: 2;
`;

export const ContactsContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
`;

export const ReactionsContacts = styled(ContactsContainer)`
  position: absolute;
  right: 0;
`;

export const MessageText = styled(MainText)<{ isAccented: boolean }>`
  color: ${ifProp('isAccented', color('textButton'), color('textMain'))};
  line-height: 18px;
`;

export const Name = styled(MessageText)`
  white-space: nowrap;
  max-width: calc(100vw - ${ifProp('$isTop', '180', '244')}px);
  overflow: hidden;
  text-overflow: ellipsis;
  position: relative;
`;

export const AnimatedWrapper = styled.div`
  position: absolute;
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;

  ${ifProp(
    'isVisible',
    css`
      opacity: 1;
      transform: scale(1);
      pointer-events: auto;
    `,
    css`
      opacity: 0;
      transform: scale(0.9);
      pointer-events: none;
    `,
  )}
`;

export const ReactionsBar = styled.div`
  display: flex;
  flex-direction: row;
  gap: 4px;
  height: 100%;
  align-items: center;
  align-self: flex-end;
  transition: all 250ms ease;
`;

export const ReactionsPlug = styled(SmallText)`
  transition: all 0.25s ease;
  opacity: 1;
  transform: translateY(0);

  color: ${ifProp(
    'isAccentedMessage',
    color('textButton'),
    color('textSecondary'),
  )};

  ${({ isHidden }) =>
    isHidden &&
    css`
      opacity: 0;
      width: 0;
      height: 0;
      display: none;
      transform: translateY(-10px);
      pointer-events: none;
    `}
`;

export const BottomPart = styled.div`
  display: flex;
  justify-content: space-between;
  position: relative;
  height: 40px;
  align-items: center;
`;

export const ReactionButton = styled.div`
  border-radius: 40px;
  height: 20px;
  padding: 4px 8px;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  transition: all 250ms ease;

  background: ${ifProp(
    'isAccentedMessage',
    p => rgba(color('surfaceBackdrop')(p), 0.35),
    ifProp(
      'isActive',
      color('surfaceBrand'),
      color('surfaceBackgroundSecondary'),
    ),
  )};
  border: 1px solid
    ${ifProp(
      'isAccentedMessage',
      ifProp('isActive', color('surfaceStatic'), 'transparent'),
      'transparent',
    )};

  &:active {
    transform: scale(0.9);
  }
`;

export const ReactionText = styled(TinyText)`
  font-size: 10px;
  line-height: 100%;
  color: ${ifProp(
    'isAccentedMessage',
    color('textButton'),
    ifProp('isActive', color('textButton'), color('textSecondary')),
  )};
`;
export const LocationText = styled(TinyText)`
  color: ${ifProp('isAccented', color('textButton'), color('textSecondary'))};
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const GraphicsImage = styled(Image)`
  position: absolute;
  pointer-events: none;
  top: -16px;
  width: 100%;
  height: calc(100% - 16px);
  object-fit: contain;
`;

export const PlaceWrapper = styled.label`
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  top: 16px;
  right: 24px;
  border-radius: 50px;
  width: 32px;
  height: 32px;
`;
export const CommentsContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;
export const CommentsCounter = styled.div`
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: Gilroy-Bold, sans-serif;
  font-size: 10px;
  line-height: 10px;
  top: -4px;
  right: -4px;
  background: ${color('surfaceError')};
  color: white;
  min-width: 8px;
  height: 14px;
  padding: 0 4px;
  border-radius: 32px;
`;
