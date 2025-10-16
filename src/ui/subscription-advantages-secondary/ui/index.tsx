import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { AxiosError } from 'axios';
import { useTheme } from 'styled-components';
import {
  ContactsIcon,
  InvisibleIcon,
  LikesIcon,
  ViewsIcon,
  GoBackIcon,
} from '@/ui/subscription-advantages/ui/static/icons';
import { UltraIcon, VipIcon } from '@/shared/ui/static/icons';
import { shopAPI } from '@/features/shop/api';
import { showModal } from '@/entities/modal';
import { SubscriptionModal } from '@/ui/subscription-modal';
import { SubscriptionType } from '@/shared/types/global';
import {
  Advantage,
  AdvantageDescription,
  AdvantagesContainer,
  CardButton,
  CardButtonText,
  CardContent,
  CardHeader,
  Carousel,
  PremiumContainer,
  PriceContainer,
  PriceText,
  SubscriptionContainer,
  SubscriptionDescription,
  SubscriptionTitle,
  TitleContainer,
} from './styled';

export const SubscriptionAdvantagesSecondary = () => {
  const dispatch = useDispatch();

  const { colors } = useTheme();
  const [isLoaded, setLoaded] = useState(false);
  const [subscriptions, setSubscriptions] = useState<
    {
      id: number;
      advantages: [];
      slogan: string;
      prices: { id: number; price: number }[];
    }[]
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
      const response = await shopAPI.subscriptionsPromo(
        {},
        { type: 'short' },
        { alwaysCache: true },
      );

      setSubscriptions(response);
    } catch (e: AxiosError) {}

    setLoaded(true);
  };

  const onOpenSubscriptionDetails = subscription => () => {
    dispatch(
      showModal({
        component: SubscriptionModal,
        props: { subscription },
        options: {},
      }),
    );
  };

  useEffect(() => {
    onLoadSubscriptions();
  }, []);

  if (!isLoaded) {
    return null;
  }

  return (
    <SubscriptionContainer>
      <div style={{ margin: '0 -16px 0 0' }}>
        <Carousel>
          {[SubscriptionType.PREMIUM, SubscriptionType.BASIC].map(
            (type, index) => {
              const currentSlide = subscriptions?.find(sub => sub?.id === type);

              return (
                <div
                  key={type}
                  style={{
                    margin: `0, ${index === 1 ? '16px' : 0}, 0, ${
                      index === 0 ? '16px' : 0
                    }`,
                  }}>
                  <AdvantagesContainer
                    key={type}
                    as={
                      type === SubscriptionType.PREMIUM
                        ? PremiumContainer
                        : AdvantagesContainer
                    }>
                    <CardContent>
                      <CardHeader>
                        <div>
                          <TitleContainer>
                            <SubscriptionTitle>
                              Подписка{' '}
                              {type === SubscriptionType.PREMIUM
                                ? 'ULTRA'
                                : 'VIP'}
                            </SubscriptionTitle>
                            {type === SubscriptionType.PREMIUM ? (
                              <UltraIcon color={colors.surfaceStatic} />
                            ) : (
                              <VipIcon color={colors.surfaceStatic} />
                            )}
                          </TitleContainer>

                          <SubscriptionDescription>
                            {currentSlide?.slogan}
                          </SubscriptionDescription>
                        </div>
                        <PriceContainer>
                          <PriceText>
                            {
                              currentSlide?.prices.find(
                                price => price.term === 30,
                              )!.price
                            }
                          </PriceText>
                          <SubscriptionDescription>
                            / месяц
                          </SubscriptionDescription>
                        </PriceContainer>
                      </CardHeader>

                      {currentSlide?.advantages.slice(0, 4).map(advantage => {
                        const Icon = advantagesIcons[advantage.type] ?? VipIcon;
                        return (
                          <Advantage key={advantage.description}>
                            <Icon color={colors.surfaceStatic} />
                            <div>
                              <AdvantageDescription>
                                {advantage.description}
                              </AdvantageDescription>
                            </div>
                          </Advantage>
                        );
                      })}
                    </CardContent>

                    <CardButton
                      onClick={onOpenSubscriptionDetails(currentSlide)}>
                      <CardButtonText>Подробнее</CardButtonText>
                    </CardButton>
                  </AdvantagesContainer>
                </div>
              );
            },
          )}
        </Carousel>
      </div>
    </SubscriptionContainer>
  );
};
