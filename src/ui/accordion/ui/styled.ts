import styled from 'styled-components';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';
import { MainText } from '@/shared/ui';

export const Container = styled.div`
  background-color: ${color('surfaceLight')};
  border-bottom-color: ${color('surfaceBorder')};
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Wrapper = styled.div<{
  isOpened: boolean;
}>`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding: 12px 16px;

  transition: all 150ms ease;

  align-items: center;
  background: ${ifProp(
    'isOpened',
    color('surfaceBrand'),
    color('surfaceLight'),
  )};
  border-radius: ${ifProp('isOpened', '16px 16px 0 0', '16px')};
`;

export const TitleText = styled(MainText)`
  color: ${ifProp('isOpened', color('textButton'), color('textBrand'))};
  font-family: Gilroy-Semibold;
  flex: 1;
  padding-right: 15px;
  display: flex;
  transition: color 150ms ease;
`;

export const AccordionContent = styled.div`
  padding: 12px 16px;
`;

export const PointContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
`;

export const ArrowWrapper = styled.div<{ isOpen: boolean }>`
  transform: ${ifProp('isOpen', 'rotate(180deg)')};
`;
