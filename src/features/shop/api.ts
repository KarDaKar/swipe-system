import { createEndpoint } from '@/shared/lib/api';
import {
  IPaymentCredentials,
  IProduct,
  IResponseStatus,
} from '@/shared/types/global';
import { IService, ISubscription, ServiceAccess } from '@/shared/types/shop';
import { Gender } from '@/shared/types/user';

export const shopAPI = {
  balance: createEndpoint<IResponseStatus & { balance: number }>(
    'shop/balance',
  ),
  deposit: createEndpoint<
    IResponseStatus,
    { amount: number } & IPaymentCredentials
  >('shop/balance', 'POST'),
  subscriptionsPromo: createEndpoint<
    IResponseStatus & ISubscription[],
    {},
    { type: 'short' | 'full' }
  >('shop/subscriptions-promotion?type={type}'),
  subscriptions: createEndpoint<IResponseStatus & ISubscription[]>(
    'shop/subscriptions-promotion?type=full',
  ),
  subscription: createEndpoint<
    IResponseStatus & ISubscription & { prices: number[]; benefits: string[] },
    {},
    { id: number }
  >('shop/subscriptions/{id}?v=2'),
  subscribe: createEndpoint<IResponseStatus, { id: number }, { id: number }>(
    'shop/subscriptions/{id}',
    'POST',
  ),
  services: createEndpoint<IResponseStatus & IService[]>('shop/services?v=2'),
  priority: createEndpoint<IResponseStatus & { terms: {} }>(
    'shop/services/priority',
  ),
  buyPriority: createEndpoint<
    IResponseStatus,
    { id: number } & IPaymentCredentials
  >('shop/services/priority', 'POST'),
  publishPrice: createEndpoint<
    IResponseStatus & { price: number; limit: number }
  >('shop/services/publish'),
  publish: createEndpoint<
    IResponseStatus,
    {
      message: string;
      contact: number;
      is_premium: boolean;
      audience: Gender;
    } & IPaymentCredentials
  >('shop/services/publish', 'POST'),
  advertisement: createEndpoint<IResponseStatus & IProduct[]>(
    'shop/services/advertisement',
  ),
  advertise: createEndpoint<
    IResponseStatus,
    { id: number; gender: number; age: number[] }
  >('shop/services/advertisement', 'POST'),
  checkAdvertisement: createEndpoint<
    IResponseStatus,
    { id: number; gender: number; age: number[] }
  >('shop/services/advertisement/access', 'POST'),
  checkServiceAccess: createEndpoint<
    { status: ServiceAccess },
    {},
    { type: 'publish' | 'ad' | 'priority' | 'company' }
  >('shop/services-access/{type}', 'GET'),

  superLikeAccess: createEndpoint<IResponseStatus, {}, { id: string }>(
    'profile/{id}/super-like-access',
  ),
  superLike: createEndpoint<IResponseStatus, {}, { id: string }>(
    'shop/{id}/super-like',
    'POST',
  ),
  returnPreviousPerson: createEndpoint<IResponseStatus, IPaymentCredentials>(
    'shop/come-back',
    'POST',
  ),
  returnMissedPerson: createEndpoint<IResponseStatus, IPaymentCredentials>(
    'shop/come-back-missed',
    'POST',
  ),
  contact: createEndpoint<
    IResponseStatus & { username?: string; instagram?: string },
    {
      contact: 'telegram' | 'instagram' | 'both';
    } & IPaymentCredentials,
    { id: number }
  >('shop/{id}/contact', 'POST'),
  findCompany: createEndpoint('shop/find-company/{id}', 'POST'),
  getTelegramPaymentLink: createEndpoint<{ link: string }>(
    'shop/generate-payment-link',
  ),
  buySubscriptionWithStars: createEndpoint<
    { link: string },
    {},
    { subscription: number; term: number }
  >(
    'shop/generate-payment-link?payment_type=subscription&subscription={subscription}&term={term}',
  ),
  buyLikeViewWithStars: createEndpoint<
    { link: string },
    {},
    { subscription: number; term: number }
  >('shop/generate-payment-link?payment_type=view_likes'),
  subscriptionPrices: createEndpoint<
    { id: number; price: number; realPrice: number }[]
  >('shop/subscriptions-prices'),
};
