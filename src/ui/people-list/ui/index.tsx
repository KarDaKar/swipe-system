import { FC, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { TFunction } from 'i18next';
import { AxiosError } from 'axios';
import { useTheme } from 'styled-components';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { usePersonCard } from '@/shared/lib/hooks';
import { DisplayedContacts, IShortPerson } from '@/shared/types/matching';
import { loadProfileInformation } from '@/entities/profile';
import { FeedMessageCard } from '@/ui/feed-message-card';
import {
  initialMeta,
  IOffsetPagination,
  IOffsetPaginationMeta,
} from '@/shared/types/global';
import { MiniCard } from '@/ui/mini-card';
import { Success } from '@/ui/success';
import { Loader, SectionText, SmallText } from '@/shared/ui';
import { Gender } from '@/shared/types/user';
import {
  Container,
  Wrapper,
  CardWrapper,
  SuperLikeWrapper,
  SuperLikeTextContainer,
  SuperLikeInfo,
  SuperLikeButton,
  SuperLikeGraphic,
} from './styled';
import { chatAPI } from '@/shared/lib/api/chat-api';
import { toastService } from '@/shared/lib/toast';
import { setCurrentChat } from '@/entities/socket';
import { useRouter } from 'next/navigation';
import { mergeArraysById } from '@/shared/lib/helpers';

interface PeopleListProps {
  t: TFunction;
  section: string;
  refreshTrigger?: string;
  displayedContacts?: DisplayedContacts;
  hasCategories?: boolean;
  onLoadEndpoint: (
    params?: {},
    routeParams?: {
      page: number;
      filter?: 'global' | 'local';
      quality: 'low' | 'high';
    },
    opts?: { forceRefresh?: boolean; softRefresh?: boolean },
  ) => Promise<IOffsetPagination<IShortPerson>>;
  secondaryEndpoint?: (
    params?: {},
    routeParams?: { page: number },
  ) => Promise<IOffsetPagination<IShortPerson>>;
  customInteraction?: () => void;
}

export const listT = {
  contacts: {
    title: 'Мои контакты',
    empty_list: 'Контактов пока нет',
    description:
      'Пока у тебя нет контактов. Получить контакт можно несколькими способами',
    actions: {
      matching: 'Искать пару',
      places: 'Посмотреть места',
      priority: 'Подробнее об услуге',
      shop: 'Перейти в магазин',
    },
    instructions: [
      'За душкоины',
      'При взаимном лайке',
      'Бесплатно с подпиской',
    ],
  },
  invites: {
    title: 'Мои свидания',
    empty_list: 'Свиданий пока нет',
    description:
      'Скорее ищи себе пару и приглашай \nна свидание, здесь мы покажем тебе тех, \nкто захочет провести время вместе',
    actions: {
      matching: 'Искать пару',
      places: 'Посмотреть места',
      priority: 'Подробнее',
      shop: 'Перейти в магазин',
    },
  },
  new: {
    empty_list: 'Новых лайков пока нет',
    description:
      'Не унывай, продолжай свои поиски или \nнайди компанию на вечер в разделе «Места»',
    actions: {
      matching: 'Искать пару',
      places: 'Посмотреть места',
      priority: 'Подробнее',
      shop: 'Перейти в магазин',
    },
  },
  guests: {
    empty_list: 'Гостей пока нет',
    description: 'Пока что твою твою анкету ещё никто не просматривал',
    actions: {
      matching: 'Искать пару',
      places: 'Посмотреть места',
      priority: 'Подробнее об услуге',
      shop: 'Перейти в магазин',
    },
  },
  mutual: {
    empty_list: 'Взаимных лайков пока нет',
    description:
      'Пока что никто не ответил тебе взаимностью, можешь написать сообщение в ленту — \nего увидят много пользователей',
    actions: {
      matching: 'Искать пару',
      places: 'Посмотреть места',
      priority: 'Подробнее',
      shop: 'Перейти в магазин',
    },
  },
  unrequited: {
    empty_list: 'Здесь пока пусто',
    description:
      'В этом разделе появятся люди, которые пока не ответили тебе взаимностью',
    actions: {
      matching: 'Искать пару',
      places: 'Посмотреть места',
      priority: 'Подробнее',
      shop: 'Перейти в магазин',
    },
  },
};

export const PeopleList: FC<PeopleListProps> = ({}) => {
  return <Container />;
};
