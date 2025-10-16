import styled from 'styled-components';
import { SectionText } from '@/shared/ui';
import InfiniteScroll from 'react-infinite-scroll-component';

export const TitleText = styled(SectionText)`
  text-align: center;
`;

export const SectionsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 12px;
`;
export const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: calc(100svh - 220px);
  overflow-y: scroll;
  gap: 12px;
  margin-bottom: -16px;
  padding-bottom: 16px;
`;
export const Wrapper = styled(InfiniteScroll)`
  display: flex;
  flex-flow: row wrap;
  gap: 8px;

  @media (min-width: 1024px) {
    align-items: center;
    //flex-direction: column;
  }
`;

export const Gap = styled.div`
  height: 8px;
`;
