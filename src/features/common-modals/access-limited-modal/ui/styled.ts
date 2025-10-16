import styled from 'styled-components';
import { SecondaryText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 48px;
  max-width: 100%;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 8px;
`;
export const ButtonWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 24px 0;
`;
export const LinkText = styled(SecondaryText)`
  color: ${color('textBrand')};
  text-decoration: underline;
  text-align: center;
  text-decoration-color: ${color('textBrand')};
`;
