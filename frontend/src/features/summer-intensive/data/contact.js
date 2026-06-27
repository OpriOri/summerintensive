const contactPhone = "+79039755050";
const contactPhoneLabel = "+7 (903) 975-50-50";
const maxMessage = `Здравствуйте! Хочу уточнить программу летних интенсивов. Контактный номер: ${contactPhoneLabel}`;

export const contactLinks = {
  phone: contactPhone,
  phoneLabel: contactPhoneLabel,
  max: `https://max.ru/:share?text=${encodeURIComponent(maxMessage)}`,
};
