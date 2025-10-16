import React, { FC, memo, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import styled, { useTheme } from 'styled-components';
import '@fancyapps/ui/dist/fancybox/fancybox.css';
import { PhotoSwiper } from '@/ui/photo-swiper';
import location from 'public/location.svg';
import online from 'public/online.svg';
import { IPerson, Limit } from '@/shared/types/matching';
import { UserVerificationStatus } from '@/shared/types/profile';
import { showModal } from '@/entities/modal';
import { PersonInformationModal } from '@/features/person-information-modal';
import { SubscriptionModal } from '@/ui/subscription-modal';
import { SubscriptionType } from '@/shared/types/global';
import { Gender } from '@/shared/types/user';
import {
  Action,
  ActionContainer,
  ActionRow,
  ActionsAnimatedRow,
} from '@/features/card-swiper/ui/styled';
import { commonModals } from '@/features/common-modals';
import { ReportIcon } from './report-icon';
import { VerifiedIcon } from './verified-icon';
import {
  ArrowButton,
  Card,
  CardInfo,
  CardInfoRow,
  CardName,
  InfoContainer,
  Subscription,
  Typography,
  DesktopWrapper,
  GoBackTooltip,
  CardDescription,
  TooltipText,
  ReadyToMeetBlock,
  ReadyToMeetText,
} from './styled';
import { TinyText } from '@/shared/ui';
import Lottie from 'lottie-react';
import { ProfileActionsModal } from '@/features/common-modals/profile-actions-modal';

interface PersonCardProps {
  person: IPerson;
  section: string;
  missedLike?: boolean;
  isVisible: boolean;
  hasReducedHeight?: boolean;
  hasGoBack?: boolean;
  onGoBack?: () => void;
  isPreloading?: boolean;
  isModalMode?: boolean;
  isDisabled?: boolean;
  actions: [];
  defaultActions: [];
  setSwipeType?: (type: string) => void;
  setSwipeTrigger?: (trigger: number) => void;
  isSwiper?: boolean;
}

export const PersonCard: FC<PersonCardProps> = ({
  person,
  section,
  actions,
  defaultActions,
  isVisible,
  missedLike,
  isPreloading = true,
  isModalMode = false,
  hasReducedHeight = false,
  isDisabled = false,
  setSwipeType,
  setSwipeTrigger,
}) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const [t] = useTranslation('matching', { keyPrefix: 'person_card' });

  const user = useSelector(state => state.profile.user);

  const isMissedLikeAlerted = false;

  const [timeTillNextLike, setTimeTillNextLike] = useState(0);

  const userGender = useSelector(state => state.profile.user.gender);

  const isSelfUser = user.userId === person.userId;
  const isEmotionMode = useSelector(state => state.matching.isEmotionMode);

  const handleShowInformation = () => {
    dispatch(
      showModal({
        component: PersonInformationModal,
        props: { person, hasEmptyPaddings: true },
      }),
    );
  };

  const handleReportModal = () => {
    dispatch(
      showModal({
        component: ProfileActionsModal,
        props: {
          userId: person.userId,
          setSwipeType,
          setSwipeTrigger,
        },
        options: {},
      }),
    );
  };

  const handleReadyToMeet = () => {
    dispatch(
      showModal({
        component: commonModals.readyToMeet,
        props: { person },
        options: {},
      }),
    );
  };

  const showLimit = () => {
    dispatch(
      showModal({
        component: commonModals.subscriptionBasedLimit,
        props: { limitCause: Limit[Limit.LIMIT_EXCEEDED] },
        options: {},
      }),
    );
  };

  const handleOpenSubscriptionModal = async () => {
    dispatch(
      showModal({
        component: SubscriptionModal,
        props: {
          subscription: person.currentSubscription,
        },
        options: {},
      }),
    );
  };

  const handleScrollToAbout = () => {
    if (isDisabled) {
      showLimit();

      return;
    }
    if (!isModalMode) {
      handleShowInformation();
    }
    const aboutFullElement = document.getElementById('about-full');

    if (aboutFullElement) {
      aboutFullElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const stored = window.localStorage.getItem('timeTillNextLike');

    if (stored) {
      setTimeTillNextLike(parseInt(stored, 10));
    }
  }, [window]);

  if (!isPreloading) {
    return;
  }

  return (
    <DesktopWrapper
      style={{
        display: isVisible ? 'flex' : 'none',
        width: !isModalMode ? 'auto' : 'auto',
      }}>
      <Card
        id="card"
        $hasReducedHeight={hasReducedHeight}
        $isModalMode={isModalMode}>
        <PhotoSwiper
          person={person}
          hasReducedHeight={hasReducedHeight}
          isModalMode={isModalMode}
        />

        <CardInfo
          $isModalMode={isModalMode || isDisabled}
          $isSelfUser={isSelfUser}>
          {person.currentSubscription && (
            <Subscription
              style={{ height: '24px', alignSelf: 'flex-start' }}
              onClick={e => {
                e.stopPropagation();
                e.preventDefault();
                handleOpenSubscriptionModal();
              }}>
              <Lottie
                animationData={
                  person.currentSubscription.id === SubscriptionType.PREMIUM
                    ? require('./ULTRA.json')
                    : require('./vip.json')
                }
                loop
                autoplay
                style={{ height: '24px', alignSelf: 'flex-start' }}
              />
            </Subscription>
          )}
          <CardName
            onClick={e => {
              e.stopPropagation();
              e.preventDefault();
              handleScrollToAbout();
            }}>
            {person.name.trim()}, {person.age}
            {person.verificationStatus === UserVerificationStatus.VERIFIED && (
              <VerifiedIcon color={colors.surfaceBrand} />
            )}
          </CardName>

          {person.about && (
            <CardDescription
              style={{
                color: 'white',
                cursor: 'pointer',
              }}
              onClick={e => {
                e.stopPropagation();
                e.preventDefault();
                handleScrollToAbout();
              }}>
              {person.about}
            </CardDescription>
          )}

          {person.readyToMeet && (
            <CardDescription
              onClick={e => {
                e.stopPropagation();
                e.preventDefault();
                handleReadyToMeet();
              }}>
              <ReadyToMeetBlock>
                <Lottie
                  animationData={require('@/ui/mini-card/ui/indicator.json')}
                  loop
                  autoplay
                  style={{ height: '8px', marginBottom: '8px' }}
                />
                <ReadyToMeetText>
                  {t('ready_to_meet', {
                    context:
                      person.gender === Gender.FEMALE ? 'female' : 'male',
                  })}{' '}
                </ReadyToMeetText>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M5.19749 12.0579C5.08665 12.0579 4.97582 12.017 4.88832 11.9295C4.71915 11.7604 4.71915 11.4804 4.88832 11.3112L8.69165 7.50788C8.97165 7.22788 8.97165 6.77288 8.69165 6.49288L4.88832 2.68954C4.71915 2.52038 4.71915 2.24038 4.88832 2.07121C5.05749 1.90204 5.33749 1.90204 5.50665 2.07121L9.30999 5.87454C9.60749 6.17204 9.77665 6.57454 9.77665 7.00038C9.77665 7.42621 9.61332 7.82871 9.30999 8.12621L5.50665 11.9295C5.41915 12.0112 5.30832 12.0579 5.19749 12.0579Z"
                    fill="white"
                  />
                </svg>
              </ReadyToMeetBlock>
            </CardDescription>
          )}

          <CardInfoRow>
            <InfoContainer>
              <Image src={location} alt="Местоположение" />
              <Typography>
                {person.distance ?? typeof person.city === 'string'
                  ? person.city
                  : person.city.label}
              </Typography>
            </InfoContainer>
            {person.online && (
              <InfoContainer>
                <Image src={online} alt="Местоположение" />
                <Typography>online</Typography>
              </InfoContainer>
            )}

            {missedLike && !isMissedLikeAlerted ? (
              <GoBackTooltip>
                <TooltipText>
                  {userGender === Gender.MALE
                    ? 'Ты пропустил симпатию'
                    : 'Ты пропустила симпатию'}
                </TooltipText>
              </GoBackTooltip>
            ) : null}

            {isModalMode ? (
              person.userId === user.userId ? null : (
                <ArrowButton onClick={handleReportModal}>
                  <ReportIcon />
                </ArrowButton>
              )
            ) : null}
          </CardInfoRow>

          {!isSelfUser ? (
            <ActionRow
              isModalMode={isModalMode}
              isSpacedBetween={actions.length > 4}>
              <ActionsAnimatedRow
                isModalMode={isModalMode}
                isSpacedBetween={
                  isEmotionMode
                    ? !isModalMode || (isModalMode && section === 'new')
                    : actions.length > 4
                }>
                {actions.map((action, index) => {
                  const currentAction = defaultActions.find(
                    act => act.type === action,
                  );
                  const Icon = currentAction.Icon;

                  const handleAction = () => {
                    if (isDisabled) {
                      showLimit();
                      return;
                    }

                    if (currentAction.isLimited) {
                      dispatch(
                        showModal({
                          component: commonModals.likesLimited,
                          props: { expiresAt: timeTillNextLike },
                          options: {},
                        }),
                      );

                      return;
                    }
                    currentAction.onAction?.(person.userId);
                    if (
                      currentAction.type === 'like' ||
                      currentAction.type === 'skip'
                    ) {
                      setSwipeType?.(
                        currentAction.type === 'skip' ? 'left' : 'right',
                      );
                      setSwipeTrigger?.(Date.now());
                    }
                    if (
                      currentAction.type === 'superLike' ||
                      currentAction.type === 'date' ||
                      currentAction.type === 'contact'
                    ) {
                      return;
                    }
                  };

                  return (
                    <ActionContainer
                      key={action}
                      style={{
                        opacity:
                          isDisabled || currentAction.isDisabled ? 0.6 : 1,
                      }}>
                      <Action
                        onClick={handleAction}
                        $primary={
                          currentAction.type === 'superLike' && !isModalMode
                        }>
                        <Icon
                          color={
                            isDisabled
                              ? colors.surfaceEdge
                              : currentAction.iconColor
                          }
                        />
                      </Action>
                      <ActionLabel>
                        {t(`actions.${currentAction.type.toLowerCase()}`)}
                      </ActionLabel>
                    </ActionContainer>
                  );
                })}
              </ActionsAnimatedRow>
            </ActionRow>
          ) : null}
        </CardInfo>
      </Card>
    </DesktopWrapper>
  );
};

const ActionLabel = styled(TinyText)`
  font-size: 10px;
  line-height: 10px;
  color: white;
`;

function shallowEqualActions(a?: any[], b?: any[]) {
  if (a === b) return true;
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

export const MemoizedPersonCard = memo(PersonCard, (prev, next) => {
  return (
    prev.person?.userId === next.person?.userId &&
    prev.person?.photos === next.person?.photos &&
    prev.isVisible === next.isVisible &&
    prev.missedLike === next.missedLike &&
    prev.hasGoBack === next.hasGoBack &&
    prev.onGoBack === next.onGoBack &&
    shallowEqualActions(prev.actions, next.actions)
  );
});
