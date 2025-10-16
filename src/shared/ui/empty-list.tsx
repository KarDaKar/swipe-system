import { FC } from 'react';
import styled from 'styled-components';
import { HeadlineText } from '@/shared/ui/headline-text';
import { color } from '@/shared/lib/themes';

interface EmptyListProps {
  label: string;
}

export const EmptyList: FC<EmptyListProps> = ({ label }) => {
  return (
    <Wrapper>
      <BrandText>{label}</BrandText>
    </Wrapper>
  );
};

export const Wrapper = styled.div`
  height: 50svh;
  display: flex;
  align-items: center;
  align-self: center;
  justify-self: center;
  justify-content: center;
`;

export const BrandText = styled(HeadlineText)`
  font-size: 18px;
  line-height: 22px;
  color: ${color('textBrand')};
`;
