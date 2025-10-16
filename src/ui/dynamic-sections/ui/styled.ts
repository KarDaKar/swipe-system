import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { ifProp } from 'styled-tools';
import { MainText, TinyText } from '@/shared/ui';

export const Section = styled.div<{
  $isActive: boolean;
  $isDisabled: boolean;
}>`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
  justify-content: center;
  background-color: ${ifProp(
    '$isActive',
    color('surfaceBackgroundSecondary'),
    'transparent',
  )};
  padding: 6px 14px;
  border-radius: 12px;
  border-width: 1px;
  opacity: ${ifProp('$isDisabled', 0.6, 1)};
  transition: all 250ms ease-in-out;

  &:hover {
    cursor: pointer;
    transform: scale(0.95);
  }
`;

export const SectionsWrapper = styled.div`
  display: flex;
  overflow-x: auto;
  overflow-y: hidden;
  gap: 6px;
  width: 90vw;
  margin: 0;
  z-index: 10;

  min-height: 40px;

  @media (min-width: 1024px) {
    max-width: 500px;
  }
`;

export const CategoryText = styled(MainText)<{ isActive: boolean }>`
  color: ${ifProp('isActive', color('textMain'), color('textSecondary'))};
  white-space: nowrap;
`;

export const CounterWrapper = styled.div`
  background: ${color('surfaceBrand')};
  padding: 0 4px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 30px;
  min-width: 16px;
`;

export const CounterText = styled(TinyText)`
  font-size: 10px;
  line-height: 10px;
  color: ${color('textButton')};
`;
