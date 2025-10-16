import { FC } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IPerson } from '@/shared/types/matching';
import { toast } from 'react-toastify';
import { Button, SecondaryText, Switch, TinyText } from '@/shared/ui';
import { hideModal } from '@/entities/modal';
import { setMissedLikeAlert } from '@/entities/matching';
import { hidePopup, showPopup } from '@/entities/popup';
import { commonModals } from '@/features/common-modals';
import {
  Avatar,
  ClickableText,
  TitleText,
  Wrapper,
  TextContainer,
  SwitchContainer,
  SwitchLabel,
} from './styled';
import { toastService } from '@/shared/lib/toast';

interface MissedLikeModalProps {
  person: IPerson;
  goBack: () => void;
  currentSubscription: { type: 1 | 2; name: string };
}

export const MissedLikeModal: FC<MissedLikeModalProps> = ({
  person,
  goBack,
}) => {
  const dispatch = useDispatch();

  const missedLikeAlert = useSelector(state => state.matching.missedLikeAlert);

  const currentSubscription = useSelector(
    state => state.profile.user.currentSubscription,
  );

  const t = {
    title: 'Пропущена симпатия',
    description: 'Ты пропустил симпатию от ',
    button_go_back: 'Вернуться к анкете',
    button_cancel: 'Пропустить',
  };

  const { name, photos } = person;
  const onClose = () => dispatch(hideModal());

  const handleReturnToMissedLike = () => {
    if (!currentSubscription) {
      dispatch(
        showPopup({
          component: commonModals.returnPreviousPerson,
          props: {
            goBack,
            isMissedLike: true,
          },
        }),
      );

      return;
    }
    goBack();
    onClose();
  };

  const toggleAlertMode = () => {
    toastService.show({
      title: 'Отлично!',
      description: !missedLikeAlert
        ? 'Теперь мы будем показывать тебе окно с информацией о пользователе'
        : 'Теперь мы будем показывать тебе текст над кнопкой',
      type: 'information',
    });

    dispatch(setMissedLikeAlert(!missedLikeAlert));
  };

  return (
    <Wrapper>
      <TitleText>{t.title}</TitleText>
      <Avatar src={photos[0]} alt={name} width={300} height={300} />
      <SecondaryText>
        {t.description} {name}
      </SecondaryText>

      <TextContainer>
        <SwitchContainer onClick={toggleAlertMode}>
          <SwitchLabel>Альтернативное отображение </SwitchLabel>
          <div style={{ pointerEvents: 'none' }}>
            <Switch
              name="alert"
              isActive={!missedLikeAlert}
              handleToggle={() => null}
            />
          </div>
        </SwitchContainer>
        <TinyText>
          Если тебя раздражает сообщение о симпатии в виде модального окна, мы
          покажем его по-другому
        </TinyText>
      </TextContainer>

      <Button onClick={handleReturnToMissedLike}>{t.button_go_back}</Button>
      <ClickableText onClick={onClose}>{t.button_cancel}</ClickableText>
    </Wrapper>
  );
};
