import { DefaultTheme } from 'styled-components';
import { theme } from 'styled-tools';
import { darkTheme } from '@/shared/lib/themes/dark';
import { lightTheme } from '@/shared/lib/themes/light';

export const color = (name: keyof DefaultTheme['colors']) =>
  theme(`colors.${name}`);

export const shadow = (name: keyof DefaultTheme['shadows']) =>
  theme(`shadows.${name}`);

export const themes = {
  dark: darkTheme,
  light: lightTheme,
};
