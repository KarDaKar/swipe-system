import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { ifProp } from 'styled-tools';
import { SmallText } from '@/shared/ui';
import { rgba } from 'polished';

export const Section = styled.button<{
  isActive: boolean;
  isDisabled: boolean;
}>`
  display: flex;
  flex-direction: row;
  height: 40px;
  gap: 4px;
  margin-right: 4px;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  border-radius: 12px;
  border-width: 0px;
  border-color: transparent;
  box-shadow: none;
  background: ${ifProp(
    'isActive',
    color('surfaceBackgroundSecondary'),
    'transparent',
  )};
  opacity: ${ifProp('isDisabled', 0.6, 1)};
`;

export const SectionsWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  overflow-x: scroll;
  overflow-y: hidden;
  width: calc(100vw - 145px);
  margin: 0;
  z-index: 10;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (min-width: 1024px) {
    width: 600px;
  }
`;

export const CategoryText = styled(SmallText)<{ isActive: boolean }>`
  color: ${ifProp('isActive', color('textMain'), color('textMain'))};
  font-family: Gilroy-Medium, sans-serif;
`;

export const SubsectionsWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
`;

export const Subsection = styled.button<{ isActive: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  padding: 2px 8px;
  box-shadow: none;
  background-color: ${ifProp(
    'isActive',
    color('surfaceBrand'),
    color('surfaceLight'),
  )};
  border: 1px solid
    ${ifProp('isActive', color('surfaceBrand'), color('surfaceBorder'))};
`;

export const SubsectionText = styled(SmallText)<{ isActive?: boolean }>`
  color: ${ifProp('isActive', color('textButton'), color('textSecondary'))};
  white-space: nowrap;
`;

export const SeparatedPartWrapper = styled.div`
  display: flex;
  gap: 2px;
  flex-direction: row;
  align-items: center;
`;
