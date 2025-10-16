import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { StringParam, useQueryParam, withDefault } from 'use-query-params';
import { IUser } from '@/shared/types/profile';
import { updateUser } from '@/entities/profile';
import { profileAPI } from '@/app/(profile)/profile/api';
import { SplashScreen } from '@/ui/splash-screen';
import { loadPaymentCredentials } from '@/entities/card';
import { useTheme } from 'styled-components';
import { useEntryBonus, useNotification } from '@/shared/lib/hooks';
import { BannedFallback } from '@/features/banned-fallback';

export const useTelegramReady = () => {
  const [telegramReady, setTelegramReady] = useState(false);
  const [isTelegramMiniApp, setIsTelegramMiniApp] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let interval: NodeJS.Timeout;

    const checkTelegram = () => {
      const tg = window.Telegram?.WebApp;
      if (tg?.initData) {
        setIsTelegramMiniApp(true);
        setTelegramReady(true);
        clearInterval(interval);
      } else {
        setIsTelegramMiniApp(false);
        setTelegramReady(true);
      }
    };

    checkTelegram();
    interval = setInterval(checkTelegram, 200);

    setTimeout(() => clearInterval(interval), 5000);

    return () => clearInterval(interval);
  }, []);

  return { telegramReady, isTelegramMiniApp };
};

export const AuthContext = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  // useNotification();
  // useEntryBonus();

  const [user, setUser] = useState<IUser | null>(null);
  const [isAuthorizing, setIsAuthorizing] = useState(true);
  const [queryUserID] = useQueryParam('id', withDefault(StringParam, null));
  const [isUserBanned, setIsUserBanned] = useState(false);

  const profileSlugPattern = /^\/profile\/\d+$/;

  const { telegramReady } = useTelegramReady();

  const getStoredUserID = (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('userID');
  };

  const getUserData = async () => {
    try {
      const method = profileSlugPattern.test(pathname)
        ? 'getShortUser'
        : 'getUser';
      const profile = await profileAPI[method]();

      if (!profile || profile.Exception) throw { response: { status: 401 } };

      dispatch(updateUser(profile));
      setUser(profile);

      dispatch(loadPaymentCredentials());
    } catch (error: any) {
      const status = error?.response?.status;
      if (status === 401) router.push('/login');
      if (status === 422) router.push('/create-account');

      if (status === 455) {
        setIsUserBanned(true);
      }
    } finally {
      setIsAuthorizing(false);

      if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
        window.Telegram.WebApp.setHeaderColor(colors.surfaceBackground);
      }
    }
  };

  useEffect(() => {
    if (!telegramReady) return;

    const userID = getStoredUserID();

    if (queryUserID) {
      localStorage.setItem('userID', queryUserID);
    }

    if (userID || queryUserID) {
      profileAPI.clear();
      getUserData();
    } else {
      setIsAuthorizing(false);
      router.push('/login');
    }
  }, [telegramReady, queryUserID]);

  useEffect(() => {
    if (user?.Exception && !pathname.startsWith('/login')) {
      router.push('/login');
    }
  }, [user, pathname]);

  const renderContent = () => {
    if (isAuthorizing) {
      return <SplashScreen $layer />;
    }
    if (isUserBanned) {
      return <BannedFallback />;
    }
    return children;
  };

  return <div>{renderContent()}</div>;
};
