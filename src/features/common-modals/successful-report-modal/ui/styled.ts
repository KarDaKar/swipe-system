import styled from 'styled-components';
import Image from 'next/image';
import { SecondaryText, SectionText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: center;
`;

export const DescriptionText = styled(SecondaryText)`
  display: flex;
  flex-direction: column;
  color: ${color('textSecondary')};
  text-align: center;
`;

export const MascotPicture = styled(Image)`
  display: flex;
  flex-direction: column;
  width: 100%;
  align-items: center;
  justify-content: center;
`;

export const TitleText = styled(SectionText)`
  text-align: center;
`;
