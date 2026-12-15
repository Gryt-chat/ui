import type { ReactNode } from "react";

import { UnicodeEmoji } from "./emojiImages";

/** Flags (country and tag), keycaps and pictographs with their tone, joiner and variation marks. */
export const EMOJI_RUN = /\p{RI}\p{RI}|[#*0-9]\uFE0F?\u20E3|\p{Extended_Pictographic}(?:\uFE0F|\p{EMod}|[\u{E0020}-\u{E007E}]+\u{E007F})?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\p{EMod})?)*/gu;

/** Text with each Unicode emoji in it drawn by {@link UnicodeEmoji}. */
export function withUnicodeEmoji(text: string, size?: number | string, keyPrefix = ""): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(EMOJI_RUN)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(<UnicodeEmoji key={`${keyPrefix}u${m.index}`} emoji={m[0]} size={size} />);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
