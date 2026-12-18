/* A whole theme, as a thing you can hand to somebody. Dark and light do not derive from
 * each other, so a theme that travels carries both, and only the differences travel. */

import {
  grytLightAccentLight,
  grytLightSurfaceHover,
  grytLightTokens,
  grytTokens
} from "./createGrytTheme";
import type { GrytThemeOptions } from "./createGrytTheme";

export type GrytAppearance = "dark" | "light";

export const GRYT_HUE_KEYS = [
  "accent",
  "accentLight",
  "secondary",
  "secondaryLight",
  "success",
  "danger",
  "dangerLight",
  "warning",
  "onAccent",
  "onSecondary",
  "onDanger"
] as const;

export const GRYT_NEUTRAL_KEYS = [
  "bg",
  "surface",
  "surfaceRaised",
  "surfaceHover",
  "border",
  "muted",
  "text"
] as const;

export const GRYT_RADIUS_KEYS = ["sm", "md", "lg", "xl", "full"] as const;

/**
 * The three jobs a typeface does here: the text you read, the headings above it, and the
 * places characters have to line up. A proportional face cannot do the third.
 */
export const GRYT_FONT_KEYS = ["body", "display", "mono"] as const;

/**
 * How a theme may change the way Gryt moves: how fast, one number over every tier, and
 * what shape, one curve. Not per-tier durations — the tiers are already in proportion.
 */
export const GRYT_MOTION_CURVES = ["spring", "smooth", "linear"] as const;
export const GRYT_LOOKS = ["cupertino"] as const;
export const GRYT_GLASS_SURFACES = ["backdrop", "dialog"] as const;
export const GRYT_GLASS_FIELDS = ["blur", "opacity", "refraction", "edge", "rim", "dispersion"] as const;
const GLASS_MAX = [32, 1, 64, 64, 1, 0.3];
/** Points and fill strengths, each with its maximum. A look reads only the ones it draws. */
export const GRYT_SIZE_MAX = {
  row: 64,
  rowRadius: 32,
  selection: 1,
  selectionLight: 1,
  switchWidth: 96,
  switchHeight: 48,
  knobWidth: 96,
  knobHeight: 48
} as const;

export type GrytLook = (typeof GRYT_LOOKS)[number];
export type GrytGlassSurface = (typeof GRYT_GLASS_SURFACES)[number];
export type GrytGlass = Record<(typeof GRYT_GLASS_FIELDS)[number], number>;
export type GrytSizeKey = keyof typeof GRYT_SIZE_MAX;
export type GrytSizes = Partial<Record<GrytSizeKey, number>>;

/** Blur and opacity, then any of the rest; out of range is null, the rest default to 0. */
export function grytGlass(values: readonly number[]): GrytGlass | null {
  if (values.length < 2 || values.length > GLASS_MAX.length) return null;
  const out = {} as GrytGlass;
  for (const [i, field] of GRYT_GLASS_FIELDS.entries()) {
    const v = values[i] ?? 0;
    const max = GLASS_MAX[i] ?? 0;
    if (!Number.isFinite(v) || v < 0 || v > max) return null;
    out[field] = max <= 1 ? Math.round(v * 100) / 100 : Math.round(v);
  }
  return out;
}

export function grytSize(key: string, v: number): number | null {
  if (!Object.hasOwn(GRYT_SIZE_MAX, key)) return null;
  const max: number = GRYT_SIZE_MAX[key as GrytSizeKey];
  if (!Number.isFinite(v) || v < 0 || v > max) return null;
  return max <= 1 ? Math.round(v * 100) / 100 : Math.round(v * 2) / 2;
}

const kebab = (key: string) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

export type GrytHueKey = (typeof GRYT_HUE_KEYS)[number];
export type GrytNeutralKey = (typeof GRYT_NEUTRAL_KEYS)[number];
export type GrytRadiusKey = (typeof GRYT_RADIUS_KEYS)[number];
export type GrytFontKey = (typeof GRYT_FONT_KEYS)[number];
export type GrytNamedCurve = (typeof GRYT_MOTION_CURVES)[number];
/** x1, y1, x2, y2 — the two control points of a cubic bezier. */
export type GrytBezier = readonly [number, number, number, number];
export type GrytMotionCurve = GrytNamedCurve | GrytBezier;

export type GrytHues = Record<GrytHueKey, string>;
export type GrytNeutrals = Record<GrytNeutralKey, string>;

/**
 * A whole CSS font stack per role, not a family name. The fallbacks are the point: the
 * theme's author picks the tail rather than every consumer inventing one.
 */
export type GrytFonts = Record<GrytFontKey, string>;

/**
 * What the library is set in: Atkinson Hyperlegible, a legibility face rather than a
 * taste one. `display` is the body face, because the default sets headings in it.
 */
export const grytFonts: GrytFonts = {
  body: '"Atkinson Hyperlegible Next", ui-sans-serif, system-ui, sans-serif',
  display: '"Atkinson Hyperlegible Next", ui-sans-serif, system-ui, sans-serif',
  mono: '"Atkinson Hyperlegible Mono", ui-monospace, Menlo, Consolas, monospace'
};

/**
 * The motion half of a theme. `curve` names a shipped shape or carries a cubic bezier —
 * a bezier collapses the library's two curves, which differ on overshoot, into one.
 */
export interface GrytMotion {
  /**
   * Multiplier on every duration; 0 is no animation. One number rather than five, and the
   * curves are duration-invariant, so scaling time changes nothing else about the look.
   */
  scale: number;
  curve: GrytMotionCurve;
}

export const grytMotion: GrytMotion = { scale: 1, curve: "spring" };

/** Past this and it is somebody testing rather than choosing. */
export const GRYT_MOTION_SCALE_MAX = 3;

export function isBezier(curve: GrytMotionCurve): curve is GrytBezier {
  return Array.isArray(curve);
}

/**
 * A bezier CSS will accept. The x values are time and have to stay inside 0..1, or the
 * whole declaration is dropped. The y values may go outside; that is the overshoot.
 */
export function isValidBezier(value: unknown): value is GrytBezier {
  if (!Array.isArray(value) || value.length !== 4) return false;
  const [x1, y1, x2, y2] = value as number[];
  if (![x1, y1, x2, y2].every((n) => typeof n === "number" && Number.isFinite(n))) {
    return false;
  }
  if (x1 < 0 || x1 > 1 || x2 < 0 || x2 > 1) return false;
  return Math.abs(y1) <= 10 && Math.abs(y2) <= 10;
}

/** Long enough for a real stack, short enough not to be a payload. */
export const GRYT_FONT_STACK_MAX = 200;

/**
 * A font stack that is safe to put in a stylesheet. This arrives from a link, so anything
 * that could close the declaration is refused outright rather than escaped.
 */
export function isFontStack(value: string): boolean {
  const text = value.trim();
  if (text === "" || text.length > GRYT_FONT_STACK_MAX) return false;
  return !/[;{}()<>\\]|\/\*|@import|url\s*\(/i.test(text);
}

export interface GrytTheme {
  /**
   * What its author called it, if they called it anything. Metadata rather than a colour:
   * grytThemeToOptions drops it, and a link full of hex says nothing about what it is.
   */
  name?: string;
  hue: GrytHues;
  /** Null when light borrows the hues above, which is the usual case. */
  lightHue: GrytHues | null;
  dark: GrytNeutrals;
  light: GrytNeutrals;
  radius: Record<GrytRadiusKey, number>;
  /**
   * Null when the theme does not care, which is every theme written before this existed.
   * Absent means the library's own, so nothing that predates fonts renders differently.
   */
  fonts?: GrytFonts | null;
  /** Null for the library's own motion, same reasoning as `fonts`. */
  motion?: GrytMotion | null;
  /** Desktop-only rendering; carried so a theme passing through here keeps them. */
  glass?: Partial<Record<GrytGlassSurface, GrytGlass>>;
  look?: GrytLook | null;
  sizes?: GrytSizes;
}

/** Long enough for a name, short enough not to be a payload. */
export const GRYT_THEME_NAME_MAX = 60;

export function normalizeThemeName(value: string): string {
  return value.replace(/\s+/g, " ").trim().slice(0, GRYT_THEME_NAME_MAX);
}

/** What the library ships, as a document. */
export const grytTheme: GrytTheme = {
  hue: {
    accent: grytTokens.color.accent,
    accentLight: grytTokens.color.accentLight,
    secondary: grytTokens.color.secondary,
    secondaryLight: grytTokens.color.secondaryLight,
    success: grytTokens.color.success,
    danger: grytTokens.color.danger,
    dangerLight: grytTokens.color.dangerLight,
    warning: grytTokens.color.warning,
    onAccent: grytTokens.color.onAccent,
    onSecondary: grytTokens.color.onSecondary,
    onDanger: grytTokens.color.onDanger
  },
  // Light borrows every hue from dark except accentLight, which needs its own
  // value on a light page (see grytLightAccentLight) to clear AA (GRYT-1466).
  lightHue: {
    accent: grytTokens.color.accent,
    accentLight: grytLightAccentLight,
    secondary: grytTokens.color.secondary,
    secondaryLight: grytTokens.color.secondaryLight,
    success: grytTokens.color.success,
    danger: grytTokens.color.danger,
    dangerLight: grytTokens.color.dangerLight,
    warning: grytTokens.color.warning,
    onAccent: grytTokens.color.onAccent,
    onSecondary: grytTokens.color.onSecondary,
    onDanger: grytTokens.color.onDanger
  },
  dark: {
    bg: grytTokens.color.bg,
    surface: grytTokens.color.surface,
    surfaceRaised: grytTokens.color.surfaceRaised,
    surfaceHover: grytTokens.color.surfaceHover,
    border: grytTokens.color.border,
    muted: grytTokens.color.muted,
    text: grytTokens.color.text
  },
  light: {
    bg: grytLightTokens.bg,
    surface: grytLightTokens.surface,
    surfaceRaised: grytLightTokens.surfaceRaised,
    surfaceHover: grytLightSurfaceHover,
    border: grytLightTokens.border,
    muted: grytLightTokens.muted,
    text: grytLightTokens.text
  },
  radius: { ...grytTokens.radius }
};

export function cloneGrytTheme(theme: GrytTheme): GrytTheme {
  return {
    ...(theme.name === undefined ? {} : { name: theme.name }),
    hue: { ...theme.hue },
    lightHue: theme.lightHue === null ? null : { ...theme.lightHue },
    dark: { ...theme.dark },
    light: { ...theme.light },
    radius: { ...theme.radius },
    ...(theme.fonts == null ? {} : { fonts: { ...theme.fonts } }),
    ...(theme.motion == null
      ? {}
      : {
          motion: {
            scale: theme.motion.scale,
            curve: isBezier(theme.motion.curve)
              ? ([...theme.motion.curve] as GrytBezier)
              : theme.motion.curve
          }
        }),
    ...(theme.glass == null ? {} : { glass: { ...theme.glass } }),
    ...(theme.look == null ? {} : { look: theme.look }),
    ...(theme.sizes == null ? {} : { sizes: { ...theme.sizes } })
  };
}

/** Which hues this appearance reads. */
export function grytThemeHues(
  theme: GrytTheme,
  appearance: GrytAppearance
): GrytHues {
  return appearance === "light" && theme.lightHue !== null
    ? theme.lightHue
    : theme.hue;
}

/**
 * One appearance of a theme, in the shape createGrytTheme takes. The name does not come
 * along: createGrytTheme returns CSS variables, and a name is not one.
 */
export function grytThemeToOptions(
  theme: GrytTheme,
  appearance: GrytAppearance
): GrytThemeOptions {
  return {
    appearance,
    color: { ...grytThemeHues(theme, appearance), ...theme[appearance] },
    radius: { ...theme.radius },
    // Fonts do not vary by appearance — a theme that changed typeface when
    // somebody flipped to light would be two themes. Nor does motion.
    ...(theme.fonts == null ? {} : { fonts: { ...theme.fonts } }),
    ...(theme.motion == null ? {} : { motion: theme.motion }),
    ...(theme.glass == null ? {} : { glass: theme.glass }),
    ...(theme.look == null ? {} : { look: theme.look }),
    ...(theme.sizes == null ? {} : { sizes: theme.sizes })
  };
}

/* ── the link ─────────────────────────────────────────────────────────── */

const HUE_PARAM: Record<GrytHueKey, string> = {
  accent: "accent",
  accentLight: "accent-light",
  secondary: "secondary",
  secondaryLight: "secondary-light",
  success: "success",
  danger: "danger",
  dangerLight: "danger-light",
  warning: "warning",
  onAccent: "on-accent",
  onSecondary: "on-secondary",
  onDanger: "on-danger"
};

const NEUTRAL_PARAM: Record<GrytNeutralKey, string> = {
  bg: "bg",
  surface: "surface",
  surfaceRaised: "raised",
  surfaceHover: "hover",
  border: "border",
  muted: "muted",
  text: "text"
};

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

export function isHexColor(value: string): boolean {
  return HEX.test(value.trim());
}

/** #abc to #aabbcc, lower case, so two of the same colour compare equal. */
export function normalizeHexColor(value: string): string {
  const hex = value.trim().toLowerCase();
  return hex.length === 4
    ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
    : hex;
}

/**
 * The theme as query parameters, carrying only what differs from Gryt's own. `appearance`
 * rides along because a link that opens on the other half shows what nobody saw.
 */
export function encodeGrytTheme(
  theme: GrytTheme,
  appearance?: GrytAppearance
): URLSearchParams {
  const params = new URLSearchParams();
  const bare = (hex: string) => normalizeHexColor(hex).slice(1);

  const name = normalizeThemeName(theme.name ?? "");
  if (name !== "") params.set("name", name);

  for (const key of GRYT_HUE_KEYS) {
    if (theme.hue[key] !== grytTheme.hue[key]) {
      params.set(HUE_PARAM[key], bare(theme.hue[key]));
    }
  }
  // Diffed against Gryt's own light half, not this theme's own dark hues (which
  // would drop a key that is split but coincidentally matches dark).
  if (theme.lightHue !== null) {
    const base = grytTheme.lightHue;
    for (const key of GRYT_HUE_KEYS) {
      if (base === null || theme.lightHue[key] !== base[key]) {
        params.set(`lh-${HUE_PARAM[key]}`, bare(theme.lightHue[key]));
      }
    }
  }
  for (const half of ["dark", "light"] as const) {
    const prefix = half === "dark" ? "d" : "l";
    for (const key of GRYT_NEUTRAL_KEYS) {
      if (theme[half][key] !== grytTheme[half][key]) {
        params.set(`${prefix}-${NEUTRAL_PARAM[key]}`, bare(theme[half][key]));
      }
    }
  }
  for (const key of GRYT_RADIUS_KEYS) {
    if (theme.radius[key] !== grytTheme.radius[key]) {
      params.set(`r-${key}`, String(theme.radius[key]));
    }
  }
  if (theme.motion != null) {
    if (theme.motion.scale !== grytMotion.scale) {
      params.set("m-scale", String(theme.motion.scale));
    }
    if (theme.motion.curve !== grytMotion.curve) {
      params.set(
        "m-curve",
        isBezier(theme.motion.curve)
          ? theme.motion.curve.join(",")
          : theme.motion.curve
      );
    }
  }
  for (const surface of GRYT_GLASS_SURFACES) {
    const g = theme.glass?.[surface];
    if (g === undefined) continue;
    const values = GRYT_GLASS_FIELDS.map((f) => g[f]);
    let used = values.length;
    while (used > 2 && values[used - 1] === 0) used--;
    params.set(`g-${surface}`, values.slice(0, used).join(","));
  }
  if (theme.look != null) params.set("look", theme.look);
  for (const [key, v] of Object.entries(theme.sizes ?? {}).sort(([a], [b]) => (a < b ? -1 : 1))) {
    params.set(`s-${kebab(key)}`, String(v));
  }
  // Only what differs, same as the colours. A theme that set no fonts is a
  // link with nothing about fonts in it, which is most of them.
  if (theme.fonts != null) {
    for (const key of GRYT_FONT_KEYS) {
      if (theme.fonts[key] !== grytFonts[key]) {
        params.set(`f-${key}`, theme.fonts[key]);
      }
    }
  }
  if (appearance === "light") params.set("mode", "light");

  return params;
}

export interface DecodedGrytTheme {
  theme: GrytTheme;
  /** Which half the link was sent from. Dark unless it says otherwise. */
  appearance: GrytAppearance;
}

/**
 * Whatever somebody pasted: a whole URL, a bare query string, or the JSON form. A value
 * it cannot parse is left at Gryt's, so one mistyped colour does not throw the rest away.
 */
export function decodeGrytTheme(input: string): DecodedGrytTheme | null {
  const text = input.trim();
  if (text === "") return null;
  if (text.startsWith("{")) return decodeJson(text);

  const query = text.includes("?") ? text.slice(text.indexOf("?") + 1) : text;
  return decodeParams(new URLSearchParams(query));
}

function decodeParams(params: URLSearchParams): DecodedGrytTheme | null {
  const theme = cloneGrytTheme(grytTheme);
  let present = false;

  const read = (name: string): string | null => {
    const raw = params.get(name);
    if (raw === null) return null;
    const hex = raw.startsWith("#") ? raw : `#${raw}`;
    if (!isHexColor(hex)) return null;
    present = true;
    return normalizeHexColor(hex);
  };

  const name = normalizeThemeName(params.get("name") ?? "");
  if (name !== "") {
    theme.name = name;
    present = true;
  }

  for (const key of GRYT_HUE_KEYS) {
    const value = read(HUE_PARAM[key]);
    if (value !== null) theme.hue[key] = value;
  }
  if (params.has(`lh-${HUE_PARAM.accent}`)) {
    const light = { ...theme.hue };
    for (const key of GRYT_HUE_KEYS) {
      const value = read(`lh-${HUE_PARAM[key]}`);
      if (value !== null) light[key] = value;
    }
    theme.lightHue = light;
  }
  for (const half of ["dark", "light"] as const) {
    const prefix = half === "dark" ? "d" : "l";
    for (const key of GRYT_NEUTRAL_KEYS) {
      const value = read(`${prefix}-${NEUTRAL_PARAM[key]}`);
      if (value !== null) theme[half][key] = value;
    }
  }
  for (const key of GRYT_RADIUS_KEYS) {
    const value = Number(params.get(`r-${key}`));
    // Anything outside this is a typo or somebody having a laugh, and a
    // 40000px radius makes an app look broken rather than themed.
    if (Number.isFinite(value) && value >= 0 && value <= 999 && params.has(`r-${key}`)) {
      theme.radius[key] = Math.round(value);
      present = true;
    }
  }

  {
    const rawScale = params.get("m-scale");
    if (rawScale !== null) {
      const scale = Number(rawScale);
      if (Number.isFinite(scale) && scale >= 0 && scale <= GRYT_MOTION_SCALE_MAX) {
        theme.motion = { ...(theme.motion ?? grytMotion), scale };
        present = true;
      }
    }
    const rawCurve = params.get("m-curve");
    if (rawCurve !== null) {
      if ((GRYT_MOTION_CURVES as readonly string[]).includes(rawCurve)) {
        theme.motion = {
          ...(theme.motion ?? grytMotion),
          curve: rawCurve as GrytNamedCurve
        };
        present = true;
      } else {
        const parts = rawCurve.split(",").map(Number);
        if (isValidBezier(parts)) {
          theme.motion = { ...(theme.motion ?? grytMotion), curve: parts };
          present = true;
        }
      }
    }
  }

  const look = params.get("look");
  if ((GRYT_LOOKS as readonly (string | null)[]).includes(look)) {
    theme.look = look as GrytLook;
    present = true;
  }
  for (const surface of GRYT_GLASS_SURFACES) {
    const raw = params.get(`g-${surface}`);
    const g = raw === null ? null : grytGlass(raw.split(",").map(Number));
    if (g !== null) {
      theme.glass = { ...theme.glass, [surface]: g };
      present = true;
    }
  }
  for (const key of Object.keys(GRYT_SIZE_MAX)) {
    const raw = params.get(`s-${kebab(key)}`);
    const v = raw === null ? null : grytSize(key, Number(raw));
    if (v !== null) {
      theme.sizes = { ...theme.sizes, [key]: v };
      present = true;
    }
  }

  /* A stack that does not look like a font stack is dropped rather than escaped, and the
     role falls back to the library's. One suspicious value costs that value. */
  for (const key of GRYT_FONT_KEYS) {
    const raw = params.get(`f-${key}`);
    if (raw === null) continue;
    if (!isFontStack(raw)) continue;
    theme.fonts = { ...(theme.fonts ?? grytFonts), [key]: raw.trim() };
    present = true;
  }

  if (!present) return null;
  return {
    theme,
    appearance: params.get("mode") === "light" ? "light" : "dark"
  };
}

function decodeJson(text: string): DecodedGrytTheme | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }
  if (typeof parsed !== "object" || parsed === null) return null;
  const source = parsed as Record<string, unknown>;

  const theme = cloneGrytTheme(grytTheme);
  let present = false;

  const colors = (value: unknown, target: Record<string, string>) => {
    if (typeof value !== "object" || value === null) return;
    for (const [key, raw] of Object.entries(value as Record<string, unknown>)) {
      if (typeof raw === "string" && isHexColor(raw) && key in target) {
        target[key] = normalizeHexColor(raw);
        present = true;
      }
    }
  };

  if (typeof source.name === "string") {
    const named = normalizeThemeName(source.name);
    if (named !== "") {
      theme.name = named;
      present = true;
    }
  }

  colors(source.hue, theme.hue);
  colors(source.dark, theme.dark);
  colors(source.light, theme.light);

  if (typeof source.lightHue === "object" && source.lightHue !== null) {
    const light = { ...theme.hue };
    colors(source.lightHue, light);
    theme.lightHue = light;
  }

  /* Motion, on the JSON path as well as the query-string one. It was only on the query
     string, so a theme saved as JSON and re-read dropped its motion on load. */
  if (typeof source.motion === "object" && source.motion !== null) {
    const raw = source.motion as Record<string, unknown>;
    const scale = Number(raw.scale);
    if (Number.isFinite(scale) && scale >= 0 && scale <= GRYT_MOTION_SCALE_MAX) {
      theme.motion = { ...(theme.motion ?? grytMotion), scale };
      present = true;
    }
    if (typeof raw.curve === "string") {
      if ((GRYT_MOTION_CURVES as readonly string[]).includes(raw.curve)) {
        theme.motion = {
          ...(theme.motion ?? grytMotion),
          curve: raw.curve as GrytNamedCurve
        };
        present = true;
      }
    } else if (isValidBezier(raw.curve)) {
      theme.motion = { ...(theme.motion ?? grytMotion), curve: raw.curve };
      present = true;
    }
  }

  if (typeof source.fonts === "object" && source.fonts !== null) {
    for (const [key, raw] of Object.entries(
      source.fonts as Record<string, unknown>
    )) {
      if (!(GRYT_FONT_KEYS as readonly string[]).includes(key)) continue;
      if (typeof raw !== "string" || !isFontStack(raw)) continue;
      theme.fonts = { ...(theme.fonts ?? grytFonts), [key]: raw.trim() };
      present = true;
    }
  }

  if ((GRYT_LOOKS as readonly unknown[]).includes(source.look)) {
    theme.look = source.look as GrytLook;
    present = true;
  }
  if (typeof source.glass === "object" && source.glass !== null) {
    for (const [surface, raw] of Object.entries(source.glass as Record<string, unknown>)) {
      if (!(GRYT_GLASS_SURFACES as readonly string[]).includes(surface)) continue;
      if (typeof raw !== "object" || raw === null) continue;
      const pane = raw as Record<string, unknown>;
      if (pane.blur === undefined || pane.opacity === undefined) continue;
      const g = grytGlass(GRYT_GLASS_FIELDS.map((f) => Number(pane[f] ?? 0)));
      if (g !== null) {
        theme.glass = { ...theme.glass, [surface]: g };
        present = true;
      }
    }
  }
  if (typeof source.sizes === "object" && source.sizes !== null) {
    for (const [key, raw] of Object.entries(source.sizes as Record<string, unknown>)) {
      const v = typeof raw === "number" ? grytSize(key, raw) : null;
      if (v !== null) {
        theme.sizes = { ...theme.sizes, [key]: v };
        present = true;
      }
    }
  }

  if (typeof source.radius === "object" && source.radius !== null) {
    for (const [key, raw] of Object.entries(
      source.radius as Record<string, unknown>
    )) {
      const value = Number(raw);
      if (
        (GRYT_RADIUS_KEYS as readonly string[]).includes(key) &&
        Number.isFinite(value) &&
        value >= 0 &&
        value <= 999
      ) {
        theme.radius[key as GrytRadiusKey] = Math.round(value);
        present = true;
      }
    }
  }

  if (!present) return null;
  return { theme, appearance: "dark" };
}
