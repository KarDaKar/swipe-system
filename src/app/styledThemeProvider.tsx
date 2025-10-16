import React, { FC, PropsWithChildren, useEffect, useState } from 'react';
import { useCurrentTheme } from '@/shared/lib/hooks';
import { themes } from '@/shared/lib/themes';
import { ThemeProvider } from 'styled-components';
import { ModalSystem } from '@/shared/lib/modal-system';
import 'react-toastify/dist/ReactToastify.css';
import { Bounce, ToastContainer } from 'react-toastify';
import { PopupSystem } from '@/shared/lib/popup-system';

export const StyledThemeProvider: FC<PropsWithChildren> = ({ children }) => {
  const { theme } = useCurrentTheme();

  const [userPreferredTheme, setUserPreferredTheme] = useState<
    'light' | 'dark'
  >('light');

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const prefersDarkMode = window.matchMedia(
      '(prefers-color-scheme: dark)',
    ).matches;
    setUserPreferredTheme(prefersDarkMode ? 'dark' : 'light');
  }, []);

  useEffect(() => {
    if (theme === 'dark' || (!theme && userPreferredTheme === 'dark')) {
      document.documentElement.style.backgroundColor = '#131314';

      return;
    }

    document.documentElement.style.backgroundColor = '#F4F5F7';
  }, [theme, userPreferredTheme]);

  return (
    <ThemeProvider
      theme={themes[theme ?? userPreferredTheme] ?? themes[userPreferredTheme]}>
      {children}
      <PopupSystem />
      <ModalSystem />
    </ThemeProvider>
  );
};
