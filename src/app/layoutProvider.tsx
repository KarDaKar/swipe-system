'use client';
import { ReactNode, useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { Bounce, ToastContainer } from 'react-toastify';
import telegramAnalytics from '@telegram-apps/analytics';
import 'react-toastify/dist/ReactToastify.css';
import { usePathname } from 'next/navigation';
import NextAdapterApp from 'next-query-params/app';
import { QueryParamProvider } from 'use-query-params';
import { store } from '@/store/store';
import { StyledComponentsRegistry } from '@/app/registry';
import { AuthContext } from '@/context/auth-context';
import { Navbar } from '@/ui/navbar';
import { TabBar } from '@/ui/tab-bar';
import { DesktopWrapper, PageLayout } from '@/styles/global';
import { StyledThemeProvider } from '@/app/styledThemeProvider';
import { apiURL } from '@/app/apiConfig';
import { SplashScreen } from '@/ui/splash-screen';
import { profileAPI } from '@/app/(profile)/profile/api';
import i18n from '@/shared/lib/i18n';
import { ErrorBoundary } from '@/features/error-boundary';
import styled from 'styled-components';

export const LayoutProvider = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  const [hasTabBar, setTabBar] = useState(false);
  const [isBrandColored, setBrandColored] = useState(false);
  const [isAuthorizingViaTelegram, setAuthorizingViaTelegram] = useState(false);

  const hiddenPaths = [
    '/login',
    '/create-account',
    '/account-success',
    '/shop',
    '/edit',
    '/profile/friends',
    '/profile/black-list',
    '/gaming-screen',
    '/challenges',
    '/roulette',
    '/chats/',
  ];

  const setInitialLanguage = () => {
    if (typeof window === 'undefined') {
      return;
    }

    const storedLang = window?.localStorage.getItem('appLanguage');
    if (storedLang) {
      i18n.changeLanguage(storedLang);
      return;
    }

    const tgLang =
      window?.Telegram?.WebApp?.initDataUnsafe?.user?.language_code;
    const browserLang = navigator?.language?.split('-')[0];
    const preferredLang = tgLang || browserLang || 'en';
    i18n.changeLanguage(preferredLang);
    window.localStorage.setItem('appLanguage', preferredLang);
  };

  const getToken = async () => {
    setAuthorizingViaTelegram(true);

    const response = await fetch(
      `${apiURL}/webapp/api/profile/correctly-auth`,
      {
        method: 'post',
        headers: new Headers({
          'Content-Type': 'application/json',
        }),
        body: JSON.stringify(window.Telegram.WebApp.initDataUnsafe),
      },
    );

    if (response.ok) {
      const { token } = await response.json();
      window.localStorage.setItem('userID', token);

      setTimeout(() => {
        setAuthorizingViaTelegram(false);
      }, 300);
    }
  };

  const profileSlugPattern = /^\/profile\/\d+$/;

  useEffect(() => {
    const loadTelegramScript = () => {
      const script = document.createElement('script');
      script.src = 'https://telegram.org/js/telegram-web-app.js';
      script.async = true;
      document.body.appendChild(script);
      script.onload = () => {
        if (window.Telegram && window.Telegram.WebApp) {
          const tg = window.Telegram.WebApp;
          tg.expand();
          if (['ios', 'android'].includes(tg.platform)) {
            tg.requestFullscreen();
          }

          tg.disableVerticalSwipes();
          tg.setHeaderColor('#6a26d9');

          setInitialLanguage();

          if (tg.initDataUnsafe && tg.initDataUnsafe.user?.id) {
            getToken();

            telegramAnalytics.init({
              token:
                'eyJhcHBfbmFtZSI6ImR1c2hhX2RhdGluZyIsImFwcF91cmwiOiJodHRwczovL3QubWUvRmFjZU1lZXRfYm90IiwiYXBwX2RvbWFpbiI6Imh0dHBzOi8vZHVzaGEtZGF0aW5nLnJ1In0=!lzhhk34DK3Br9jCAy9rlQ+cp/BIV21G73Ee9dVZ7fgM=',
              appName: 'dusha_dating',
            });

            profileAPI.updateUsername({
              username: tg.initDataUnsafe.user.username,
            });
          }

          if (profileSlugPattern.test(pathname)) {
            return;
          }

          tg.enableClosingConfirmation();
        }
      };
    };

    loadTelegramScript();

    return () => {
      const existingScript = document.querySelector(
        'script[src="https://telegram.org/js/telegram-web-app.js"]',
      );
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const isRestrictedPath =
      pathname.startsWith('/login') || pathname.startsWith('/create-account');

    const shouldShowTabBar =
      (mediaQuery.matches && !isRestrictedPath) ||
      (!mediaQuery.matches &&
        !hiddenPaths.some(path => pathname.startsWith(path)));

    setTabBar(shouldShowTabBar);
    setBrandColored(
      pathname.startsWith('/shop') ||
        pathname.startsWith('/profile') ||
        pathname.startsWith('/guests') ||
        pathname.startsWith('/contacts'),
    );

    const handleResize = () => {
      const updatedShouldShowTabBar =
        (mediaQuery.matches && !isRestrictedPath) ||
        (!mediaQuery.matches &&
          !hiddenPaths.some(path => pathname.startsWith(path)));
      setTabBar(updatedShouldShowTabBar);
    };

    mediaQuery.addEventListener('change', handleResize);

    return () => mediaQuery.removeEventListener('change', handleResize);
  }, [pathname]);

  useEffect(() => {
    const handleFocus = () => {
      document.body.style.transform = 'scale(1.00)';
      document.body.style.transformOrigin = 'center top';
    };

    const handleBlur = () => {
      document.body.style.transform = '';
    };

    document.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('focus', handleFocus);
      input.addEventListener('blur', handleBlur);
    });

    return () => {
      document.querySelectorAll('input, textarea').forEach(input => {
        input.removeEventListener('focus', handleFocus);
        input.removeEventListener('blur', handleBlur);
      });
    };
  }, []);

  if (pathname === '/delete-account') return children;

  return (
    <StyledComponentsRegistry>
      <Container>
        <Provider store={store}>
          <StyledThemeProvider>
            <ErrorBoundary>
              <QueryParamProvider adapter={NextAdapterApp}>
                {isAuthorizingViaTelegram ? (
                  <SplashScreen $layer />
                ) : (
                  <AuthContext>
                    <PageLayout $isBrand={isBrandColored}>
                      <Navbar />
                      <DesktopWrapper>{children}</DesktopWrapper>
                      {hasTabBar && <TabBar />}
                    </PageLayout>
                    <ToastContainer
                      limit={1}
                      autoClose={2000}
                      hideProgressBar
                      pauseOnHover={false}
                      pauseOnFocusLoss={false}
                      draggablePercent={35}
                      draggable
                      transition={Bounce}
                    />
                  </AuthContext>
                )}
              </QueryParamProvider>
            </ErrorBoundary>
          </StyledThemeProvider>
        </Provider>
        <div id="popup" />
      </Container>
    </StyledComponentsRegistry>
  );
};

const Container = styled.div`
  @media (min-width: 1024px) {
    max-width: 600px;
    position: relative;
    margin: 0 auto;
  }
`;
