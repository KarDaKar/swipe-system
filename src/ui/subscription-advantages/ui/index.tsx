import { useEffect, useRef, useState } from 'react';
import { AxiosError } from 'axios';
import { useTheme } from 'styled-components';
import { useTranslation } from 'react-i18next';
import { UltraIcon, VipIcon } from '@/shared/ui/static/icons';
import { shopAPI } from '@/features/shop/api';
import { SubscriptionType } from '@/shared/types/global';
import {
  ContactsIcon,
  InvisibleIcon,
  LikesIcon,
  GoBackIcon,
  ViewsIcon,
} from './static/icons';
import {
  AdvantagesContainer,
  SubscriptionContainer,
  SubscriptionHeadline,
  Carousel,
  Advantage,
  IconWrapper,
  AdvantageDescription,
  AdvantageTitle,
  SubscriptionLabel,
  LabelText,
  PremiumWrapper,
  BackgroundImage,
} from './styled';
import {
  FeedIcon,
  InviteIcon,
  MapIcon,
  RatingIcon,
} from '@/ui/subscription-card/ui/icons';
import { SwiperSlide } from 'swiper/react';

export const SubscriptionAdvantages = () => {
  const { colors } = useTheme();
  const [t] = useTranslation('shop', { keyPrefix: 'unlock_subscription' });

  const [isLoaded, setLoaded] = useState(false);
  const [subscriptions, setSubscriptions] = useState<
    { id: number; advantages: [] }[]
  >([]);

  const advantagesIcons = {
    likes: LikesIcon,
    views: ViewsIcon,
    invisible: InvisibleIcon,
    contacts: ContactsIcon,
    back: GoBackIcon,
  };

  const onLoadSubscriptions = async () => {
    setLoaded(false);

    try {
      const subscriptions = await shopAPI.subscriptionsPromo(
        {},
        { type: 'full' },
        { alwaysCache: true },
      );

      setSubscriptions(subscriptions);
    } catch (e: AxiosError) {}

    setLoaded(true);
  };

  useEffect(() => {
    onLoadSubscriptions();
  }, []);

  if (!isLoaded) {
    return null;
  }

  return (
    <SubscriptionContainer>
      <SubscriptionHeadline>{t('headline')}</SubscriptionHeadline>

      <div>
        <Carousel slidesPerView="auto" spaceBetween={16}>
          {[SubscriptionType.PREMIUM, SubscriptionType.BASIC].map(
            (type, index) => {
              const currentSlide = subscriptions?.find(sub => sub?.id === type);

              return (
                <SwiperSlide
                  key={type}
                  style={{
                    width: 'auto',
                    position: 'relative',
                    paddingTop: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    margin: `0, ${index === 1 ? '16px' : 0}, 0, ${
                      index === 0 ? '16px' : 0
                    }`,
                  }}>
                  <AdvantagesContainer key={type}>
                    <SubscriptionLabel
                      as={
                        type === SubscriptionType.PREMIUM
                          ? PremiumWrapper
                          : SubscriptionLabel
                      }>
                      <LabelText isPremium={type === SubscriptionType.PREMIUM}>
                        {currentSlide.name}
                      </LabelText>
                      {type === SubscriptionType.PREMIUM ? (
                        <UltraIcon color={colors.surfaceStatic} />
                      ) : (
                        <VipIcon color={colors.surfaceBrand} />
                      )}
                    </SubscriptionLabel>
                    {currentSlide?.advantages.slice(0, 4).map(advantage => {
                      const Icon =
                        advantagesIcons[advantage.type] ??
                        (type === SubscriptionType.PREMIUM
                          ? UltraIcon
                          : VipIcon);

                      return (
                        <Advantage key={advantage.description}>
                          <IconWrapper>
                            <Icon color={colors.surfaceStatic} />
                          </IconWrapper>
                          <div>
                            <AdvantageTitle>{advantage.title}</AdvantageTitle>
                            <AdvantageDescription>
                              {advantage.description}
                            </AdvantageDescription>
                          </div>
                        </Advantage>
                      );
                    })}

                    {currentSlide?.advantages.length > 4 ? (
                      <Advantage>
                        <IconWrapper>
                          <AdvantageDescription>
                            +{currentSlide?.advantages.length - 4}
                          </AdvantageDescription>
                        </IconWrapper>
                        <div>
                          <AdvantageTitle>
                            {t('moreBenefitsTitle')}
                          </AdvantageTitle>
                          <AdvantageDescription>
                            {t('moreBenefitsDescription')}
                          </AdvantageDescription>
                        </div>
                      </Advantage>
                    ) : null}
                  </AdvantagesContainer>
                </SwiperSlide>
              );
            },
          )}
        </Carousel>
      </div>
    </SubscriptionContainer>
  );
};

export const SubscriptionPromo = ({ isShort = false }) => {
  const { colors } = useTheme();
  const [t] = useTranslation('shop', { keyPrefix: 'unlock_subscription' });

  const containerRef = useRef(null);
  const [currentSubscription, setCurrentSubscription] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6); // По умолчанию 6

  const advantages = currentSubscription?.advantages ?? [];
  const displayedAdvantages = advantages.slice(0, visibleCount);
  const hiddenCount = advantages.length - visibleCount;

  const advantagesIcons = {
    likes: LikesIcon,
    views: ViewsIcon,
    invisible: InvisibleIcon,
    contacts: ContactsIcon,
    back: GoBackIcon,
    rating: RatingIcon,
    feed: FeedIcon,
    invites: InviteIcon,
    company: InviteIcon,
    map: MapIcon,
  };

  const onLoadSubscription = async () => {
    try {
      const curSubscription = await shopAPI.subscription({}, { id: 2 });
      setCurrentSubscription(curSubscription);
    } catch (e: AxiosError) {
      setCurrentSubscription(e.response.data);
    }
  };

  useEffect(() => {
    onLoadSubscription();
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver(() => {
      const containerHeight = isShort ? 300 : containerRef.current.clientHeight;
      const itemHeight = 50; // Примерная высота одной карточки
      const maxItems = Math.floor(containerHeight / itemHeight) - 1;

      setVisibleCount(Math.max(1, maxItems));
    });

    resizeObserver.observe(containerRef.current);

    return () => resizeObserver.disconnect();
  }, [currentSubscription]);

  if (!currentSubscription) {
    return null;
  }

  return (
    <div>
      <BackgroundImage
        src={require('./static/subscription.webp')}
        width={500}
        height={500}
        alt="sub"
      />
      <SubscriptionContainer
        style={{
          backgroundColor: 'transparent',
          padding: '0',
          position: 'relative',
        }}>
        <div
          ref={containerRef}
          style={{
            height: '100%',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}>
          {displayedAdvantages.map(advantage => {
            const Icon = advantagesIcons[advantage.type] ?? UltraIcon;
            return (
              <Advantage key={advantage.description}>
                <IconWrapper
                  style={{ backgroundColor: 'rgba(114, 59, 167, 0.60)' }}>
                  <Icon color={colors.surfaceStatic} />
                </IconWrapper>
                <div>
                  <AdvantageTitle>{advantage.title}</AdvantageTitle>
                  <AdvantageDescription
                    style={{ maxWidth: 'calc(100vw - 80px)' }}>
                    {advantage.description}
                  </AdvantageDescription>
                </div>
              </Advantage>
            );
          })}

          {hiddenCount > 0 && (
            <Advantage>
              <IconWrapper
                style={{ backgroundColor: 'rgba(114, 59, 167, 0.60)' }}>
                <AdvantageDescription>+{hiddenCount}</AdvantageDescription>
              </IconWrapper>
              <div>
                <AdvantageTitle>{t('moreBenefitsTitle')}</AdvantageTitle>
              </div>
            </Advantage>
          )}
        </div>
      </SubscriptionContainer>
    </div>
  );
};
