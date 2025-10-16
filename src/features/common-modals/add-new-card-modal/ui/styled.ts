import styled from 'styled-components';

export const Container = styled.div`
  width: calc(100vw - 32px);
  padding: 16px 0;
  height: calc(100svh - 200px);
  max-height: calc(100svh - 200px);

  @media (min-width: 1024px) {
    width: 100%;
    height: auto;
  }
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const InputsWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  max-width: 100%;
  gap: 8px;
`;
