import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'styled-components';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { rgba } from 'polished';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence } from 'framer-motion';
import { useCurrentTheme, usePersonCard } from '@/shared/lib/hooks';
import { showModal } from '@/entities/modal';
import { DepositBalanceModal } from '@/features/shop/ui/modals';
import { SectionText, SmallText } from '@/shared/ui';
import {
  ArrowIcon,
  NotificationIcon,
  ShopIcon,
  LogoIcon,
  SettingsIcon,
} from './static';
import {
  Avatar,
  AvatarContainer,
  BalanceContainer,
  BalanceText,
  IconContainer,
  IconsWrapper,
  Indicator,
  PersonTextContainer,
  Wrapper,
} from './styled';
import { Gender } from '@/shared/types/user';
import { commonModals } from '@/features/common-modals';
import { Drawer } from '@/features/drawer';
import { SectionTextContainer } from '@/shared/ui/section-text';

export const Navbar = () => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { theme } = useCurrentTheme();
  const [t] = useTranslation('settings');
  const { colors } = useTheme();
  const router = useRouter();

  const user = useSelector(state => state.profile.user);
  const chat = useSelector(state => state.socket.chat);
  const socket = useSelector(state => state.socket.socket);

  const lastEmittedPathRef = useRef<string | null>(null);

  const onOpenCard = usePersonCard();

  const [settings, setSettings] = useState(false);

  const handleClick = () => {
    if (typeof window !== 'undefined') {
      const id = window.localStorage.getItem('userID');
      if (id !== null && pathname !== '/login') {
        router.push('/profile');
      } else router.push('/login');
    }
  };

  const handleGoToShop = () => {
    router.push('/shop');
  };

  const handleSettings = () => {
    setSettings(true);
  };

  const handleGoToNotifications = () => {
    router.push('/notifications');
  };

  const handleGoBack = () => {
    if (typeof window == 'undefined') {
      return;
    }

    if (window.history.length > 2) {
      router.back();
      return;
    }

    router.push('/profile');
  };

  const [isFullNavbar, setIsFullNavbar] = useState(
    !pathname.startsWith('/login') &&
      !pathname.startsWith('/create') &&
      !pathname.startsWith('/account'),
  );

  const handleBalance = () => {
    dispatch(showModal({ component: DepositBalanceModal, props: {} }));
  };

  const pathsWithHeader = ['/profile/friends'];

  const iconContainerColor = pathsWithHeader.some(path =>
    pathname.startsWith(path),
  )
    ? rgba(colors.surfaceBackdrop, 0.34)
    : colors.surfaceBackgroundSecondary;

  const hiddenPaths = [
    '/profile-verification',
    '/shop',
    '/edit',
    '/login',
    '/contacts',
    '/guests',
    '/invites',
    '/companies',
    '/places/favorite',
    '/places/new',
    '/profile/friends',
    '/profile/black-list',
    '/challenges',
    '/roulette',
    '/gaming-screen',
    '/chats/',
    '/likes/mutual',
  ];

  const pathToTitleMap: Record<string, string> = {
    '/places/new': 'titles.add_place',
    '/places/favorite': 'titles.favorite_places',
    '/contacts': 'titles.contacts',
    '/guests': 'titles.guests',
    '/edit': 'titles.edit_profile',
    '/profile/black-list': 'titles.profile_black_list',
    '/shop': 'titles.shop',
    '/challenges': 'titles.challenges',
    '/roulette': 'titles.roulette',
    '/gaming-screen': 'titles.gaming_screen',
    '/likes/mutual': 'titles.matches',
  };

  const matchedPath = Object.keys(pathToTitleMap).find(path =>
    pathname.startsWith(path),
  );

  const shouldShowSettingsIcon =
    isFullNavbar && !hiddenPaths.some(path => pathname.startsWith(path));

  useEffect(() => {
    setIsFullNavbar(
      !pathname.startsWith('/login') &&
        !pathname.startsWith('/create') &&
        !pathname.startsWith('/account'),
    );
  }, [pathname]);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.Telegram &&
      window.Telegram.WebApp
    ) {
      window.Telegram.WebApp.setHeaderColor(colors.surfaceBackground);
    }
  }, [theme]);

  useEffect(() => {
    if (!socket || !user.userId || !pathname) return;

    if (lastEmittedPathRef.current !== pathname) {
      socket.emit('user_opened', {
        userId: user.userId,
        section: pathname,
      });
      lastEmittedPathRef.current = pathname;
    }
  }, [pathname, user, socket]);

  if (
    pathname.startsWith('/create-account') ||
    pathname.startsWith('/people')
  ) {
    return null;
  }

  if (pathname.startsWith('/chats/')) {
    if (!chat) {
      return (
        <Wrapper
          style={{
            padding:
              typeof window !== 'undefined' &&
              window.Telegram?.WebApp.initData &&
              ['ios', 'android'].includes(window.Telegram?.WebApp.platform)
                ? '97px 16px 12px'
                : '12px 16px 12px',
          }}
        />
      );
    }

    const handleCheckCompatibility = () => {
      dispatch(
        showModal({
          component: commonModals.compatibility,
          props: { person: chat.person, section: 'chats', isShort: true },
        }),
      );
    };

    const conditionForCompatibility =
      chat?.percent &&
      chat.person.userId !== 0 &&
      chat.person.gender !== user.gender;

    return (
      <Wrapper
        style={{
          justifyContent:
            chat?.chatId !== 0 && chat?.percent
              ? 'space-between'
              : 'flex-start',
          alignItems: 'center',
          background: colors.surfaceBackground,
          padding:
            typeof window !== 'undefined' &&
            window.Telegram?.WebApp.initData &&
            ['ios', 'android'].includes(window.Telegram?.WebApp.platform)
              ? '97px 16px 12px'
              : '12px 16px 12px',
        }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <IconContainer onClick={handleGoBack} color={iconContainerColor}>
            <ArrowIcon
              color={
                pathsWithHeader.some(path => pathname.startsWith(path))
                  ? colors.surfaceStatic
                  : colors.surfaceEdge
              }
            />
          </IconContainer>
          {chat && chat.person?.name && (
            <AvatarContainer onClick={onOpenCard(chat.person.userId, 'chats')}>
              <Avatar
                src={chat.person.photo}
                width={100}
                height={100}
                alt={chat.person.name}
              />
              <PersonTextContainer>
                <SectionText style={{ fontSize: '14px' }}>
                  {chat.person.name}
                </SectionText>
                <SmallText>
                  {chat.person.online
                    ? 'В сети'
                    : `Был${
                        chat.person.gender === Gender.MALE ? ' ' : 'а '
                      }недавно`}
                </SmallText>
              </PersonTextContainer>
            </AvatarContainer>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {conditionForCompatibility && (
            <div
              style={{
                backgroundColor: colors.surfaceLight,
                padding: '8px 12px',
                borderRadius: '30px',
                display: 'flex',
                alignItems: 'center',
                justifySelf: 'flex-end',
                gap: '2px',
                color: colors.textMain,
                fontSize: '14px',
              }}
              onClick={handleCheckCompatibility}>
              {chat?.percent}%
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M5.99329 14.3333C4.88662 14.3333 3.77329 13.9133 2.92662 13.0667C1.23995 11.3733 1.23995 8.62666 2.92662 6.94C3.11995 6.74666 3.43995 6.74666 3.63329 6.94C3.82662 7.13333 3.82662 7.45333 3.63329 7.64666C2.33329 8.94666 2.33329 11.06 3.63329 12.36C4.93329 13.66 7.04662 13.66 8.34662 12.36C8.97329 11.7333 9.31995 10.8933 9.31995 10C9.31995 9.11333 8.97329 8.27333 8.34662 7.64C8.15329 7.44666 8.15329 7.12666 8.34662 6.93333C8.53995 6.74 8.85995 6.74 9.05329 6.93333C9.87329 7.75333 10.32 8.84 10.32 10C10.32 11.16 9.86662 12.2467 9.05329 13.0667C8.21329 13.9133 7.10662 14.3333 5.99329 14.3333Z"
                  fill={colors.textMain}
                />
                <path
                  d="M12.7134 9.44007C12.5867 9.44007 12.4601 9.39341 12.3601 9.29341C12.1667 9.10007 12.1667 8.78008 12.3601 8.58674C13.7267 7.22008 13.7267 5.00007 12.3601 3.64007C10.9934 2.27341 8.77339 2.27341 7.41339 3.64007C6.75339 4.30008 6.38672 5.18008 6.38672 6.11341C6.38672 7.04674 6.75339 7.92674 7.41339 8.58674C7.60672 8.78008 7.60672 9.10007 7.41339 9.29341C7.22005 9.48674 6.90005 9.48674 6.70672 9.29341C5.86005 8.44674 5.38672 7.31341 5.38672 6.11341C5.38672 4.91341 5.85339 3.78008 6.70672 2.93341C8.46005 1.18007 11.3134 1.18007 13.0734 2.93341C14.8267 4.68674 14.8267 7.54674 13.0734 9.30008C12.9734 9.39341 12.8401 9.44007 12.7134 9.44007Z"
                  fill={colors.textMain}
                />
              </svg>
            </div>
          )}

          {chat.person.userId !== 0 && (
            <div
              onClick={() =>
                dispatch(
                  showModal({
                    component: commonModals.chatActions,
                    props: {
                      chatID: chat.chatId,
                      personId: chat.person.userId,
                    },
                    options: {},
                  }),
                )
              }>
              <ActionsIcon colors={colors} />
            </div>
          )}
        </div>
      </Wrapper>
    );
  }

  return (
    <Wrapper
      style={{
        padding:
          typeof window !== 'undefined' &&
          window.Telegram?.WebApp.initData &&
          ['ios', 'android'].includes(window.Telegram?.WebApp.platform)
            ? '85px 16px 0'
            : '0 16px',
      }}
      $isFullNavbar={isFullNavbar}
      $isTransparent={pathsWithHeader.some(path => pathname.startsWith(path))}>
      {shouldShowSettingsIcon ? (
        <IconContainer onClick={handleSettings} color={iconContainerColor}>
          <SettingsIcon color={colors.surfaceEdge} />
        </IconContainer>
      ) : isFullNavbar ? (
        <IconContainer onClick={handleGoBack} color={iconContainerColor}>
          <ArrowIcon
            color={
              pathsWithHeader.some(path => pathname.startsWith(path))
                ? colors.surfaceStatic
                : colors.surfaceEdge
            }
          />
        </IconContainer>
      ) : null}

      {pathname.startsWith('/login') && (
        <div onClick={handleClick}>
          <LogoIcon />
        </div>
      )}

      {matchedPath && (
        <SectionTextContainer>
          <SectionText>{t(pathToTitleMap[matchedPath])}</SectionText>
        </SectionTextContainer>
      )}

      {isFullNavbar && (
        <IconsWrapper>
          {(shouldShowSettingsIcon ||
            pathname.startsWith('/roulette') ||
            pathname.startsWith('/challenges')) && (
            <BalanceContainer onClick={handleBalance}>
              <BalanceText>
                {user.balance?.toLocaleString('ru-RU') ?? 0}
              </BalanceText>
              <CoinIcon color={colors.surfaceEdge} />
            </BalanceContainer>
          )}
          {!pathname.startsWith('/shop') &&
            !pathname.startsWith('/roulette') && (
              <IconContainer
                onClick={handleGoToShop}
                color={iconContainerColor}>
                <ShopIcon
                  color={
                    pathsWithHeader.some(path => pathname.startsWith(path))
                      ? colors.surfaceStatic
                      : colors.surfaceEdge
                  }
                />
              </IconContainer>
            )}
          {!pathname.startsWith('/roulette') &&
            !pathname.startsWith('/challenges') && (
              <IconContainer
                onClick={handleGoToNotifications}
                color={iconContainerColor}>
                {user?.importantData?.hasUnseenNotifications ? (
                  <Indicator />
                ) : null}
                <NotificationIcon
                  color={
                    pathsWithHeader.some(path => pathname.startsWith(path))
                      ? colors.surfaceStatic
                      : pathname.startsWith('/notifications')
                        ? colors.surfaceContrast
                        : colors.surfaceEdge
                  }
                />
              </IconContainer>
            )}
        </IconsWrapper>
      )}

      <div
        onClick={e => {
          e.preventDefault();
          e.stopPropagation();
          setSettings(false);
        }}
        style={{
          backgroundColor: settings
            ? rgba(colors.surfaceBackdrop, 0.4)
            : 'transparent',
          top: '0',
          left: '0',
          position: 'absolute',
          width: '100vw',
          height: '100svh',
          pointerEvents: settings ? 'auto' : 'none',
          zIndex: '19',
          transition: 'all 0.15s ease-out',
        }}
      />

      <AnimatePresence>
        {settings && <Drawer setSettings={setSettings} />}
      </AnimatePresence>
    </Wrapper>
  );
};

export const CoinIcon = ({ color }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none">
    <rect width="16" height="16" rx="8" fill="url(#paint0_linear_86_3422)" />
    <rect
      x="0.5"
      y="0.5"
      width="15"
      height="15"
      rx="7.5"
      stroke="white"
      stroke-opacity="0.2"
    />
    <path
      d="M5.85311 12C5.31638 12 5 11.6784 5 11.124V4.87041C5 4.32155 5.31638 4 5.85311 4H8.11299C10.5593 4 12 5.43035 12 7.96951C12 10.5087 10.5593 12 8.11299 12H5.85311ZM6.70621 10.614H7.9096C9.43503 10.614 10.2599 9.70478 10.2599 7.97505C10.2599 6.30076 9.41243 5.38046 7.9096 5.38046H6.70621V10.614Z"
      fill="white"
      fill-opacity="0.6"
    />
    <defs>
      <linearGradient
        id="paint0_linear_86_3422"
        x1="8"
        y1="16"
        x2="8"
        y2="0"
        gradientUnits="userSpaceOnUse">
        <stop stop-color="#2D2B2C" />
        <stop offset="1" stop-color="#7F7A7C" />
      </linearGradient>
    </defs>
  </svg>
);

const ActionsIcon = ({ colors }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none">
    <path
      d="M15 22.75H9C3.57 22.75 1.25 20.43 1.25 15V9C1.25 3.57 3.57 1.25 9 1.25H15C20.43 1.25 22.75 3.57 22.75 9V15C22.75 20.43 20.43 22.75 15 22.75ZM9 2.75C4.39 2.75 2.75 4.39 2.75 9V15C2.75 19.61 4.39 21.25 9 21.25H15C19.61 21.25 21.25 19.61 21.25 15V9C21.25 4.39 19.61 2.75 15 2.75H9Z"
      fill={colors.surfaceContrast}
    />
    <path
      d="M12 13C11.44 13 11 12.55 11 12C11 11.45 11.45 11 12 11C12.55 11 13 11.45 13 12C13 12.55 12.56 13 12 13Z"
      fill={colors.surfaceContrast}
    />
    <path
      d="M16 13C15.44 13 15 12.55 15 12C15 11.45 15.45 11 16 11C16.55 11 17 11.45 17 12C17 12.55 16.56 13 16 13Z"
      fill={colors.surfaceContrast}
    />
    <path
      d="M8 13C7.44 13 7 12.55 7 12C7 11.45 7.45 11 8 11C8.55 11 9 11.45 9 12C9 12.55 8.56 13 8 13Z"
      fill={colors.surfaceContrast}
    />
  </svg>
);
