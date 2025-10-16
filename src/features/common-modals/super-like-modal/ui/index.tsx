import { FC, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import Image from 'next/image';
import { AxiosError } from 'axios';
import { useTheme } from 'styled-components';
import { Button, SectionText, SmallText } from '@/shared/ui';
import { hideModal, showModal } from '@/entities/modal';
import { shopAPI } from '@/features/shop/api';
import { SuperLikeIcon } from '@/features/card-swiper/ui/icons';
import { commonModals } from '@/features/common-modals';
import { Header, TextWrapper, Wrapper } from './styled';
import { UserStatus } from '@/shared/types/profile';
import { loadProfileInformation } from '@/entities/profile';
import { toastService } from '@/shared/lib/toast';
import { useTranslation } from 'react-i18next';

interface SuperLikeModalProps {
  name: string;
  userId: string;
}

export const SuperLikeModal: FC<SuperLikeModalProps> = ({ userId, name }) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();

  const [t] = useTranslation('matching', { keyPrefix: 'modals.super_like' });

  const [isLoading, setIsLoading] = useState(false);

  const freeSuperLikes = useSelector(
    state => state.profile.user?.importantData?.freeSuperLike,
  );

  const userStatus = useSelector(state => state.profile.user.userStatus);
  const balance = useSelector(state => state.profile.user.balance);

  const [hasSuperLikeAccess, setSuperLikeAccess] = useState(false);

  const handleGiveSuperLike = async () => {
    if (!hasSuperLikeAccess || isLoading) {
      return;
    }

    setIsLoading(true);
    if (freeSuperLikes && +freeSuperLikes > 0) {
      await shopAPI.superLike(
        {
          purchaseID: userId,
        },
        {
          id: userId,
        },
      );
      dispatch(loadProfileInformation());
      await toastService.show({
        title: 'Отлично!',
        description: 'Суперлайк поставлен! Теперь тебя точно заметят',
        type: 'success',
      });
      setIsLoading(false);

      return;
    }

    dispatch(hideModal());
    dispatch(
      showModal({
        component: commonModals.paymentOptions,
        props: {
          balance,
          price: 100,
          purchaseType: 'superLike',
          requestBody: {
            purchaseID: userId,
          },
        },
        options: {},
      }),
    );
    setIsLoading(false);
  };

  const onLoadSuperLikeAccess = async () => {
    try {
      await shopAPI.superLikeAccess({}, { id: userId });
      setSuperLikeAccess(userStatus === UserStatus.PLACED);
    } catch (e: AxiosError) {
      if (e.response.status === 425) {
        await toastService.show({
          title: t('errors.too_many_likes.title'),
          description: t('errors.too_many_likes.description'),
          type: 'error',
        });
      }
    }
  };

  useEffect(() => {
    onLoadSuperLikeAccess();
  }, []);

  return (
    <div>
      <Wrapper>
        <Header>
          <TextWrapper>
            <SectionText>{t('title')}</SectionText>
            <SmallText>{t('description', { name })}</SmallText>
          </TextWrapper>
          <SuperLikeIcon color={colors.surfaceBrand} />
        </Header>

        <Image
          style={{
            width: '100%',
            objectFit: 'cover',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          src={require('./static/super-like.png')}
          height={150}
          width={150}
          alt="super-like"
        />

        <Button
          onClick={handleGiveSuperLike}
          hasCallout
          price={freeSuperLikes && +freeSuperLikes > 0 ? 0 : 100}
          disabled={!hasSuperLikeAccess || isLoading}>
          {t('button_give_super_like')}
        </Button>
      </Wrapper>
    </div>
  );
};
