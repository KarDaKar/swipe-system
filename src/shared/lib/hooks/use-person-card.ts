import { hideModal, showModal } from '@/entities/modal';
import { SectionType } from '@/shared/types/matching';
import { useDispatch, useSelector } from 'react-redux';
import { profileAPI } from '@/app/(profile)/profile/api';
import { PersonInformationModal } from '@/features/person-information-modal';
import { Limit } from '@/shared/types/likes';
import { commonModals } from '@/features/common-modals';
import { AxiosError } from 'axios';
import { Loader } from '@/shared/ui';
import { updateUser } from '@/entities/profile';
import { toastService } from '@/shared/lib/toast';

export const usePersonCard = () => {
  const dispatch = useDispatch();

  const counters = useSelector(state => state.profile.user.importantData);

  const likesViewsLeft = useSelector(
    state => state.profile?.user?.importantData?.likes,
  );

  return (
      id: string,
      section: SectionType,
      onInteraction?: () => void,
      isOpen?: boolean,
    ) =>
    async () => {
      if (id == '0') {
        return;
      }
      if (section === 'new' && likesViewsLeft < 1 && !isOpen) {
        dispatch(
          showModal({
            component: commonModals.viewLike,
            props: {},
            options: {},
          }),
        );

        return;
      }
      try {
        dispatch(showModal({ component: Loader, props: { size: 120 } }));

        const person = await profileAPI.person(
          {},
          { id, section },
          { alwaysCache: section !== 'new', forceRefresh: section === 'new' },
        );

        dispatch(hideModal());

        if (section === 'new' && person.isLimited) {
          dispatch(
            showModal({
              component: commonModals.subscriptionBasedLimit,
              props: { limitCause: Limit[Limit.LIKES_EXCEEDED] },
              options: {},
            }),
          );

          return;
        }

        if (section === 'new') {
          dispatch(
            updateUser({
              importantData: {
                ...counters,
                newLikesCount: isOpen
                  ? counters.newLikesCount
                  : counters.newLikesCount - 1,
              },
            }),
          );
        }

        dispatch(
          showModal({
            component: PersonInformationModal,
            options: {},
            props: { person, section, onInteraction, hasEmptyPaddings: true },
          }),
        );
      } catch (e: AxiosError) {
        if (e.response.status === 423) {
          await toastService.show({
            title: 'Не удалось открыть анкету',
            description:
              'Твоя анкета не размещена - ты не можешь смотреть другие анкеты',
            type: 'error',
          });
          dispatch(hideModal());
        }
        if (e.response.status === 450) {
          await toastService.show({
            title: 'Не удалось открыть анкету',
            description: 'Данный пользователь заблокирован',
            type: 'error',
          });
          dispatch(hideModal());
        }
      }
    };
};
