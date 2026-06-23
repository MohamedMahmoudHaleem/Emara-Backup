export const generateColor = (label: string): string => {
  let hash = 0;
  for (let i = 0; i < label.length; i++) {
    hash = label.charCodeAt(i) + ((hash << 5) - hash);
  }

  const hue = Math.abs(hash) % 360;

  // Use pastel tones
  return `hsl(${hue}, 60%, 80%)`;
};

function parseHSLString(
  hsl: string,
): { h: number; s: number; l: number } | null {
  const regex = /hsl\(\s*(\d+)(?:deg)?\s*,\s*(\d+)%\s*,\s*(\d+)%\s*\)/i;
  const match = hsl.match(regex);

  if (!match) return null;

  const [, h, s, l] = match.map(Number);
  return { h, s, l };
}

function getContrastColorFromHSL(hslString: string): string {
  const parsed = parseHSLString(hslString);
  if (!parsed) throw new Error("Invalid HSL string format.");

  const { h, s, l } = parsed;

  // HSL to RGB and luminance calculation
  const S = s / 100;
  const L = l / 100;

  const k = (n: number) => (n + h / 30) % 12;
  const a = S * Math.min(L, 1 - L);
  const f = (n: number) =>
    L - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));

  const r = Math.round(f(0) * 255);
  const g = Math.round(f(8) * 255);
  const b = Math.round(f(4) * 255);

  const [R, G, B] = [r, g, b].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });

  const luminance = 0.2126 * R + 0.7152 * G + 0.0722 * B;

  return luminance > 0.5 ? "#000000" : "#FFFFFF";
}

export function getContrastHSL(hsl: string): string {
  const parsed = parseHSLString(hsl);
  if (!parsed) throw new Error("Invalid HSL");

  const { h, s, l } = parsed;

  if (l > 70) return `hsl(${h}, ${s}%, ${l - 50}%)`; // darker text
  if (l < 30) return `hsl(${h}, ${s}%, ${l + 50}%)`; // lighter text

  // fallback to black or white
  return getContrastColorFromHSL(hsl);
}
