import { FC } from 'react';
import { LogoImage } from './styled';

interface SplashscreenProps {
  $layer?: boolean;
  isCardSkeleton?: boolean;
}

export const SplashScreen: FC<SplashscreenProps> = () => {
  return (
    <LogoImage
      src={require('./static/splash-screen.webp')}
      alt="Логотип"
      width={260}
    />
  );
};
