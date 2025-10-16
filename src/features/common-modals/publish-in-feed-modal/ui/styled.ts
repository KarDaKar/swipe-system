import styled from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';
import { SmallText } from '@/shared/ui';

export const Wrapper = styled.div`
  gap: 14px;
  display: flex;
  flex-direction: column;
`;

export const HeaderContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
  gap: 16px;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: calc(100vw - 100px);
`;

export const DescriptionText = styled(SmallText)`
  color: ${color('textMain')};
`;

export const SwitchDescription = styled(SmallText)`
  color: ${color('textButton')};
  max-width: 240px;
`;
export const SwitchContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const SwitchWrapper = styled.div`
  width: 100%;
  border-radius: 16px;
  position: relative;
  background-color: ${color('surfaceBrand')};
  overflow: hidden;
`;

export const PremiumSwitchContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
`;

export const GraphicsImage = styled(Image)`
  position: absolute;
  width: 100%;
  height: 56px;
  object-fit: cover;
`;
export const OptionsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
