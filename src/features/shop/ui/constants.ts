export const shopT = {
  balance_label: 'Твой баланс',
  balance_locale: 'ru-RU',
  button_deposit: 'Пополнить',
  sections: {
    subscriptions: 'Подписки',
    services: 'Услуги',
  },
  description:
    'Подписка расширяет твои возможности каждые сутки\n\nВнимание! Оформляя новую подписку ты заменяешь текущую и подписка будет продлеваться автоматически',
  options_label: 'Выбери срок оформления подписки',
  term_plural: '{{ term }} дней',
  term_singular: '{{ term }} день',
  price: '{{ price }} ₽',
  price_from: 'от {{ price }} ₽',
  date_format: 'dd.MM.yyy',
  subscription_is_due: 'Активна до {{ date }}',
  top_seller: 'Хит',
  more: 'Подробнее',
  modals: {
    subscription: {
      title: 'Подписка {{ subscription }} ',
      description:
        'Подписка расширяет твои возможности каждые сутки\n\nВнимание! Оформляя новую подписку ты заменяешь текущую и подписка будет продлеваться автоматически',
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
          'Теперь ты сможешь пользоваться преимуществами сервиса на полную!',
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
    },
    deposit_balance: {
      title: '1 ₽ = 1 D',
      description: 'Введи сумму пополнения',
      instruction: 'Минимальный платёж 150 ₽',
      button_deposit: 'Пополнить баланс',
      success: {
        title: 'Успешно!',
        description: 'Баланс успешно пополнен',
      },
      errors: {
        payment_failed: {
          title: 'Не удалось пополнить баланс',
          description:
            'Оплата картой не прошла. Пожалуйста, попробуйте еще раз или выберите другую карту',
        },
      },
    },
    publish_in_feed: {
      title: 'Публикация в ленте',
      description:
        'Создай заявку в ленте и её увидят все активные пользователи сервиса',
      instruction:
        'Заявка будет находиться в ленте до тех пор, пока не появится <0>{{ limit }}</0> других',
      price: 'Стоимость размещения - {{ price }} ',
      premium_message: 'VIP-размещение',
      premium_message_description:
        'Твоё сообщение будет самым ярким и запоминающимся!',
      message_field_description:
        'Расскажи, кого ты хочешь найти или чем хочешь заняться',
      message_field_placeholder: 'Например "Ищу с кем провести время"',
      message_field_required: 'Сообщение не менее 8 символов',
      message_field_error: 'Сообщение не более 140 символов',
      contact_field_description:
        'Выбери контакт, который хочешь оставить для публикации',
      options: ['Telegram', 'Instagram', 'Оставить оба контакта'],
      button_cancel: 'Отмена',
      button_proceed: 'К оплате',
      success: {
        title: 'Успешно!',
        description: 'Публикация в ленту прошла успешно!',
      },
      errors: {
        already_pending: {
          title: 'Невозможно провести публикацию в ленту',
          description: 'Ваша заявка в ленту рассматривается модераторами',
        },
        payment_failed: {
          title: 'Не удалось провести публикацию в ленту',
          description:
            'Оплата картой не прошла. Пожалуйста, попробуйте еще раз или выберите другую карту',
        },
      },
    },
    priority_in_dating_search: {
      title: 'Буст в поиске',
      service_end: 'Текущая услуга действительна до {{ time }}',
      description:
        'Тебя будут видеть чаще, шансы найти подходящую пару увеличатся, и твой профиль поднимется в топе',
      options_label: 'Выбери время действия услуги',
      option_label: '{{ term }} ч',
      option_amount: '{{ amount }}',
      button_cancel: 'Отмена',
      button_proceed: 'К оплате',
      success: {
        title: 'Успешно!',
        description: 'Приоритет успешно оплачен!',
      },
      errors: {
        payment_failed: {
          title: 'Не удалось оплатить буст',
          description:
            'Оплата картой не прошла. Пожалуйста, попробуйте еще раз или выберите другую карту',
        },
      },
    },
    profile_advertisement: {
      title: 'Реклама анкеты',
      description:
        'Мы разошлём анкету другим пользователям, и ты получишь реакции, быстрее поднимешься в топе и получишь новые взаимные симпатии',
      options_label:
        'Выбери количество пользователей, которым мы покажем твою анкету',
      option_label: '{{ label }} пользователей',
      option: '{{ amount }}',
      button_cancel: 'Отмена',
      button_proceed: 'К оплате',
      gender_label: 'Кому покажем рекламу?',
      sections: {
        male: 'Мужчинам',
        female: 'Девушкаи',
        all: 'Всем',
      },
      age_range: 'Возраст получателей рекламы',
      errors: {
        no_corresponding_people: {
          title: 'Невозможно провести рекламу анкеты',
          description:
            'По выбранным критериям нет достаточного количества людей поблизости',
        },
      },
    },
    warnings: {
      not_enough_rating: {
        title: 'Недостаточный уровень доверия!',
        description:
          'Для того, чтобы пользоваться функцией, твой рейтинг доверия должен составлять\nне менее 60% ',
        instruction:
          'Чтобы повысить рейтинг доверия анкеты, добавь больше информации о себе \nв разделе «Мой профиль\u200E»  ',
        button_close: 'Закрыть',
        button_to_profile: 'Мой профиль',
      },
    },
  },
};
