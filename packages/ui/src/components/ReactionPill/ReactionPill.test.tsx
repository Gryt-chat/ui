import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ReactionPill } from "./ReactionPill";

const customs = new Map([["christmas", "https://chat.example/api/emojis/img/christmas"]]);

describe("ReactionPill", () => {
  it("draws a custom emoji the server has", () => {
    const { container } = render(<ReactionPill emoji=":christmas:" count={1} customEmojis={customs} />);
    expect(container.querySelector("button img")?.getAttribute("src")).toBe(customs.get("christmas"));
  });

  it("draws a red cross for a custom emoji the server no longer has", () => {
    const { container } = render(<ReactionPill emoji=":gone:" count={2} customEmojis={customs} />);
    const face = container.querySelector('button [aria-label=":gone:"]');
    expect(face?.textContent).toBe("\u274c");
    expect(container.querySelector("button")?.textContent).not.toContain(":gone:");
  });

  it("keeps the space blank while the server's emoji are still loading", () => {
    const { container } = render(<ReactionPill emoji=":gone:" count={1} customEmojis={customs} customEmojisLoaded={false} />);
    expect(container.querySelector('button [aria-label=":gone:"]')?.textContent).toBe("");
  });

  it("leaves standard shortcodes and Unicode emoji alone", () => {
    const { container } = render(
      <>
        <ReactionPill emoji=":thumbsup:" count={1} customEmojis={customs} />
        <ReactionPill emoji={"\u{1f44d}"} count={1} customEmojis={customs} />
      </>,
    );
    expect(container.querySelector("[aria-label]")).toBeNull();
    expect(container.textContent).not.toContain("\u274c");
  });
});
