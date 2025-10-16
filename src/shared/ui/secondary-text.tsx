import styled, { css } from 'styled-components';
import { color } from '@/shared/lib/themes';

export const secondaryTextStyle = css`
  font-family: Gilroy-Regular, sans-serif;
  font-size: 16px;
  line-height: 18px;
  color: ${color('textMain')};
  margin: 0;
`;

export const SecondaryText = styled.p`
  ${secondaryTextStyle};
`;
