import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { SmallText } from '@/shared/ui';

export const Container = styled.div`
  background: ${color('surfaceLight')};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 52px;
  width: 122px;
  padding: 12px;
  margin-right: 8px;
  border-radius: 12px;
  border-width: 1px;
  border-color: transparent;
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const AddText = styled(SmallText)`
  color: ${color('textBrand')};
`;
