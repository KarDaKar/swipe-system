import InfiniteScroll from 'react-infinite-scroll-component';
import styled from 'styled-components';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';
import { MainText } from '@/shared/ui';

export const Wrapper = styled.div`
  gap: 16px;
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const TitleWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  justify-content: space-between;
  align-items: center;
`;

export const IconWrapper = styled.div`
  border-color: ${color('surfaceBrand')};
  border-width: 1px;
  border-radius: 8px;
  padding: 6px;
`;
export const PlacesWrapper = styled(InfiniteScroll)`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: calc(100svh - 300px);
  padding-bottom: 100px;
`;

export const CategoriesWrapper = styled.div`
  background: ${color('surfaceSegmentBackground')};
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 4px;
  border-radius: 10px;
  gap: 8px;
`;

export const WishList = styled.div<{ isActive: boolean }>`
  padding: 4px 10px;
  border-radius: 6px;
  flex: 1;
  display: flex;
  justify-content: center;
  width: 100%;
  background-color: ${ifProp(
    'isActive',
    color('surfaceSegment'),
    'transparent',
  )};
`;

export const WishListText = styled(MainText)<{ isActive: boolean }>`
  color: ${ifProp('isActive', color('textMain'), color('textSecondary'))};
  white-space: nowrap;
`;
