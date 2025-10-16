import { FC, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'styled-components';
import { MatchingIcon } from '@/ui/tab-bar/ui/static/icons/matching-icon';
import { UserStatus } from '@/shared/types/profile';
import {
  FeedIcon,
  PlacesIcon,
  LikesIcon,
  ProfileIcon,
  ChatsIcon,
} from '@/ui/tab-bar/ui/static/icons';
import {
  Avatar,
  Container,
  CounterText,
  CounterWrapper,
  IndicatorContainer,
  MatchingText,
  ModerationWrapper,
  NameText,
  TabBarText,
  WarningWrapper,
} from './styled';

interface ITab {
  name: string;
  to: string;
  icon: FC;
  label: string;
}

export const TabBar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { colors } = useTheme();

  const [t] = useTranslation('common', { keyPrefix: 'tab_bar' });

  const user = useSelector(state => state.profile.user);
  const { photos, importantData } = user;

  const tabs = [
    {
      name: 'matching',
      to: '/people',
      icon: MatchingIcon,
      label: t('matching'),
    },
    { name: 'places', to: '/places', icon: PlacesIcon, label: t('places') },
    {
      name: 'feed',
      to: '/feed',
      icon: FeedIcon,
      label: t('feed'),
    },
    {
      name: 'chats',
      to: '/chats',
      icon: ChatsIcon,
      label: t('chats'),
    },
    { name: 'likes', to: '/likes', icon: LikesIcon, label: t('likes') },
    { name: 'profile', to: '/profile', icon: ProfileIcon, label: t('profile') },
  ];

  const handleGoTo = (to: string) => () => {
    if (typeof window !== 'undefined' && window.Telegram.WebApp) {
      window.Telegram.WebApp.HapticFeedback.impactOccurred('soft');
    }

    router.push(to);
  };

  const renderTab = (tab: ITab) => {
    const Icon = tab.icon;
    const isTabActive = pathname.startsWith(tab.to);
    const iconColor = isTabActive ? colors.surfaceContrast : colors.surfaceEdge;

    if (tab.name === 'profile' && photos?.length > 0) {
      return (
        <IndicatorContainer
          key={tab.name}
          onClick={handleGoTo(tab.to)}
          $isAvatar={true}>
          <ProfileIcon color={iconColor} />

          {[
            UserStatus.RECHECK,
            UserStatus.BANNED,
            UserStatus.MODERATION,
          ].includes(user.userStatus) && tab.to === '/profile' ? (
            <ModerationWrapper>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 25 25"
                fill="none">
                <path
                  opacity="0.4"
                  d="M12.5 22.5C18.0228 22.5 22.5 18.0228 22.5 12.5C22.5 6.97715 18.0228 2.5 12.5 2.5C6.97715 2.5 2.5 6.97715 2.5 12.5C2.5 18.0228 6.97715 22.5 12.5 22.5Z"
                  fill={colors.surfaceStatic}
                />
                <path
                  d="M12.5 14.25C12.91 14.25 13.25 13.91 13.25 13.5V8.5C13.25 8.09 12.91 7.75 12.5 7.75C12.09 7.75 11.75 8.09 11.75 8.5V13.5C11.75 13.91 12.09 14.25 12.5 14.25Z"
                  fill={colors.surfaceStatic}
                />
                <path
                  d="M13.42 16.1199C13.37 15.9999 13.3 15.8899 13.21 15.7899C13.11 15.6999 13 15.6299 12.88 15.5799C12.64 15.4799 12.36 15.4799 12.12 15.5799C12 15.6299 11.89 15.6999 11.79 15.7899C11.7 15.8899 11.63 15.9999 11.58 16.1199C11.53 16.2399 11.5 16.3699 11.5 16.4999C11.5 16.6299 11.53 16.7599 11.58 16.8799C11.63 17.0099 11.7 17.1099 11.79 17.2099C11.89 17.2999 12 17.3699 12.12 17.4199C12.24 17.4699 12.37 17.4999 12.5 17.4999C12.63 17.4999 12.76 17.4699 12.88 17.4199C13 17.3699 13.11 17.2999 13.21 17.2099C13.3 17.1099 13.37 17.0099 13.42 16.8799C13.47 16.7599 13.5 16.6299 13.5 16.4999C13.5 16.3699 13.47 16.2399 13.42 16.1199Z"
                  fill={colors.surfaceStatic}
                />
              </svg>
            </ModerationWrapper>
          ) : null}

          <NameText $isActive={pathname.startsWith('/profile')}>
            {tab.label}
          </NameText>
        </IndicatorContainer>
      );
    }
    return (
      <IndicatorContainer key={tab.name} onClick={handleGoTo(tab.to)}>
        <Icon color={iconColor} />
        {tab.to === '/likes'
          ? importantData?.newLikesCount > 0 && (
              <CounterWrapper>
                <CounterText>
                  {importantData.newLikesCount > 99
                    ? '99+'
                    : importantData.newLikesCount}
                </CounterText>
              </CounterWrapper>
            )
          : null}
        {tab.to === '/chats'
          ? importantData?.unreadChats > 0 && (
              <CounterWrapper>
                <CounterText>
                  {importantData?.unreadChats > 99
                    ? '99+'
                    : importantData?.unreadChats}
                </CounterText>
              </CounterWrapper>
            )
          : null}
        {(tab.to === '/feed' &&
          importantData?.freeFeed > 0 &&
          !pathname.startsWith('/feed')) ||
        (tab.to === '/places' &&
          !pathname.startsWith('/places') &&
          (importantData?.freeCompany > 0 || importantData?.freeInvite > 0)) ? (
          <WarningWrapper />
        ) : null}

        <TabBarText $isActive={isTabActive}>{tab.label}</TabBarText>
      </IndicatorContainer>
    );
  };

  useEffect(() => {
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        colors[
          pathname.startsWith('/shop') ? 'surfaceBrand' : 'surfaceBackground'
        ],
      );
    }
  }, [pathname]);

  return <Container>{tabs.map(tab => renderTab(tab))}</Container>;
};
