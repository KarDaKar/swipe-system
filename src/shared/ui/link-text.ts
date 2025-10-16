import styled, { css } from 'styled-components';
import { color } from '@/shared/lib/themes';

export const linkTextStyle = css`
  font-family: Gilroy-Regular;
  font-size: 14px;
  color: ${color('textBrand')};
  margin: 0;
`;

export const LinkText = styled.p`
  ${linkTextStyle};
`;
