export const emailRegex = /(^\D*?\d*)@(g|e)+mail.com/gm;
export const phoneRegex = /(09)(\d{9})/gm;

export const regexValidation = (regex, value) => {
  return regex.test(value);
};
