import React, { FC, ReactNode } from 'react';
import { useField } from 'formik';
import isEqual from 'lodash/isEqual';
import styled from 'styled-components';
import { ifProp } from 'styled-tools';
import { CallableChildren } from '@/shared/types/global';
import { color } from '@/shared/lib/themes';
import { SecondaryText } from '@/shared/ui';

interface RadioButtonProps {
  name: string;
  option: string | number | number[];
  label: string;
  hasMultipleValues?: boolean;
  children?: CallableChildren | ReactNode;
}

export const RadioButton: FC<RadioButtonProps> = ({
  hasMultipleValues,
  name,
  option,
  label,
  children,
}) => {
  const [field, _, helpers] = useField(name);

  const isChildrenCallable = typeof children === 'function';

  const isChosen = hasMultipleValues
    ? isEqual(field.value, option)
    : field.value === option;

  const handleClick = () => {
    if (typeof window !== 'undefined' && window.Telegram.WebApp) {
      window.Telegram.WebApp.HapticFeedback.selectionChanged();
    }

    helpers.setValue(option);
  };

  return (
    <Container onClick={handleClick}>
      <Wrapper isChosen={isChosen}>{isChosen ? <Circle /> : null}</Wrapper>
      {isChildrenCallable ? (
        (children as CallableChildren)()
      ) : (
        <SecondaryText>{label}</SecondaryText>
      )}
    </Container>
  );
};

export const Container = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: row;
  align-items: center;

  transition: all 250ms ease;

  &:active {
    transform: scale(0.99);
  }
`;

export const Wrapper = styled.div<{
  isChosen: boolean;
}>`
  width: 16px;
  height: 16px;
  border-radius: 50px;
  border: 1px solid
    ${ifProp('isChosen', color('surfaceBrand'), color('surfaceBorder'))};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Circle = styled.div`
  display: flex;
  background: ${color('surfaceBrand')};
  padding: 1px;
  width: 10px;
  height: 10px;
  border-radius: 50px;
`;
