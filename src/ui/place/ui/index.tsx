import { FC, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTheme } from 'styled-components';
import { IPlace } from '@/shared/types/places';
import { Button, MainText } from '@/shared/ui';
import { placesAPI } from '@/app/places/api';
import { showModal } from '@/entities/modal';
import { updateUser } from '@/entities/profile';
import { placesModals } from '@/features/places-modals';
import { getFormattedDate } from '@/shared/lib/helpers';
import { UserStatus } from '@/shared/types/profile';
import { updateLikesSection } from '@/entities/matching';
import {
  CheckinIcon,
  FavouriteIcon,
  LocationIcon,
  TimeIcon,
} from './static/icons';
import { SLICE_THRESHOLD } from './constants';
import {
  Wrapper,
  Photo,
  NameText,
  PlaceCredentials,
  FavoriteButton,
  AddressWrapper,
  ButtonsWrapper,
  InviteText,
  PeopleText,
  ToggleDescriptionText,
  AddressText,
  PlaceInformation,
  PlaceSpecificsWrapper,
  FavoriteToggle,
  DesktopButtonsWrapper,
  PlaceDescription,
  ActionDiscountMarker,
  InviteButton,
  Avatar,
  AvatarsWrapper,
  AvatarsCount,
  CheckinWrapper,
  CheckinButton,
  ActionDiscountBadge,
  DiscountWrapper,
  Information,
} from './styled';
import { commonModals } from '@/features/common-modals';
import { toastService } from '@/shared/lib/toast';
import { useTranslation } from 'react-i18next';

enum DateDirection {
  USER_INVITE,
  PERSON_INVITE,
}

enum DateStatus {
  PENDING,
  ACCEPTED,
}

interface PlaceProps {
  place: IPlace;
  onFavorite?: (pressedPlaceID: number) => void;
  isSelectable?: boolean;
  personID?: number;
  isShortPlace?: boolean;
  hasButtons?: boolean;
  invitationType?: DateDirection;
  invitationStatus?: DateStatus;
}

export const getSlicedString = (
  isExpanded: boolean,
  value: string,
  threshold: number,
) => {
  return !isExpanded && value.length > threshold
    ? `${value.substring(0, threshold)}...`
    : value;
};

export const Place: FC<PlaceProps> = ({
  place,
  isSelectable = false,
  personID,
  onFavorite,
  isShortPlace = false,
  hasButtons = true,
}) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const [t] = useTranslation('places', { keyPrefix: 'place' });

  const user = useSelector(state => state.profile.user);
  const { userStatus, importantData } = user;

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const slicedDescription = getSlicedString(
    isExpanded,
    place.description,
    SLICE_THRESHOLD,
  );
  const isDescriptionSlicable = place.description.length > SLICE_THRESHOLD;

  const handleToggleFavorite = async () => {
    onFavorite(place.id);
  };

  // const handleInvite = async () => {
  //   if (userStatus !== UserStatus.PLACED) {
  //     await toastService.show({
  //       title: t('unconfirmed_user.title'),
  //       description: t('unconfirmed_user.description'),
  //       type: 'error',
  //     });
  //
  //     return;
  //   }
  //
  //   if (isSelectable && personID) {
  //     try {
  //       if (importantData?.freeInvite > 0) {
  //         const { invitations: newInvitations } = await placesAPI.invite(
  //           {},
  //           { personID, placeID: place.id },
  //         );
  //
  //         await toastService.show({
  //           title: t('success.title'),
  //           description: t('success.description'),
  //           type: 'success',
  //         });
  //
  //         dispatch(updateUser({ invitations: newInvitations }));
  //         return;
  //       }
  //
  //       dispatch(
  //         showModal({
  //           component: commonModals.paymentOptions,
  //           props: {
  //             purchaseType: 'invite',
  //             balance: user.balance,
  //             price: 50,
  //             requestBody: {
  //               id: personID,
  //               purchaseID: place.id,
  //             },
  //           },
  //         }),
  //       );
  //     } catch (e: any) {
  //       if (e.response.status === 424) {
  //         await toastService.show({
  //           title: t('duplicate_invite.title'),
  //           description: t('duplicate_invite.description'),
  //           type: 'error',
  //         });
  //       }
  //     }
  //
  //     return;
  //   }
  //
  //   dispatch(
  //     showModal({
  //       component: placesModals.invitePeople,
  //       props: { placeName: place.title, placeID: place.id },
  //       options: {},
  //     }),
  //   );
  // };
  const handleOpenPeopleAddedPlaceModal = () => {
    dispatch(
      showModal({
        component: placesModals.peopleAddedPlace,
        props: { place },
        options: {},
      }),
    );
  };
  const handleLookForCompany = () => {
    dispatch(
      showModal({
        component: placesModals.company,
        props: { placeID: place.id },
        options: {},
      }),
    );
  };

  const handleCheckIn = () => {
    dispatch(showModal({ component: placesModals.checkin, props: { place } }));
  };

  const handleToggleDescription = () => setIsExpanded(prevState => !prevState);

  const renderDiscounts = type => {
    if (
      (type === 'invite' && +importantData?.freeInvite < 1) ||
      (type === 'company' && +importantData?.freeCompany < 1)
    ) {
      return null;
    }

    if (type === 'company') {
      return (
        <ActionDiscountBadge>
          {t('free_usage', {
            number: +importantData?.freeCompany,
          })}
        </ActionDiscountBadge>
      );
    }

    return <ActionDiscountMarker />;
  };
  const renderButtons = () => {
    if (!hasButtons) {
      return;
    }
    if (isShortPlace) {
      const handleAnswer = (answer: 'confirm' | 'cancel') => async () => {
        try {
          if (place.isAccept) {
            if (answer === 'cancel') {
              return;
            }
            // это поиск компании
            await placesAPI.answerCompany({
              place_id: place.placeId,
              person_id: place.personId,
            });
          } else {
            // это свидание
            await placesAPI.answer(
              {},
              {
                inviteId: place.inviteId,
                answer,
              },
            );
          }

          if (typeof window === 'undefined') {
            return;
          }

          await toastService.show({
            title: 'Отлично!',
            description: 'Ответ на приглашение отправлен',
            type: 'success',
          });
          window.location.reload();
          dispatch(updateLikesSection('invites'));
        } catch (error) {
          console.error('Ошибка обработки ответа:', error);
        }
      };

      if (
        place.isAccept ||
        (place.status === DateStatus.PENDING &&
          place.type === DateDirection.PERSON_INVITE)
      ) {
        return (
          <ButtonsWrapper $layout>
            {!place.isAccept && (
              <Button
                isSmall
                onClick={handleAnswer('cancel')}
                buttonTheme="secondary">
                <PeopleText>Отклонить</PeopleText>
              </Button>
            )}
            <Button isSmall={!place.isAccept} onClick={handleAnswer('confirm')}>
              <InviteText>Принять</InviteText>
            </Button>
          </ButtonsWrapper>
        );
      }

      return null;
    }

    if (place.favoritesCount < 1) {
      return (
        <DesktopButtonsWrapper>
          <ButtonsWrapper
            $layout
            style={{ alignSelf: 'flex-end', width: '100%' }}>
            <CheckinWrapper style={{ flex: '1', justifyContent: 'center' }}>
              {/* <InviteButton onClick={handleInvite} style={{ flex: '1' }}>*/}
              {/*  {t('button_invite')}*/}
              {/*  {renderDiscounts('invite')}*/}
              {/* </InviteButton>*/}
              <CheckinButton onClick={handleCheckIn}>
                Я сейчас здесь
                <CheckinIcon color={colors.surfaceContrast} />
              </CheckinButton>
            </CheckinWrapper>
          </ButtonsWrapper>
          {!isSelectable && (
            <Button onClick={handleLookForCompany}>
              <DiscountWrapper
                style={{
                  justifyContent:
                    +importantData?.freeCompany < 1
                      ? 'center'
                      : 'space-between',
                }}>
                <InviteText>{t('button_find_company')}</InviteText>
                {renderDiscounts('company')}
              </DiscountWrapper>
            </Button>
          )}
        </DesktopButtonsWrapper>
      );
    }

    return (
      <DesktopButtonsWrapper>
        <ButtonsWrapper>
          <AvatarsWrapper onClick={handleOpenPeopleAddedPlaceModal}>
            {place.peoplePhotos.slice(0, 3).map((photo, index) => (
              <Avatar
                style={{ marginLeft: index === 0 ? '0' : '-8px' }}
                $isSmall
                key={photo}
                src={photo}
                width={40}
                height={40}
                alt={photo}
              />
            ))}
            {place.favoritesCount > 3 && (
              <AvatarsCount style={{ marginLeft: '-8px' }}>
                +{place.favoritesCount - 3}
              </AvatarsCount>
            )}
          </AvatarsWrapper>

          <CheckinWrapper>
            <CheckinButton onClick={handleCheckIn}>
              Я сейчас здесь
              <CheckinIcon color={colors.surfaceContrast} />
            </CheckinButton>
          </CheckinWrapper>
        </ButtonsWrapper>
        <Button onClick={handleLookForCompany}>
          <DiscountWrapper
            style={{
              justifyContent:
                +importantData?.freeCompany < 1 ? 'center' : 'space-between',
            }}>
            <InviteText>{t('button_find_company')}</InviteText>
            {renderDiscounts('company')}
          </DiscountWrapper>
        </Button>
      </DesktopButtonsWrapper>
    );
  };

  return (
    <div>
      <div style={{ position: 'relative', width: '100%' }}>
        <Photo
          isShort={isShortPlace}
          src={place.photos[currentSlide]}
          alt="Место"
          quality={90}
          width={1000}
          height={1000}
        />
        {!isSelectable && !isShortPlace && onFavorite && (
          <FavoriteButton onClick={handleToggleFavorite}>
            <FavoriteToggle>
              <FavouriteIcon
                stroke={
                  colors[place.isFavorite ? 'surfaceError' : 'textStatic']
                }
                color={place.isFavorite ? colors.surfaceError : 'transparent'}
              />
            </FavoriteToggle>
          </FavoriteButton>
        )}
        <PlaceInformation isShort={isShortPlace}>
          <Information isShort={isShortPlace}>
            <PlaceCredentials>
              <NameText>{place.title}</NameText>
              <PlaceSpecificsWrapper>
                <AddressWrapper>
                  <LocationIcon color={colors.surfaceStatic} />
                  <AddressText>{place.address}</AddressText>
                </AddressWrapper>
                {place.time && (
                  <AddressWrapper>
                    <TimeIcon />
                    <AddressText>{getFormattedDate(place.time)}</AddressText>
                  </AddressWrapper>
                )}
              </PlaceSpecificsWrapper>
            </PlaceCredentials>
          </Information>
        </PlaceInformation>
      </div>
      <Wrapper>
        <PlaceDescription onClick={handleToggleDescription}>
          <MainText>{slicedDescription}</MainText>
          {isDescriptionSlicable && (
            <ToggleDescriptionText>
              {t(`button_${isExpanded ? 'hide' : 'expand'}`)}
            </ToggleDescriptionText>
          )}
        </PlaceDescription>
        {renderButtons()}
      </Wrapper>
    </div>
  );
};
