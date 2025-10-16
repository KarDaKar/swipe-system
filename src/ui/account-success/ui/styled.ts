import styled, { css } from 'styled-components';
import Image from 'next/image';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';
import { SectionText, SmallText } from '@/shared/ui';

export const Container = styled.section<{
  $big?: boolean;
  $isFullScreen?: boolean;
}>`
  display: flex;
  margin: ${ifProp('$big', '10px auto 70px auto', 'auto')};
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 16px;

  ${ifProp(
    '$isFullScreen',
    css`
      height: calc(100svh - 220px);
      justify-content: space-between;
    `,
  )};

  &:last-child {
    gap: 24px;
  }
`;

export const DescriptionText = styled(SmallText)`
  text-align: center;
`;
const TextStyles = css`
  color: #fff;
  text-align: center;
  line-height: 160%;
`;
export const HeaderText = styled(SectionText)`
  ${TextStyles};
  color: ${color('textMain')};
  text-align: left;

  font-size: 20px;
  line-height: 30px;
  font-style: normal;
  font-weight: 700;
`;

export const DefaultText = styled.p`
  display: flex;
  align-items: center;
  gap: 4px;
  color: ${color('textMain')};
  text-align: center;
  font-family: Gilroy, sans-serif;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%;
  margin: 0;
`;

export const ButtonIcon = styled(Image)`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  right: 0;
  transition: all 250ms ease;
`;

export const ButtonWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex: 1;
  width: 100%;
  align-items: flex-end;
`;

export const BacktrackTypo = styled.p`
  text-align: center;
  font-family: Gilroy-Bold, sans-serif;
  font-size: 16px;
  color: ${color('textBrand')};
  margin: 0;
`;

export const MiraPicture = styled(Image)`
  object-fit: contain;
  width: 100%;
  height: calc(100svh - 450px);
`;
