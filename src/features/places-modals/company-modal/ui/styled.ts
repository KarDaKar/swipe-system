import styled from 'styled-components';
import { MainText, SmallText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ButtonsContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: row;
  justify-content: space-between;
  gap: 8px;
`;

export const MethodsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Header = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: calc(100svh - 100px);
`;

export const SubscriptionAdBlock = styled.div`
  display: flex;
  border-top: 1px solid ${color('surfaceBorder')};
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid ${color('surfaceBorder')};
  padding: 10px 0;
`;

export const AdTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const AdButton = styled.div`
  background-color: ${color('surfaceBrand')};
  border-radius: 12px;
  padding: 8px 24px;
`;
export const SubscriptionHeadline = styled(MainText)`
  font-family: Gilroy-Bold;
  line-height: 17px;
  color: ${color('textBrand')};
`;
export const DescriptionText = styled(SmallText)`
  color: ${color('textSecondary')};
`;
