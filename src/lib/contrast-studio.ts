export const colorRoles = [
  ["canvas", "Canvas"],
  ["surface", "Surface"],
  ["text", "Text"],
  ["muted", "Muted text"],
  ["accent", "Button fill"],
  ["on-accent", "Button text"],
] as const;

type ColorRole = (typeof colorRoles)[number][0];
type HexColor = `#${string}`;
type Palette = Record<ColorRole, HexColor>;

export const presets = [
  {
    name: "Paper",
    colors: {
      canvas: "#E9ECE1", surface: "#FAFBF5", text: "#1E2B24",
      muted: "#505C53", accent: "#245440", "on-accent": "#FFFFFF",
    },
  },
  {
    name: "Night",
    colors: {
      canvas: "#171D2B", surface: "#222A3B", text: "#F1F4FF",
      muted: "#BBC5DB", accent: "#D5DDFF", "on-accent": "#222A3B",
    },
  },
  {
    name: "Clay",
    colors: {
      canvas: "#EFD9C9", surface: "#FFF2E8", text: "#321D2A",
      muted: "#745464", accent: "#8D3757", "on-accent": "#FFF5EF",
    },
  },
] as const satisfies readonly { name: string; colors: Palette }[];

export function normalizeHex(value: string): HexColor | undefined {
  const digits = /^#?([0-9a-f]{6})$/i.exec(value.trim())?.[1];
  return digits ? `#${digits.toUpperCase()}` : undefined;
}

function luminance(color: HexColor): number {
  const weights = [0.2126, 0.7152, 0.0722];
  return weights.reduce((total, weight, index) => {
    const start = 1 + index * 2;
    const channel = parseInt(color.slice(start, start + 2), 16) / 255;
    const linear = channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
    return total + linear * weight;
  }, 0);
}

export function contrastRatio(foreground: HexColor, background: HexColor): number {
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

// Round the displayed ratio down so a near miss never displays at the threshold.
export function displayRatio(ratio: number): string {
  return `${(Math.floor(ratio * 100) / 100).toFixed(2)}:1`;
}

const pairs = [
  ["Text on canvas", "text", "canvas"],
  ["Text on surface", "text", "surface"],
  ["Muted text on canvas", "muted", "canvas"],
  ["Muted text on surface", "muted", "surface"],
  ["Button text on fill", "on-accent", "accent"],
] as const satisfies readonly [string, ColorRole, ColorRole][];

export function contrastResults(palette: Palette) {
  return pairs.map(([label, foreground, background]) => {
    const ratio = contrastRatio(palette[foreground], palette[background]);
    const grade = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "Large text only" : "Below AA";
    return { label, ratio, grade, passes: ratio >= 4.5 };
  });
}

export function paletteDeclarations(palette: Palette): string[] {
  return colorRoles.map(([role]) => `--palette-${role}: ${palette[role]};`);
}

export function encodePalette(palette: Palette): string {
  return colorRoles.map(([role]) => palette[role].slice(1).toLowerCase()).join(".");
}

export function decodePalette(value: string | null): Palette | undefined {
  const parts = value?.split(".");
  if (parts?.length !== colorRoles.length) return undefined;
  const palette: Palette = { ...presets[0].colors };
  for (const [index, [role]] of colorRoles.entries()) {
    const color = normalizeHex(parts[index] ?? "");
    if (!color) return undefined;
    palette[role] = color;
  }
  return palette;
}
