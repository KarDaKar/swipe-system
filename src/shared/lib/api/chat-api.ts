import {
  IOffsetPagination,
  IOffsetPaginationMeta,
} from '@/shared/types/global';
import { IShortPerson } from '@/shared/types/matching';
import { createEndpoint } from '@/shared/lib/api/index';

export const chatAPI = {
  // 1. Проверка существования чата с юзером
  checkChat: createEndpoint<{ chatId?: number }, {}, { userId: number }>(
    'profile/chats/check-chat/{userId}',
  ),
  // 2. Создание чата с пользователем
  createChat: createEndpoint<
    { chatId: number },
    {},
    { personID: number; type?: 'all' | 'feed' | 'mutual' | 'guests' }
  >('profile/chats/chat-create/{personID}?type={type}', 'POST'),
  // 3. Получение списка всех моих чатов
  myChats: createEndpoint<
    IOffsetPagination<{
      chatId: number;
      person: IShortPerson;
      preview: string;
      lastMessageTime: number;
    }>,
    {},
    { page: number }
  >('profile/chats/my?page={page}&v=2'),
  // 4. Получение сообщений внутри чата
  getChatMessages: createEndpoint<
    {
      person: {
        userId: number;
        name: string;
        age: string;
        photo: string;
      };
      data: {
        messageId: number;
        senderId: number;
        createdAt: number;
        content: string;
      }[];
      meta: IOffsetPaginationMeta;
      percent?: number;
      hasTelegramAd?: boolean;
      isUserVerified?: boolean;
    },
    {},
    { chatId: number; page?: number }
  >('profile/chats/my/{chatId}?page={page}&sorted=reverse'),
  // 5. Отправка сообщения в чат
  sendMessage: createEndpoint<
    { status: 'ok' },
    { content: string },
    { chatId: number }
  >('profile/chats/my/{chatId}', 'POST'),
  // 6. Получение сокращённого списка мэтчей (для кружочков)
  mutualShort: createEndpoint<
    IOffsetPagination<IShortPerson>,
    {},
    { page: number }
  >('likes/mutual-short?v=2&page={page}'),
};
