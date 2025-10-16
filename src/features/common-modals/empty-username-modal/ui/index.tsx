import React from 'react';
import {
  IconWrapper,
  PickerContainer,
  PickerHeadline,
} from '@/features/account-form/ui/styled';
import { TelegramIcon } from '@/features/account-form/ui/static/icons';
import { Button, SectionText, SmallText, TinyText } from '@/shared/ui';
import { useTheme } from 'styled-components';

export const EmptyUsernameModal = () => {
  const { colors } = useTheme();

  const navigateToTelegramSettings = () => {
    if (typeof window !== 'undefined') {
      const externalLink = document.createElement('a');
      externalLink.href = 'tg://settings';
      externalLink.target = '_blank';
      externalLink.click();
    }
  };

  return (
    <PickerContainer style={{ margin: '16px 0', width: '100%', padding: '0' }}>
      <PickerHeadline style={{ margin: '0 16px' }}>
        <IconWrapper>
          <TelegramIcon color={colors.surfaceBrand} />
        </IconWrapper>
        <SectionText>Ник в Телеграме</SectionText>
        <SmallText style={{ textAlign: 'center' }}>
          Чтобы включить видимость твоего Телеграма, сначала установи имя
          пользователя в настройках приложения Telegram
        </SmallText>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            margin: '24px 0 0',
          }}>
          <Button onClick={navigateToTelegramSettings}>
            Перейти в настройки
          </Button>
          <TinyText>
            *если при нажатии на кнопку ничего не происходит, попробуйте перейти
            в настройки Телеграма вручную в вашем приложении
          </TinyText>
        </div>
      </PickerHeadline>
    </PickerContainer>
  );
};
