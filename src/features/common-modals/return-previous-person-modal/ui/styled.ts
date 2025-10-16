import styled from 'styled-components';
import { HeadlineText, SmallText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0 10px;
  gap: 24px;
  width: 100%;
`;

export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const PriceWrapper = styled.div`
  border-bottom: 1px solid ${color('surfaceBorder')};
  border-top: 1px solid ${color('surfaceBorder')};

  padding: 12px 0;
  display: flex;
  flex-direction: row;
  gap: 4px;
  align-items: center;
  width: 100%;
`;
export const TitleText = styled(HeadlineText)`
  font-size: 18px;
`;

export const AdText = styled(SmallText)`
  color: ${color('textBrand')};
`;

export const ButtonsWrapper = styled.div`
  gap: 8px;
  display: flex;
  flex-direction: column;
  width: 100%;
  align-items: center;
`;

export const ButtonsRow = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
`;
