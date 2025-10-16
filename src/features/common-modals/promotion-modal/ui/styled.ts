import styled from 'styled-components';
import Image from 'next/image';
import { HeadlineText, MainText, TinyText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import { ifProp } from 'styled-tools';

export const Container = styled.div`
  position: relative;
  margin: -16px;
  border-radius: 16px;
  padding: 24px 16px 16px;
  overflow: hidden;
  gap: 24px;
  background: ${color('surfaceBrand')};
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const TitleText = styled(HeadlineText)`
  color: #fff;
  text-align: left;
  font-size: 24px;
  line-height: 28px;
  z-index: 30;
`;

export const BackgroundLogo = styled(Image)`
  position: absolute;
  object-fit: cover;
  width: 326px;
  height: 204px;
  right: 0;
  top: 0;
  pointer-events: none;
`;

export const StyledButtonText = styled(MainText)`
  font-size: 16px;
  color: ${color('textBrand')};
`;

export const PromotionalTerms = styled(TinyText)`
  color: #fff;
  font-size: 8px;
  line-height: 10px;
  text-align: center;
  opacity: 0.5;
`;

export const LinkText = styled(TinyText)`
  color: #fff;
  font-size: 8px;
  line-height: 10px;
  text-decoration: underline;
  text-decoration-color: #fff;
`;

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
  width: 100%;
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  width: 100%;
  flex: 1;
  align-self: flex-start;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;

export const DiscountText = styled(TinyText)`
  color: #fff;
  opacity: 0.5;
  text-decoration-line: line-through;
`;

export const ActivePrice = styled(MainText)`
  color: #fff;
`;

export const RadioContainer = styled.div<{ $isActive: boolean }>`
  width: 16px;
  height: 16px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${ifProp('$isActive', '#bda9f6', 'transparent')};
  border: 1px solid ${ifProp('isActive', 'transparent', '#FFF')};
  transition: all 250ms ease;
`;

export const RadioIcon = styled.div<{ $isActive: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 8px;
  background-color: ${ifProp('$isActive', '#FFF', 'transparent')};
  border: 1px solid ${ifProp('isActive', 'transparent', '#FFF')};

  transition: all 250ms ease;
`;
