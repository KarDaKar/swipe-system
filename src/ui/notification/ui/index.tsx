import { FC } from 'react';
import Image from 'next/image';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useTheme } from 'styled-components';
import {
  INotification,
  NotificationTypes,
  notificationURLs,
} from '@/shared/types/notifications';
import { getFormattedDate } from '@/shared/lib/helpers';
import { MainText, TinyText } from '@/shared/ui';
import { updateLikesSection, updateMatchingSection } from '@/entities/matching';
import { profileAPI } from '@/app/(profile)/profile/api';
import { placesModals } from '@/features/places-modals';
import { notificationsIcon } from './constants';
import { Container, ContentText, IconWrapper, Wrapper } from './styled';
import { showModal } from '@/entities/modal';
import { CheckIcon } from '@/ui/user-card/ui/static/icons';
import { usePersonCard } from '@/shared/lib/hooks';

interface NotificationProps {
  notification: INotification;
}

export const Notification: FC<NotificationProps> = ({ notification }) => {
  const dispatch = useDispatch();

  const onOpenCard = usePersonCard();
  const { colors } = useTheme();
  const { push } = useRouter();

  const { createdAt, description, type, title, actionUrl } = notification;

  const NotificationIcon =
    notificationsIcon[NotificationTypes[type].toLowerCase()] ?? CheckIcon;

  const handleNotificationEvent = async () => {
    if (
      [NotificationTypes.MUTUAL_LIKES, NotificationTypes.CHECK_IN].includes(
        notification.type,
      )
    ) {
      const sectionMap = {
        [NotificationTypes.MUTUAL_LIKES]: 'mutual',
        [NotificationTypes.CHECK_IN]: 'all',
      };

      const section = sectionMap[type];
      if (section) {
        await onOpenCard(
          notification?.person?.id ?? notification?.personId,
          section,
        )();
      }

      return;
    }

    if (
      type !== NotificationTypes.ACTIVE_INVITATION &&
      type !== NotificationTypes.COMPANY
    ) {
      const currentNotification = notificationURLs[type];
      if (currentNotification.section) {
        dispatch(
          currentNotification.url.startsWith('/likes')
            ? updateLikesSection(currentNotification.section)
            : updateMatchingSection(currentNotification.section),
        );
      }
      push(currentNotification.url);

      return;
    }

    const person = await profileAPI.person(
      {},
      { id: notification.person.id, section: 'all' },
    );

    dispatch(
      showModal({
        component: placesModals.activeInvitation,
        props: { notification, person },
        options: {},
      }),
    );
  };

  return (
    <Container onClick={handleNotificationEvent}>
      <IconWrapper>
        {notification?.personAvatar ? (
          <Image
            src={notification.personAvatar}
            width={40}
            height={40}
            style={{
              borderRadius: 100,
              objectFit: 'cover',
              background: colors.surfaceBrand,
            }}
            alt="like"
          />
        ) : (
          <NotificationIcon color={colors.surfaceBrand} />
        )}
      </IconWrapper>
      <Wrapper>
        <MainText>{title}</MainText>
        <ContentText>{description}</ContentText>
        <TinyText>{getFormattedDate(createdAt)}</TinyText>
      </Wrapper>
    </Container>
  );
};
