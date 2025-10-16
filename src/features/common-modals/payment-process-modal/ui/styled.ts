import styled from 'styled-components';
import Image from 'next/image';
import { SecondaryText, SectionText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 10px;
  gap: 24px;
  align-items: center;
`;

export const TextWrapper = styled.div`
  gap: 16px;
`;
export const DescriptionText = styled(SecondaryText)`
  color: ${color('textSecondary')};
  text-align: center;
`;

export const MascotPicture = styled(Image)`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const TitleText = styled(SectionText)`
  text-align: center;
`;
