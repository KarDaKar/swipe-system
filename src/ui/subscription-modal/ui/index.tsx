import { FC, useEffect, useState } from 'react';
import { AxiosError } from 'axios';
import { ISubscription } from '@/shared/types/shop';
import { shopAPI } from '@/features/shop/api';
import { SubscriptionCard } from '@/ui/subscription-card';
import { shopT } from '@/features/shop/ui/constants';
import { Wrapper } from './styled';
import { useSelector } from 'react-redux';

interface SubscriptionModalProps {
  subscription: ISubscription;
  type?: 'buy' | 'pause';
}

export const SubscriptionModal: FC<SubscriptionModalProps> = ({
  subscription,
  type = 'buy',
}) => {
  const [isLoaded, setLoaded] = useState(false);
  const [isPurchaseDisabled, setPurchaseDisabled] = useState(false);

  const [currentSubscription, setCurrentSubscription] = useState(null);

  const { name, id } = subscription;

  const onLoadSubscription = async () => {
    setLoaded(false);

    try {
      const curSubscription = await shopAPI.subscription({}, { id });
      setCurrentSubscription(curSubscription);
    } catch (e: AxiosError) {
      setCurrentSubscription(e.response.data);
      setPurchaseDisabled(true);
    }

    setLoaded(true);
  };

  const socket = useSelector(state => state.socket.socket);
  const userId = useSelector(state => state.profile.user.userId);
  useEffect(() => {
    if (!socket) {
      return;
    }
    socket.emit('user_opened', {
      userId,
      section: 'subscription_modal',
    });
  }, [socket]);

  useEffect(() => {
    onLoadSubscription();
  }, []);

  if (!isLoaded) {
    return <Wrapper />;
  }

  return (
    <SubscriptionCard
      isSingular
      subscription={currentSubscription}
      t={shopT}
      isActive
    />
  );
};
