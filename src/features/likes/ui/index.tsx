import styled from 'styled-components';

export const Likes = () => {
  return <Wrapper></Wrapper>;
};

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  @media (min-width: 1024px) {
    gap: 16px;
  }
`;
