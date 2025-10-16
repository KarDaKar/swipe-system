import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { ifProp } from 'styled-tools';
import { HeadlineText } from '@/shared/ui';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
`;

export const Section = styled.div`
  border-top: 1px solid ${color('surfaceBorder')};
  padding-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const LabelWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 5px;
  align-items: center;
`;

export const BalanceContainer = styled.div<{
  isActive?: boolean;
}>`
  display: flex;
  flex-direction: column;
  background: ${ifProp(
    'isActive',
    color('surfaceBackgroundSecondary'),
    'transparent',
  )};
  justify-content: space-between;
  align-self: flex-start;
  padding: 10px;
  margin-right: 8px;
  border-radius: 10px;
  border: 1px solid ${ifProp('isActive', color('surfaceBrand'), 'transparent')};
`;

export const DepositBalanceContainer = styled.div`
  display: flex;
  flex-direction: column;
  background: ${color('surfaceBackgroundSecondary')};
  padding: 10px;
  border-radius: 10px;
`;

export const BalanceText = styled(HeadlineText)`
  font-size: 18px;
  line-height: 22px;
`;
