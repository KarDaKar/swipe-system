import { IResponseStatus } from '@/shared/types/global';
import { ICreditCard } from '@/shared/types/payment';
import { ISubscription } from '@/shared/types/shop';
import { createEndpoint } from '@/shared/lib/api';

export const paymentAPI = {
  addCard: createEndpoint<
    IResponseStatus & {
      paReq: string;
      transactionId: string;
      termUrl: string;
      card: ICreditCard;
    }
  >('payment/card', 'POST'),
  card: createEndpoint<ICreditCard>('payment/card', 'GET'),
  delete: createEndpoint('payment/card', 'DELETE'),
  pause: createEndpoint<IResponseStatus>('payment/pause-subscription', 'POST'),
  payOff: createEndpoint<
    IResponseStatus & { currentSubscription: ISubscription }
  >('payment/pay-off-debt', 'POST'),
};
