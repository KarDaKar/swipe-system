import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { ifProp } from 'styled-tools';

export const PageLayout = styled.div<{ $isBrand?: boolean }>`
  padding: 0 16px 3px;
  display: flex;
  flex-direction: column;
  align-items: center;

  background: ${ifProp(
    '$isBrand',
    color('surfaceBackground'),
    color('surfaceBackground'),
  )};
  min-height: 98svh;

  @media (min-width: 1024px) {
    position: relative;
    padding: 40px 40px;
    flex-direction: row-reverse;
    align-items: flex-start;
    justify-content: flex-end;

    &:last-child {
      margin-left: 150px;
      padding-left: 100px;
    }
  }

  @media (max-height: 650px) {
    min-height: 110svh;
  }
`;

export const DesktopWrapper = styled.div`
  width: 100%;

  @media (min-width: 1024px) {
    margin-top: 40px;
  }
`;
