export const validFormat = (value: string) => {
  if (!value) {
    return;
  }

  const validFormatRegex = /^(0[1-9]|1[0-2])\/[0-9]{2}$/;
  return validFormatRegex.test(value);
};
