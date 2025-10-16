import styled from 'styled-components';
import { SmallText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';

export const Wrapper = styled.div<{ isIOS: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 16px;
  ${({ isIOS }) =>
    isIOS
      ? 'height: 500px;' // на iOS фиксированная высота
      : 'max-height: 500px;'} // на Android максимум

  @media(min-width: 1024px) {
     ${({ isIOS }) =>
      isIOS
        ? 'height: 600px;' // на iOS фиксированная высота
        : 'max-height: 600px;'} // на Android максимум
      width: 600px;
  }
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
`;

export const ClickableText = styled(SmallText)`
  color: ${color('textBrand')};
`;

export const DescriptionText = styled(SmallText)`
  color: ${color('textSecondary')};
  line-height: 20px;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
