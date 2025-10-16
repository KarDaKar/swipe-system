import React, { FC } from 'react';
import Image from 'next/image';
import { useTheme } from 'styled-components';
import { Emoji, InfoContainer } from '@/features/card-swiper/ui/styled';
import { IShortPerson } from '@/shared/types/matching';
import { useDispatch, useSelector } from 'react-redux';
import { SubscriptionModal } from '@/ui/subscription-modal';
import { showModal } from '@/entities/modal';
import { SubscriptionType } from '@/shared/types/global';
import { UltraIcon, VipIcon } from '@/shared/ui/static/icons';
import cityIcon from 'public/location.svg';
import {
  Card,
  CardName,
  CardInfo,
  Typography,
  Subscription,
  CardInfoRow,
  Photo,
  NoPhotos,
  PhotoPlaceholder,
  NameWrapper,
  SuperLikeLabel,
  SuperLikeText,
  SuperLikeWrapper,
  OnlineIndicator,
  UnlockButton,
} from './styled';
import { ReadyToMeetBlock, ReadyToMeetText } from '@/ui/person-card/ui/styled';
import { Gender } from '@/shared/types/user';
import { commonModals } from '@/features/common-modals';
import { useTranslation } from 'react-i18next';
import Lottie from 'lottie-react';

interface MiniCardProps {
  person: IShortPerson;
  section?: string;
  isSuperLike?: boolean;
  isSingularSuperLike?: boolean;
  isBig?: boolean;
  isCornered?: boolean;
}

export const MiniCard: FC<MiniCardProps> = ({
  person,
  section,
  isSuperLike,
  isSingularSuperLike,
  isBig = false,
  isCornered = false,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('matching', { keyPrefix: 'person_card' });

  const { colors } = useTheme();

  const likesViewsLeft = useSelector(
    state => state.profile?.user?.importantData?.likes,
  );
  const handleOpenSubscriptionModal = () => {
    dispatch(
      showModal({
        component: SubscriptionModal,
        props: { subscription: person.currentSubscription },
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

  return (
    <Card isBig={isBig}>
      {isSuperLike && !isSingularSuperLike && (
        <SuperLikeWrapper>
          <SuperLikeLabel>
            <SuperLikeText>{t('super_like')}</SuperLikeText>
          </SuperLikeLabel>
        </SuperLikeWrapper>
      )}
      {!person.photo && (
        <PhotoPlaceholder>
          <NoPhotos>
            Нет фото <Emoji>😔</Emoji>
          </NoPhotos>
        </PhotoPlaceholder>
      )}
      {(person.src || person.photo) && (
        <Photo
          src={person.photo}
          alt={person.name}
          width="400"
          height="400"
          style={{ borderRadius: isCornered ? '0' : '20px' }}
        />
      )}
      {person.currentSubscription && (
        <Subscription
          $isPremium={
            person.currentSubscription.id === SubscriptionType.PREMIUM
          }
          onClick={event => {
            event.stopPropagation();
            handleOpenSubscriptionModal();
          }}>
          {person.currentSubscription.id === SubscriptionType.PREMIUM ? (
            <UltraIcon color={colors.surfaceStatic} />
          ) : (
            <VipIcon color={colors.surfaceStatic} />
          )}
        </Subscription>
      )}

      {section === 'new' &&
        likesViewsLeft < 1 &&
        !person.isOpen &&
        !isSuperLike &&
        !isSingularSuperLike && (
          <UnlockButton>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                opacity="0.4"
                d="M7.99926 11.5667C8.59941 11.5667 9.08593 11.0802 9.08593 10.48C9.08593 9.87989 8.59941 9.39337 7.99926 9.39337C7.39911 9.39337 6.9126 9.87989 6.9126 10.48C6.9126 11.0802 7.39911 11.5667 7.99926 11.5667Z"
                fill="white"
              />
              <path
                d="M11.1002 6.29333H4.90016C2.16683 6.29333 1.3335 7.12667 1.3335 9.86V11.1C1.3335 13.8333 2.16683 14.6667 4.90016 14.6667H11.1002C13.8335 14.6667 14.6668 13.8333 14.6668 11.1V9.86C14.6668 7.12667 13.8335 6.29333 11.1002 6.29333ZM8.00016 12.4933C6.88683 12.4933 5.98683 11.5867 5.98683 10.48C5.98683 9.37334 6.88683 8.46667 8.00016 8.46667C9.1135 8.46667 10.0135 9.37334 10.0135 10.48C10.0135 11.5867 9.1135 12.4933 8.00016 12.4933Z"
                fill="white"
              />
              <path
                d="M4.74583 6.29998V5.51998C4.74583 3.56665 5.29917 2.26665 7.99917 2.26665C10.8858 2.26665 11.2525 3.67331 11.2525 4.89998C11.2525 5.15998 11.4592 5.36665 11.7192 5.36665C11.9792 5.36665 12.1858 5.15998 12.1858 4.89998C12.1858 2.53331 10.7792 1.33331 7.99917 1.33331C4.24583 1.33331 3.8125 3.71998 3.8125 5.51998V6.35331C4.0925 6.31998 4.40583 6.29998 4.74583 6.29998Z"
                fill="white"
              />
            </svg>
            Открыть
          </UnlockButton>
        )}
      <CardInfo style={{ borderRadius: isCornered ? '0' : '20px' }}>
        {((section !== 'new' && !isSuperLike) ||
          (section === 'new' && person.isOpen)) && (
          <NameWrapper>
            <CardName>
              {person.name}, {person.age}{' '}
              {person.online && section !== 'online' && <OnlineIndicator />}
            </CardName>
          </NameWrapper>
        )}

        {['online', 'new'].includes(section) ? null : (
          <CardInfoRow>
            <InfoContainer>
              <Image
                src={cityIcon}
                alt="Местоположение"
                width={14}
                height={14}
              />
              <Typography>{person.city}</Typography>
            </InfoContainer>
          </CardInfoRow>
        )}
        <CardInfoRow>
          {person.readyToMeet && section !== 'new' && (
            <div
              onClick={e => {
                e.stopPropagation();
                e.preventDefault();
                handleReadyToMeet();
              }}>
              <ReadyToMeetBlock style={{ margin: '0' }}>
                <Lottie
                  animationData={require('./indicator.json')}
                  loop
                  autoplay
                  style={{ height: '8px', marginBottom: '12px' }}
                />
                <ReadyToMeetText
                  style={{ whiteSpace: 'nowrap', fontSize: '12px' }}>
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
            </div>
          )}
        </CardInfoRow>
      </CardInfo>
    </Card>
  );
};
