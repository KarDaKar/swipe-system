import styled from 'styled-components';
import { HeadlineText, SmallText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import Image from 'next/image';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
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
  height: 150px;
  width: 150px;
  border-radius: 150px;
  object-fit: cover;
`;

export const ClickableText = styled(SmallText)`
  color: ${color('textBrand')};
`;

export const TitleText = styled(HeadlineText)`
  font-size: 18px;
  line-height: 22px;
`;

export const DescriptionText = styled(SmallText)`
  display: flex;
  gap: 4px;
  align-items: center;
`;

export const ContactWrapper = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
  justify-content: center;
`;
