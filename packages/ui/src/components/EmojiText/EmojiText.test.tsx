import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EmojiImagesProvider } from "./emojiImages";
import { EmojiText } from "./EmojiText";

const resolve = (e: string) => (e === "🇳🇴" ? null : `pack:${e}`);

describe("EmojiText with an emoji pack", () => {
  it("draws typed, shortcode, toned, joined and tag-flag emoji from the pack and leaves the rest as text", () => {
    const { container } = render(
      <EmojiImagesProvider resolve={resolve}>
        <EmojiText text="hi 😊 :wave: 👋🏽 🧑‍💻 🇳🇴 🏴󠁧󠁢󠁳󠁣󠁴󠁿 #1" disableTooltip />
      </EmojiImagesProvider>,
    );
    expect([...container.querySelectorAll("img")].map((i) => i.getAttribute("src"))).toEqual(["pack:😊", "pack:👋", "pack:👋🏽", "pack:🧑‍💻", "pack:🏴󠁧󠁢󠁳󠁣󠁴󠁿"]);
    expect(container.textContent).toContain("🇳🇴");
    expect(container.textContent).toContain("#1");
  });

  it("is plain text without a provider", () => {
    const { container } = render(<EmojiText text="hi 😊" />);
    expect(container.querySelector("img")).toBeNull();
    expect(container.textContent).toBe("hi 😊");
  });
});
