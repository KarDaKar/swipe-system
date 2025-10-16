export const initialValues = (option: number) => ({ id: option });
export const BENEFITS_PREVIEW_LENGTH = 3;

export const subscription = {
  title: 'Подписка {{ subscription }} ',
  description: 'Подписка расширяет твои возможности каждые сутки',
  options_label: 'Выбери срок оформления подписки',
  term_plural: '{{ term }} дней',
  term_singular: '{{ term }} день',
  price: '{{ price }} ₽',
  show_benefits: 'Посмотреть все преимущества',
  hide_benefits: 'Свернуть',
  button_cancel: 'Отмена',
  button_proceed: 'Далее',
  button_pause: 'Приостановить подписку',
  success: {
    title: 'Подписка успешно приобретена!',
    description:
      'Теперь ты сможещь пользоваться преимуществами сервиса на полную!',
  },
  errors: {
    impossible_purchase: {
      title: 'Невозможно приобрести подписку',
      description: 'Невозможно купить подписку ниже текущей',
    },
    payment_failed: {
      title: 'Не удалось приобрести подписку',
      description:
        'Оплата картой не прошла. Пожалуйста, попробуйте еще раз или выберите другую карту',
    },
  },
};
