import styled, { css } from 'styled-components';
import { color } from '@/shared/lib/themes';

export const tinyTextStyle = css`
  font-family: Gilroy-Light, sans-serif;
  font-size: 12px;
  line-height: 14px;
  color: ${color('textSecondary')};
  margin: 0;
`;
export const TinyText = styled.p`
  ${tinyTextStyle};
`;
