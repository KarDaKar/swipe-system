import styled from 'styled-components';
import { Form } from 'formik';
import { color } from '@/shared/lib/themes';
import { rgba } from 'polished';
import { ifProp } from 'styled-tools';

export const PhotoForm = styled(Form)`
  display: flex;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
  opacity: ${ifProp('isDisabled', 0.2, 1)};
`;
export const Zone = styled.label`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 12px;
  background: ${color('surfaceBackgroundSecondary')};
  cursor: pointer;
  width: calc(30vw - 8px);
  height: 38vw;

  @media (min-width: 1024px) {
    width: 165px;
    height: 220px;
    position: relative;
  }
`;

export const PhotoZone = styled.img`
  width: 100%;
  height: 38vw;
  flex-shrink: 0;
  border-radius: 12px;
  object-fit: cover;

  @media (min-width: 1024px) {
    width: 100%;
    height: 100%;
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
