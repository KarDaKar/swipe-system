import { Container, Option, OptionsWrapper } from './styled';
import { Button, MainText, SectionText } from '@/shared/ui';
import { useTheme } from 'styled-components';
import { hideModal, showModal } from '@/entities/modal';
import { commonModals } from '@/features/common-modals';
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import {
  ModalDescriptionText,
  ModalTitle,
} from '@/features/profile-main/ui/styled';
import { hidePopup, showPopup } from '@/entities/popup';
import { profileAPI } from '@/app/(profile)/profile/api';
import { toastService } from '@/shared/lib/toast';
import { useRouter } from 'next/navigation';

export const ChatActionsModal = ({ chatID, personId }) => {
  const dispatch = useDispatch();
  const { push } = useRouter();
  const { colors } = useTheme();

  const handleReport = () =>
    dispatch(
      showModal({
        component: commonModals.chatReport,
        props: { chatID },
        options: {},
      }),
    );

  const onConfirm = async () => {
    try {
      await profileAPI.deleteChat({}, { chatID });
      dispatch(hideModal('force'));
      dispatch(hidePopup());

      toastService.show({
        title: 'Чат удален',
        type: 'information',
        description: 'Мы удалили твой чат',
      });

      push('/likes');
    } catch (e) {
      toastService.show({
        title: 'Не удалось удалить чат',
        type: 'error',
        description: 'Произошла ошибка',
      });
    }
  };

  const onBlock = async () => {
    try {
      await profileAPI.blockUser({ user_id: personId, block: true });
      dispatch(hideModal('force'));
      dispatch(hidePopup());

      toastService.show({
        title: 'Пользователь заблокирован',
        type: 'information',
        description: 'Теперь он не сможет увидеть тебя или написать тебе',
      });
    } catch (e) {
      console.error(e);
      toastService.show({
        title: 'Не удалось удалить чат',
        type: 'error',
        description: 'Произошла ошибка',
      });
    }
  };

  const handleDelete = () =>
    dispatch(
      showPopup({
        component: ConfirmDeleteModal,
        props: { chatID, onConfirm },
        options: {},
      }),
    );

  return (
    <Container>
      <SectionText>Действия с чатом</SectionText>
      <OptionsWrapper>
        <Option onClick={handleReport}>
          <MainText>Жалоба</MainText>
          <ReportIcon color={colors.surfaceEdge} />
        </Option>
        <Option onClick={onBlock}>
          <MainText>Заблокировать</MainText>
          <BlockIcon color={colors.surfaceEdge} />
        </Option>

        <Option onClick={handleDelete}>
          <MainText>Удалить чат</MainText>
          <TrashIcon color={colors.surfaceError} />
        </Option>
      </OptionsWrapper>
    </Container>
  );
};

export const ConfirmDeleteModal = ({ onConfirm }) => {
  const [isHistoryClearing, setIsHistoryClearing] = useState(false);

  const handleDeleteChat = () => {
    setIsHistoryClearing(true);
    onConfirm(() => {
      setIsHistoryClearing(false);
    });
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
      }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}>
        <ModalTitle style={{ textAlign: 'center' }}>
          Ты уверен, что хочешь удалить чат?
        </ModalTitle>
        <ModalDescriptionText>
          Это действие невозможно отменить
        </ModalDescriptionText>
      </div>

      <Button onClick={handleDeleteChat} disabled={isHistoryClearing}>
        {isHistoryClearing ? '...' : 'Удалить'}
      </Button>
    </div>
  );
};

const ReportIcon = ({ color }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M8 9.16675C7.72667 9.16675 7.5 8.94008 7.5 8.66675V5.16675C7.5 4.89341 7.72667 4.66675 8 4.66675C8.27333 4.66675 8.5 4.89341 8.5 5.16675V8.66675C8.5 8.94008 8.27333 9.16675 8 9.16675Z"
      fill={color}
    />
    <path
      d="M8.00016 11.5001C7.82016 11.5001 7.65348 11.4334 7.52681 11.3067C7.46681 11.2401 7.42017 11.1667 7.38017 11.0867C7.34683 11.0067 7.3335 10.9201 7.3335 10.8334C7.3335 10.6601 7.40681 10.4867 7.52681 10.36C7.77348 10.1134 8.22684 10.1134 8.47351 10.36C8.59351 10.4867 8.66683 10.6601 8.66683 10.8334C8.66683 10.9201 8.64682 11.0067 8.61348 11.0867C8.58015 11.1667 8.53351 11.2401 8.47351 11.3067C8.34684 11.4334 8.18016 11.5001 8.00016 11.5001Z"
      fill={color}
    />
    <path
      d="M7.99996 15.1667C7.55329 15.1667 7.09995 15.0534 6.69995 14.8201L2.73995 12.5334C1.93995 12.0667 1.43994 11.2067 1.43994 10.2801V5.72008C1.43994 4.79341 1.93995 3.93341 2.73995 3.46674L6.69995 1.18008C7.49995 0.713411 8.4933 0.713411 9.29997 1.18008L13.26 3.46674C14.06 3.93341 14.56 4.79341 14.56 5.72008V10.2801C14.56 11.2067 14.06 12.0667 13.26 12.5334L9.29997 14.8201C8.89997 15.0534 8.44663 15.1667 7.99996 15.1667ZM7.99996 1.8334C7.72663 1.8334 7.44662 1.90674 7.19995 2.04674L3.23995 4.3334C2.74662 4.62006 2.43994 5.14674 2.43994 5.72008V10.2801C2.43994 10.8467 2.74662 11.3801 3.23995 11.6667L7.19995 13.9534C7.69328 14.2401 8.30663 14.2401 8.79329 13.9534L12.7533 11.6667C13.2466 11.3801 13.5533 10.8534 13.5533 10.2801V5.72008C13.5533 5.15341 13.2466 4.62006 12.7533 4.3334L8.79329 2.04674C8.55329 1.90674 8.27329 1.8334 7.99996 1.8334Z"
      fill={color}
    />
  </svg>
);

const TrashIcon = ({ color }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M13.9999 4.48657C13.9866 4.48657 13.9666 4.48657 13.9466 4.48657C10.4199 4.13324 6.89994 3.9999 3.41328 4.35324L2.05328 4.48657C1.77328 4.51324 1.52661 4.31324 1.49994 4.03324C1.47328 3.75324 1.67328 3.51324 1.94661 3.48657L3.30661 3.35324C6.85328 2.99324 10.4466 3.13324 14.0466 3.48657C14.3199 3.51324 14.5199 3.7599 14.4933 4.03324C14.4733 4.29324 14.2533 4.48657 13.9999 4.48657Z"
      fill={color}
    />
    <path
      d="M5.66651 3.81325C5.63984 3.81325 5.61318 3.81325 5.57984 3.80659C5.31318 3.75992 5.12651 3.49992 5.17318 3.23325L5.31984 2.35992C5.42651 1.71992 5.57318 0.833252 7.12651 0.833252H8.87318C10.4332 0.833252 10.5798 1.75325 10.6798 2.36659L10.8265 3.23325C10.8732 3.50659 10.6865 3.76659 10.4198 3.80659C10.1465 3.85325 9.88651 3.66659 9.84651 3.39992L9.69984 2.53325C9.60651 1.95325 9.58651 1.83992 8.87984 1.83992H7.13318C6.42651 1.83992 6.41318 1.93325 6.31318 2.52659L6.15984 3.39325C6.11984 3.63992 5.90651 3.81325 5.66651 3.81325Z"
      fill={color}
    />
    <path
      d="M10.1401 15.1667H5.8601C3.53343 15.1667 3.4401 13.88 3.36676 12.84L2.93343 6.12672C2.91343 5.85338 3.12676 5.61338 3.4001 5.59338C3.6801 5.58005 3.91343 5.78672 3.93343 6.06005L4.36676 12.7734C4.4401 13.7867 4.46676 14.1667 5.8601 14.1667H10.1401C11.5401 14.1667 11.5668 13.7867 11.6334 12.7734L12.0668 6.06005C12.0868 5.78672 12.3268 5.58005 12.6001 5.59338C12.8734 5.61338 13.0868 5.84672 13.0668 6.12672L12.6334 12.84C12.5601 13.88 12.4668 15.1667 10.1401 15.1667Z"
      fill={color}
    />
    <path
      d="M9.10672 11.5H6.88672C6.61339 11.5 6.38672 11.2733 6.38672 11C6.38672 10.7267 6.61339 10.5 6.88672 10.5H9.10672C9.38005 10.5 9.60672 10.7267 9.60672 11C9.60672 11.2733 9.38005 11.5 9.10672 11.5Z"
      fill={color}
    />
    <path
      d="M9.66683 8.83325H6.3335C6.06016 8.83325 5.8335 8.60658 5.8335 8.33325C5.8335 8.05992 6.06016 7.83325 6.3335 7.83325H9.66683C9.94016 7.83325 10.1668 8.05992 10.1668 8.33325C10.1668 8.60658 9.94016 8.83325 9.66683 8.83325Z"
      fill={color}
    />
  </svg>
);

const BlockIcon = ({ color }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none">
    <path
      d="M15.5898 21.66C15.3998 21.66 15.2098 21.59 15.0598 21.44C14.7698 21.15 14.7698 20.67 15.0598 20.38L17.8798 17.56C18.1698 17.27 18.6498 17.27 18.9398 17.56C19.2298 17.85 19.2298 18.33 18.9398 18.62L16.1198 21.44C15.9698 21.59 15.7798 21.66 15.5898 21.66Z"
      fill={color}
    />
    <path
      d="M18.4098 21.66C18.2198 21.66 18.0298 21.59 17.8798 21.44L15.0598 18.62C14.7698 18.33 14.7698 17.85 15.0598 17.56C15.3498 17.27 15.8298 17.27 16.1198 17.56L18.9398 20.38C19.2298 20.67 19.2298 21.15 18.9398 21.44C18.7898 21.59 18.5998 21.66 18.4098 21.66Z"
      fill={color}
    />
    <path
      d="M12.1596 11.62C12.1296 11.62 12.1096 11.62 12.0796 11.62C12.0296 11.61 11.9596 11.61 11.8996 11.62C8.99957 11.53 6.80957 9.25 6.80957 6.44C6.80957 3.58 9.13957 1.25 11.9996 1.25C14.8596 1.25 17.1896 3.58 17.1896 6.44C17.1796 9.25 14.9796 11.53 12.1896 11.62C12.1796 11.62 12.1696 11.62 12.1596 11.62ZM11.9996 2.75C9.96957 2.75 8.30957 4.41 8.30957 6.44C8.30957 8.44 9.86957 10.05 11.8596 10.12C11.9196 10.11 12.0496 10.11 12.1796 10.12C14.1396 10.03 15.6796 8.42 15.6896 6.44C15.6896 4.41 14.0296 2.75 11.9996 2.75Z"
      fill={color}
    />
    <path
      d="M11.9999 22.5599C9.95992 22.5599 8.02992 22.0299 6.56992 21.0499C5.17992 20.1199 4.41992 18.8499 4.41992 17.4799C4.41992 16.1099 5.18992 14.8499 6.56992 13.9299C9.55992 11.9299 14.4199 11.9299 17.4099 13.9299C17.7499 14.1599 17.8499 14.6299 17.6199 14.9699C17.3899 15.3199 16.9199 15.4099 16.5799 15.1799C14.0899 13.5199 9.88992 13.5199 7.39992 15.1799C6.43992 15.8199 5.91992 16.6299 5.91992 17.4799C5.91992 18.3299 6.44992 19.1599 7.39992 19.7999C8.60992 20.6099 10.2399 21.0499 11.9899 21.0499C12.3999 21.0499 12.7399 21.3899 12.7399 21.7999C12.7399 22.2099 12.4099 22.5599 11.9999 22.5599Z"
      fill={color}
    />
  </svg>
);
