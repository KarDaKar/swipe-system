import React, { FC, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTheme } from 'styled-components';
import Image from 'next/image';
import { IPerson } from '@/shared/types/matching';
import { Nullable } from '@/shared/types/global';
import { AnimatedGestureHandler } from '@/shared/ui/animated-gesture-handler';
import { showModal } from '@/entities/modal';
import { hidePopup, showPopup } from '@/entities/popup';
import { setPromotionActive } from '@/entities/matching';
import { PersonCard } from '@/ui/person-card';
import { matchingAPI } from '@/app/people/api';
import { Success } from '@/ui/success';
import { BrandText } from '@/shared/ui/empty-list';
import { commonModals } from '@/features/common-modals';
import { PromotionalCard } from '@/ui/promotional-card';
import { ContactIcon, LikeIcon } from '@/shared/ui/static/icons';
import { SkipIcon, SuperLikeIcon } from './icons';
import { CardContainer, Container } from './styled';
import { settingsAPI } from '@/shared/lib/api/settings-api';
import { toastService } from '@/shared/lib/toast';
import { cardHeight } from '@/ui/person-card/ui/styled';
import { Limit } from '@/shared/types/likes';
import Lottie from 'lottie-react';
import { MemoizedPersonCard } from '@/ui/person-card/ui';
import { GoBackIcon } from '@/ui/person-card/ui/go-back-icon';

interface CardSwiperProps {
  actions: string[];
  type: SwiperType;
}

export type SwiperType = 'all' | 'nearby' | 'online';

export const CardSwiper: FC<CardSwiperProps> = ({ actions, type }) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();

  const currentSubscription = useSelector(
    state => state.profile.user.currentSubscription,
  );
  const filter = useSelector(state => state.matching.filters.global);

  const isMissedLikeAlerted = false;
  const isPromotionActive = useSelector(
    state => state.matching.isPromotionActive,
  );
  const userCity = useSelector(state => state.profile.user.city);

  const [isLoaded, setLoaded] = useState(false);
  const [people, setPeople] = useState<IPerson[]>([]);
  const [isEndOfPeople, setEndOfPeople] = useState(false);
  const [isProfileDisabled, setProfileDisabled] = useState(false);
  const [isLimitReached, setLimitReached] = useState(false);
  const [isGlobalSearchEnabled, setGlobalSearchEnabled] = useState(false);
  const [currentPerson, setCurrentPerson] = useState<number>(-1);
  const [lastPerson, setLastPerson] = useState<Nullable<IPerson>>(null);
  const [isLikePressing, setIsLikePressing] = useState(false);
  const [swipeTrigger, setSwipeTrigger] = useState(null);
  const [swipeType, setSwipeType] = useState(null);
  const [missedLike, setMissedLike] = useState(false);
  const [motivationCard, setMotivationCard] = useState(null);
  const [isLikeDisabled, setIsLikeDisabled] = useState(false);
  const [timeTillNextLike, setTimeTillNextLike] = useState(() => {
    if (typeof window === 'undefined') return 0;

    const stored = window.localStorage.getItem('timeTillNextLike');
    return stored ? parseInt(stored, 10) : 0;
  });

  const [promotionIndex, setPromotionIndex] = useState(0);

  const handleNextPerson = async personId => {
    if (['all', 'online'].includes(type)) {
      // matchingAPI.interactions(
      //   {
      //     seen: [personId],
      //     v: 1,
      //   },
      //   { type },
      // );
    }
    setSwipeTrigger(Date.now());
    setLastPerson(people.find(person => person.userId == personId));
  };
  const handleSkipPerson = personId => {
    handleNextPerson(personId);

    if (people[currentPerson]?.hasLikedUser) {
      const goBack = () => {
        setPeople(prevState => [
          ...prevState,
          people.find(person => person.userId == personId) ??
            people[currentPerson],
        ]);
        setCurrentPerson(prevState => prevState + 1);
        setLastPerson(null);
      };

      if (!isMissedLikeAlerted) {
        setMissedLike(personId);

        return;
      }

      dispatch(
        showModal({
          component: commonModals.missedLike,
          props: {
            person: people[currentPerson],
            isBackdropHidden: true,
            goBack,
            currentSubscription,
          },
        }),
      );
    }

    setMissedLike(false);
  };

  const handleLikePerson = async personID => {
    if (isLikePressing) {
      return;
    }

    if (isLikeDisabled) {
      dispatch(
        showModal({
          component: commonModals.likesLimited,
          props: { expiresAt: timeTillNextLike },
          options: {},
        }),
      );

      return;
    }

    setIsLikePressing(true);

    try {
      await matchingAPI.interactions(
        {
          seen: [personID],
          likes: [{ user_id: personID, emotion_id: 1 }],
          v: 2,
        },
        { type },
      );
    } catch (e) {
      if (e.response.status === 425 || e.response.status === 426) {
        setIsLikeDisabled(true);
        dispatch(
          showModal({
            component: commonModals.likesLimited,
            props: { expiresAt: e.response.data.expires_at },
            options: {},
          }),
        );

        setTimeTillNextLike(e.response.data.expires_at);

        return;
      }
    }
    if (!people[currentPerson].hasLikedUser) {
      setIsLikePressing(false);
      return;
    }

    if (typeof window !== 'undefined' && window.Telegram.WebApp) {
      window.Telegram.WebApp.HapticFeedback.notificationOccurred('success');
    }

    dispatch(
      showModal({
        component: commonModals.mutualLike,
        props: {
          person:
            people.find(person => person.userId === personID) ??
            people[currentPerson],
          hasEmptyPaddings: true,
        },
      }),
    );

    setIsLikePressing(false);
  };
  const handlePreviousPerson = () => {
    const goBack = () => {
      setPeople(prevState => [...prevState, lastPerson as IPerson]);
      setCurrentPerson(prevState => prevState + 1);
      setLastPerson(null);
      setMissedLike(false);
    };

    if (!lastPerson || currentPerson === people.length) {
      return;
    }
    if (type === 'online' || type === 'nearby') {
      goBack();
      return;
    }
    if (!currentSubscription) {
      dispatch(
        showPopup({
          component: commonModals.returnPreviousPerson,
          props: {
            goBack,
          },
        }),
      );

      return;
    }

    goBack();
  };
  const handleSuperLike = id => {
    const { userId, name } =
      people.find(person => person.userId == id) ?? people[currentPerson];

    dispatch(
      showModal({
        component: commonModals.superLike,
        options: {},
        props: { userId, name },
      }),
    );
  };

  const onCardLeftScreen = (userId: string) => {
    setPeople(prev => prev?.filter(p => p.userId != userId));
    setCurrentPerson(prev => prev - 1);

    setTimeout(() => {
      setSwipeType(null);
      setSwipeTrigger(null);
    }, 350);

    if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
      window.Telegram.WebApp.HapticFeedback.impactOccurred('soft');
    }
  };

  const handlePurchaseContact = id => {
    const current =
      people.find(person => person.userId == id) ?? people[currentPerson];
    if (current.contacts?.includes('username')) {
      if (typeof window === 'undefined') return;

      const externalLink = document.createElement('a');
      externalLink.href = `https://t.me/${current.username}`;
      externalLink.target = '_blank';
      externalLink.click();

      return;
    }
    dispatch(
      showModal({
        component: commonModals.purchaseContact,
        options: {},
        props: { contact: 1, person: current, section: type },
      }),
    );
  };

  const defaultActions = [
    {
      type: 'skip',
      onAction: handleSkipPerson,
      Icon: SkipIcon,
      iconColor: colors.surfaceEdge,
    },
    {
      type: 'back',
      onAction: handlePreviousPerson,
      Icon: GoBackIcon,
      isDisabled: !lastPerson,
    },
    {
      type: 'contact',
      onAction: handlePurchaseContact,
      Icon: ContactIcon,
      iconColor: colors.surfaceBrand,
    },
    {
      type: 'superLike',
      onAction: handleSuperLike,
      Icon: SuperLikeIcon,
      background: colors.surfaceBrand,
      iconColor: colors.surfaceBrand,
    },
    {
      type: 'like',
      onAction: handleLikePerson,
      Icon: LikeIcon,
      iconColor: colors.surfaceError,
      isDisabled: isLikePressing,
      isLimited: isLikeDisabled,
    },
  ];

  const onLoadPeople = async () => {
    try {
      setLoaded(false);
      setLimitReached(false);
      setSwipeTrigger(null);
      setSwipeType(null);

      const { people: currentPeople, motivation } =
        await matchingAPI.peopleList({}, { type }, { forceRefresh: true });

      setPeople(currentPeople);
      setPromotionIndex(currentPeople.length - currentPeople.length / 2 - 1);
      setCurrentPerson(currentPeople?.length - 1);
      setMotivationCard(motivation);
      dispatch(setPromotionActive(Boolean(motivation)));

      setLoaded(true);
    } catch (e: any) {
      if (e.response.status === 424) {
        setProfileDisabled(e.response.data.key_error == 0);
        setLimitReached(e.response.data.key_error != 0);

        setLoaded(true);
        setPeople(e.response.data.last_user);
      }

      if (e.response.status === 425) {
        if (!e.response.data.globalSearch) {
          setGlobalSearchEnabled(true);
        }

        setEndOfPeople(true);
        setLoaded(true);
      }
    }
  };

  useEffect(() => {
    setEndOfPeople(false);
    setLimitReached(false);
    setLastPerson(null);
  }, [type]);

  useEffect(() => {
    if (people.length) {
      return;
    }

    if (currentPerson < 0) {
      setTimeout(() => {
        onLoadPeople();
      }, 300);
    }
  }, [currentPerson, type, isGlobalSearchEnabled]);

  useEffect(() => {
    if ((people.length > 0 || isEndOfPeople) && type) {
      onLoadPeople();
    }
  }, [filter, type, isEndOfPeople, isGlobalSearchEnabled]);

  const prevCityRef = useRef<number | null>(userCity?.value);

  useEffect(() => {
    if (!userCity || !prevCityRef.current) {
      return;
    }
    if (prevCityRef.current !== userCity?.value) {
      prevCityRef.current = userCity?.value;
      setEndOfPeople(false);
      onLoadPeople();
    }
  }, [userCity?.value]);

  useEffect(() => {
    setSwipeTrigger(null);
    setSwipeType(null);
  }, [type]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(
        'timeTillNextLike',
        timeTillNextLike.toString(),
      );
    }
  }, [timeTillNextLike]);

  useEffect(() => {
    if (!isProfileDisabled) {
      return;
    }

    dispatch(
      showModal({
        component: commonModals.accessLimited,
        props: {
          limitCause: Limit[Limit.DISABLED],
        },
      }),
    );
  }, [isProfileDisabled]);

  useEffect(() => {
    if (!isLimitReached) {
      return;
    }

    dispatch(
      showModal({
        component: commonModals.subscriptionBasedLimit,
        props: {
          limitCause: Limit[Limit.LIMIT_EXCEEDED],
        },
      }),
    );
  }, [isLimitReached]);

  if (!isLoaded) {
    return (
      <Container
        style={{
          marginTop: '15svh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Lottie
          animationData={require('./rateheart.json')}
          loop
          autoplay
          style={{
            width: '200px',
          }}
        />
      </Container>
    );
  }

  const labels = {
    limit_reached_matching: 'Лимит по просмотру анкет на сегодня закончился',
    limit_reached_likes: 'Лимит по просмотру лайков на сегодня закончился',
    profile_disabled: 'Твоя анкета не размещена',
  };

  if ((isProfileDisabled || isLimitReached) && people.length > 0) {
    return (
      <Container style={{ paddingTop: '0' }}>
        <CardContainer>
          <AnimatedGestureHandler
            onSwipeLeft={() => null}
            onSwipeRight={() => null}
            onSwipeEnd={null}
            swipeType={swipeType}
            swipeTrigger={swipeTrigger}
            isLikeDisabled={isLikeDisabled}>
            <PersonCard
              person={people[0]}
              isVisible
              section="all"
              isDisabled
              actions={actions}
              defaultActions={defaultActions}
            />
          </AnimatedGestureHandler>
        </CardContainer>
      </Container>
    );
  }

  if (isLimitReached || isProfileDisabled) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          marginTop: '20svh',
          alignItems: 'center',
        }}>
        <BrandText>
          {isProfileDisabled
            ? labels.profile_disabled
            : labels.limit_reached_matching}
        </BrandText>
        <Image
          src={require('@/shared/ui/static/images/mira-sad.png')}
          alt="Закончились просмотры"
          width={300}
          height={300}
        />
      </div>
    );
  }

  const sendClearHistory = async () => {
    try {
      await settingsAPI.clearHistory();
      await toastService.show({
        title: 'Отлично!',
        description: 'История просмотров очищена',
        type: 'information',
      });
      dispatch(hidePopup());
      onLoadPeople();

      return;
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  if (isEndOfPeople) {
    return (
      <Container
        style={{
          marginTop: '0svh',
          justifySelf: 'flex-end',
          height: cardHeight(),
        }}>
        <Success
          header="Кажется, анкеты закончились..."
          route="/people"
          text="Обязательно возвращайся чуть позже"
          buttonText="К началу анкет"
          hasPicture
          hasClearingOption
          isGlobalSearchEnabled={isGlobalSearchEnabled}
          setGlobalSearchEnabled={setGlobalSearchEnabled}
          sendClearHistory={sendClearHistory}
          hasButton={false}
        />
      </Container>
    );
  }
  const conditionsForPromo = motivationCard && isPromotionActive;

  return (
    <Container>
      <CardContainer>
        {conditionsForPromo && promotionIndex > people.length ? (
          <PromotionalCard
            index={promotionIndex + 29}
            type={motivationCard?.type ?? 'feedback'}
            reward={motivationCard?.reward}
          />
        ) : (
          <AnimatedGestureHandler
            onSwipeLeft={handleSkipPerson}
            swipeType={swipeType}
            swipeTrigger={swipeTrigger}
            onSwipeRight={handleLikePerson}
            onSwipeEnd={id => onCardLeftScreen(id)}
            isLikeDisabled={isLikeDisabled}>
            {people.map(person => (
              <MemoizedPersonCard
                key={String(person.userId)}
                actions={actions}
                defaultActions={defaultActions}
                onCardLeftScreen={id => onCardLeftScreen(id)}
                person={person}
                setSwipeType={setSwipeType}
                setSwipeTrigger={setSwipeTrigger}
                section={type}
                onGoBack={handlePreviousPerson}
                isVisible={true}
                missedLike={missedLike}
                hasGoBack={Boolean(lastPerson)}
                isPreloading={true}
              />
            ))}
          </AnimatedGestureHandler>
        )}
      </CardContainer>
    </Container>
  );
};
