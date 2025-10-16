import { ButtonHTMLAttributes, FC, ReactNode } from 'react';
import styled from 'styled-components';
import { color } from '@/shared/lib/themes';
import { ifProp, prop } from 'styled-tools';
import { SmallText } from '@/shared/ui/small-text';
import { CoinIcon } from '@/shared/ui/static/icons/coin-icon';
import { CallableChildren } from '@/shared/types/global';
import { MainText } from '@/shared/ui/main-text';
import { StarIcon } from '@/shared/ui/static/icons';
import { SmallCoinIcon } from '@/ui/task/ui/static/icons';

// import { useTelegramDetection } from '@/shared/lib/hooks';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  buttonTheme?: keyof typeof buttonThemes;
  onClick: () => void;
  disabled?: boolean;
  isWrapped?: boolean;
  isSmall?: boolean;
  hasCallout?: boolean;
  isTelegramMiniApp?: boolean;
  price?: number | string | undefined;
  hasCoinsAsPayment?: boolean;
  hasStars?: boolean;
  children: ReactNode;
}

const buttonThemes = {
  primary: {
    backgroundColor: color('surfaceBrand'),
    textColor: color('textButton'),
  },
  secondary: {
    backgroundColor: 'transparent',
    textColor: color('textBrand'),
  },
  inverted: {
    backgroundColor: color('surfaceStatic'),
    textColor: color('textStatic'),
  },
  black: {
    backgroundColor: color('surfaceBackdrop'),
    textColor: color('textButton'),
  },
  auxiliary: {
    backgroundColor: color('surfaceBackgroundSecondary'),
    textColor: color('textMain'),
  },
};

export const Button: FC<ButtonProps> = ({
  buttonTheme = 'primary',
  onClick,
  disabled,
  isWrapped,
  isSmall,
  children,
  hasCallout = false,
  price,
  hasCoinsAsPayment = true,
  isTelegramMiniApp = true,
  hasStars = false,
  ...props
}) => {
  const theme = buttonThemes[buttonTheme];

  const isChildrenCallable = typeof children === 'function';

  const handleClick = () => {
    if (typeof window !== 'undefined' && window.Telegram.WebApp) {
      window.Telegram.WebApp.HapticFeedback.impactOccurred('soft');
    }
    onClick();
  };

  return (
    <Container
      $backgroundColor={theme.backgroundColor}
      $textColor={theme.textColor}
      $isRounded={buttonTheme === 'inverted'}
      $borderColor={
        ['inverted', 'auxiliary'].includes(buttonTheme)
          ? 'transparent'
          : color('surfaceBrand')
      }
      onClick={handleClick}
      disabled={disabled}
      $isWrapped={isWrapped}
      $isSmall={isSmall}
      style={buttonTheme === 'inverted' ? { borderRadius: '50px' } : {}}
      {...props}>
      {hasCallout ? (
        <CalloutContainer>
          <ButtonText textColor={theme.textColor}>{children}</ButtonText>
          <Callout>
            {typeof price === 'number' ? null : <FreeText>{price}</FreeText>}
            <PriceWrapper>
              <CalloutText>{typeof price === 'number' ? price : 0}</CalloutText>
              {hasStars ? (
                <StarIcon />
              ) : hasCoinsAsPayment ? (
                <SmallCoinIcon />
              ) : isTelegramMiniApp ? (
                <StarIcon />
              ) : (
                <CalloutText> ₽</CalloutText>
              )}
            </PriceWrapper>
          </Callout>
        </CalloutContainer>
      ) : isChildrenCallable ? (
        (children as CallableChildren)()
      ) : (
        children
      )}
    </Container>
  );
};

const Container = styled.button<{
  $backgroundColor?: string;
  $textColor?: string;
  $borderColor?: string;
  $isWrapped?: boolean;
  $isSmall?: boolean;
  $isRounded?: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  position: relative;
  border-radius: 12px;
  width: ${props => (props.$isSmall ? '50%' : '100%')};
  height: auto;
  max-height: ${ifProp('$isRounded', '56px', '48px')};
  padding: ${ifProp(
    '$isSmall',
    '8px 24',
    ifProp('$isRounded', '16px 24', '12px 24'),
  )}px;
  color: ${prop('$textColor')};
  font-family: ${ifProp(
    '$isRounded',
    'Gilroy-Medium, sans-serif',
    'Gilroy-Regular, sans-serif',
  )};

  border: transparent;
  font-size: ${ifProp('$isRounded', '22px', '16px')};
  transition: all 0.25s ease;
  background: ${prop('$backgroundColor')};
  border: 1px solid ${prop('$borderColor')};

  &:hover {
    cursor: pointer;
  }

  &:active {
    transform: scale(0.97);
  }

  &:disabled {
    background: ${color('surfaceDisabled')};
    border: 1px solid transparent;
    cursor: not-allowed;

    &:active {
      transform: scale(1);
    }
  }

  @media (min-width: 1024px) {
    min-width: ${ifProp('$isSmall', 'auto', '240px')};
    align-self: center;
    height: 50px;
  }
`;

const CalloutContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const Callout = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 15px;

  @media (min-width: 1024px) {
    padding-left: 8px;
  }
`;
const PriceWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 90px;
  border-left: 1px solid ${color('surfaceStatic')};
  padding-left: 20px;
  gap: 10px;
`;

const CalloutText = styled(SmallText)`
  color: ${prop('$textColor', color('textButton'))};
`;

const FreeText = styled(SmallText)`
  color: ${color('textButton')};
`;

export const ButtonText = styled(MainText)`
  color: ${prop('$textColor', color('textButton'))};
`;
