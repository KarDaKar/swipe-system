import { FC, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useTheme } from 'styled-components';
import { format, fromUnixTime } from 'date-fns';
import { UltraIcon, VipIcon } from '@/shared/ui/static/icons';
import { Button, LinkText } from '@/shared/ui';
import { hideModal, showModal } from '@/entities/modal';
import { ISubscription } from '@/shared/types/shop';
import { commonModals } from '@/features/common-modals';
import { shopAPI } from '@/features/shop/api';
import { handlePaymentSupport } from '@/app/apiConfig';
import { useTelegramDetection, useTelegramMiniApp } from '@/shared/lib/hooks';
import {
  ContactsIcon,
  GoBackIcon,
  InvisibleIcon,
  LikesIcon,
  RatingIcon,
  ViewsIcon,
  FeedIcon,
  InviteIcon,
  MapIcon,
} from './icons';
import {
  Container,
  GradientContainer,
  Wrapper,
  LabelContainer,
  Label,
  LabelWrapper,
  TagText,
  TagWrapper,
  PriceTag,
  PriceText,
  PriceLabel,
  SubscriptionDescription,
  HeaderContainer,
  CardContainer,
  AdvantagesContainer,
  Advantage,
  IconContainer,
  TextContainer,
  AdvantageDescription,
  SubscriptionIcon,
  AdvantageTitle,
  SubscriptionDescriptionSecondary,
  ButtonWrapper,
  BestPriceLabel,
} from './styled';
import { toastService } from '@/shared/lib/toast';

interface SubscriptionCardProps {
  subscription: ISubscription;
  isActive: boolean;
  isSingular?: boolean;
  isPurchaseDisabled?: boolean;
  isPause?: boolean;
  hasPurchase?: boolean;
}

export const SubscriptionCard: FC<SubscriptionCardProps> = ({
  subscription,
  isActive = true,
  isSingular = false,
  isPause = false,
  isPurchaseDisabled = false,
  hasPurchase = true,
}) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const [t] = useTranslation('shop', { keyPrefix: 'modals.subscription' });

  const currentSubscription = useSelector(
    state => state.profile.user.currentSubscription,
  );
  const userID = useSelector(state => state.profile.user.userId);

  const { name, prices, isTopSeller, advantages, id } = subscription;

  const isTelegramMiniApp = useTelegramDetection();

  const [selectedTerm, setSelectedTerm] = useState(
    () =>
      prices?.find(item => item.price !== item.nextPrice)?.id ||
      prices.find(item => item.term === 30).id,
  );
  const selectedPeriod = prices?.find(item => item.id === selectedTerm).term;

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

  const tagContent =
    currentSubscription && currentSubscription.id === id
      ? t('subscription_is_due', {
          date: format(
            fromUnixTime(currentSubscription!.subscriptionEnd),
            'dd.MM.yyy',
          ),
        })
      : null;

  const handleShowSubscriptionModal = async () => {
    if (isPause) {
      if (subscription.isRecurrent) {
        dispatch(
          showModal({
            component: commonModals.pauseSubscription,
            options: {},
            props: {},
          }),
        );
      }
      return;
    }

    dispatch(hideModal());

    if (!isTelegramMiniApp) {
      dispatch(
        showModal({
          component: commonModals.paymentOptions,
          props: {
            purchaseType: 'subscribe',
            term: selectedPeriod,
            price: prices.find(option => option.id === selectedTerm)?.price,
            nextPrice: prices.find(option => option.id === selectedTerm)
              ?.nextPrice,
            requestBody: {
              id: selectedTerm,
              purchaseID: subscription?.id,
            },
          },
          options: {},
        }),
      );
      return;
    }
    try {
      const { link } = await shopAPI.buySubscriptionWithStars(
        {},
        {
          user_id: userID,
          term: selectedTerm,
          subscription: subscription.id,
        },
      );

      if (typeof window === 'undefined') {
        return;
      }
      if (currentSubscription) {
        await toastService.show({
          type: 'information',
          title: 'Внимание',
          description: 'Покупая подписку, ты заменяешь предыдущую',
        });
      }

      window.Telegram.WebApp.openInvoice(link);
    } catch (err) {
      console.error('Ошибка при открытии Telegram инвойса:', err);
    }
  };

  if (!prices) {
    return null;
  }

  return (
    <CardContainer
      isSingular={isSingular}
      isShort={!hasPurchase}
      onClick={isPause ? handleShowSubscriptionModal : () => null}>
      <Container as={isTopSeller ? GradientContainer : Container}>
        <Image
          style={{
            position: 'absolute',
            width: 'calc(100% - 16px)',
            height: '100%',
            margin: '-16px 0 0 0',
            pointerEvents: 'none',
          }}
          src={isTopSeller ? require('./ultra.png') : require('./vip.png')}
          width={1000}
          height={1000}
          alt="graphic"
        />

        <HeaderContainer>
          <LabelContainer>
            <LabelWrapper>
              <Label>{name.replace(/[^a-zA-Z ]/g, '')}</Label>
              <SubscriptionIcon>
                {isTopSeller ? (
                  <UltraIcon color={colors.surfaceStatic} />
                ) : (
                  <VipIcon color={colors.surfaceStatic} />
                )}
              </SubscriptionIcon>
            </LabelWrapper>
            {tagContent ? (
              <TagWrapper>
                <TagText>{tagContent}</TagText>
              </TagWrapper>
            ) : null}
          </LabelContainer>
          <SubscriptionDescription>
            {subscription.slogan}
          </SubscriptionDescription>
          <SubscriptionDescriptionSecondary>
            {t('description')}
          </SubscriptionDescriptionSecondary>
        </HeaderContainer>

        {hasPurchase ? (
          <div style={{ margin: '0 -12px' }}>
            <Wrapper>
              {prices.map(price => (
                <PriceTag
                  isActive={price.id === selectedTerm}
                  onClick={() => {
                    setSelectedTerm(price.id);
                  }}
                  key={price.id}>
                  {(price.nextPrice !== price.price ||
                    (price.nextPrice === price.price &&
                      prices.find(
                        p => p.term === 30 && p.nextPrice !== p.price,
                      ))) && <BestPriceLabel>{t('sale')}</BestPriceLabel>}

                  <PriceLabel>
                    {t('term', {
                      term: price.term,
                      context: price.term === 1 ? 'singular' : 'plural',
                    })}
                  </PriceLabel>
                  <PriceText>
                    {price.price.toLocaleString('ru-RU')}
                    {isTelegramMiniApp ? <StarIcon /> : '₽'}
                    {price.nextPrice !== price.price ? (
                      <div
                        style={{
                          textDecoration: 'line-through',
                          opacity: 0.8,
                          fontSize: '12px',
                        }}>
                        {price.nextPrice}₽
                      </div>
                    ) : null}
                  </PriceText>
                </PriceTag>
              ))}
            </Wrapper>
          </div>
        ) : null}
      </Container>
      {isActive ? (
        <AdvantagesContainer
          isFullHeight={isSingular}
          style={{
            height: `calc(
            100svh -
            ${
              typeof window !== 'undefined' &&
              window.Telegram?.WebApp.initData &&
              ['ios', 'android'].includes(window.Telegram?.WebApp.platform)
                ? 600
                : window.innerWidth > 768
                  ? 550
                  : 520
            }px
          )`,
          }}>
          {advantages.map(advantage => {
            const Icon =
              advantagesIcons[advantage.type] ??
              (isTopSeller ? UltraIcon : VipIcon);

            return (
              <Advantage key={advantage.type}>
                <IconContainer>
                  <Icon color={colors.surfaceBrand} />
                </IconContainer>
                <TextContainer>
                  <AdvantageTitle>{advantage.title}</AdvantageTitle>
                  <AdvantageDescription>
                    {advantage.description}
                  </AdvantageDescription>
                </TextContainer>
              </Advantage>
            );
          })}
        </AdvantagesContainer>
      ) : null}
      {isActive ? (
        <ButtonWrapper>
          <Button
            disabled={isPurchaseDisabled}
            onClick={handleShowSubscriptionModal}
            // hasCallout={!isPause}
            // price={prices.find(price => price.id === selectedTerm)?.price}
            // hasCoinsAsPayment={false}
          >
            {isPause
              ? t('pause')
              : t('activate', {
                  name: subscription.name,
                  count: selectedPeriod,
                  day: t('day', { count: selectedPeriod }),
                })}
          </Button>
          {isTelegramMiniApp && (
            <LinkText
              style={{ fontFamily: 'Gilroy-Bold, sans-serif' }}
              onClick={handlePaymentSupport}>
              {t('trouble')}
            </LinkText>
          )}
        </ButtonWrapper>
      ) : null}
    </CardContainer>
  );
};

export const EmptySubscription = () => {
  const [t] = useTranslation('shop', {
    keyPrefix: 'modals.empty_subscription',
  });
  const { push } = useRouter();
  const { colors } = useTheme();

  return (
    <CardContainer isSingular isShort onClick={() => push('/shop')}>
      <Container>
        <HeaderContainer>
          <LabelContainer>
            <LabelWrapper>
              <Label>{t('title')}</Label>
              <SubscriptionIcon>
                <VipIcon color={colors.surfaceStatic} />
              </SubscriptionIcon>
              <SubscriptionIcon>
                <UltraIcon color={colors.surfaceStatic} />
              </SubscriptionIcon>
            </LabelWrapper>
          </LabelContainer>
          <SubscriptionDescription>{t('description')}</SubscriptionDescription>
          <SubscriptionDescriptionSecondary>
            {t('daily')}
          </SubscriptionDescriptionSecondary>
        </HeaderContainer>
      </Container>
    </CardContainer>
  );
};

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
    <path
      d="M11.5712 9.38498L14.1112 7.20064C14.5385 6.83365 14.3112 6.13331 13.7495 6.08731L10.4109 5.81365C10.295 5.80423 10.1839 5.76307 10.0898 5.69469C9.99571 5.62631 9.92228 5.53334 9.87755 5.42598L8.58521 2.33531C8.36788 1.81531 7.63188 1.81531 7.41455 2.33531L6.12221 5.42598C6.07748 5.53334 6.00405 5.62631 5.90997 5.69469C5.81589 5.76307 5.7048 5.80423 5.58888 5.81365L2.24988 6.08731C1.68855 6.13331 1.46121 6.83365 1.88821 7.20064L3.43088 8.52731C3.57312 8.64986 3.73908 8.74179 3.91841 8.79736C4.09774 8.85293 4.28661 8.87096 4.47321 8.85031L7.92721 8.47198C8.21121 8.44098 8.32888 8.82531 8.07621 8.95864L4.97588 10.5953C4.80283 10.6864 4.65136 10.8136 4.53169 10.9683C4.41202 11.123 4.32695 11.3016 4.28221 11.492L3.86088 13.272C3.73121 13.82 4.32688 14.253 4.80788 13.9603L7.67021 12.2193C7.87255 12.096 8.12688 12.096 8.32955 12.2193L11.1915 13.9603C11.6729 14.253 12.2682 13.8203 12.1389 13.272L11.3675 10.012C11.3407 9.89884 11.3454 9.78049 11.3814 9.66989C11.4173 9.55929 11.483 9.46072 11.5712 9.38498Z"
      fill="url(#paint0_linear_6028_32062)"
    />
    <defs>
      <linearGradient
        id="paint0_linear_6028_32062"
        x1="14"
        y1="6.5"
        x2="2"
        y2="9.5"
        gradientUnits="userSpaceOnUse">
        <stop stop-color="#FFD613" />
        <stop offset="1" stop-color="#EAC100" />
      </linearGradient>
    </defs>
  </svg>
);
