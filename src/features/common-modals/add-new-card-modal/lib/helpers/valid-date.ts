export const validDate = (value: string) => {
  if (!value) {
    return false; // Explicitly return false instead of undefined
  }

  const [month, year] = value.split('/').map(val => parseInt(val, 10));

  const currentDate = new Date();
  const currentYear = currentDate.getFullYear() % 100;
  const currentMonth = currentDate.getMonth() + 1; // January is 0

  if (!month || !year || month < 1 || month > 12) {
    return false;
  }

  return year > currentYear || (year === currentYear && month >= currentMonth);
};
