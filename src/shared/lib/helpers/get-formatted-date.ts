import i18n from 'i18next';

export const getFormattedDate = (unixTimestamp: number): string => {
  const locale = i18n.language as 'ru' | 'en';
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  const currentDate = new Date();
  const inputDate = new Date(unixTimestamp * 1000);

  const hours = String(inputDate.getHours()).padStart(2, '0');
  const minutes = String(inputDate.getMinutes()).padStart(2, '0');
  const time = `${hours}:${minutes}`;

  const isSameDay = (a: Date, b: Date) =>
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear();

  if (isSameDay(inputDate, currentDate)) {
    return locale === 'ru' ? `Сегодня в ${time}` : `Today at ${time}`;
  }

  const yesterday = new Date(currentDate.getTime() - millisecondsPerDay);
  if (isSameDay(inputDate, yesterday)) {
    return locale === 'ru' ? `Вчера в ${time}` : `Yesterday at ${time}`;
  }

  const formattedDate = new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(inputDate);

  return formattedDate;
};
