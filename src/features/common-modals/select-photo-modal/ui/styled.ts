import styled from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';
import { ifProp } from 'styled-tools';
import { SmallText } from '@/shared/ui';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
export const PhotosSection = styled.div`
  display: flex;
  flex-flow: row wrap;
  gap: 8px;
  justify-content: space-between;
`;

export const AddPhotoWrapper = styled.div`
  width: 26vw;
  height: 26vw;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${color('surfaceBrand')};
  border-radius: 8px;

  @media (min-width: 1024px) {
    width: 14vw;
    height: 14vw;
  }
`;

export const Photo = styled(Image)<{ $isSelected: boolean }>`
  width: 26vw;
  height: 26vw;
  border: 4px solid
    ${ifProp('$isSelected', color('surfaceBrand'), color('surfaceBackground'))};
  object-fit: cover;
  border-radius: 8px;
  @media (min-width: 1024px) {
    width: 14vw;
    height: 14vw;
  }
`;

export const RateWrapper = styled.div`
  padding: 3px 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 0 8px 0 8px;
  background: ${color('surfaceStatic')};
  position: absolute;
  top: 4px;
  right: 4px;
  z-index: 1;
`;

export const RateText = styled(SmallText)`
  color: ${color('textBrand')};
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  justify-content: space-between;
`;
