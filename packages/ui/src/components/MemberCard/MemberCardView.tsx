"use client";

import "./memberCard.css";

import { type CSSProperties, type ReactNode, useCallback, useEffect, useMemo, useState } from "react";

import type { RichActivity } from "../../memberCard/richActivity";
import { buttonLink, cardHeading, elapsed, gameIconUrl } from "../../memberCard/gameCard";
import type { CardProfile } from "../../memberCard/cardStyle";
import { cardVars } from "../../memberCard/cardVars";
import { seedFromId } from "../../memberCard/scatter";
import { CardIcon } from "./cardIcons";
import { usePatternAssets } from "./patternAssets";
import type { EmojiPickerGroup } from "../EmojiPicker/EmojiPicker";

/** Presence as the ring and the status line draw it. Offline gets no ring at all. */
/** Presence, as the app knows it. */
export type MemberCardStatus = "online" | "idle" | "dnd" | "offline" | "in_voice" | "invisible";

// Presence is a dot, as in every other place; a ring around a face means that person is speaking.
const STATUS: Record<string, { label: string; colour: string | null }> = {
  in_voice: { label: "In Voice", colour: "var(--gryt-accent)" },
  online: { label: "Online", colour: "var(--gryt-success)" },
  afk: { label: "AFK", colour: "var(--gryt-warning)" },
  offline: { label: "Offline", colour: null },
};

/** More seats than this and the pips would be a ruler, so only the words show. */
const MAX_PIPS = 16;

export interface CardChip {
  id: string;
  name: string;
  amber?: boolean;
}

export interface MemberCardViewProps {
  name: string;
  avatarSrc?: string;
  /** Makes the picture a button, for opening it larger. Without it the picture is just a picture. */
  onAvatarClick?: () => void;
  status: MemberCardStatus | string;
  channelName?: string;
  /** Something beside the name, like the app's bot tag. */
  badge?: ReactNode;
  profile: CardProfile;
  /** The owl's colour, the card's colour until they pick one. */
  owlHex: string;
  bannerUrl?: string | null;
  /** Videos autoplay silently and loop; images keep the existing background path. */
  bannerType?: "image" | "video";
  /** "video" plays `avatarSrc` muted and looped, with `avatarPoster` showing until it starts. */
  avatarType?: "image" | "video";
  avatarPoster?: string | null;
  game?: RichActivity | null;
  /** The HTTP base of the server the card is shown on, which serves the game icon. */
  serverBase?: string;
  chips?: CardChip[];
  appearance: "light" | "dark";
  /** Seeds a scatter pattern, so everybody sees the same one: the member's id. */
  seedKey: string;
  /** Their designed look, for the my-owl pattern. */
  worn?: string | null;
  /** Custom emoji from the server this card belongs to. */
  emojiGroups?: readonly EmojiPickerGroup[];
  /** Lets a menu hang out of the card instead of being cut off at its edge. */
  menuOpen?: boolean;
  /** One row in their colours: picture, name and status, with `children` at the end of the row. */
  compact?: boolean;
  /** Replaces the presence label, for a row that also says what they're doing. */
  statusText?: string;
  /** The actions row, the moderation row and the drawer. */
  children?: ReactNode;
}

/** Without a picture or a pattern the tall banner is an empty block of colour, so it shrinks to fit the name. */
function hasPattern(style: MemberCardViewProps["profile"]["cardStyle"]): boolean {
  return !!style?.pattern && style.pattern !== "none";
}


/** Muted, looping and playing. React sets `muted` as a property, not the attribute autoplay
    is judged by, so the browser left these paused; the ref sets it before load and plays. */
function CardVideo({ src, poster, className }: { src: string; poster?: string | null; className?: string }) {
  const ref = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    video.muted = true;
    video.setAttribute("muted", "");
    void video.play().catch(() => {});
  }, []);
  return (
    <video ref={ref} className={className} src={src} poster={poster ?? undefined} autoPlay loop muted playsInline preload="metadata" aria-hidden="true" />
  );
}
export function MemberCardView({
  name,
  avatarSrc,
  onAvatarClick,
  status,
  channelName,
  badge,
  profile,
  owlHex,
  bannerUrl,
  bannerType = "image",
  avatarType = "image",
  avatarPoster = null,
  game,
  serverBase,
  chips = [],
  appearance,
  seedKey,
  worn,
  emojiGroups = [],
  menuOpen,
  compact,
  statusText,
  children,
}: MemberCardViewProps) {
  const whole = !!bannerUrl && !compact && profile.cardStyle.bannerSize === "card";
  // Behind a whole-card picture only the card colour and No fade count: fills and patterns would fight the picture.
  const cardStyle = useMemo(
    () => (whole ? { ...profile.cardStyle, colours: "card" as const, fade: profile.cardStyle.fade === "none" ? ("none" as const) : ("bottom" as const), pattern: "none", pLayer: undefined } : profile.cardStyle),
    [whole, profile.cardStyle],
  );
  const assets = usePatternAssets(cardStyle, { nickname: name, worn }, emojiGroups);
  const { attrs, vars } = useMemo(
    () => cardVars(cardStyle, owlHex, { appearance, seed: seedFromId(seedKey), ...assets }),
    [cardStyle, owlHex, appearance, seedKey, assets],
  );
  const presence = STATUS[status] ?? STATUS.online;
  const playing = !compact && !!game && status !== "offline";
  const line = !compact && !playing && profile.statusLine ? profile.statusLine : null;
  // Only a game gets the coloured band; a status line sits on the card as it is.
  const hasBand = playing;

  const style = { ...vars } as CSSProperties & Record<string, string>;
  if (bannerUrl && bannerType === "image") style["--img"] = `url("${bannerUrl.replace(/["\\]/g, "")}")`;

  const bannerKind = bannerType === "video" ? "video" : "img";

  return (
    <div
      className={["gmc-frame", compact ? "compact" : "", menuOpen ? "menu-open" : ""].filter(Boolean).join(" ")}
      data-fc={attrs["data-fc"]}
      style={style}
    >
      <article
        className={["gmc", compact ? "compact" : "", playing ? "playing" : "", hasBand ? "has-band" : "", menuOpen ? "menu-open" : ""].filter(Boolean).join(" ")}
        data-appearance={appearance}
        data-gryt="member-card"
        {...attrs}
        // Here as well as on the frame: .gmc sets its own defaults for some of these, which would win over inherited ones.
        style={style}
      >
      <div className={["gmc-banner", bannerUrl && bannerKind, whole ? "whole" : "", profile.cardStyle.bannerSize === "short" || (!bannerUrl && !hasPattern(cardStyle)) ? "short" : ""].filter(Boolean).join(" ")}>
        {bannerUrl && bannerType === "video" && (
          <CardVideo className="gmc-banner-media" src={bannerUrl} />
        )}
        <div className="gmc-over">
          <span className="gmc-av-wrap">
          {onAvatarClick && avatarSrc ? (
            <button
              type="button"
              className="gmc-av gmc-av-btn"
              aria-label={`Open ${name}'s picture`}
              onClick={onAvatarClick}
              style={{ "--s": compact ? "48px" : "64px" } as CSSProperties}
            >
              {avatarType === "video" && avatarSrc ? (
                <CardVideo src={avatarSrc} poster={avatarPoster} />
              ) : (
                <img alt="" src={avatarSrc} />
              )}
            </button>
          ) : (
            <span className="gmc-av" style={{ "--s": compact ? "48px" : "64px" } as CSSProperties}>
              {avatarSrc && avatarType === "video" ? (
                <CardVideo src={avatarSrc} poster={avatarPoster} />
              ) : <img alt="" src={avatarSrc || undefined} />}
            </span>
          )}
          {presence.colour && (
            <span className="gmc-dot" aria-hidden="true" style={{ background: presence.colour }} />
          )}
          </span>
          <div>
            <div className="gmc-nm">
              {name}
              {badge}
            </div>
            <div>
              <span className="gmc-st" style={{ color: presence.colour ?? "var(--gryt-muted)" }}>
                {statusText ?? presence.label}
              </span>
              {status === "in_voice" && channelName && <span className="gmc-st gmc-mut"> · {channelName}</span>}
            </div>
          </div>
          {compact && children}
        </div>
      </div>

      {playing && game && <GameBand card={game} serverBase={serverBase} />}
      {!(playing && game) && line && (
        <section className="gmc-band plain">
          <span className="gmc-band-verb">Status</span>
          <div className="gmc-line">{line}</div>
        </section>
      )}

        {!compact && <div className="gmc-body">
        {profile.pronouns && (
          <div>
            <span className="gmc-pro">{profile.pronouns}</span>
          </div>
        )}
        {profile.bio && <p className="gmc-bio">{profile.bio}</p>}
        {chips.length > 0 && (
          <div className="gmc-chips">
            {chips.map((chip) => (
              <span key={chip.id} className={chip.amber ? "gmc-chip amber" : "gmc-chip"}>
                {chip.name}
              </span>
            ))}
          </div>
        )}
        {children}
        </div>}
      </article>
    </div>
  );
}

/** A game's Rich Presence, as the band between the banner and the rest of the card. */
function GameBand({ card, serverBase }: { card: RichActivity; serverBase?: string }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (card.startedAt === undefined) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [card.startedAt]);

  const time = elapsed(card.startedAt, now);
  const verb = cardHeading(card);
  const party = card.party;
  const links = (card.buttons ?? [])
    .map((button) => ({ label: button.label, link: buttonLink(button.url) }))
    .filter((b): b is { label: string; link: { href: string; host: string } } => b.link !== null);

  return (
    <section className="gmc-band gmc-game-activity" aria-label={`${verb} ${card.name}`}>
      <div className="gmc-band-top">
        <span className="gmc-band-verb">{verb}</span>
        {time && (
          <span className="gmc-band-time">
            <time className="el" dateTime={new Date(card.startedAt ?? now).toISOString()}>{time}</time>
          </span>
        )}
      </div>
      <div className="gmc-band-game">
        <div>
          <b>{card.name}</b>
          {card.details && <span>{card.details}</span>}
          {card.state && <span className="gmc-mut">{card.state}</span>}
        </div>
        <GameIconSlot url={gameIconUrl(serverBase, card.appId)} />
      </div>
      {party && (
        <div className="gmc-party">
          {party.max && party.max <= MAX_PIPS && (
            <span className="gmc-pips" aria-hidden="true">
              {Array.from({ length: party.max }, (_, i) => <i key={i} className={i < party.size ? "on" : undefined} />)}
            </span>
          )}
          <span>{party.max ? `${party.size} of ${party.max} in party` : `${party.size} in party`}</span>
        </div>
      )}
      {links.map(({ label, link }) => (
        <a key={link.href} className="gmc-glink solid" href={link.href} target="_blank" rel="noopener noreferrer" title={link.href}>
          {label}
          <span>{link.host}</span>
        </a>
      ))}
    </section>
  );
}

/** The mirrored icon, drawn over the empty slot so the pad shows until it loads, or if it never does. */
function GameIconSlot({ url }: { url: string | null }) {
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");
  const size = { "--g": "56px" } as CSSProperties;
  const loaded = !!url && state === "loaded";
  return (
    <span className={loaded ? "gmc-gicon img" : "gmc-gicon"} role={loaded ? undefined : "img"} aria-label={loaded ? undefined : "No game icon"} style={size}>
      {!loaded && <CardIcon.pad />}
      {url && state !== "failed" && (
        <img
          alt=""
          src={url}
          style={loaded ? undefined : { position: "absolute", inset: 0, opacity: 0 }}
          onLoad={() => setState("loaded")}
          onError={() => setState("failed")}
        />
      )}
    </span>
  );
}
