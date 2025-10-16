import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { ifProp } from 'styled-tools';
import { SmallText } from '@/shared/ui';

export const Container = styled.div<{
  isActive?: boolean;
}>`
  background: ${color('surfaceLight')};
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: space-between;
  height: 50px;
  width: 120px;
  padding: 12px;
  margin-right: 8px;
  border-radius: 12px;
  border: 1px solid ${ifProp('isActive', color('surfaceBrand'), 'transparent')};
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const CardText = styled(SmallText)`
  color: ${color('textMain')};
`;
