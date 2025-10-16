import styled, { css } from 'styled-components';
import Image from 'next/image';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';

export const BackgroundWrapper = styled.div<{
  $layer?: boolean;
  $isCardSkeleton: boolean;
}>`
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: ${ifProp('$layer', '80', '100')};
  ${ifProp(
    '$isCardSkeleton',
    css`
      width: 91vw;
      height: 60svh;
      border-radius: 20px;
    `,
    css`
      height: 100svh;
      width: 100vw;
      background-color: ${color('surfaceBrand')};

      position: absolute;
      top: 0;
      left: 0;
    `,
  )};
`;

export const LogoImage = styled(Image)`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 150;
  width: 100%;
  height: 100%;
  object-fit: cover;
  background-color: #6a26d9;
`;
