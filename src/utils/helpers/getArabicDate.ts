export function getArabicDate(dateString?: string): string {
  const date = new Date(dateString || new Date());
  return date.toLocaleDateString("ar-EG", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
