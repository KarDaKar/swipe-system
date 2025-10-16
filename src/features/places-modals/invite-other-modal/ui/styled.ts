import styled from 'styled-components';
import { HeadlineText, SmallText } from '@/shared/ui';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 16px;
`;

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 24px;
`;
export const ModalText = styled(SmallText)`
  text-align: center;
`;

export const TitleText = styled(HeadlineText)`
  font-size: 18px;
  line-height: 22px;
`;
