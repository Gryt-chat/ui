"use client";

import { createContext, useContext, type CSSProperties, type ReactNode } from "react";

/** A picture for a Unicode emoji, or null to leave it to the system font. */
export type EmojiImageResolver = (emoji: string) => string | null;

const EmojiImages = createContext<EmojiImageResolver | null>(null);

/** Draws every Unicode emoji below it from `resolve`, in text, reactions and the picker. */
export function EmojiImagesProvider({ resolve, children }: { resolve: EmojiImageResolver | null; children: ReactNode }) {
  return <EmojiImages.Provider value={resolve}>{children}</EmojiImages.Provider>;
}

/** One Unicode emoji as a picture when the provider has one, else as the character. */
export function UnicodeEmoji({ emoji, size = "1.4em", className, style }: { emoji: string; size?: number | string; className?: string; style?: CSSProperties }) {
  const url = useContext(EmojiImages)?.(emoji) ?? null;
  if (!url) return <>{emoji}</>;
  const px = typeof size === "number" ? `${size}px` : size;
  return (
    <img
      src={url}
      alt={emoji}
      draggable={false}
      className={className ?? "inline-emoji"}
      style={{ height: px, width: px, verticalAlign: "middle", display: "inline", objectFit: "contain", margin: "0 1px", ...style }}
    />
  );
}
