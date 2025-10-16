import { FC, ReactNode } from 'react';
import { useField } from 'formik';
import styled, { useTheme } from 'styled-components';
import { ifProp } from 'styled-tools';
import { CallableChildren } from '@/shared/types/global';
import { color } from '@/shared/lib/themes';
import { SecondaryText } from '@/shared/ui';
import { CheckIcon } from '@/shared/ui/static/icons';

interface CheckBoxProps {
  isChosen: boolean;
  isDisabled?: boolean;
  label: string;
  onToggle: () => void;
}

export const CheckBox: FC<CheckBoxProps> = ({
  isChosen,
  isDisabled,
  label,
  onToggle,
  children,
}) => {
  const { colors } = useTheme();

  const isChildrenCallable = typeof children === 'function';

  return (
    <Container onClick={onToggle} disabled={isDisabled}>
      <Wrapper isChosen={isChosen} isDisabled={isDisabled}>
        {isChosen && <CheckIcon color={colors.surfaceLight} />}
      </Wrapper>
      {isChildrenCallable ? (
        (children as CallableChildren)()
      ) : (
        <SecondaryText>{label}</SecondaryText>
      )}
    </Container>
  );
};

interface CheckBoxFieldProps {
  name: string;
  label: string;
  option: string | number;
  isDisabled?: boolean;
  children: CallableChildren | ReactNode;
}

export const CheckBoxField: FC<CheckBoxFieldProps> = ({
  name,
  label,
  option,
  isDisabled,
  children,
}) => {
  const [field, _, helpers] = useField(name);
  const { colors } = useTheme();

  const isChildrenCallable = typeof children === 'function';
  const isChosen = field.value.includes(option);
  const currentOptions = field.value;

  const handleToggleCheckbox = async () => {
    if (isDisabled && !isChosen) {
      return;
    }

    if (typeof window !== 'undefined' && window.Telegram.WebApp) {
      window.Telegram.WebApp.HapticFeedback.selectionChanged();
    }

    if (!isChosen) {
      helpers.setValue([...currentOptions, option]);

      return;
    }

    helpers.setValue(
      currentOptions.filter((val: string | number) => val !== option),
    );
  };

  return (
    <Container
      onClick={handleToggleCheckbox}
      isDisabled={isDisabled && !isChosen}>
      <Wrapper isChosen={isChosen}>
        {isChosen && <CheckIcon color={colors.surfaceLight} />}
      </Wrapper>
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
  flex-direction: row;
  width: 100%;
  gap: 8px;
  align-items: flex-start;
  opacity: ${ifProp('isDisabled', 0.4, 1)};
  transition: all 250ms ease;

  &:active {
    transform: scale(0.97);
  }
`;

export const Wrapper = styled.div<{
  isChosen: boolean;
  isDisabled: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 4px;
  background: ${ifProp(
    'isChosen',
    color('surfaceBrand'),
    color('surfaceBackground'),
  )};
  border: 1px solid
    ${ifProp('isChosen', color('surfaceBrand'), color('surfaceBorder'))};

  transition: all 250ms ease;
`;
