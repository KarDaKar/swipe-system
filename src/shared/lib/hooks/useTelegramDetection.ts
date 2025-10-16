import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

export const useTelegramDetection = () => {
  const location = useSelector((state: any) => state.profile.user?.location);

  const [isTelegramMiniApp, setIsTelegramMiniApp] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let intervalId: NodeJS.Timeout;

    const checkTelegram = () => {
      const tg = window.Telegram?.WebApp;
      const platform = tg?.platform ?? null;
      const initData = tg?.initData ?? null;

      const isMiniApp =
        typeof initData === 'string' &&
        initData.length > 0 &&
        (platform !== 'android' ||
          (platform === 'android' && location !== 'ru'));

      setIsTelegramMiniApp(isMiniApp);
    };

    checkTelegram();
    intervalId = setInterval(checkTelegram, 200);

    const timeoutId = setTimeout(() => clearInterval(intervalId), 5000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [location]);

  return isTelegramMiniApp;
};
