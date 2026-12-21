import { describe, expect, it } from "vitest";
import { neutralScale, neutralScaleLight } from "./oklch";

const isGrey = (hex: string) =>
  hex.slice(1, 3) === hex.slice(3, 5) && hex.slice(3, 5) === hex.slice(5, 7);

describe("neutral scales", () => {
  it("keep every step grey when the border is grey", () => {
    const dark = neutralScale({
      bg: "#191919",
      surface: "#191919",
      surfaceRaised: "#232324",
      border: "#353535",
      muted: "#8e8e93",
      text: "#f5f5f7"
    });
    const light = neutralScaleLight({
      bg: "#ffffff",
      surface: "#ffffff",
      surfaceRaised: "#f9f9fb",
      border: "#e6e6e6",
      muted: "#6e6e73",
      text: "#1d1d1f"
    });
    for (const i of [3, 4, 6, 7, 8, 9]) {
      expect(isGrey(dark[i]), `dark step ${i + 1} is ${dark[i]}`).toBe(true);
      expect(isGrey(light[i]), `light step ${i + 1} is ${light[i]}`).toBe(true);
    }
  });
});
