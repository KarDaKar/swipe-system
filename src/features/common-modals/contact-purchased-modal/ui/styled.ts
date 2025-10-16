import styled from 'styled-components';
import { HeadlineText, MainText, SecondaryText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import Image from 'next/image';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-height: calc(100svh - 100px);
  overflow: scroll;
`;

export const TitleText = styled(HeadlineText)`
  font-size: 18px;
`;
export const Avatar = styled(Image)`
  display: flex;
  align-self: center;
  height: 120px;
  width: 120px;
  border-radius: 100px;
  object-fit: cover;
  background: ${color('surfaceBrand')};
`;

export const UserNameText = styled(SecondaryText)`
  color: ${color('textBrand')};
`;

export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
`;
export const ContactWrapper = styled.a`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6px;
  justify-content: center;
  padding: 8px 16px;
  text-decoration: none;
  align-self: center;
  background: ${color('surfaceLight')};

  border-radius: 8px;
`;

export const DescriptionText = styled(SecondaryText)`
  display: flex;
  flex-direction: row;
  gap: 4px;
  align-items: center;
  text-align: center;
  flex-flow: row wrap;
`;
export const LinkText = styled(MainText)`
  color: ${color('textBrand')};
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 8px;
`;
