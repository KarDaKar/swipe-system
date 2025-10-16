'use client';
import styled, { useTheme } from 'styled-components';
import Image from 'next/image';
import { color } from '@/shared/lib/themes';
import { MainText, SecondaryText, SmallText, TinyText } from '@/shared/ui';
import { FriendIcon, LinkIcon } from '@/ui/promotional-card/ui/static/icons';
import { CoinIcon } from '@/shared/ui/static/icons/coin-icon';
import {
  InstructionElement,
  InstructionTextContainer,
} from '@/ui/promotional-card/ui/styled';
import { referralLink } from '@/app/apiConfig';
import { toastService } from '@/shared/lib/toast';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { bonusesAPI } from '@/shared/lib/api/bonuses-api';
import { rgba } from 'polished';
import { UltraIcon } from '@/shared/ui/static/icons';
import { Trans, useTranslation } from 'react-i18next';
import { showModal } from '@/entities/modal';
import { SubscriptionModal } from '@/ui/subscription-modal';
import { SubscriptionType } from '@/shared/types/global';

const getStepThreeDescription = (
  hasSubscription: boolean,
  colors,
  dispatch,
  t,
) => {
  const handleSubscription = () => {
    dispatch(
      showModal({
        component: SubscriptionModal,
        props: {
          subscription: {
            name: 'ULTRA',
            type: SubscriptionType.PREMIUM,
            isTopSeller: true,
            id: 2,
          },
        },
      }),
    );
  };
  return hasSubscription ? (
    <Trans i18nKey="step3.description.coins" t={t} />
  ) : (
    <Trans
      i18nKey="step3.description.ultra"
      t={t}
      components={[
        <span
          onClick={handleSubscription}
          key="ultra"
          style={{
            fontWeight: 600,
            color: colors.textButton,
            backgroundColor: colors.surfaceBrand,
            padding: '2px 6px',
            borderRadius: 4,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
          }}>
          ULTRA
          <UltraIcon
            color={colors.surfaceStatic}
            style={{ width: '24px', height: '24px' }}
          />
        </span>,
      ]}
    />
  );
};

const getReferralDetails = (hasSubscription: boolean, colors, t, dispatch) => [
  {
    title: t('step1.title'),
    description: hasSubscription
      ? t('step1.description', {
          reward: t('step1.reward.coins'),
        })
      : t('step1.description', {
          reward: t('step1.reward.ultra'),
        }),
  },
  {
    title: t('step2.title'),
    description: t('step2.description'),
  },
  {
    title: t('step3.title'),
    description: getStepThreeDescription(hasSubscription, colors, dispatch, t),
  },
];

const Page = () => {
  const dispatch = useDispatch();
  const [t] = useTranslation('bonuses', { keyPrefix: 'referral' });
  const user = useSelector(state => state.profile.user);
  const { colors } = useTheme();

  const details = getReferralDetails(
    user.currentSubscription,
    colors,
    t,
    dispatch,
  );

  const [isLoaded, setLoaded] = useState(false);
  const [promo, setPromo] = useState(null);

  const handleCopyToClipboard = () => {
    if (typeof window !== 'undefined' && user) {
      navigator.clipboard
        .writeText(referralLink(user.userId))
        .then(() => {
          toastService.show({
            title: t('copy.success.title'),
            description: t('copy.success.description'),
            type: 'success',
          });
        })
        .catch(err => {
          console.error('Ошибка при копировании: ', err);
          toastService.show({
            title: t('copy.error.title'),
            description: t('copy.error.description'),
            type: 'error',
          });
        });
    }
  };
  const onLoadReferralInformation = async () => {
    setLoaded(false);

    const promoContent = await bonusesAPI.promo();
    setPromo(promoContent);

    setLoaded(true);
  };

  useEffect(() => {
    onLoadReferralInformation();
  }, []);

  return (
    <Layout>
      <BackgroundImage
        src={require('./friends-background.webp')}
        width={500}
        height={1000}
        alt="Приглашай друзей"
      />
      <OverlayBlock>
        <InformationBlock>
          <BonusesText>{t('friends.title')}</BonusesText>
          <BonusesDetails>{promo?.registeredFriends ?? 0}</BonusesDetails>
        </InformationBlock>
        <Image
          src={require('./mira.webp')}
          width={224}
          height={234}
          style={{ objectFit: 'contain', zIndex: 11 }}
          alt="Бонусы"
        />
      </OverlayBlock>

      <Container>
        <Instructions>
          <SecondaryText>{t('stepsTitle')}</SecondaryText>
          {details.map((el, index) => {
            const referralIcons = [
              LinkIcon,
              FriendIcon,
              user.currentSubscription ? CoinIcon : UltraIcon,
            ];
            const Icon = referralIcons[index];
            return (
              <InstructionElement key={el.title}>
                <InstructionIcon>
                  <Icon color={colors.surfaceStatic} />
                </InstructionIcon>
                <InstructionTextContainer>
                  <InstructionTitle>{el.title}</InstructionTitle>
                  <SecondaryText style={{ color: colors.textSecondary }}>
                    {el.description}
                  </SecondaryText>
                </InstructionTextContainer>
              </InstructionElement>
            );
          })}
        </Instructions>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
          }}>
          <CopyButton onClick={handleCopyToClipboard}>
            <ReferralLinkText>{referralLink(user.userId)}</ReferralLinkText>
            <CopyIcon color={colors.surfaceContrast} />
          </CopyButton>
          <TinyText>{t('click_to_copy')}</TinyText>
        </div>
      </Container>
    </Layout>
  );
};

export default Page;

const BackgroundImage = styled(Image)`
  position: absolute;
  top: ${typeof window !== 'undefined' &&
  window.Telegram?.WebApp.initData &&
  ['ios', 'android'].includes(window.Telegram?.WebApp.platform)
    ? '-50px'
    : '-150px'};
  left: -22px;
  width: calc(100% + 22px);
  height: 100%;
  z-index: 10;
  object-fit: cover;
  background: #7128e4;

  @media(min-width: 1024px) {
    width: calc(100% + 44px);
    top: 0;
    bottom: 0;
    height: auto;
  }
`;

const Layout = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  height: calc(100svh - 140px);
  gap: 24px;
`;
const Container = styled.div`
  background: ${color('surfaceBackground')};
  border-radius: 20px 20px 0 0;
  z-index: 11;
  position: relative;
  bottom: 0;
  left: 0px;
  align-self: flex-end;
  margin: 0 -16px 0 0;
  width: 100%;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 72px;

  @media(min-width: 1024px) {
    margin: 0;
    width: auto;
  }
`;

const InstructionIcon = styled.div`
  background: ${color('surfaceBrand')};

  border-radius: 50px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 44px;
  width: 44px;
`;

const Instructions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const CopyButton = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
  justify-content: center;
  padding: 0px 24px;
  height: 40px;
  background: ${color('surfaceBackgroundSecondary')};
  border-radius: 12px;

  transition: all 0.25s ease-in-out;

  &:active {
    transform: scale(0.97);
  }
`;

const ReferralLinkText = styled.span`
  max-width: calc(100vw - 70px);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: ${color('textMain')};
  font-size: 14px;
  font-family: Gilroy-Regular, sans-serif;
`;

const OverlayBlock = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  z-index: 11;
  height: 234px;
  align-items: center;
  margin-bottom: -76px;
  width: calc(100vw - 16px);

  @media(min-width: 1024px) {
    width: auto;
  }
`;
const InformationBlock = styled.div`
  display: flex;
  background: ${p => rgba(color('surfaceBackdrop')(p), 0.34)};

  border-radius: 16px;
  padding: 12px;
  align-self: flex-end;
  margin-bottom: 76px;
  width: 64px;
  flex-direction: column;
  gap: 24px;
`;

const BonusesText = styled(SmallText)`
  color: ${color('textButton')};
  font-family: Gilroy-Light, sans-serif;
`;

const BonusesDetails = styled(SmallText)`
  display: flex;
  align-items: center;
  gap: 4px;
  color: ${color('textButton')};
  font-size: 24px;
  font-family: Gilroy-Bold, sans-serif;
`;

const InstructionTitle = styled(MainText)`
  font-family: Gilroy-Bold, sans-serif;
`;

const CopyIcon = ({ color }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path
      d="M9.24984 18.9587H5.74984C2.4915 18.9587 1.0415 17.5087 1.0415 14.2503V10.7503C1.0415 7.49199 2.4915 6.04199 5.74984 6.04199H9.24984C12.5082 6.04199 13.9582 7.49199 13.9582 10.7503V14.2503C13.9582 17.5087 12.5082 18.9587 9.24984 18.9587ZM5.74984 7.29199C3.1665 7.29199 2.2915 8.16699 2.2915 10.7503V14.2503C2.2915 16.8337 3.1665 17.7087 5.74984 17.7087H9.24984C11.8332 17.7087 12.7082 16.8337 12.7082 14.2503V10.7503C12.7082 8.16699 11.8332 7.29199 9.24984 7.29199H5.74984Z"
      fill={color}
    />
    <path
      d="M14.2498 13.9587H13.3332C12.9915 13.9587 12.7082 13.6753 12.7082 13.3337V10.7503C12.7082 8.16699 11.8332 7.29199 9.24984 7.29199H6.6665C6.32484 7.29199 6.0415 7.00866 6.0415 6.66699V5.75033C6.0415 2.49199 7.4915 1.04199 10.7498 1.04199H14.2498C17.5082 1.04199 18.9582 2.49199 18.9582 5.75033V9.25033C18.9582 12.5087 17.5082 13.9587 14.2498 13.9587ZM13.9582 12.7087H14.2498C16.8332 12.7087 17.7082 11.8337 17.7082 9.25033V5.75033C17.7082 3.16699 16.8332 2.29199 14.2498 2.29199H10.7498C8.1665 2.29199 7.2915 3.16699 7.2915 5.75033V6.04199H9.24984C12.5082 6.04199 13.9582 7.49199 13.9582 10.7503V12.7087Z"
      fill={color}
    />
  </svg>
);
