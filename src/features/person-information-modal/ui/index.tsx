import { FC, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Image from 'next/image';
import Link from 'next/link';
import { AxiosError } from 'axios';
import { useTheme } from 'styled-components';
import {
  DescContainer,
  DescriptionLabel,
  DescriptionPart,
  DescriptionText,
  FeedAdButton,
  FeedAdContainer,
  FeedAdText,
  PersonNameWrapper,
  PlaceButtonText,
  SocialButton,
  SocialsContainer,
  SocialsWrapper,
  SocialTypo,
  WishContainer,
  WishesWrapper,
  WishTypo,
} from '@/features/card-swiper/ui/styled';
import telegram from 'public/telegram-purple.svg';
import instagram from 'public/insta-purple.svg';
import { Button, MainText, TinyText } from '@/shared/ui';
import { IPerson } from '@/shared/types/matching';
import { PersonCard } from '@/ui/person-card';
import { hideModal, showModal } from '@/entities/modal';
import { Nullable } from '@/shared/types/global';
import { IPlace } from '@/shared/types/places';
import { placesAPI } from '@/app/places/api';
import { updateUser } from '@/entities/profile';
import { UserStatus } from '@/shared/types/profile';
import { profileAPI } from '@/app/(profile)/profile/api';
import {
  InviteIcon,
  SkipIcon,
  SuperLikeIcon,
} from '@/features/card-swiper/ui/icons';
import { commonModals } from '@/features/common-modals';
import { placesModals } from '@/features/places-modals';
import { RulerIcon, WeightsIcon } from './static/icons';
import { Gender } from '@/shared/types/user';
import {
  PiscesIcon,
  AquariusIcon,
  AriesIcon,
  CancerIcon,
  CapricornIcon,
  GeminiIcon,
  LeoIcon,
  LibraIcon,
  SagittariusIcon,
  ScorpioIcon,
  TaurusIcon,
  VirgoIcon,
} from '@/shared/ui/static/zodiac-icons';
import {
  CompatibilityIcon,
  ContactIcon,
  LikeIcon,
} from '@/shared/ui/static/icons';
import { toastService } from '@/shared/lib/toast';
import { useTranslation } from 'react-i18next';

interface PersonInformationModalProps {
  person: IPerson;
  section: string;
  place?: Nullable<IPlace>;
  onInteraction?: () => void;
  isDesktop?: boolean;
  isPageMode?: boolean;
}

export const PersonInformationModal: FC<PersonInformationModalProps> = ({
  person,
  section = 'all',
  place = null,
  isDesktop = false,
  isPageMode = false,
  onInteraction = () => null,
}) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const [t] = useTranslation('matching', {
    keyPrefix: 'modals.full_card',
  });

  const user = useSelector(state => state.profile.user);
  const isConfirmedUser = user.userStatus === UserStatus.PLACED;
  const isSelfUser = user.userId === person.userId;
  const invitations = user.invitations;

  const [isLikeAllowed, setLikeAllowed] = useState(
    section === 'new' && person.likeAllowed,
  );
  const [swipeTrigger, setSwipeTrigger] = useState(null);
  const [swipeType, setSwipeType] = useState(null);

  const { goals: userGoals, wishes: userWishes } = user;

  const personal = [...person.goals, ...person.wishes].filter(
    field => field !== null,
  );
  const userPersonal =
    user && userWishes && userGoals ? [...userWishes, ...userGoals] : [];

  const miscellaneousInformation = [
    person.income,
    person.accommodation,
    person.kids,
    person.religion,
  ].filter(field => field !== null);

  const zodiacIcons = {
    pisces: PiscesIcon,
    gemini: GeminiIcon,
    sagittarius: SagittariusIcon,
    virgo: VirgoIcon,
    taurus: TaurusIcon,
    capricorn: CapricornIcon,
    scorpio: ScorpioIcon,
    leo: LeoIcon,
    libra: LibraIcon,
    aquarius: AquariusIcon,
    aries: AriesIcon,
    cancer: CancerIcon,
  };

  const ZodiacIcon = zodiacIcons[person.zodiacSign] ?? null;

  const addSpacingBetweenRussianAndSymbols = text => {
    return text.replace(
      /([а-яА-Я])([^\sа-яА-Я])|([^\sа-яА-Я])([а-яА-Я])/g,
      '$1$3 $2$4',
    );
  };

  const getInstagramNickname = () => {
    if (!person.instagram) {
      return;
    }

    const match = person.instagram.match(
      /(?:https?:\/\/(?:www\.)?instagram\.com\/)?([\w.]+)/i,
    );
    return match ? match[1] : null;
  };

  const isWishMutual = wish => {
    return userPersonal.some(field => wish.value === field.value);
  };
  const isInterestMutual = interest => {
    return user.interests?.some(field =>
      typeof interest === 'string'
        ? interest === field
        : interest.value === field.value,
    );
  };

  const handleOpenPublishModal = () => {
    dispatch(
      showModal({
        component: commonModals.publish,
        props: {},
        options: {},
      }),
    );
  };

  const handleInvitePerson = () => {
    dispatch(
      showModal({
        component: placesModals.invitePerson,
        props: {
          personID: person.userId,
          gender: person.gender,
        },
        options: {},
      }),
    );
  };

  const handleCheckCompatibility = () => {
    dispatch(
      showModal({
        component: commonModals.compatibility,
        props: { person, section },
      }),
    );
  };

  const onInvite = async () => {
    if (!place) {
      return;
    }

    try {
      if (invitations > 0) {
        const { invitations: newInvitations } = await placesAPI.invite(
          {},
          { personID: person.userId, placeID: place.id },
        );

        await toastService.show({
          title: t('invitation_success.title'),
          description: t('invitation_success.description'),
          type: 'success',
        });

        dispatch(updateUser({ invitations: newInvitations }));
        return;
      }

      dispatch(
        showModal({
          component: commonModals.paymentOptions,
          props: {
            balance: user.balance,
            purchaseType: 'invite',
            price: 50,
            requestBody: {
              id: person.userId,
              purchaseID: place.id,
            },
          },
        }),
      );
    } catch (e: AxiosError) {
      if (!isConfirmedUser) {
        toastService.show({
          title: 'Приглашение не отправлено',
          description: 'Скорее всего ты не прошел верификацию',
          type: 'error',
        });
      }
      if (e.response.status === 423) {
        toastService.show({
          title: 'Ошибка',
          description: 'Не осталось приглашений',
          type: 'error',
        });
      }

      if (e.response.status === 424) {
        toastService.show({
          title: t('invitation_error.title'),
          description: t('invitation_error.description'),
          type: 'error',
        });
      }
    }
  };

  const handleSuperLike = () => {
    dispatch(
      showModal({
        component: commonModals.superLike,
        options: {},
        props: { userId: person.userId, name: person.name },
      }),
    );
  };

  const handleSkipPerson = async () => {
    setSwipeTrigger(Date.now());
    setSwipeType(0);

    await profileAPI.interactions({ seen_user: person.userId });

    setLikeAllowed(false);
    onInteraction?.();
    setTimeout(() => {
      dispatch(hideModal());
    }, 400);
  };

  const handleLikePerson = async (id = 1) => {
    setSwipeTrigger(Date.now());
    setSwipeType(id);

    await profileAPI.interactions({ like_user: person.userId });
    onInteraction?.();

    setTimeout(() => {
      dispatch(hideModal());
    }, 400);

    setTimeout(() => {
      if (typeof window !== 'undefined' && window.Telegram.WebApp) {
        window.Telegram.WebApp.HapticFeedback.notificationOccurred('success');
      }

      dispatch(
        showModal({
          component: commonModals.mutualLike,
          props: { person, hasEmptyPaddings: true },
          options: {},
        }),
      );
    }, 400);

    setLikeAllowed(false);
  };

  const handlePurchaseInstagram = () =>
    dispatch(
      showModal({
        component: commonModals.purchaseContact,
        props: { contact: 2, person, section },
        options: {},
      }),
    );

  const handlePurchaseContact = () => {
    if (person.contacts?.includes('username')) {
      if (typeof window === 'undefined') return;

      const externalLink = document.createElement('a');
      externalLink.href = `https://t.me/${person.username}`;
      externalLink.target = '_blank';
      externalLink.click();

      return;
    }
    dispatch(
      showModal({
        component: commonModals.purchaseContact,
        options: {},
        props: {
          contact: 1,
          person,
          section,
          hasChattingOption: section !== 'chats',
        },
      }),
    );
  };

  const actions = [
    ...(isLikeAllowed
      ? [
          {
            type: 'skip',
            direction: -1,
            color: colors.surfaceContrast,
            onAction: handleSkipPerson,
            Icon: SkipIcon,
          },
        ]
      : []),
    ...(!place && !isLikeAllowed
      ? [
          {
            type: 'date',
            direction: 0,
            onAction: handleInvitePerson,
            color: colors.surfaceStatic,
            Icon: InviteIcon,
          },
        ]
      : []),
    ...(!isLikeAllowed
      ? [
          {
            type: 'contact',
            onAction: handlePurchaseContact,
            Icon: ContactIcon,
            iconColor: colors.surfaceBrand,
          },
        ]
      : []),
    ...(!isLikeAllowed
      ? [
          {
            type: 'superLike',
            direction: 0,
            onAction: handleSuperLike,
            color: colors.surfaceStatic,
            Icon: SuperLikeIcon,
          },
        ]
      : []),
    ...(isLikeAllowed
      ? [
          {
            type: 'like',
            direction: 0,
            onAction: handleLikePerson,
            Icon: LikeIcon,
            color: colors.surfaceError,
            iconColor: colors.surfaceError,
          },
        ]
      : []),
  ];
  const actionTypes = [
    ...(isLikeAllowed ? ['skip'] : []),
    ...(!isLikeAllowed ? ['contact'] : []),
    ...(!isLikeAllowed ? ['superLike'] : []),
    ...(isLikeAllowed ? ['like'] : []),
  ];

  const emotionsActions = {
    0: handleSkipPerson,
    1: () => handleLikePerson(1),
    2: () => handleLikePerson(2),
    3: () => handleLikePerson(3),
  };

  return (
    <DescContainer
      $visible
      id="description"
      $isModalMode={!isDesktop}
      $isPageMode={isPageMode}>
      <PersonNameWrapper>
        <PersonCard
          actions={actionTypes}
          defaultActions={actions}
          emotionsActions={emotionsActions}
          person={person}
          isVisible
          isModalMode
          section={section}
        />
      </PersonNameWrapper>
      {/* {place ? (*/}
      {/*  <Button onClick={onInvite}>*/}
      {/*    <PlaceButtonText>*/}
      {/*      {t('button_invite_in', { title: place.title })}*/}
      {/*    </PlaceButtonText>*/}
      {/*  </Button>*/}
      {/* ) : null}*/}
      {person.gender !== user.gender ? (
        <Button onClick={handleCheckCompatibility} buttonTheme="auxiliary">
          <>
            <CompatibilityIcon color={colors.surfaceBrand} />
            {t('button_check_compatibility')}
          </>
        </Button>
      ) : null}
      <SocialsWrapper>
        {!isSelfUser && (
          <SocialsWrapper>
            {(person.contacts &&
              person.instagram &&
              !person.contacts?.some(contact => contact === 'instagram')) ||
              (!person.contacts && person.instagram && (
                <SocialButton onClick={handlePurchaseInstagram}>
                  <Image src={instagram} alt="" />
                  <SocialTypo>Получить Instagram</SocialTypo>
                </SocialButton>
              ))}
          </SocialsWrapper>
        )}
        {person.contacts?.length > 0 ? (
          <SocialsContainer>
            {person.contacts?.map(contact => (
              <SocialButton
                key={contact}
                as={Link}
                style={{ textDecoration: 'none' }}
                href={
                  contact === 'username'
                    ? `https://t.me/${person.username}`
                    : `https://instagram.com/${getInstagramNickname()}`
                }
                target="_blank">
                <Image
                  src={contact === 'username' ? telegram : instagram}
                  alt="соцсеть"
                />
                <SocialTypo>
                  {contact === 'instagram'
                    ? getInstagramNickname()
                    : person[contact]}
                </SocialTypo>
              </SocialButton>
            ))}
          </SocialsContainer>
        ) : null}
      </SocialsWrapper>

      {person.description && (
        <DescriptionPart>
          <DescriptionLabel>Сообщение всем</DescriptionLabel>
          <DescriptionText>
            &quot;{person.description.trim()}&quot;
          </DescriptionText>

          <FeedAdContainer>
            <FeedAdText>Отправляй сообщения, которые увидят все</FeedAdText>
            <FeedAdButton onClick={handleOpenPublishModal}>
              <MainText>Хочу также!</MainText>
            </FeedAdButton>
          </FeedAdContainer>
        </DescriptionPart>
      )}

      <DescriptionPart id="about-full">
        <DescriptionLabel>{t('about')}</DescriptionLabel>

        <DescriptionText>
          {person.about ??
            t('placeholder', {
              name: person.name,
              context: person.gender === Gender.MALE ? 'male' : 'female',
            })}
        </DescriptionText>

        {!person.about && (
          <TinyText>
            {t('purchase_contact_prompt', {
              context: person.gender === Gender.FEMALE ? 'female' : 'male',
            })}
          </TinyText>
        )}

        <WishesWrapper>
          {person.zodiacSign && (
            <WishContainer>
              <ZodiacIcon color={colors.surfaceContrast} />
              <WishTypo>{t(person.zodiacSign)}</WishTypo>
            </WishContainer>
          )}
          {person.growth && (
            <WishContainer>
              <RulerIcon color={colors.surfaceContrast} />
              <WishTypo>{person.growth} см</WishTypo>
            </WishContainer>
          )}
          {person.weight && (
            <WishContainer>
              <WeightsIcon color={colors.surfaceContrast} />
              <WishTypo>{person.weight} кг</WishTypo>
            </WishContainer>
          )}
        </WishesWrapper>
      </DescriptionPart>

      {personal?.length > 0 && (
        <DescriptionPart>
          <DescriptionLabel>{t('wishes')}</DescriptionLabel>
          <WishesWrapper>
            {personal.map((wish, index) => (
              <WishContainer key={index} $isMutual={isWishMutual(wish)}>
                <WishTypo $isMutual={isWishMutual(wish)}>{wish.label}</WishTypo>
              </WishContainer>
            ))}
          </WishesWrapper>
        </DescriptionPart>
      )}
      {person.interests?.length > 0 && (
        <DescriptionPart>
          <DescriptionLabel>{t('interests')}</DescriptionLabel>
          <WishesWrapper>
            {person.interests.map((interest, index) => (
              <WishContainer key={index} $isMutual={isInterestMutual(interest)}>
                <WishTypo $isMutual={isInterestMutual(interest)}>
                  {addSpacingBetweenRussianAndSymbols(interest.label)}
                </WishTypo>
              </WishContainer>
            ))}
          </WishesWrapper>
        </DescriptionPart>
      )}

      {miscellaneousInformation.length > 0 && (
        <DescriptionPart>
          <DescriptionLabel>{t('other')}</DescriptionLabel>
          <WishesWrapper>
            {miscellaneousInformation.map(field => (
              <WishContainer key={`misc-${field.value}-${field.label}`}>
                <WishTypo>
                  {typeof field === 'string' ? field : field.label}
                </WishTypo>
              </WishContainer>
            ))}
          </WishesWrapper>
        </DescriptionPart>
      )}
    </DescContainer>
  );
};
