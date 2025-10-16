import { PeopleAddedPlaceModal } from './people-added-place-modal';
import { InvitePeopleModal } from './invite-people-modal';
import { InviteOtherModal } from './invite-other-modal';
import { ActiveInvitationModal } from './active-invitation-modal';
import { CompanyModal } from './company-modal';
import { InvitePersonModal } from './invite-person-modal';
import { PlaceModal } from './place-modal';
import { CheckinModal } from './checkin-modal';

export const placesModals = {
  peopleAddedPlace: PeopleAddedPlaceModal,
  invitePeople: InvitePeopleModal,
  inviteOther: InviteOtherModal,
  invitePerson: InvitePersonModal,
  activeInvitation: ActiveInvitationModal,
  company: CompanyModal,
  place: PlaceModal,
  checkin: CheckinModal,
};

export const placesT = {
  people_added_place: {
    title: 'Люди, добавившие это место в избранное',
  },
  invite_people: {
    title: 'Выбери, кого хочешь пригласить в "{{ placeName }}"',
    empty_list_contacts: 'Контактов пока нет',
    empty_list_likes: 'Лайков пока нет',

    sections: {
      unrequited: 'Мои лайки',
      contacts: 'Контакты',
    },
  },
  invite_other: {
    title: 'Не нашел подходящее место?',
    description:
      'Если не нашел подходящее место для свидания - впиши свой вариант',
    required: 'Обязательное поле',
    too_long: 'Слишком длинное название',
    button_invite: 'Пригласить',
    success: {
      title: 'Приглашение отправлено!',
      description: 'Пока ждешь ответа, можешь продолжать смотреть анкеты',
    },
  },
  active_invitation: {
    title: 'Приглашение',
    description_male: '<0>{{ name }}</0> пригласил тебя на свидание',
    description_female: '<0>{{ name }}</0> пригласила тебя на свидание',
    place: 'Место встречи - <0>{{ placeName }}</0>',
    button_cancel: 'Отклонить',
    button_confirm: 'Принять',
  },
  company: {
    title: 'Найти компанию',
  },
};
