// import { useEffect, useState } from 'react';
// import { useSelector } from 'react-redux';
//
// export const useTelegramMiniApp = () => {
//   const [isTelegramMiniApp, setIsTelegramMiniApp] = useState(false);
//   const [platform, setPlatform] = useState<string | null>(null);
//   const [initData, setInitData] = useState<string | null>(null);
//
//   const location = useSelector((state: any) => state.profile.user?.location);
//   const profileReady = useSelector((state: any) => !!state.profile.user);
//
//   useEffect(() => {
//     if (typeof window === 'undefined') {
//       return;
//     }
//
//     if (!profileReady || !location) return;
//
//     const interval = setInterval(() => {
//       const tg = window?.Telegram?.WebApp;
//
//       if (tg?.initData && tg.platform) {
//         const isRuLocation = location === 'ru';
//         const isMiniApp =
//           tg.platform !== 'android' ||
//           (tg.platform === 'android' && !isRuLocation);
//
//         setIsTelegramMiniApp(isMiniApp);
//         setPlatform(tg.platform);
//         setInitData(tg.initData);
//
//         clearInterval(interval);
//       }
//     }, 200);
//
//     const timeout = setTimeout(() => clearInterval(interval), 10000);
//
//     return () => {
//       clearInterval(interval);
//       clearTimeout(timeout);
//     };
//   }, [profileReady, location, window]);
//
//   return {
//     isTelegramMiniApp,
//     platform,
//     initData,
//   };
// };

import { useContext } from 'react';
import { TelegramContext } from '@/context/telegram-context';

export const useTelegramMiniApp = () => {
  return useContext(TelegramContext);
};
