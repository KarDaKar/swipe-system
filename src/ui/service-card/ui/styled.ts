import styled, { css } from 'styled-components';
import { color } from '@/shared/lib/themes';
import { SecondaryText, SectionText } from '@/shared/ui';
import { ifProp } from 'styled-tools';

export const Container = styled.div`
  height: 110px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 16px;
  border-radius: 16px;
  background: ${color('surfaceLight')};

  ${ifProp(
    'isSecondary',
    css`
      width: calc(100vw - 100px);
      border-radius: 16px;
      height: 100px;

      border: 2px solid ${color('surfaceBrand')};
    `,
  )};

  transition: all 250ms ease;

  &:hover {
    cursor: pointer;
  }

  &:active {
    transform: scale(0.97);
  }

  @media (min-width: 1024px) {
    max-width: 450px;
  }
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: calc(100vw - 100px);
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
`;
export const Label = styled(SectionText)`
  color: ${color('textMain')};
  font-size: 16px;
  text-transform: uppercase;
`;

export const BadgeText = styled(SecondaryText)`
  color: ${color('textButton')};
  font-size: 14px;
  font-family: Gilroy-Medium;
`;
