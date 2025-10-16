import { FC, PropsWithChildren } from 'react';
import styled, { useTheme } from 'styled-components';
import { orbit } from 'ldrs';

interface LoaderProps extends PropsWithChildren {
  size: number;
  color?: string;
}

export const Loader: FC<LoaderProps> = ({ size = 40, color }) => {
  const { colors } = useTheme();
  if (typeof window !== 'undefined') {
    orbit.register();
  }

  return (
    <LoaderWrapper>
      <l-orbit size={size} speed="1.5" color={color ?? colors.surfaceBrand} />
    </LoaderWrapper>
  );
};

const LoaderWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 82%;

  @media (min-width: 1024px) {
    width: 80vw;
  }
`;
