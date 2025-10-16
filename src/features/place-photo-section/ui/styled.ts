import styled from 'styled-components';
import { Form } from 'formik';
import { color } from '@/shared/lib/themes';
import { rgba } from 'polished';
import { ifProp } from 'styled-tools';
import { SmallText } from '@/shared/ui';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  background: ${color('surfaceLight')};
  border-radius: 16px;
  gap: 16px;
  padding: 16px;
  margin: 0 -16px 24px;

  @media (min-width: 1024px) {
    width: 600px;
  }
`;

export const TitleContainer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
`;

export const AdContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  gap: 12px;
`;

export const DescriptionText = styled(SmallText)`
  max-width: 200px;
`;
export const PhotoForm = styled(Form)`
  display: flex;
  justify-content: flex-start;
  gap: 8px;
  flex-wrap: wrap;
  opacity: ${ifProp('isDisabled', 0.2, 1)};

  @media (min-width: 1024px) {
    width: 600px;
  }
`;

export const CellContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc(30vw - 10px);
  max-width: 200px;
  border-radius: 12px;
  transition: transform 0.2s ease;
`;
export const Zone = styled.label`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 12px;
  background: ${color('surfaceBackgroundSecondary')};
  cursor: pointer;
  width: 100%;
  height: 30vw;

  @media (min-width: 1024px) {
    width: 180px;
    height: 180px;
  }
`;

export const PhotoZone = styled.img`
  width: 100%;
  height: 30vw;
  flex-shrink: 0;
  border-radius: 12px;
  object-fit: cover;

  @media (min-width: 1024px) {
    width: 181px;
    height: 166px;
  }
`;

export const RemoveButton = styled.div`
  position: absolute;
  display: flex;
  top: 4px;
  right: 4px;
  padding: 4px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  border-radius: 10px;
  background: ${p => rgba(color('surfaceBackdrop')(p), 0.34)};
  cursor: pointer;
  border: none;
  outline: none;
`;
