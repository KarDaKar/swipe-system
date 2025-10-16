import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateTheme } from '@/entities/settings';
import { Theme } from '@/shared/types/global';

export const useCurrentTheme = () => {
  const dispatch = useDispatch();

  const theme = useSelector(state => state.settings.theme);

  const onLoadTheme = async () => {
    if (typeof window === 'undefined') {
      return;
    }

    const localTheme = window.localStorage.getItem('theme');

    if (!localTheme) {
      dispatch(updateTheme(null));

      return;
    }

    dispatch(updateTheme(localTheme));
  };

  const setTheme = async (newTheme: Theme | null) => {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem('theme', newTheme);

    if (!newTheme) {
      await onLoadTheme();

      return;
    }

    dispatch(updateTheme(newTheme));
  };

  useEffect(() => {
    onLoadTheme();
  }, []);

  return { theme, setTheme };
};
