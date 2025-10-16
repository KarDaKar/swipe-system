import styled, { css } from 'styled-components';
import { color } from '@/shared/lib/themes';

export const mainTextStyle = css`
  font-family: Gilroy-Medium;
  font-size: 16px;
  line-height: 22px;
  color: ${color('textMain')};
  margin: 0;
`;

export const MainText = styled.p`
  ${mainTextStyle};
`;
