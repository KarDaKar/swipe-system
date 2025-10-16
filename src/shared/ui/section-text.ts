import styled, { css } from 'styled-components';
import { color } from '@/shared/lib/themes';

export const sectionTextStyle = css`
  font-family: Gilroy-Bold;
  font-size: 20px;
  color: ${color('textMain')};
`;

export const SectionText = styled.h2`
  ${sectionTextStyle};
  margin: 0;
`;

export const SectionTextContainer = styled.div`
  @media(min-width: 1024px) {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
  }
`