import Image from 'next/image';
import { Form } from 'formik';
import styled, { css } from 'styled-components';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';
import { SmallText } from '@/shared/ui';
import { mainTextStyle } from '@/shared/ui/main-text';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  margin-bottom: 20px;
  gap: 8px;

  @media (min-width: 1024px) {
    max-width: 1250px;
  }
`;

export const FormContainer = styled(Form)`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 16px;
  width: 100%;
`;

export const LabelText = styled.label<{ $hide?: boolean }>`
  font-family: Gilroy-Medium, sans-serif;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%;
  visibility: ${ifProp('$hide', 'hidden', 'visible')};
  background: ${color('textMain')};
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

export const InputRow = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
  justify-content: space-between;

  @media (min-width: 1024px) {
    width: auto;
    justify-content: flex-start;
  }
`;

export const FieldHeadline = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
`;
export const RatingHint = styled(SmallText)`
  max-width: 200px;
  text-align: end;
`;
export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

`;
const InputStyles = css`
  display: flex;
  padding: 12px;
  border-radius: 16px;
  background: ${color('surfaceLight')};
  border: 1px solid rgba(37, 36, 53, 0.1);
  transition: all 0.25s ease;
  font-family: Gilroy-Medium, sans-serif;
  font-size: 16px;
  color: ${color('textMain')};

  &:hover {
    border: 1px solid #755ae2;
  }

  &:active {
    border: 1px solid #755ae2;
  }

  &:focus {
    box-shadow: 0 0 0 1px #755ae2;
    outline: none;
  }

  &::placeholder {
    color: ${color('textSecondary')};
    font-family: Gilroy-Light, sans-serif;
  }

`;

export const PrefixedInputContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
`;

export const Prefix = styled.span`
  left: 10px;
  pointer-events: none;
  position: absolute;

  ${mainTextStyle};
`;

export const Input = styled.input<{ $inputWidth?: string; $error?: boolean }>`
  ${InputStyles};

  border: ${props =>
    props.$error ? '1px solid #E33223' : '1px solid rgba(37, 36, 53, 0.10)'};

  ${ifProp(
    'hasPrefix',
    css`
      padding-left: 126px;
    `,
  )};

  ${ifProp(
    'hasIcon',
    css`
      padding-left: 36px;
    `,
  )};

  @media (max-width: 500px) {
    width: ${props => props.$inputWidth || 'auto'};
  }
`;

export const TextArea = styled.textarea<{ $error?: boolean }>`
  ${InputStyles};

  font-family: Gilroy-Medium, sans-serif;
  font-size: 14px;
  min-height: 40px;
  align-items: flex-start;
  justify-content: flex-start;
  resize: none;
  border: ${props =>
    props.$error ? '1px solid #E33223' : '1px solid rgba(37, 36, 53, 0.10)'};
`;

export const RadioButton = styled.label<{ $isChosen?: boolean }>`
  display: flex;
  padding: 10px 15px;
  background: ${color('surfaceLight')};
  color: ${color('textMain')};
  border-radius: 12px;
  white-space: nowrap;
  border: ${ifProp(
    '$isChosen',
    '1px solid #755ae2',
    '1px solid rgba(37, 36, 53, 0.10)',
  )};

  transition: all 250ms ease;

  &:active {
    scale: 0.97;
  }
`;

export const FullRadioButton = styled(RadioButton)`
  width: 100%;
  max-width: 240px;

  @media (min-width: 1024px) {
    display: flex;
    padding: 16px 65px 16px 64px;
    justify-content: center;
    align-items: center;
  }
`;

export const ConfirmButton = styled.button`
  align-self: center;
  display: flex;
  align-items: center;
  gap: 15px;
  justify-content: center;
  padding: 12px;
  width: 100%;
  color: ${color('textButton')};
  border-radius: 16px;
  border-width: 1px;
  border-color: ${color('surfaceBrand')};
  background: ${ifProp(
    '$isDisabled',
    color('surfaceDisabled'),
    color('surfaceBrand'),
  )};

  @media (min-width: 1024px) {
    width: 300px;

    &:hover {
      cursor: pointer;
    }
  }
`;

export const FakeInput = styled.div`
  display: flex;
  align-items: center;
  flex-flow: row wrap;
  padding: 12px;
  border-radius: 10px;
  background-color: ${color('surfaceLight')};
  gap: 4px;
  color: ${color('textMain')};
  white-space: nowrap;
  overflow: hidden;
`;

export const ButtonWrapper = styled.div`
  position: fixed;
  z-index: 3;
  pointer-events: all;
  bottom: 20px;
  width: calc(100vw - 32px);
`;
export const Error = styled.div`
  border-radius: 12px;
  display: flex;
  padding: 16px;
  gap: 8px;
  align-items: center;
  border: 1px solid rgba(227, 50, 35, 0.3);
  background: ${color('surfaceLight')};
  transition: all 250ms ease;

  @media (min-width: 1024px) {
    height: 20px;
  }
`;
export const ErrorWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
export const ErrorLabel = styled.label`
  color: ${color('textMain')};
  font-family: Gilroy-Bold, sans-serif;
  font-size: 14px;
  font-style: normal;
`;
export const ErrorText = styled.p`
  font-family: Gilroy-Medium, sans-serif;
  font-size: 12px;
  font-style: normal;
  transition: all 250ms ease;
  color: ${color('textSecondary')};
  margin: 0;
`;

export const DangerText = styled(SmallText)`
  color: ${color('textError')};
  opacity: 0.7;
`;
export const ErrorIcon = styled(Image)`
  width: 28px;
  height: 28px;
  position: relative;
`;
