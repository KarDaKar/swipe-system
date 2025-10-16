import styled from 'styled-components';
import { HeadlineText, MainText, SmallText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import Image from 'next/image';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
`;
export const ButtonsWrapper = styled.div`
  flex-direction: row;
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 8px;
`;
export const Photo = styled(Image)`
  height: 44px;
  width: 44px;
  border-radius: 44px;
  object-fit: cover;
`;

export const PersonContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
`;
export const ClickableText = styled(MainText)`
  font-family: Gilroy-Bold, sans-serif;
`;

export const TitleText = styled(HeadlineText)`
  font-size: 18px;
  line-height: 22px;
`;

export const DescriptionText = styled(SmallText)`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const ContactWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  justify-content: center;
`;
