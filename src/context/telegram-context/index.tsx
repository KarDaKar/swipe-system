import React, { createContext, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

type TelegramContextType = {
  isTelegramMiniApp: boolean;
  platform: string | null;
  initData: string | null;
};

export const TelegramContext = createContext<TelegramContextType>({
  isTelegramMiniApp: false,
  platform: null,
  initData: null,
});

export const TelegramProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<TelegramContextType>({
    isTelegramMiniApp: null,
    platform: null,
    initData: null,
  });

  const location = useSelector((state: any) => state.profile.user?.location);
  const profileReady = useSelector((state: any) => !!state.profile.user);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!profileReady || !location) return;

    const checkTelegram = () => {
      const tg = window?.Telegram?.WebApp;
      if (tg?.initData && tg.platform) {
        const isTelegram =
          tg.platform !== 'android' ||
          (tg.platform === 'android' && location !== 'ru');

        setState({
          isTelegramMiniApp: Boolean(isTelegram),
          platform: tg.platform,
          initData: tg.initData,
        });
        return true;
      }
      return false;
    };

    if (checkTelegram()) return;

    const interval = setInterval(() => {
      if (checkTelegram()) {
        clearInterval(interval);
        clearTimeout(timeout);
      }
    }, 150);

    const timeout = setTimeout(() => clearInterval(interval), 10000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [profileReady, location]);

  return (
    <TelegramContext.Provider value={state}>
      {children}
    </TelegramContext.Provider>
  );
};
