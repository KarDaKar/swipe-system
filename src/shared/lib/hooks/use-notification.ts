import { useEffect, useRef } from 'react';
import io from 'socket.io-client';
import { useDispatch, useSelector } from 'react-redux';
import { updateUser } from '@/entities/profile';
import camelCase from 'lodash/camelCase';
import { toastService } from '@/shared/lib/toast';
import { socketURL } from '@/app/apiConfig';
import { setSocket } from '@/entities/socket';
import { updateCard } from '@/entities/card';

export const convertKeysToCamelCase = <T>(data: T): T => {
  if (Array.isArray(data)) {
    return data.map(item => convertKeysToCamelCase(item)) as T;
  }

  if (typeof data === 'object' && data !== null) {
    const converted = {} as T;

    Object.keys(data).forEach(key => {
      const camelCaseKey = camelCase(key);

      converted[camelCaseKey as keyof T] = convertKeysToCamelCase(
        data[key as keyof T],
      );
    });

    return converted;
  }

  return data;
};

export const useNotification = () => {
  const dispatch = useDispatch();
  const userId = useSelector(state => state.profile.user?.userId);
  const socketRef = useRef(null);

  useEffect(() => {
    if (!userId) return;

    socketRef.current = io(socketURL, {
      path: '/socket.io/',
      query: { user_id: userId },
    });

    dispatch(setSocket(socketRef.current));

    socketRef.current.on('user_notification', data => {
      try {
        const notification = data;
        const notificationData = notification.notification_data;

        if (
          notification.important_data?.balance ||
          notification.important_data.balance === 0
        ) {
          console.log('notificationData', notification.important_data);

          dispatch(
            updateUser({
              importantData: convertKeysToCamelCase(
                notification.important_data,
              ),
              balance: notification.important_data.balance,
              cause: notification.important_data.cause,
              userStatus: notification.important_data.user_status,
              currentSubscription: convertKeysToCamelCase(
                notification.important_data.current_subscription,
              ),
              verificationStatus:
                notification.important_data.verification_status,
            }),
          );
        }
        if (notificationData) {
          toastService.show({
            type: notificationData?.result ?? 'information',
            title: notificationData.title,
            description: notificationData.description,
            notification: convertKeysToCamelCase(notificationData),
          });
        }
      } catch (error) {
        console.error('Ошибка обработки уведомления:', error);
      }
    });

    socketRef.current.on('user_add_card', data => {
      try {
        if (data) {
          const card = convertKeysToCamelCase(data);
          dispatch(updateCard(card));

          toastService.show({
            type: 'success',
            title: 'Отлично!',
            description: `Добавлена карта ${card.type} •••• ${card.lastDigits}`,
          });
        }
      } catch (error) {
        console.error('Ошибка обработки добавления карты:', error);
      }
    });

    const handleNewMessage = ({ chat, message }: any) => {
      if (typeof window === 'undefined') {
        return null;
      }

      const path = window?.location.pathname;
      const match = path.match(/^\/chats\/(\d+)$/);

      const currentChatId = match?.[1];

      if (currentChatId === chat.chat_id?.toString()) return;

      toastService.show({
        type: 'information',
        title: 'Новое сообщение',
        description: message.content,
        notification: {
          type: 'new_message',
          personAvatar: chat.photo,
          chatId: chat.chat_id,
        },
      });
    };

    socketRef.current.on('new_message', handleNewMessage);

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [userId]);
};
