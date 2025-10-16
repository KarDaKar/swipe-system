import styled, { css } from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';
import { MainText, SectionText, SmallText, TinyText } from '@/shared/ui';
import { PHOTO_HEIGHT } from './constants';
import { ifProp } from 'styled-tools';
import { rgba } from 'polished';

const desktopPlaceWidth = '500px';
export const Photo = styled(Image)`
  position: relative;
  width: 100%;
  min-width: calc(100vw - 32px);
  height: ${ifProp('isShort', 135, PHOTO_HEIGHT)}px;
  object-fit: cover;
  border-radius: 16px 16px;
  background-color: ${color('surfaceBrand')};

  @media (min-width: 1024px) {
    height: 300px;
    min-width: auto;
  }
`;

export const PlaceInformation = styled.div`
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0.03%, #000 99.12%);
  position: absolute;
  bottom: 4px;
  gap: 8px;
  border-radius: 16px;
  height: ${ifProp('isShort', 100, 115)}px;

  width: calc(100vw - 32px);
  justify-content: flex-end;

  @media (min-width: 1024px) {
    width: 100%;
    height: 100px;
  }
`;

export const Information = styled.div`
  display: flex;
  flex-direction: column;
  position: absolute;
  bottom: 0;
  gap: 8px;
  border-radius: 16px;
  height: ${ifProp('isShort', 100, 120)}px;
  width: calc(100vw - 64px);
  justify-content: flex-end;
  padding: 0 16px 16px;

  @media (min-width: 1024px) {
    width: ${desktopPlaceWidth};
    height: 384px;
  }
`;

export const PlaceCredentials = styled.div`
  display: flex;
  flex-direction: column;
  align-self: flex-start;
  justify-self: flex-end;
  bottom: 4px;
  gap: 4px;
`;

export const NameText = styled(SectionText)`
  color: ${color('textButton')};
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 8px 0 0;
  gap: 24px;
  border-radius: 0 0 16px 16px;

  @media (min-width: 1024px) {
    justify-content: space-between;
    align-items: center;
  }
`;

export const PlaceSpecificsWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
`;
export const AddressWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-self: flex-start;
  gap: 8px;
  align-items: center;
  background: rgba(255, 255, 255, 0.15);
  padding: 4px 8px;
  border-radius: 8px;
`;

export const InviteText = styled(SmallText)`
  color: ${color('textButton')};
  text-align: center;
`;

export const FavoriteButton = styled.div`
  position: absolute;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${p => rgba(color('surfaceStatic')(p), 0.55)};
  border-radius: 0 16px 0 12px;
  top: 0px;
  right: 0px;
`;

export const FavoriteToggle = styled.div`
  transition: all 250ms ease-in-out;
  height: 20px;

  &:active {
    scale: 0.92;
  }
`;

export const PlaceDescription = styled.div`
  @media (min-width: 1024px) {
    align-self: flex-start;
  }
`;

export const CheckinWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;
export const InviteButton = styled.div`
  background: ${color('surfaceBackgroundSecondary')};
  padding: 10px 24px;
  border-radius: 12px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 8px;
  align-items: center;
  color: ${color('textMain')};
  position: relative;
  font-size: 14px;
  line-height: 16px;
  color: ${color('textMain')};
`;

export const CheckinButton = styled(InviteButton)`
  padding: 8px 10px;
  position: relative;
`;

export const AvatarsWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`;
export const Avatar = styled(Image)`
  width: 40px;
  height: 40px;
  border-radius: 100px;
  object-fit: cover;
  border: 1px solid ${color('surfaceBackground')};
  background-color: ${color('surfaceBrand')};
  transition: all 250ms ease;

  &:active {
    transform: scale(0.97);
  }
`;

export const AvatarsCount = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  object-fit: cover;
  border: 1px solid ${color('surfaceLight')};
  color: ${color('textSecondary')};
  font-size: 12px;
  background-color: ${color('surfaceBackground')};
  transition: all 250ms ease;

  &:active {
    transform: scale(0.97);
  }
`;
export const PeopleText = styled(SmallText)`
  color: ${color('textBrand')};
  font-family: Gilroy-Semibold, sans-serif;
`;

export const ButtonsWrapper = styled.div<{ $layout?: boolean }>`
  display: flex;
  flex-direction: row;
  gap: 8px;
  justify-content: space-between;
  ${ifProp(
    '$layout',
    css`
      @media (min-width: 1024px) {
        width: 100%;
      }
    `,
  )}
`;

export const ToggleDescriptionText = styled(MainText)`
  color: ${color('textBrand')};
`;

export const AddressText = styled(TinyText)`
  color: ${color('textButton')};
`;
export const DesktopButtonsWrapper = styled.div`
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 12px;

  @media (min-width: 1024px) {
    width: 100%;
    justify-content: space-between;
  }
`;

export const ActionDiscountMarker = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  overflow: visible;
  background: ${color('surfaceSuccess')};
  color: white;
  border-radius: 50%;
  min-width: 8px;
  height: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ActionDiscountBadge = styled.div`
  background: ${color('surfaceSuccess')};
  padding: 2px 8px;
  color: white;
  font-size: 10px;
  line-height: 12px;
  font-family: Gilroy-Bold, sans-serif;
  border-radius: 10px;
`;

export const DiscountWrapper = styled.div`
  display: flex;
  width: 100%;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;
