import styled, { css } from 'styled-components';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: fit-content();
  margin-bottom: 70px;
  @media (min-width: 1024px) {
    align-items: flex-start;
  }
`;

export const Wrapper = styled.div`
  width: 100%;
  @media (min-width: 1024px) {
    display: flex;
    flex-direction: column;
    gap: 40px;
  }
`;

export const StatusWrapper = styled.div<{ $isBanned: boolean }>`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  max-width: calc(100vw - 30px);
  position: fixed;
  bottom: 60px;
  height: 50px;
  background: ${ifProp(
    '$isBanned',
    color('surfaceError'),
    color('surfaceBrand'),
  )};
  border-radius: 20px 20px 0 0;
  padding: 10px 16px;
  color: ${color('textButton')};
  font-size: 20px;
  font-family: Gilroy-Semibold, sans-serif;
  z-index: 10;

  @media (min-width: 1024px) {
    width: 300px;
    border-radius: 20px;
  }
`;

export const InfoContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  @media (min-width: 1024px) {
    margin-top: 0;
    width: 100%;
    align-items: flex-start;
  }
`;

export const Typography = styled.p<{ $black?: boolean; $name?: boolean }>`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  color: ${color('textMain')};
  font-family: Gilroy-Medium, sans-serif;
  font-size: ${ifProp('$name', '20px', '16px')};
  font-style: normal;
  font-weight: 500;
  margin: 0;

  @media (min-width: 1024px) {
    font-size: ${ifProp('$name', '32px', '20px')};
  }
`;
export const TypographySmall = styled(Typography)<{ $red?: boolean }>`
  font-family: Gilroy-Regular, sans-serif;
  font-size: 14px;
  color: ${ifProp('$red', '#E33223', color('textSecondary'))};

  @media (max-width: 380px) {
    font-size: 13px;
  }
`;

export const ColoredTypography = styled.span<{ $verify?: boolean }>`
  ${Typography};

  font-size: 12px;
  position: relative;
  font-family: Gillroy-Regular, sans-serif;
  font-weight: 600;
  color: ${color('textBrand')};
`;

export const Divider = styled.div`
  border: 1px solid ${color('surfaceEdge')};
  opacity: 0.1;
  margin: 4px;
`;
export const ModalTitle = styled.h1`
  display: flex;
  justify-content: center;
  gap: 6px;
  color: ${color('textMain')};
  font-family: Gilroy-Medium, sans-serif;
  width: 100%;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  margin: 0;
  line-height: 140%;
`;

export const ColoredModalTitle = styled.span`
  color: ${color('textBrand')};
  font-family: Unbounded, sans-serif;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 140%;
`;

export const BenefitsWrapper = styled.div`
  gap: 4px;
`;
export const CheckContainer = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;
export const ModalDescriptionText = styled.p`
  color: ${color('textSecondary')};
  font-family: Gilroy-Regular, sans-serif;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 17px;
  margin: 0;
`;

export const ModalSmallText = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${color('textMain')};
`;
