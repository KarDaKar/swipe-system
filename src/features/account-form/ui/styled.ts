import styled, { css } from 'styled-components';
import { ifProp } from 'styled-tools';
import { Form } from 'formik';
import { color } from '@/shared/lib/themes';
import { SmallText, TinyText } from '@/shared/ui';
import { rgba } from 'polished';
import Picker from 'react-mobile-picker';
import { mainTextStyle } from '@/shared/ui/main-text';
import { isFullscreen } from '@/ui/person-card/ui/styled';

export const Container = styled(Form)`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: ${isFullscreen ? '80px' : '80px'};

  @media (min-width: 1024px) {
    margin-top: -80px;
    max-width: 500px !important;
  }
`;

const InputStyles = css`
  display: flex;
  padding: 12px;
  border-radius: 12px;
  background: ${color('surfaceLight')};
  border: 1px solid rgba(37, 36, 53, 0.1);
  transition: all 0.25s ease;
  font-family: Gilroy-Medium, sans-serif;
  font-size: 16px;
  color: ${color('textMain')};

  &:hover {
    border: 1px solid ${color('surfaceBrand')};
  }

  &:active {
    border: 1px solid ${color('surfaceBrand')};
  }

  &:focus {
    box-shadow: 0 0 0 1px ${color('surfaceBrand')};
    outline: none;
  }

  &::placeholder {
    color: ${color('textMain')};
    opacity: 0.4;
  }
`;

export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0 0 20px;
`;

export const InputSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: calc(100vw - 32px);
  margin: 20px 0 120px;
  padding: 0 8px;

  @media (min-width: 1024px) {
    width: auto;
  }
`;
export const Input = styled.input`
  display: flex;
  padding: 16px;
  border-radius: 16px;
  border: 1px solid transparent;
  color: ${color('textMain')};
  background: ${color('surfaceBackgroundSecondary')};
  transition: all 0.25s ease;
  font-family: Gilroy-Light, sans-serif;
  font-size: 16px;

  ${ifProp(
    'hasPrefix',
    css`
      padding-left: 120px;
      width: 100%;
    `,
  )};

  &:active {
    border: 1px solid ${color('surfaceBrand')};
  }

  &:focus {
    box-shadow: 0 0 0 1px ${color('surfaceBrand')};
    outline: none;
  }

  &::placeholder {
    color: ${color('textSecondary')};
  }
`;

export const ShortInput = styled(Input)`
  width: 100%;
`;

export const TextArea = styled.textarea<{ $error?: boolean }>`
  ${InputStyles};

  background: ${color('surfaceBackgroundSecondary')};

  font-family: Gilroy-Medium, sans-serif;
  font-size: 16px !important;
  min-height: 40px;
  align-items: flex-start;
  justify-content: flex-start;
  resize: none;
  border: ${props =>
    props.$error ? '1px solid #E33223' : '1px solid rgba(37, 36, 53, 0.10)'};
`;

export const ErrorText = styled(TinyText)`
  padding-left: 16px;
  color: ${color('textError')};
`;

export const BirthdayWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

export const InputContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  row-gap: 8px;
  flex-wrap: wrap;
`;

export const RadioContainer = styled.div`
  display: flex;
  justify-content: space-around;
  gap: 8px;
  width: 100%;
`;

export const RadioWrapper = styled.label<{ $isChosen?: boolean }>`
  display: flex;
  padding: 10px 15px;
  background: ${color('surfaceBackgroundSecondary')};
  color: ${color('textMain')};
  border-radius: 12px;
  white-space: nowrap;
  border: 0;

  transition: all 250ms ease;

  &:active {
    scale: 0.97;
  }
`;

export const SubmitButton = styled.button<{
  $wrapped?: boolean;
  $white?: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 12px;
  width: ${props => (props.$wrapped ? 'calc(100% - 30px)' : '100%')};
  padding: 14px;
  color: white;
  border: transparent;
  font-size: 16px;
  font-weight: 700;
  transition: all 0.25s ease;
  background: ${ifProp(
    '$white',
    'linear-gradient(202deg, #8B95ED 22.98%, #A7ACF2 58.77%, #B4B3F3 91.71%)',
    'linear-gradient(178deg, #8356d8 0%, #6c4fe1 100%)',
  )};

  &:hover {
    cursor: pointer;
  }

  &:active {
    transform: scale(0.95);
  }

  &:disabled {
    background: rgba(37, 36, 53, 0.3);
    cursor: not-allowed;

    &:active {
      transform: scale(1);
    }
  }

  @media (min-width: 1100px) {
    max-width: 240px;
    height: 50px;
  }
`;

export const InputLabel = styled(SmallText)`
  font-weight: 400;
  padding-left: 16px;
  color: ${color('textMain')};
  font-family: Gilroy-Light, sans-serif;
`;

export const ButtonWrapper = styled.div`
  position: fixed;
  bottom: 24px;
  width: calc(100vw - 32px);
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (min-width: 1024px) {
    max-width: 500px !important;
  }
`;

export const UpperPart = styled.div`
  background: ${color('surfaceLight')};
  border-radius: 0 0 20px 20px;
  padding: 16px;
  position: sticky;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  width: calc(100vw - 16px);
  z-index: 10;

  @media (min-width: 1024px) {
    max-width: 500px !important;
  }
`;

export const Header = styled.div<{ $childrenCount: number }>`
  display: flex;
  width: calc(100vw - 32px);
  gap: 20px;
  align-items: center;
  align-self: flex-start;
  padding: 0 16px 16px;
  height: 44px;
  justify-content: ${({ $childrenCount }) =>
    $childrenCount === 1 ? 'flex-start' : 'space-between'};

  @media (min-width: 1024px) {
    width: 100%;
  }
`;

export const LogoWrapper = styled.div`
  position: absolute;
  left: 0;
  display: flex;
  align-self: center;
  width: 100%;
  justify-content: center;
  justify-self: center;
  pointer-events: none;

  @media (min-width: 1024px) {
    display: none;
  }
`;

export const IconWrapper = styled.div`
  display: flex;
  width: 64px;
  height: 64px;
  border-radius: 64px;
  justify-content: center;
  align-items: center;
  background: ${p => rgba(color('surfaceBrand')(p), 0.2)};
`;

export const PickerContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
  margin-top: 48px;
  padding: 0 8px;
  width: calc(100vw - 32px);
  justify-content: center;

  @media (min-width: 1024px) {
    width: auto;
  }
`;

export const PickerHeadline = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  justify-content: center;
`;

export const StyledPicker = styled(Picker)`
  z-index: 1;
  width: 100%;

  & > div > div {
    width: calc(100vw - 32px) !important;
    background: none !important;

    @media (min-width: 1024px) {
      width: 500px !important;
    }
  }
`;

export const PrefixedInputContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
`;

export const Prefix = styled.span`
  ${mainTextStyle};

  left: 16px;
  pointer-events: none;
  position: absolute;
  font-family: Gilroy-Light, sans-serif;
  font-size: 14px;
`;

export const StepContainer = styled.div`
  margin-top: 4px;
  width: calc(100vw - 16px);
  padding: 0 16px;
  background: ${color('surfaceLight')};
  min-height: calc(100svh - 180px);
  border-radius: 20px;

  @media (min-width: 1024px) {
    width: 500px;
    height: 65vh;
    overflow: auto;
  }
`;

export const CheckboxContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const CheckboxSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
`;
