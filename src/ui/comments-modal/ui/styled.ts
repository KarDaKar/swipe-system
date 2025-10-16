import styled from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';
import { SectionText } from '@/shared/ui';
import InfiniteScroll from 'react-infinite-scroll-component';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  max-height: calc(100svh - 130px);
  width: 100vw;
  padding: 24px 0 16px;
  overflow: hidden;

  @media (min-width: 1024px) {
    width: 600px;
  }
`;

export const FeedMessageCardContainer = styled.div`
  height: 100%;
  width: calc(100vw - 32px);

  @media (min-width: 1024px) {
    width: 100%;
  }
`;

export const ScrollableContainer = styled.div`
  max-height: calc(100svh - 130px);
  overflow: scroll;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-bottom: 70px;
  -webkit-overflow-scrolling: touch;

  @media (min-width: 1024px) {
    width: 80%;
  }
`;

export const Badge = styled.div`
  padding: 4px 12px;
  font-size: 13px;
  background: ${color('surfaceBackgroundSecondary')};
  color: ${color('textMain')};
  border-radius: 100px;
  align-self: center;
`;

export const Comments = styled(InfiniteScroll)`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
`;

export const CommentContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: flex-end;
  gap: 8px;
`;

export const CommentBody = styled.div`
  border-radius: 16px 16px 16px 0px;
  background: ${color('surfaceLight')};
  padding: 10px 16px;
  max-width: calc(100vw - 120px);
`;
export const CommentHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
`;

export const Avatar = styled(Image)`
  width: 32px;
  height: 32px;
  object-fit: cover;
  border-radius: 32px;
  background: ${color('surfaceBackgroundSecondary')};
`;

export const InputSection = styled.div`
  border-top: 1px solid ${color('surfaceBackgroundSupporting')};
  background: ${color('surfaceBackgroundSecondary')};
  position: fixed;
  bottom: 0;
  width: 100%;
`;

export const InputSectionLayout = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 8px 16px 32px;
`;

export const FakeInput = styled.div`
  border-radius: 32px;
  background: ${color('surfaceLight')};
  border: none;
  padding: 8px 16px;
  font-size: 14px;
  color: ${color('textMain')};
  font-family: Gilroy-Light, sans-serif;
  width: calc(100vw - 132px);

  &:focus {
    box-shadow: 0 0 0 1px ${color('surfaceBrand')};
    outline: none;
  }
`;

export const Input = styled.input`
  border-radius: 32px;
  background: ${color('surfaceLight')};
  border: none;
  padding: 8px 16px;
  font-size: 16px;
  color: ${color('textMain')};
  font-family: Gilroy-Light, sans-serif;
  width: calc(100vw - 132px);

  &:focus {
    box-shadow: 0 0 0 1px ${color('surfaceBrand')};
    outline: none;
  }
`;

export const SendButton = styled.button`
  border: 1px solid ${color('surfaceBrand')};
  border-radius: 50px;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${color('surfaceBackgroundSecondary')};
  transition: all 250ms ease-in-out;
`;

export const VerificationNeeded = styled.div`
  border-radius: 16px 16px 0px 0px;
  background: ${color('surfaceBrand')};
  padding: 12px 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  position: fixed;
  bottom: 0;
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: white;
`;

export const VerificationText = styled(SectionText)`
  color: white;
`;

export const AuthorName = styled.div`
  font-family: Gilroy-Semibold, sans-serif;
  font-size: 16px;
  color: ${color('textBrand')};
`;

export const CommentText = styled.div`
  font-size: 16px;
  color: ${color('textMain')};
  margin-top: 4px;
`;

export const TimeText = styled.div`
  font-size: 12px;
  color: ${color('textSecondary')};
`;

export const ReactionWrapper = styled.div`
  display: flex;
  align-items: center;
  margin-top: 8px;
  font-size: 12px;
  color: ${color('textSecondary')};
  gap: 4px;
  cursor: pointer;
  user-select: none;
`;
