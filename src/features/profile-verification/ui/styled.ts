import styled from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  height: 100%;
  overflow-y: auto;
  margin-bottom: 80px;

  @media (min-width: 1024px) {
    max-width: 598px;
    align-items: center;
  }
`;

export const HeaderText = styled.h1`
  color: ${color('textMain')};
  font-family: Gilroy-Semibold, sans-serif;
  font-size: 20px;
  font-style: normal;
  line-height: 140%; /* 39.2px */
  margin: 0;
`;

export const DescriptionText = styled.p`
  color: ${color('textMain')};
  font-family: Gilroy-Medium, sans-serif;
  font-size: 16px;
  font-style: normal;
  line-height: 20px;
  margin: 8px 0;
`;

export const ExampleImage = styled(Image)`
  width: 100%;
  height: 160px;
  border-radius: 8px;
  margin-bottom: 16px;
  max-width: 550px;
  @media (min-width: 1024px) {
    height: 250px;
  }
`;
export const Zone = styled.label`
  display: flex;
  justify-content: center;
  align-items: center;
  width: calc(100vw - 40px);
  height: 160px;
  border-radius: 8px;
  border: 1px dashed #a1a1a9;
  margin-bottom: 16px;
  max-width: 550px;
  @media (min-width: 1024px) {
    height: 250px;
  }
`;
export const PhotoZone = styled.img`
  width: 100%;
  height: 162px;
  border-radius: 8px;
`;
