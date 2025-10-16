export const apiURL = 'https://soul-dating.ru';
export const socketURL = 'wss://soul-dating.ru';

export const supportLink = 'https://t.me/FaceMeet_bot?start=verification';
export const referralLink = userID =>
  `https://t.me/FaceMeet_bot?start=${userID}`;

export const handleVerificationLinking = () => {
  if (typeof window === 'undefined') return;

  if (window.Telegram?.WebApp) {
    const platform = window.Telegram.WebApp.platform;
    window.open(supportLink, '_blank');

    if (platform === 'ios') {
      window.Telegram.WebApp.close();
    }
    return;
  }

  window.open(supportLink, '_blank');
};

export const handlePaymentSupport = () => {
  if (typeof window === 'undefined') return;

  if (window.Telegram?.WebApp) {
    const platform = window.Telegram.WebApp.platform;
    window.open('https://t.me/dusha_support_bot?start=supportpay', '_blank');

    if (platform === 'ios') {
      window.Telegram.WebApp.close();
    }
    return;
  }

  window.open(supportLink, '_blank');
};
