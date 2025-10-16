import { createEndpoint } from '@/shared/lib/api/index';
import { IResponseStatus } from '@/shared/types/global';
import { IPromo, PromoCodeStatus } from '@/shared/types/bonuses';
import { ITask, TasksCategory, TaskStatus } from '@/shared/types/tasks';

export const bonusesAPI = {
  promo: createEndpoint<IPromo>('promocodes/my'),
  activate: createEndpoint<
    IResponseStatus & { flag: PromoCodeStatus },
    { promocode: string }
  >('promocodes/send', 'POST'),
  tasks: createEndpoint<
    { daily?: ITask[]; unique?: ITask[]; expiresAt?: number },
    {},
    { type: TasksCategory }
  >('events/all?v=3'),
  check: createEndpoint<{}, {}, { id: number }>('events/check/{id}', 'GET'),
  collect: createEndpoint<
    { balance: number; status: TaskStatus },
    {},
    { id: number }
  >('events/{id}', 'POST'),
  prizesList: createEndpoint<
    { prizes: [] },
    {},
    { sort: 'alternate' | 'simple' | 'sorted' }
  >('profile/roulette/prizes?bet=100&v=2&sort={sort}'),
  spin: createEndpoint<{}, { bet: number; v: number }>(
    'profile/roulette/spin',
    'POST',
  ),
  winners: createEndpoint<{ winners: [] }, {}>('profile/roulette/winners'),
};
