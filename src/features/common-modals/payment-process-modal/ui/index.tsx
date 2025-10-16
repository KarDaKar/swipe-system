import { FC, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Button } from '@/shared/ui';
import { loadProfileInformation, updateUser } from '@/entities/profile';
import { PurchaseType } from '@/shared/types/global';
import { shopAPI } from '@/features/shop/api';
import { hideModal } from '@/entities/modal';
import { PurchaseStatus, stageIcons } from './constants';
import {
  DescriptionText,
  MascotPicture,
  TextWrapper,
  TitleText,
  Wrapper,
} from './styled';
import { placesAPI } from '@/app/places/api';
import { toastService } from '@/shared/lib/toast';
import { Gender } from '@/shared/types/user';

interface PaymentProcessModalProps {
  requestBody: unknown;
  purchaseType: PurchaseType;
  onPurchase: () => void;
}

export const PaymentProcessModal: FC<PaymentProcessModalProps> = ({
  requestBody,
  purchaseType,
  onPurchase,
}) => {
  const dispatch = useDispatch();
  const t = {
    pending: {
      title: 'Процесс оплаты',
      description: 'Подождите, пожалуйста',
    },
    success: {
      title: 'Благодарим за покупку!',
      description: 'Платеж прошел успешно',
    },
    fail: {
      title: 'Произошла ошибка оплаты',
      description: 'Упс... Что-то пошло не так',
    },
    button_to_main: 'Закрыть',
    button_try_again: 'Повторить попытку',
    text_to_main: 'Вернуться в главное меню',
  };

  const [stage, setStage] = useState<PurchaseStatus>(PurchaseStatus.PENDING);

  const [isPaying, setIsPaying] = useState<boolean>(false);

  const onLoadPurchaseStatus = async () => {
    if (isPaying) return;

    try {
      setIsPaying(true);
      setStage(PurchaseStatus.PENDING);

      if (purchaseType === 'invite') {
        const { invitations: newInvitations } = await placesAPI.invite(
          {},
          { personID: requestBody.id, placeID: requestBody.purchaseID },
        );

        await toastService.show({
          type: 'success',
          title: 'Отлично!',
          description: 'Приглашение отправлено',
        });

        dispatch(updateUser({ invitations: newInvitations }));
      } else {
        await shopAPI[purchaseType](requestBody, {
          id: requestBody.purchaseID,
        });
      }

      dispatch(loadProfileInformation());
      setStage(PurchaseStatus.SUCCESS);

      if (!onPurchase) {
        return;
      }

      onPurchase();
    } catch (e: any) {
      if (e.response.status === 423) {
        await toastService.show({
          type: 'error',
          title: 'Ошибка оплаты',
          description: 'Твоя анкета не размещена',
        });
      }
      if (e.response.status === 428) {
        await toastService.show({
          type: 'error',
          title: 'Ошибка оплаты',
          description: 'Не удалось совершить покупку',
        });
      }

      if (e.response.status === 433) {
        toastService.show({
          type: 'error',
          title: 'Ошибка приобретения контакта',
          description: 'Пользователь запретил делиться своим телеграмом',
        });
      }
      setStage(PurchaseStatus.FAIL);
    }
  };
  const handleButtonAction = async () => {
    if (stage !== PurchaseStatus.SUCCESS) {
      onLoadPurchaseStatus();

      return;
    }

    dispatch(hideModal());
  };

  useEffect(() => {
    onLoadPurchaseStatus();
  }, []);

  return (
    <>
      <Wrapper>
        <TextWrapper>
          <TitleText>{t[PurchaseStatus[stage].toLowerCase()].title}</TitleText>
          <DescriptionText>
            {t[PurchaseStatus[stage].toLowerCase()].description}
          </DescriptionText>
        </TextWrapper>
        <MascotPicture
          src={stageIcons[stage]}
          width={300}
          height={300}
          alt="Мира"
        />
        <Button
          onClick={handleButtonAction}
          disabled={stage === PurchaseStatus.PENDING}>
          {
            t[
              `button_${
                stage === PurchaseStatus.FAIL ? 'try_again' : 'to_main'
              }`
            ]
          }
        </Button>
      </Wrapper>
    </>
  );
};
