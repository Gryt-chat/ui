"use client";

import { Tooltip } from "../Tooltip/Tooltip";
import { nameToEmoji } from "gemoji";
import { memo } from "react";
import { UnicodeEmoji } from "./emojiImages";
import { withUnicodeEmoji } from "./emojiRun";

export interface EmojiTextProps {
  text: string;
  emojiSize?: number | string;
  disableTooltip?: boolean;
  /** A server's own emoji, name to picture URL. Names it doesn't know stay as typed. */
  customEmojis?: ReadonlyMap<string, string>;
}

/**
 * Inline renderer turning :shortcode: into Unicode emoji or a custom `<img>`.
 * For channel names, labels and reactions, where markdown is overkill.
 */
export const EmojiText = memo(({ text, emojiSize, disableTooltip, customEmojis }: EmojiTextProps) => {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(/:([a-zA-Z0-9_+-]+):/g)) {
    const code = match[1];
    const start = match.index;
    const emojiId = `:${code}:`;

    if (start > lastIndex) {
      parts.push(...withUnicodeEmoji(text.slice(lastIndex, start), emojiSize, `t${lastIndex}`));
    }

    const unicode = nameToEmoji[code];
    if (unicode) {
      const span = (
        <span key={`emoji-${start}`} style={{ cursor: "inherit" }}>
          <UnicodeEmoji emoji={unicode} size={emojiSize} />
        </span>
      );
      parts.push(
        disableTooltip ? span : (
          <Tooltip key={`emoji-${start}`} title={emojiId}>
            {span}
          </Tooltip>
        ),
      );
    } else {
      const url = customEmojis?.get(code);
      if (url) {
        const sz = emojiSize ?? "1.4em";
        const cssVal = typeof sz === "number" ? `${sz}px` : sz;
        const img = (
          <img
            key={`emoji-${start}`}
            src={url}
            alt={emojiId}
            data-emoji-name={code}
            className="inline-emoji"
            style={{
              height: cssVal,
              width: "auto",
              verticalAlign: "middle",
              display: "inline",
              objectFit: "contain",
              margin: "0 1px",
              cursor: "inherit",
            }}
          />
        );
        parts.push(
          disableTooltip ? img : (
            <Tooltip key={`emoji-${start}`} title={emojiId}>
              {img}
            </Tooltip>
          ),
        );
      } else {
        parts.push(match[0]);
      }
    }

    lastIndex = start + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(...withUnicodeEmoji(text.slice(lastIndex), emojiSize, `t${lastIndex}`));
  }

  return <>{parts}</>;
});

EmojiText.displayName = "EmojiText";
