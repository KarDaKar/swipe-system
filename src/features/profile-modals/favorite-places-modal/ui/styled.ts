import styled from 'styled-components';
import { SectionText } from '@/shared/ui';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: calc(100svh * 0.65);
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const TitleText = styled(SectionText)`
  text-align: center;
`;
export const PlacesWrapper = styled.div.attrs({
  showsVerticalScrollIndicator: false,
})``;

export const Gap = styled.div`
  height: 16px;
`;
