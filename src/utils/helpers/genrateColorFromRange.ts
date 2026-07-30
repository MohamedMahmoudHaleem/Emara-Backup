const hexToRgb = (hex: string) => {
  const value = hex.replace("#", "");
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  };
};

const rgbToHex = (r: number, g: number, b: number) =>
  `#${[r, g, b]
    .map((v) => Math.round(v).toString(16).padStart(2, "0"))
    .join("")}`;

export const generateColorFromRange = (
  label: string,
  start = "#074D31",
  end = "#F3FCF6",
): string => {
  const normalized = label.toLowerCase().trim();

  // Similar words will have similar scores
  let score = 0;

  for (let i = 0; i < normalized.length; i++) {
    score += normalized.charCodeAt(i) * (i + 1);
  }

  const t = (score % 100) / 100;

  const c1 = hexToRgb(start);
  const c2 = hexToRgb(end);

  return rgbToHex(
    c1.r + (c2.r - c1.r) * t,
    c1.g + (c2.g - c1.g) * t,
    c1.b + (c2.b - c1.b) * t,
  );
};