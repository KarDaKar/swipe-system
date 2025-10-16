import styled from 'styled-components';
import Image from 'next/image';
import { HeadlineText, MainText, SecondaryText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import { cardHeight } from '@/ui/person-card/ui/styled';
import { rgba } from 'polished';

export const Wrapper = styled.div`
  gap: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  position: relative;
`;

export const TitleText = styled(HeadlineText)`
  font-size: 28px;
  color: ${color('textButton')};
`;

export const Avatar = styled(Image)`
  display: flex;
  align-self: center;
  height: calc(100svh - 100px);
  width: 100vw;
  border-radius: 16px 16px 0 0;
  object-fit: cover;
  background: ${color('surfaceBrand')};

  @media (min-width: 1024px) {
    height: ${cardHeight()};
  }
`;

export const DescriptionText = styled(SecondaryText)`
  color: ${color('textButton')};
`;

export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: center;
  margin-bottom: 12px;
`;

export const MessageBlock = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${p => rgba(color('surfaceBackdrop')(p), 0.34)};
  border-radius: 16px;
  padding: 12px;
  width: calc(100vw - 48px);
  min-height: 138px;
  justify-content: space-between;
  gap: 8px;
  margin-top: 8px;
`;

export const PinnedText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
`;

export const TelegramWrapper = styled.a`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6px;
  background: ${color('surfaceStatic')};
  padding: 12px 24px;
  border-radius: 12px;
  text-decoration: none;
`;

export const LinkText = styled(MainText)`
  color: ${color('textBrand')};
`;

export const BasicCard = styled.div`
  padding: 16px 16px 24px;
  width: 100%;
  height: 100%;
  position: absolute;
  bottom: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 6px;
  z-index: 1;
  border-radius: 20px;
  background: linear-gradient(
    180deg,
    rgba(103, 76, 224, 0) 53.54%,
    rgba(103, 76, 224, 0.8) 99.12%
  );
`;

export const GenerateButton = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  border: none;
  background: ${p => rgba(color('surfaceBackdrop')(p), 0.34)};
  border-radius: 16px;
  padding: 5px 5px 5px 12px;
  font-size: 14px;
  font-family: Gilroy-Bold, sans-serif;
  color: #fff;
`;

export const GenerateWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const GenerationIconContainer = styled.button`
  all: unset;
  background: ${p => rgba(color('surfaceBackdrop')(p), 0.34)};
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
`;
