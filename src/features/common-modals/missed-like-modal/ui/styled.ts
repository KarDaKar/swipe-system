import styled from 'styled-components';
import Image from 'next/image';
import { HeadlineText, SecondaryText, TinyText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';

export const ClickableText = styled(SecondaryText)`
  color: ${color('textBrand')};
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
  width: 100%;
`;

export const TitleText = styled(HeadlineText)`
  font-size: 18px;
`;

export const Avatar = styled(Image)`
  height: 94px;
  width: 94px;
  object-fit: cover;
  border-radius: 100px;
  background: ${color('surfaceBrand')};
  border: 4px solid ${color('surfaceBrand')};
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
`;
export const SwitchContainer = styled.div`
  background: ${color('surfaceLight')};
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding: 16px 8px;
  border-radius: 8px;
  align-items: center;
  width: 100%;
`;

export const SwitchLabel = styled(SecondaryText)`
  max-width: calc(100vw - 100px);
`;
