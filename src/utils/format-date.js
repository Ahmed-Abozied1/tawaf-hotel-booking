const months = [
  "يناير",
  "فبراير",
  "مارس",
  "إبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];
const days = [
  "اﻷحد",
  "اﻷثنين",
  "الثلاثاء",
  "اﻷربعاء",
  "الخميس",
  "الجمعة",
  "السبت",
];

export default function formatDate(date) {
  // Format the selected date to a human-readable format
  const dateSplittedArr = date.toDateString().split(" ");
  const dayOfWeek = dateSplittedArr[0];
  const daysOfMonth = dateSplittedArr[2];
  const monthOfYear = dateSplittedArr[1];
  const year = date.getFullYear();
  const formattedDate = `${dayOfWeek}, ${daysOfMonth} ${monthOfYear} ${year}`;

  return formattedDate;
}

function isValidDate(value) {
  const date = new Date(value);
  return !isNaN(date.getTime());
}

function getDateInArabic(date) {
  // Detecting that this date parameter is actually a date or a normal text
  if (!isValidDate(date)) return;

  const dateObject = new Date(date);
  const delDateString =
    days[dateObject.getDay()] +
    ", " +
    dateObject.getDate() +
    " " +
    months[dateObject.getMonth()] +
    ", " +
    dateObject.getFullYear();

  return delDateString;
}

export { getDateInArabic };
