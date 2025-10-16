import styled, { css } from 'styled-components';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';

export const Container = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  min-height: 40px;
  max-height: 40px;
  margin: 0 -0px 0 0;
  overflow-x: scroll;
  overflow-y: hidden;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Wrapper = styled.div<{
  $isActive: boolean;
  $isFirst: boolean;
  $isLast: boolean;
}>`
  display: flex;
  flex-direction: row;
  padding: 6px 12px;
  margin-left: ${ifProp('$isFirst', '0px', 0)};
  margin-right: ${ifProp('$isLast', '16px', 0)};
  justify-content: center;
  height: 25px;
  align-items: center;
  gap: 8px;
  border-radius: 12px;

  background: ${ifProp(
    '$isActive',
    color('surfaceBackgroundSecondary'),
    color('surfaceBackground'),
  )};
`;
