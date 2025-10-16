import styled from 'styled-components';
import { SecondaryText, SectionText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import { prop } from 'styled-tools';

export const Container = styled.div<{ maxHeight?: string }>`
  display: flex;
  flex-direction: column;
  gap: 24px;
  justify-content: center;
  overflow: auto;
  padding: 0px;
  max-height: ${prop('maxHeight', '90svh')};
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ButtonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;
export const LinkText = styled(SecondaryText)`
  color: ${color('textBrand')};
  text-align: center;
  line-height: 20px;
  padding: 10px 16px;
`;

export const HeaderContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
  gap: 20px;
`;

export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  max-width: calc(100vw - 120px);
  gap: 8px;
`;

export const SectionHeadline = styled(SectionText)`
  font-size: 16px;
`;

export const ScrollableContent = styled.div.attrs({
  contentContainerStyle: { rowGap: 8 },
  showsVerticalScrollIndicator: false,
})`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 250px;
`;

export const InstructionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Instruction = styled.div`
  display: flex;
  flex-direction: row;
  gap: 16px;
  align-items: center;
`;

export const InstructionIcon = styled.div`
  display: flex;
  flex-direction: column;
  padding: 4px;
  border-radius: 100px;
  background: ${color('surfaceLight')};
`;

export const InstructionText = styled(SecondaryText)`
  color: ${color('textMain')};
`;
