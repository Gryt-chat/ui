import { describe, expect, it } from "vitest";
import { createGrytTheme } from "./createGrytTheme";
import {
  cloneGrytTheme,
  decodeGrytTheme,
  encodeGrytTheme,
  grytTheme,
  grytThemeToOptions
} from "./theme";
import type { GrytTheme } from "./theme";

/**
 * The link is a format two apps read: the generator writes one, the client imports it.
 * Round-tripping is the property — renaming a parameter breaks every link already sent.
 */
describe("the theme document", () => {
  const custom = (() => {
    const theme = cloneGrytTheme(grytTheme);
    theme.hue.accent = "#ff8800";
    theme.dark.bg = "#0b0b0f";
    theme.light.text = "#101010";
    theme.radius.full = 8;
    return theme;
  })();

  it("round-trips through a link", () => {
    const decoded = decodeGrytTheme(`?${encodeGrytTheme(custom).toString()}`);
    expect(decoded?.theme).toEqual(custom);
  });

  it("round-trips through JSON", () => {
    const decoded = decodeGrytTheme(JSON.stringify(custom));
    expect(decoded?.theme).toEqual(custom);
  });

  it("carries a split light hue set whole", () => {
    const split = cloneGrytTheme(custom);
    split.lightHue = { ...split.hue, accent: "#0055cc" };
    const decoded = decodeGrytTheme(encodeGrytTheme(split).toString());
    expect(decoded?.theme.lightHue?.accent).toBe("#0055cc");
    // The rest of the split set has to survive too, not just what differs from
    // the dark hues — that is the whole point of it being split.
    expect(decoded?.theme.lightHue?.secondary).toBe(split.hue.secondary);
  });

  it("carries which half the sender was looking at", () => {
    expect(
      decodeGrytTheme(encodeGrytTheme(custom, "light").toString())?.appearance
    ).toBe("light");
    expect(
      decodeGrytTheme(encodeGrytTheme(custom).toString())?.appearance
    ).toBe("dark");
  });

  it("only carries what differs from Gryt's own", () => {
    expect(encodeGrytTheme(grytTheme).toString()).toBe("");
    expect([...encodeGrytTheme(custom).keys()].sort()).toEqual([
      "accent",
      "d-bg",
      "l-text",
      "r-full"
    ]);
  });

  it("says no rather than half-parsing", () => {
    for (const input of [
      "",
      "   ",
      "https://ui.gryt.chat/theme/generator",
      "{",
      "{}",
      "nonsense"
    ]) {
      expect(decodeGrytTheme(input)).toBeNull();
    }
  });

  it("keeps the rest when one value is unreadable", () => {
    const decoded = decodeGrytTheme("?accent=ff8800&d-bg=nothexatall");
    expect(decoded?.theme.hue.accent).toBe("#ff8800");
    expect(decoded?.theme.dark.bg).toBe(grytTheme.dark.bg);
  });

  it("takes a whole URL, not just its query", () => {
    const decoded = decodeGrytTheme(
      "https://ui.gryt.chat/theme/generator?accent=ff8800&mode=light"
    );
    expect(decoded?.theme.hue.accent).toBe("#ff8800");
    expect(decoded?.appearance).toBe("light");
  });

  it("builds what createGrytTheme would from the same anchors", () => {
    const built = createGrytTheme(grytThemeToOptions(custom, "dark")) as Record<
      string,
      string
    >;
    expect(built["--gryt-accent-9"]).toBe("#ff8800");
    expect(built["--gryt-neutral-1"]).toBe("#0b0b0f");
    expect(built["--gryt-radius-full"]).toBe("8px");
  });

  it("is the library's own palette when nothing is overridden", () => {
    // The document and the defaults are two descriptions of one palette, so
    // the theme built from either has to come out identical.
    for (const appearance of ["dark", "light"] as const) {
      expect(createGrytTheme(grytThemeToOptions(grytTheme, appearance))).toEqual(
        createGrytTheme({ appearance })
      );
    }
  });
});

describe("a theme's name", () => {
  it("travels in the link and in the JSON", () => {
    const named = { ...cloneGrytTheme(grytTheme), name: "Ember" };
    expect(decodeGrytTheme(encodeGrytTheme(named).toString())?.theme.name).toBe(
      "Ember"
    );
    expect(decodeGrytTheme(JSON.stringify(named))?.theme.name).toBe("Ember");
  });

  it("is enough on its own to be a theme", () => {
    // A link carrying only a name is somebody's palette that happens to match
    // Gryt's. Dropping it would turn a named theme into nothing at all.
    expect(decodeGrytTheme("?name=Just%20the%20name")?.theme.name).toBe(
      "Just the name"
    );
  });

  it("is trimmed, collapsed and capped", () => {
    const long = decodeGrytTheme(`?name=${encodeURIComponent("  a".repeat(80))}`);
    expect(long?.theme.name?.length).toBeLessThanOrEqual(60);
    expect(decodeGrytTheme("?name=%20%20Two%20%20words%20%20")?.theme.name).toBe(
      "Two words"
    );
  });

  it("is not a colour, so it never reaches createGrytTheme", () => {
    const named = { ...cloneGrytTheme(grytTheme), name: "Ember" };
    expect(grytThemeToOptions(named, "dark")).toEqual(
      grytThemeToOptions(grytTheme, "dark")
    );
  });
});

describe("glass, look and sizes", () => {
  const desk: GrytTheme = {
    ...cloneGrytTheme(grytTheme),
    look: "cupertino",
    glass: { dialog: { blur: 24, opacity: 0.5, refraction: 10, edge: 18, rim: 0.6, dispersion: 0.25 }, backdrop: { blur: 18, opacity: 0.35, refraction: 0, edge: 0, rim: 0, dispersion: 0 } },
    sizes: { row: 32, rowRadius: 8, selection: 0.14 }
  };

  it("survive a link and the JSON, in the desktop's link format", () => {
    const link = encodeGrytTheme(desk).toString();
    expect(link).toBe("g-backdrop=18%2C0.35&g-dialog=24%2C0.5%2C10%2C18%2C0.6%2C0.25&look=cupertino&s-row=32&s-row-radius=8&s-selection=0.14");
    for (const input of [`?${link}`, JSON.stringify(desk)]) {
      const back = decodeGrytTheme(input)!.theme;
      expect([back.look, back.glass, back.sizes]).toEqual([desk.look, desk.glass, desk.sizes]);
    }
  });

  it("drop what is out of range or unknown", () => {
    expect(decodeGrytTheme('{"glass":{"backdrop":{"blur":500,"opacity":0.5}}}')).toBeNull();
    expect(decodeGrytTheme('{"glass":{"window":{"blur":10,"opacity":0.5}}}')).toBeNull();
    expect(decodeGrytTheme('{"look":"aqua"}')).toBeNull();
    expect(decodeGrytTheme('{"sizes":{"row":65,"width":3}}')).toBeNull();
    expect(decodeGrytTheme("s-row=31.3")!.theme.sizes).toEqual({ row: 31.5 });
  });

  it("become the desktop's variables", () => {
    const vars = createGrytTheme(grytThemeToOptions(desk, "dark")) as Record<string, string>;
    expect(vars["--gryt-look"]).toBe("cupertino");
    expect(vars["--gryt-size-row-radius"]).toBe("8");
    expect(vars["--gryt-dialog-rim"]).toBe("0.6");
    expect(vars["--gryt-backdrop-blur"]).toBe("18px");
    expect(vars["--gryt-backdrop-edge"]).toBeUndefined();
  });
});
