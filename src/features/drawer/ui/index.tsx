import {
  BurgerContainer,
  BurgerContent,
  BurgerHeader,
  ChangeThemeWrapper,
  CloseButton,
  DrawerBottomWrapper,
  IconWrapper,
  SettingsLabel,
  SettingWrapper,
  SocialBlock,
  ThemeWrapper,
} from '@/ui/navbar/ui/styled';
import { Button, SectionText } from '@/shared/ui';
import {
  BlacklistIcon,
  ClearIcon,
  DarkIcon,
  DefaultIcon,
  InvisibleIcon,
  LightIcon,
  PaymentIcon,
} from '@/ui/navbar/ui/static';
import {
  Divider,
  ModalDescriptionText,
  ModalTitle,
} from '@/features/profile-main/ui/styled';
import { Theme } from '@/shared/types/global';
import { SocialIcon, SocialRow } from '@/features/login-screen/ui/styled';
import { showModal } from '@/entities/modal';
import { settingsModals } from '@/ui/navbar/modals';
import { settingsAPI } from '@/shared/lib/api/settings-api';
import { toastService } from '@/shared/lib/toast';
import { hidePopup, showPopup } from '@/entities/popup';
import { updateTheme } from '@/entities/settings';
import { useDispatch } from 'react-redux';
import { Fragment, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';
import { useCurrentTheme } from '@/shared/lib/hooks';
import { useTheme } from 'styled-components';

const themes = [
  { option: null, label: 'System', Icon: DefaultIcon },
  { option: Theme.LIGHT, label: 'Light', Icon: LightIcon },
  { option: Theme.DARK, label: 'Dark', Icon: DarkIcon },
];

export const ClearHistoryModal = ({ sendClearHistory }) => {
  const [isHistoryClearing, setIsHistoryClearing] = useState(false);
  const [t] = useTranslation('settings', {
    keyPrefix: 'modals.clear_history',
  });

  const handleClearHistory = () => {
    setIsHistoryClearing(true);
    sendClearHistory(() => {
      setIsHistoryClearing(false);
    });
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
      }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}>
        <ModalTitle style={{ textAlign: 'center' }}>{t('title')}</ModalTitle>
        <ModalDescriptionText>{t('description')}</ModalDescriptionText>
      </div>

      <Button onClick={handleClearHistory} disabled={isHistoryClearing}>
        {isHistoryClearing ? '...' : t('button_clear')}
      </Button>
    </div>
  );
};

export const Drawer = ({ setSettings }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { colors } = useTheme();
  const { theme } = useCurrentTheme();
  const [t, i18n] = useTranslation('settings');

  const handleInvisible = () => {
    dispatch(
      showModal({
        component: settingsModals.invisibility,
        props: { onCloseDrawer: () => setSettings(false) },
        options: {},
      }),
    );
  };

  const sendClearHistory = async () => {
    try {
      await settingsAPI.clearHistory();
      await toastService.show({
        title: 'Отлично!',
        description: 'История просмотров очищена',
        type: 'information',
      });
      dispatch(hidePopup());

      return;
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const handleClearHistory = () => {
    dispatch(
      showPopup({
        component: ClearHistoryModal,
        props: { sendClearHistory },
        options: {},
      }),
    );
  };

  const handlePaymentMethods = () => {
    setSettings(false);
    router.push('payment-methods');
  };
  const handleReferral = () => {
    setSettings(false);
    router.push('/profile/friends');
  };

  const handleBlackList = () => {
    setSettings(false);
    router.push('/profile/black-list');
  };
  const handleChangeTheme = (chosenTheme: Theme) => () => {
    if (chosenTheme === theme) {
      return;
    }
    dispatch(updateTheme(chosenTheme));

    if (typeof window !== 'undefined') {
      window.localStorage.setItem('theme', chosenTheme);
    }
  };

  const handleChangeLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'ru' : 'en';
    i18n.changeLanguage(nextLang);
    localStorage.setItem('appLanguage', nextLang);
  };

  const settingsItems = [
    {
      key: 'subscription',
      icon: <PaymentIcon color={colors.surfaceContrast} />,
      label: t('settings.manageSubscription'),
      onClick: handlePaymentMethods,
    },
    {
      key: 'referral',
      icon: <FriendsIcon color={colors.surfaceContrast} />,
      label: t('settings.inviteFriends'),
      onClick: handleReferral,
    },
    {
      key: 'invisible',
      icon: <InvisibleIcon color={colors.surfaceContrast} />,
      label: t('settings.invisibleMode'),
      onClick: handleInvisible,
    },
    {
      key: 'clearHistory',
      icon: <ClearIcon color={colors.surfaceContrast} />,
      label: t('settings.clearHistory'),
      onClick: handleClearHistory,
    },
    {
      key: 'blackList',
      icon: <BlacklistIcon color={colors.surfaceContrast} />,
      label: t('settings.blackList'),
      onClick: handleBlackList,
    },
    {
      key: 'language',
      icon: <>{i18n.language}</>,
      label: t('app_language'),
      onClick: handleChangeLanguage,
    },
  ];

  return (
    <>
      <BurgerContainer
        initial={{ opacity: 0, backdropFilter: 'blur(0)' }}
        animate={{ opacity: 1, backdropFilter: 'blur(4px)' }}
        exit={{ opacity: 0, backdropFilter: 'blur(0)' }}
        transition={{ duration: 0.15, ease: 'easeOut' }}>
        <BurgerHeader>
          <CloseButton
            onClick={() => setSettings(false)}
            style={{
              top:
                typeof window !== 'undefined' &&
                window.Telegram?.WebApp.initData &&
                ['ios', 'android'].includes(window.Telegram?.WebApp.platform)
                  ? '96px'
                  : '24px',
            }}>
            <CloseIcon color={colors.surfaceContrast} />
          </CloseButton>
        </BurgerHeader>
        <BurgerContent
          initial={{ x: '-10%' }}
          animate={{ x: 0 }}
          exit={{ y: '-6%' }}
          transition={{ ease: 'easeOut' }}
          style={{
            paddingTop:
              typeof window !== 'undefined' &&
              window.Telegram?.WebApp.initData &&
              ['ios', 'android'].includes(window.Telegram?.WebApp.platform)
                ? '80px'
                : '0',
          }}>
          <SectionText>{t('settings.title')}</SectionText>

          {settingsItems.map((item, index) => (
            <Fragment key={item.key}>
              <SettingWrapper
                style={{ marginTop: index === 0 ? '12px' : undefined }}
                onClick={item.onClick}>
                <IconWrapper>{item.icon}</IconWrapper>
                <SettingsLabel>{item.label}</SettingsLabel>
              </SettingWrapper>
              <Divider />
            </Fragment>
          ))}

          <DrawerBottomWrapper>
            <ChangeThemeWrapper>
              {themes.map(({ label, option, Icon }) => (
                <ThemeWrapper
                  key={label}
                  $isActive={
                    theme === option || (theme == 'null' && label === 'System')
                  }
                  onClick={handleChangeTheme(option as Theme)}>
                  <Icon
                    color={
                      (theme == 'null' && label === 'System') ||
                      theme === option
                        ? colors.surfaceBrand
                        : colors.surfaceEdge
                    }
                  />
                </ThemeWrapper>
              ))}
            </ChangeThemeWrapper>
          </DrawerBottomWrapper>
        </BurgerContent>
      </BurgerContainer>
    </>
  );
};

export const SupportIcon = ({ color, fill }) => {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M17 18.4299H13L8.54999 21.39C7.88999 21.83 7 21.3599 7 20.5599V18.4299C4 18.4299 2 16.4299 2 13.4299V7.42993C2 4.42993 4 2.42993 7 2.42993H17C20 2.42993 22 4.42993 22 7.42993V13.4299C22 16.4299 20 18.4299 17 18.4299Z"
        fill={color}
      />
      <path
        d="M11.9998 12.11C11.5898 12.11 11.2498 11.77 11.2498 11.36V11.15C11.2498 9.99002 12.0998 9.42001 12.4198 9.20001C12.7898 8.95001 12.9098 8.78002 12.9098 8.52002C12.9098 8.02002 12.4998 7.60999 11.9998 7.60999C11.4998 7.60999 11.0898 8.02002 11.0898 8.52002C11.0898 8.93002 10.7498 9.27002 10.3398 9.27002C9.92984 9.27002 9.58984 8.93002 9.58984 8.52002C9.58984 7.19002 10.6698 6.10999 11.9998 6.10999C13.3298 6.10999 14.4098 7.19002 14.4098 8.52002C14.4098 9.66002 13.5698 10.23 13.2598 10.44C12.8698 10.7 12.7498 10.87 12.7498 11.15V11.36C12.7498 11.78 12.4098 12.11 11.9998 12.11Z"
        fill={fill}
      />
      <path
        d="M12 14.6C11.58 14.6 11.25 14.26 11.25 13.85C11.25 13.44 11.59 13.1 12 13.1C12.41 13.1 12.75 13.44 12.75 13.85C12.75 14.26 12.42 14.6 12 14.6Z"
        fill={fill}
      />
    </svg>
  );
};

export const FriendsIcon = ({ color }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none">
      <path
        d="M15.4168 16.875H12.0835C11.7418 16.875 11.4585 16.5917 11.4585 16.25C11.4585 15.9083 11.7418 15.625 12.0835 15.625H15.4168C15.7585 15.625 16.0418 15.9083 16.0418 16.25C16.0418 16.5917 15.7585 16.875 15.4168 16.875Z"
        fill={color}
      />
      <path
        d="M13.75 18.5423C13.4083 18.5423 13.125 18.259 13.125 17.9173V14.584C13.125 14.2423 13.4083 13.959 13.75 13.959C14.0917 13.959 14.375 14.2423 14.375 14.584V17.9173C14.375 18.259 14.0917 18.5423 13.75 18.5423Z"
        fill={color}
      />
      <path
        d="M10.1333 9.68366C10.1083 9.68366 10.0916 9.68366 10.0666 9.68366C10.0249 9.67533 9.96659 9.67533 9.91659 9.68366C7.49992 9.60866 5.67492 7.70866 5.67492 5.36699C5.66659 4.21699 6.11658 3.13366 6.93325 2.31699C7.74992 1.50033 8.83325 1.04199 9.99159 1.04199C12.3749 1.04199 14.3166 2.98366 14.3166 5.36699C14.3166 7.70866 12.4916 9.60033 10.1583 9.68366C10.1499 9.68366 10.1416 9.68366 10.1333 9.68366ZM9.99159 2.29199C9.16659 2.29199 8.39992 2.61699 7.81659 3.19199C7.24159 3.77533 6.92492 4.54199 6.92492 5.35866C6.92492 7.02533 8.22492 8.37533 9.88325 8.42533C9.93325 8.41699 10.0416 8.41699 10.1499 8.42533C11.7916 8.35033 13.0666 7.00866 13.0666 5.35866C13.0666 3.67533 11.6833 2.29199 9.99159 2.29199Z"
        fill={color}
      />
      <path
        d="M9.99196 18.8001C8.29196 18.8001 6.68363 18.3584 5.46696 17.5417C4.30863 16.7667 3.67529 15.7084 3.67529 14.5667C3.67529 13.4251 4.31696 12.3751 5.46696 11.6084C7.95863 9.94173 12.0086 9.94173 14.5003 11.6084C14.7836 11.8001 14.867 12.1917 14.6753 12.4751C14.4836 12.7667 14.092 12.8417 13.8086 12.6501C11.7336 11.2667 8.23363 11.2667 6.15863 12.6501C5.35863 13.1834 4.92529 13.8584 4.92529 14.5667C4.92529 15.2751 5.35863 15.9667 6.15863 16.5001C7.16696 17.1751 8.52529 17.5417 9.98363 17.5417C10.3253 17.5417 10.6086 17.8251 10.6086 18.1667C10.6086 18.5084 10.3336 18.8001 9.99196 18.8001Z"
        fill={color}
      />
    </svg>
  );
};

export const CloseIcon = ({ color }) => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <g id="Frame">
      <path
        id="Vector"
        d="M29.5238 29.5237L10.4762 10.4761M29.5238 10.4761L10.4762 29.5237"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);
