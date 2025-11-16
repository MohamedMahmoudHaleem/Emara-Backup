export function parseTimeStringToDate(timeStr?: string): Date | undefined {
  if (!timeStr) return;
  const match = timeStr.match(/^(\d{1,2}):(\d{2})(AM|PM)$/i);
  if (!match) return undefined;

  const hours = parseInt(match[1]);
  const minutes = parseInt(match[2]);
  const period = match[3].toUpperCase();

  let hour24 = hours;
  if (period === "PM" && hours !== 12) hour24 = hours + 12;
  if (period === "AM" && hours === 12) hour24 = 0;

  const date = new Date();
  date.setHours(hour24, minutes, 0, 0);
  return date;
}
