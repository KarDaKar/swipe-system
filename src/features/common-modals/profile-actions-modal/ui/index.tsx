import { Container, Option, OptionsWrapper } from './styled';
import { MainText, SectionText } from '@/shared/ui';
import { useTheme } from 'styled-components';
import { hideModal, showModal } from '@/entities/modal';
import { useDispatch } from 'react-redux';

import { hidePopup } from '@/entities/popup';
import { profileAPI } from '@/app/(profile)/profile/api';
import { toastService } from '@/shared/lib/toast';
import { ReportModal } from '@/ui/report-modal';
import { useTranslation } from 'react-i18next';

export const ProfileActionsModal = ({
  userId,
  setSwipeType,
  setSwipeTrigger,
}) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const [t] = useTranslation('matching', { keyPrefix: 'modals.actions' });

  const handleReport = () =>
    dispatch(
      showModal({
        component: ReportModal,
        props: { userId, setSwipeType, setSwipeTrigger },
        options: {},
      }),
    );

  const onConfirm = async () => {
    try {
      await profileAPI.blockUser({ user_id: userId, block: true });
      dispatch(hideModal('force'));
      dispatch(hidePopup());

      setSwipeType?.('left');
      setSwipeTrigger?.(Date.now());
      toastService.show({
        title: t('toast_success_title'),
        type: 'information',
        description: t('toast_success_description'),
      });
    } catch (e) {
      console.error(e);
      toastService.show({
        title: t('toast_fail_title'),
        type: 'error',
        description: t('toast_fail_description'),
      });
    }
  };

  return (
    <Container>
      <SectionText>{t('title')}</SectionText>
      <OptionsWrapper>
        <Option onClick={handleReport}>
          <MainText>{t('report')}</MainText>
          <ReportIcon color={colors.surfaceEdge} />
        </Option>

        <Option onClick={onConfirm}>
          <MainText>{t('block')}</MainText>
          <BlockIcon color={colors.surfaceEdge} />
        </Option>
      </OptionsWrapper>
    </Container>
  );
};

const ReportIcon = ({ color }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none">
    <path
      d="M8.9101 20.67C8.7201 20.67 8.5301 20.6 8.3801 20.45C8.0901 20.16 8.0901 19.68 8.3801 19.39L14.9001 12.87C15.3801 12.39 15.3801 11.61 14.9001 11.13L8.3801 4.61002C8.0901 4.32002 8.0901 3.84002 8.3801 3.55002C8.6701 3.26002 9.1501 3.26002 9.4401 3.55002L15.9601 10.07C16.4701 10.58 16.7601 11.27 16.7601 12C16.7601 12.73 16.4801 13.42 15.9601 13.93L9.4401 20.45C9.2901 20.59 9.1001 20.67 8.9101 20.67Z"
      fill={color}
    />
  </svg>
);

const BlockIcon = ({ color }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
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
