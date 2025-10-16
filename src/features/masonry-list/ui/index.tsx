import { FC } from 'react';
import { TFunction } from 'i18next';
import 'swiper/css';
import { IShortPerson } from '@/shared/types/matching';
import { IOffsetPagination } from '@/shared/types/global';

import { Container } from './styled';

interface MasonryListProps {
  t: TFunction;
  section: string;
  refreshTrigger?: string;
  hasCategories?: boolean;
  onLoadEndpoint: (
    params?: {},
    routeParams?: {
      page: number;
      filter?: 'global' | 'local';
      quality?: 'low' | 'high';
    },
    opts?: { forceRefresh: boolean },
  ) => Promise<IOffsetPagination<IShortPerson>>;
  customInteraction?: () => void;
}

export const MasonryList: FC<MasonryListProps> = ({
  t,
  section,
  refreshTrigger = null,
  onLoadEndpoint,
  customInteraction,
}) => {
  return <Container></Container>;
};
