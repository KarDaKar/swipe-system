import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { SectionText } from '@/shared/ui';

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  height: fit-content();
  margin-bottom: 90px;

  @media (min-width: 1024px) {
    max-width: 600px;
  }
`;

export const CategoryProfiles = styled.div`
  display: flex;
  gap: 8px;
  flex-flow: row wrap;

  @media (min-width: 1024px) {
    justify-content: flex-start;
  }
`;

export const PublishBlock = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  padding-left: 16px;
`;

export const PublishButton = styled.div`
  background: ${color('surfaceBrand')};
  border-radius: 22px;
  height: 44px;
  width: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const PublishHeadline = styled(SectionText)`
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
