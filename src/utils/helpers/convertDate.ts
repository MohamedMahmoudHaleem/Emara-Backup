export function convertDate(dateString: string) {
  const dateObj = new Date(dateString);

  const day = String(dateObj.getUTCDate()).padStart(2, "0");
  const month = String(dateObj.getUTCMonth() + 1).padStart(2, "0");
  const year = dateObj.getUTCFullYear();

  const hours = String(dateObj.getUTCHours()).padStart(2, "0");
  const minutes = String(dateObj.getUTCMinutes()).padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes}`;
}

export function formatTimeAgo(dateString: string | Date): string {
  const createdDate = new Date(dateString);
  const now = new Date();

  const diffInSeconds = Math.floor(
    (now.getTime() - createdDate.getTime()) / 1000
  );

  const intervals: { [key: string]: number } = {
    year: 31536000,
    month: 2592000,
    day: 86400,
    hour: 3600,
    minute: 60,
    second: 1,
  };

  const arabicUnits: { [key: string]: string[] } = {
    year: ["سنة", "سنتين", "سنوات"],
    month: ["شهر", "شهرين", "أشهر"],
    day: ["يوم", "يومين", "أيام"],
    hour: ["ساعة", "ساعتين", "ساعات"],
    minute: ["دقيقة", "دقيقتين", "دقائق"],
    second: ["ثانية", "ثانيتين", "ثوانٍ"],
  };

  for (const [key, value] of Object.entries(intervals)) {
    const count = Math.floor(diffInSeconds / value);
    if (count > 0) {
      let unit;
      if (count === 1) unit = arabicUnits[key][0];
      else if (count === 2) unit = arabicUnits[key][1];
      else unit = arabicUnits[key][2];

      return `منذ ${count > 2 ? count + " " : ""}${unit}`;
    }
  }

  return "الآن";
}

export function getFormattedDateTime(dateString: string): string {
  const now = new Date(dateString);

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0"); // Months are zero-based
  const day = String(now.getDate()).padStart(2, "0");

  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

export function getArabicDate(dateString?: string): string {
  const date = new Date(dateString || new Date());
  return date.toLocaleDateString("ar-EG", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
