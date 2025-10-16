import styled, { css } from 'styled-components';
import { color } from '@/shared/lib/themes';

export const smallTextStyle = css`
  font-family: Gilroy-Regular, sans-serif;
  font-size: 14px;
  line-height: 16px;
  margin: 0;
  color: ${color('textSecondary')};

  @media (min-width: 1024px) {
    max-width: 450px;
  }
`;

export const SmallText = styled.span`
  ${smallTextStyle};
`;
