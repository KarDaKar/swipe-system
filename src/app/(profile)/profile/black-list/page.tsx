'use client';

import React from 'react';
import { PeopleList } from '@/ui/people-list';
import { profileAPI } from '@/app/(profile)/profile/api';
import { toastService } from '@/shared/lib/toast';
import { useTranslation } from 'react-i18next';
import { commonModals } from '@/features/common-modals';
import { useDispatch } from 'react-redux';
import { hidePopup, showPopup } from '@/entities/popup';

const Page = () => {
  const dispatch = useDispatch();
  const [t] = useTranslation('profile', { keyPrefix: 'modals.black_list' });

  const [refreshTrigger, setRefreshTrigger] = React.useState(null);

  const onUnblock = async personId => {
    try {
      await profileAPI.blockUser({ user_id: personId, block: false });
      // setTimeout(() => {
      //   console.log(personId);
      // }, 1500);
      setRefreshTrigger(personId);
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

  const customInteraction = personId => () => {
    console.log('interaction', personId);
    dispatch(
      showPopup({
        component: commonModals.confirmation,
        props: {
          onConfirm: () => onUnblock(personId),
          title: 'Разблокировать пользователя?',
          description:
            'После этого он сможет снова писать тебе или просматривать твою анкету',
          buttonCancelText: 'Закрыть',
          buttonConfirmText: 'Разблокировать',
        },
      }),
    );
  };

  return (
    <PeopleList
      t={t}
      onLoadEndpoint={profileAPI.getBlackList}
      customInteraction={customInteraction}
      refreshTrigger={refreshTrigger}
      section="blocks"
    />
  );
};

export default Page;
