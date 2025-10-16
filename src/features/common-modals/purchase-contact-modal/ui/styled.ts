import styled from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';
import { MainText, TinyText } from '@/shared/ui';
import { ifProp } from 'styled-tools';
import { rgba } from 'polished';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: ${color('surfaceLight')};
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-radius: 16px;

  @media (min-width: 1024px) {
    width: 350px;
  }
`;

export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const PriceWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 4px;
  align-items: center;
`;

export const SectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const SectionLabel = styled(MainText)`
  font-family: Gilroy-Bold, sans-serif;
  font-size: 14px;
`;

export const PersonWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 20px;
  z-index: 4;
  margin-top: -40px;
`;

export const BottomSheetHeader = styled(Image)`
  background-color: ${color('surfaceBrand')};
  border-radius: 16px 16px 0 0;
  height: 32px;
  z-index: 3;
  align-items: center;
  object-fit: cover;
  width: 100%;
`;

export const PersonAvatar = styled(Image)`
  width: 64px;
  height: 64px;
  border: 10px solid ${color('surfaceLight')};
  border-radius: 100px;
  background-color: ${color('surfaceBrand')};
  object-fit: cover;
`;

export const InformationWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: ${color('surfaceBackgroundSecondary')};
  border-radius: 14px;
  padding: 16px;
  margin: 0 16px;
`;

export const WishContainer = styled.div`
  display: flex;
  padding: 4px 8px;
  height: 20px;
  align-items: center;
  gap: 4px;
  border-radius: 12px;
  width: fit-content;
  background: ${ifProp(
    '$isMutual',
    color('surfaceBrand'),
    color('surfaceLight'),
  )};
  border: 1px solid
    ${ifProp('$isMutual', color('surfaceBrand'), color('surfaceBackground'))};
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 16px;
`;
export const Option = styled.div<{
  isActive: boolean;
}>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px 20px;
  gap: 4px;
  align-self: flex-start;
  background-color: ${ifProp('isActive', color('textStatic'), 'transparent')};
  color: ${ifProp('isActive', color('textButton'), color('textMain'))};
  border-radius: 30px;
  transition: all 250ms ease-in-out;
`;

export const ContactsWrapper = styled.div`
  flex-direction: row;
  display: flex;
  gap: 8px;
`;

export const ContactWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  height: 40px;
`;

export const PriceText = styled(MainText)`
  font-family: Gilroy-Semibol, sans-serif;
`;

export const BadgesWrapper = styled.div`
  display: flex;
  flex-flow: row wrap;
  width: 100%;
  overflow: hidden;
  gap: 6px;
`;

export const BestInfoContainer = styled.div`
  display: flex;
  flex-flow: row;
  align-items: center;
  gap: 6px;
`;
export const BestInfoWrapper = styled.div`
  display: flex;
  flex-direction: row;
  background-color: ${p => rgba(color('surfaceStatic')(p), 0.15)};
  align-items: center;
  border-radius: 16px;
  justify-content: center;
  padding: 4px 8px;
  gap: 4px;
  height: 20px;
`;

export const BestInfoLabel = styled(TinyText)`
  color: ${color('textMain')};
`;

export const LinkText = styled(MainText)`
  color: ${color('textBrand')};
`;

export const AdditionalInfoWrapper = styled.div`
  max-height: 350px;
  overflow: scroll;
  display: flex;
  flex-direction: column;
  gap: 12px;

  @media (max-height: 700px) {
    max-height: 280px;
  }
`;
