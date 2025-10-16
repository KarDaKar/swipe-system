import styled, { css } from 'styled-components';
import { color } from '@/shared/lib/themes';

export const headlineTextStyle = css`
  font-family: Gilroy-Bold, sans-serif;
  font-size: 28px;
  line-height: 39px;
  text-align: center;
  color: ${color('textMain')};
  margin: 0;
`;

export const HeadlineText = styled.h1`
  ${headlineTextStyle};
`;
