import { FC, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Trans, useTranslation } from 'react-i18next';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { snakeCase } from 'tiny-case';
import { useTheme } from 'styled-components';
import { Nullable, SubscriptionType } from '@/shared/types/global';
import { Button, TinyText } from '@/shared/ui';
import { CoinIcon } from '@/shared/ui/static/icons/coin-icon';
import { UltraIcon } from '@/shared/ui/static/icons';
import { profileModals } from '@/features/profile-modals';
import { hideModal, showModal } from '@/entities/modal';
import { formContent } from '@/features/profile-modals/constants';
import { profileT } from '@/features/profile-modals/translations';
import { profileAPI } from '@/app/(profile)/profile/api';
import { loadOptions, updateUser } from '@/entities/profile';
import { commonModals } from '@/features/common-modals';
import { setPromotionActive } from '@/entities/matching';
import { SubscriptionPromo } from '@/ui/subscription-advantages';
import { toastService } from '@/shared/lib/toast';
import { handleVerificationLinking, referralLink } from '@/app/apiConfig';
import { SubscriptionModal } from '@/ui/subscription-modal';
import {
  BoostIcon,
  ContactIcon,
  FeedIcon,
  TopIcon,
  Cross,
  ArrowIcon,
  WarningIcon,
  BulletPointIcon,
  CopyIcon,
  LinkIcon,
  FriendIcon,
  SoulIcon,
} from './static/icons';
import {
  advantageIcons,
  coinsInstructions,
  getReferralDetails,
  IMAGE_MAPPINGS,
  promotionCategories,
  promotionTexts,
} from './constants';
import {
  Container,
  ServiceCard,
  HeadlineContainer,
  InstructionsContainer,
  Instructions,
  StyledInstructionText,
  StyledMainText,
  StyledSecondaryText,
  TitleText,
  Layout,
  CloseButton,
  ButtonWrapper,
  Wrapper,
  InstructionWrapper,
  SubscriptionContainer,
  ImageWrapper,
  BackgroundContainer,
  InstructionIcon,
  WarningContainer,
  StyledSectionText,
  StyledWarningText,
  InstructionElement,
  InstructionTextContainer,
  CopyButton,
  ReferralLinkText,
} from './styled';
import { DislikeIcon } from '@/ui/promotional-card/ui/static/dislike-icon';
import { LikeIcon } from '@/ui/promotional-card/ui/static/like-icon';

type IServicePromo = 'feed' | 'priority' | 'advertisement';
type IProfilePromo =
  | 'verification'
  | 'photos'
  | 'about'
  | 'interests'
  | 'wishes'
  | 'goals'
  | 'instagram';
export type promotionType =
  | IServicePromo
  | IProfilePromo
  | 'subscription'
  | 'warning'
  | 'referral'
  | 'likes'
  | 'feedback';
export type PromotionCategory =
  | 'service'
  | 'profile'
  | 'subscription'
  | 'warning'
  | 'referral'
  | 'likes'
  | 'unknown';

interface PromotionalCardProps {
  type: promotionType;
  reward?: Nullable<number>;
}

const getPromotionCategory = (type: promotionType): PromotionCategory => {
  return (
    (Object.keys(promotionCategories) as PromotionCategory[]).find(category =>
      promotionCategories[category].includes(type),
    ) || 'unknown'
  );
};

const PromotionImage: FC<{
  imageKey: keyof typeof IMAGE_MAPPINGS;
  width?: number;
  height?: number;
}> = ({ imageKey, width = 500, height = 500 }) => (
  <ImageWrapper
    src={IMAGE_MAPPINGS[imageKey].src}
    width={width}
    height={height}
    alt={IMAGE_MAPPINGS[imageKey].alt}
  />
);

export const getStepThreeDescription = (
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
    <Trans i18nKey="referral.step3.description.coins" t={t} />
  ) : (
    <Trans
      i18nKey="referral.step3.description.ultra"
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

const serviceModal: { [key: string]: FC } = {
  feed: commonModals.publish,
  priority: commonModals.priority,
  advertisement: commonModals.profileAdvertisement,
};

export const PromotionalCard: FC<PromotionalCardProps> = ({
  type,
  reward,
  index,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('bonuses');
  const texts = promotionTexts(t);

  const user = useSelector(state => state.profile.user);

  const { colors } = useTheme();
  const { push } = useRouter();

  const promotionCategory = useMemo(() => getPromotionCategory(type), [type]);

  const details =
    type === 'referral'
      ? getReferralDetails(user.currentSubscription, colors, t, dispatch)
      : null;

  const onFinishEdit = async (key: string, newValue: string | string[]) => {
    const formData = new FormData();

    formData.append(snakeCase(key), newValue);

    await profileAPI.updateUser(formData);

    dispatch(updateUser({ [key]: newValue }));

    await toastService.show({
      type: 'success',
      title: 'Отлично!',
      description: `Поле  ${
        profileT.modals.edit.labels[snakeCase(key)]
      } успешно изменено`,
    });
    dispatch(hideModal());
    dispatch(setPromotionActive(false));
  };

  const handleCopyToClipboard = () => {
    if (typeof window !== 'undefined' && user) {
      navigator.clipboard
        .writeText(referralLink(user.userId))
        .then(() => {
          toastService.show({
            title: t('promo.copy.success.title'),
            description: t('promo.copy.success.description'),
            type: 'success',
          });
        })
        .catch(err => {
          console.error('Ошибка при копировании: ', err);
          toastService.show({
            title: t('promo.copy.error.title'),
            description: t('promo.copy.error.description'),
            type: 'error',
          });
        });
    }
  };

  const handleGiveFeedback = (feedbackType: 'like' | 'dislike') => () => {
    const onSend = () => {
      dispatch(hideModal());
      dispatch(setPromotionActive(false));
      toastService.show({
        type: 'success',
        title: 'Ваш отзыв отправлен',
        description: 'Мы примем его к сведению!',
      });
    };

    dispatch(
      showModal({
        component: commonModals.feedback,
        props: { type: feedbackType, onSend },
        options: {},
      }),
    );
  };
  const handleHidePromo = async () => {
    profileAPI.promotionAction({ action: 'negative' }, { type });
    dispatch(setPromotionActive(false));
  };

  const handleGetPromotionAction = () => {
    profileAPI.promotionAction({ action: 'positive' }, { type });

    if (type === 'likes') {
      dispatch(setPromotionActive(false));
      return;
    }

    if (type === 'referral') {
      if (typeof window === 'undefined') return;

      const link = referralLink(user.userId);
      const message = `Привет! Хочу поделиться ссылкой на сервис знакомств «Душа Рядом». Это не обычное приложение — здесь знакомятся через общие интересы, посты и любимые места, а не только по фотографиям. Писать можно прямо в Telegram! Вот ссылка: ${link}`;

      if (window.Telegram?.WebApp?.shareMessage) {
        window.Telegram.WebApp.shareMessage({ message }).catch((err: any) => {
          console.error('ShareMessage failed', err);
          handleCopyToClipboard();
        });
      } else {
        handleCopyToClipboard();
      }

      return;
    }

    if (['about', 'instagram'].includes(type)) {
      dispatch(
        showModal({
          component: profileModals.editField,
          props: {
            name: type,
            utils: formContent({}, user, profileT)[type],
            onFinishEdit,
            isMultiline: type === 'about',
          },
        }),
      );
    }
    if (['goals', 'wishes'].includes(type)) {
      dispatch(
        showModal({
          component: profileModals.editCheckbox,
          props: {
            name: type,
            utils: formContent({}, user, profileT)[type],
            onFinishEdit,
          },
        }),
      );
    }
    if (type === 'interests') {
      dispatch(
        showModal({
          component: profileModals.interests,
          props: {
            name: type,
            utils: formContent({}, user, profileT)[type],
            onFinishEdit,
          },
        }),
      );
    }
    if (getPromotionCategory(type) === 'service') {
      dispatch(
        showModal({
          component: serviceModal[type],
          options: {},
          props: {},
        }),
      );
    }
    if (getPromotionCategory(type) === 'subscription') {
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
      return;
    }
    if (type === 'photos') {
      push('/edit');
    }
    if (type === 'verification') {
      handleVerificationLinking();
    }
  };

  const renderPromotionImages = () => {
    const category = getPromotionCategory(type);

    if (category === 'service') {
      return <PromotionImage imageKey="service" />;
    }

    if (reward || type === 'referral') {
      return <PromotionImage imageKey="profile" />;
    }
    if (type === 'feedback') {
      return <PromotionImage imageKey="feedback" />;
    }

    if (type === 'likes') {
      return (
        <>
          <PromotionImage imageKey="likes" />
          <PromotionImage imageKey="likesGraphic" />
        </>
      );
    }

    return null;
  };

  const renderButtonText = () => {
    if (promotionCategory === 'profile') {
      return type === 'verification'
        ? t('promo.buttons.verify')
        : t('promo.buttons.fill');
    }

    if (promotionCategory === 'service') return t('promo.buttons.try');
    if (type === 'likes') return t('promo.buttons.continue');
    if (type === 'referral') return t('promo.buttons.invite');

    return t('promo.buttons.connect');
  };

  const onLoadOptions = async () => {
    const options = await profileAPI.getOptions({}, {}, { alwaysCache: true });

    dispatch(loadOptions(options as string[]));
  };

  useEffect(() => {
    onLoadOptions();
  }, []);

  return (
    <BackgroundContainer
      $isService={getPromotionCategory(type) === 'service'}
      $isSubscription={type === 'subscription'}
      style={{ zIndex: index }}>
      <Container
        as={
          getPromotionCategory(type) === 'service'
            ? ServiceCard
            : getPromotionCategory(type) === 'profile'
              ? Container
              : type === 'warning'
                ? WarningContainer
                : SubscriptionContainer
        }>
        <Wrapper>
          <Layout style={{ height: type === 'subscription' ? '100%' : 'auto' }}>
            <HeadlineContainer>
              {type === 'feedback' ? null : (
                <TitleText>
                  {reward
                    ? t('promo.bonusTitle', { reward })
                    : type === 'referral' 
                      ? user.currentSubscription
                        ? t('promo.referral.title')
                        : t('promo.referral.title_subscription')
                      : texts[type].title}
                  {type === 'warning' && <WarningIcon />}
                </TitleText>
              )}
              <CloseButton onClick={handleHidePromo}>
                <Cross />
              </CloseButton>
            </HeadlineContainer>

            {getPromotionCategory(type) === 'subscription' ? (
              <SubscriptionPromo />
            ) : (
              <>
                {type !== 'likes' && type !== 'referral' && (
                  <StyledSecondaryText>
                    {reward
                      ? type === 'photos'
                        ? t('promo.rewardPhotos', { reward })
                        : type === 'verification'
                          ? t('promo.rewardVerification', { reward })
                          : t('promo.rewardField', {
                              field: t(`promo.labels.${snakeCase(type)}`),
                              reward,
                            })
                      : texts[type].description}
                  </StyledSecondaryText>
                )}
                {type !== 'likes' && (
                  <InstructionsContainer>
                    {reward ? (
                      <StyledMainText>
                        {t('promo.coinsInstructions.title')}
                      </StyledMainText>
                    ) : null}
                    <Instructions>
                      {reward
                        ? coinsInstructions(t).map(instruction => {
                            const icons = {
                              feed: FeedIcon,
                              top: TopIcon,
                              contact: ContactIcon,
                              priority: BoostIcon,
                            };

                            const Icon = icons[instruction.type] ?? FeedIcon;
                            return (
                              <InstructionWrapper key={instruction.type}>
                                <InstructionIcon>
                                  <Icon />
                                </InstructionIcon>

                                <StyledInstructionText>
                                  {instruction.text}
                                </StyledInstructionText>
                              </InstructionWrapper>
                            );
                          })
                        : type === 'warning'
                          ? texts[type].details.map(el => (
                              <div key={el.title}>
                                <StyledSectionText>
                                  <BulletPointIcon />
                                  {el.title}
                                </StyledSectionText>
                                <StyledWarningText>
                                  {el.description}
                                </StyledWarningText>
                              </div>
                            ))
                          : texts[type].list?.map(advantage => {
                              const Icon =
                                advantageIcons[advantage.type] ?? SoulIcon;
                              return (
                                <InstructionWrapper key={advantage.text}>
                                  <InstructionIcon>
                                    <Icon color={colors.surfaceStatic} />
                                  </InstructionIcon>
                                  <InstructionTextContainer>
                                    <StyledInstructionText>
                                      {advantage.text}
                                    </StyledInstructionText>
                                  </InstructionTextContainer>
                                </InstructionWrapper>
                              );
                            })}

                      {type === 'referral' &&
                        details.map((el, index) => {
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
                                <StyledMainText>{el.title}</StyledMainText>
                                <StyledWarningText>
                                  {el.description}
                                </StyledWarningText>
                              </InstructionTextContainer>
                            </InstructionElement>
                          );
                        })}
                    </Instructions>
                  </InstructionsContainer>
                )}
              </>
            )}
            {renderPromotionImages()}
          </Layout>
          {type === 'feedback' && (
            <div
              style={{
                zIndex: '10',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '20px',
              }}>
              <Image
                src={require('./static/feedback-logo.png')}
                width={100}
                height={100}
                alt="logo"
              />
              <TitleText
                style={{ marginTop: 0, maxWidth: '100%', textAlign: 'center' }}>
                {texts[type].title}
              </TitleText>
            </div>
          )}
          <ButtonWrapper>
            {type === 'feedback' && (
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  onClick={handleGiveFeedback('dislike')}
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    padding: '16px 24px',
                    border: '1px solid white',
                    borderRadius: '44px',
                    flex: 1,
                  }}>
                  <DislikeIcon color={colors.surfaceStatic} />
                </div>
                <div
                  onClick={handleGiveFeedback('like')}
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    padding: '16px 24px',
                    border: '1px solid white',
                    background: 'white',
                    borderRadius: '44px',
                    flex: 1,
                  }}>
                  <LikeIcon color={colors.textStatic} />
                </div>
              </div>
            )}
            {type === 'referral' && (
              <CopyButton onClick={handleCopyToClipboard}>
                <ReferralLinkText>{referralLink(user.userId)}</ReferralLinkText>
                <CopyIcon />
              </CopyButton>
            )}
            {type === 'referral' && (
              <ReferralLinkText
                style={{ fontSize: '12px', textAlign: 'center' }}>
                {t('promo.buttons.copy')}
              </ReferralLinkText>
            )}
            {type === 'likes' && (
              <TinyText style={{ color: 'white', fontSize: '13px' }}>
                {t('promo.verified_only')}
              </TinyText>
            )}
            {['referral', 'feedback'].includes(type) ? null : type !==
              'warning' ? (
              <Button onClick={handleGetPromotionAction} buttonTheme="inverted">
                {renderButtonText()}
                {type !== 'subscription' && <ArrowIcon />}
              </Button>
            ) : (
              <StyledWarningText>{texts.warning.warning}</StyledWarningText>
            )}
          </ButtonWrapper>
        </Wrapper>
      </Container>
    </BackgroundContainer>
  );
};
