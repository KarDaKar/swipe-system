import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useTheme } from 'styled-components';
import {
  NotificationTypes,
  notificationURLs,
} from '@/shared/types/notifications';
import {
  ToastSuccessIcon,
  InviteIcon,
  GiftIcon,
  ToastErrorIcon,
  CompanyIcon,
  ModerationIcon,
  TimeIcon,
  ToastInformationIcon,
  PaymentIcon,
  NewLikeIcon,
  MutualLikeIcon,
  ArrowToastIcon,
} from '../static/icons';
import { profileAPI } from '@/app/(profile)/profile/api';
import { useDispatch } from 'react-redux';
import { hideModal, showModal } from '@/entities/modal';
import { PersonInformationModal } from '@/features/person-information-modal';
import { useRouter } from 'next/navigation';
import { updateLikesSection, updateMatchingSection } from '@/entities/matching';
import { placesModals } from '@/features/places-modals';
import { ActiveInvitationModal } from '@/features/places-modals/active-invitation-modal';
import {
  Container,
  CloseIconWrapper,
  IconWrapper,
  Wrapper,
  TextWrapper,
  TitleText,
  DescriptionText,
  Plug,
} from './styled';
import { Loader } from '@/shared/ui';
import { FC } from 'react';
import { usePersonCard } from '@/shared/lib/hooks';
import Image from 'next/image';

interface NotificationProps {
  notification?: {
    type: number;
    title: string;
    description: string;
    actionUrl?: string;
  };
}

interface CustomToastProps {
  title: string;
  description: string;
  notification?: {
    type: keyof typeof NotificationTypes;
  };
  type: 'success' | 'information' | 'error';
}

const icons = {
  success: ToastSuccessIcon,
  information: ToastInformationIcon,
  error: ToastErrorIcon,

  NEW_LIKE: NewLikeIcon,
  MUTUAL_LIKES: MutualLikeIcon,
  MODERATION: ModerationIcon,
  LIMITS: TimeIcon,
  SUBSCRIPTION: TimeIcon,
  SHOP: PaymentIcon,
  GIFT: GiftIcon,
  ACTIVE_INVITATION: InviteIcon,
  INVITE_RESULT: InviteIcon,
  NEW_RATE: NewLikeIcon,
  COMPANY: CompanyIcon,
};

const CustomToast: FC<CustomToastProps> = ({
  title,
  description,
  notification,
  type,
}) => {
  const dispatch = useDispatch();
  const { push } = useRouter();
  const { colors } = useTheme();
  const onOpenCard = usePersonCard();

  const ToastIcon =
    icons[NotificationTypes[+notification?.type] ?? type] ?? icons.information;
  const toastColor =
    colors[
      type === 'success'
        ? 'surfaceSuccess'
        : type === 'error'
          ? 'surfaceError'
          : 'surfaceBrand'
    ];

  const handleClick = async () => {
    if (!notification) return;

    toast.dismiss();

    if (notification.type === 'new_message') {
      push(`/chats/${notification.chatId}`);

      return;
    }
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

    if (+notification.type === NotificationTypes.NEW_LIKE) {
      dispatch(updateLikesSection('new'));
      push('/likes');
      return;
    }

    if (+notification.type === NotificationTypes.COMPANY) {
      const person = await profileAPI.person(
        {},
        { id: notification.person.id, section: 'all' },
      );
      dispatch(
        showModal({
          component: ActiveInvitationModal,
          props: { notification, person },
          options: {},
        }),
      );
      return;
    }

    if (+notification.type !== NotificationTypes.ACTIVE_INVITATION) {
      const currentNotification = notificationURLs[notification.type];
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

    if (!notification.status) {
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
    }
  };

  return (
    <Container
      isError={type === 'error'}
      onClick={notification ? handleClick : () => toast.dismiss()}>
      <Plug backgroundColor={toastColor} />
      <Wrapper>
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
              alt="person"
            />
          ) : (
            <ToastIcon color={toastColor} />
          )}
        </IconWrapper>
        <TextWrapper>
          <TitleText>{title}</TitleText>
          <DescriptionText>{description}</DescriptionText>
        </TextWrapper>
      </Wrapper>
      {notification && (
        <CloseIconWrapper onClick={() => toast.dismiss()}>
          <ArrowToastIcon color={colors.surfaceEdge} />
        </CloseIconWrapper>
      )}
    </Container>
  );
};

interface customToastProps {
  title: string;
  description: string;
  type: 'success' | 'information' | 'error';
  notification?: NotificationProps['notification'];
}

export const toastService = {
  show: async ({
    title,
    description,
    type,
    notification,
  }: customToastProps) => {
    const toastId = `${title}-${type}`;

    if (!toast.isActive(toastId)) {
      toast(
        <CustomToast
          title={title}
          description={description}
          type={type}
          notification={notification}
        />,
        {
          toastId,
          closeOnClick: !notification,
          position: 'top-center',
          draggablePercent: 35,
        },
      );
    }
  },
};
