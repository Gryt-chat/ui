# @gryt/ui

## 0.60.0

### Minor Changes

- fa9d084: New `BarChart`, `PairedBarChart` and `PieChart`, drawn in SVG with no chart library. The bar charts draw columns by default and take `orientation="horizontal"` for bars. Each value is written on its bar, a bar can carry a whisker for a p95 or a range, and any unit works. `PairedBarChart` puts a before and an after side by side. `placeholder` puts a dashed "example data" band above a chart. Charts lay out at their container's width down to 320 px. Pie slices use five new colour tokens, `--gryt-chart-1` to `--gryt-chart-5`, with their own steps in `.light`.
- 4f0c821: New `DotPlot`: every sample of each row as a dot, with a line at the median. Columns by default, or rows with `orientation="horizontal"`, and `sort` orders rows by median.
- c7dacf8: New `Histogram`: how many values fall in each range, as touching columns. `bins` asks for about that many bars, `highlight` puts a range in the accent, and `marks` draws dashed lines at values like the median.
- ec086aa: New `LineChart`: lines over a number or date axis, each named at its right end. Highlight one line to draw it in the accent, fill under them with `area`, and shade a stretch of the axis with `band`.
- 20104b4: New `SlopeChart` and `DumbbellChart` for before and after. SlopeChart draws each row as a line from its old value to its new one, named at both ends. DumbbellChart draws two dots joined by a line, as columns by default or sideways with `orientation="horizontal"`.
- c4ccb0b: New `StackedBarChart`: parts of a whole for each row, stacked in one bar. Columns by default, `orientation="horizontal"` for rows, and `percent` to show each part as its share.
- 2505878: New `StatTile` and `Sparkline`. `StatTile` shows one number with its label. Give it the old number and it writes "448 → 56 MB" and works out the change, coloured by `better="lower"` or `"higher"`. `Sparkline` is a small line with no axes, and every value goes in its accessible name.
- 3d8c86d: New `Timeline`: when each step starts and ends, one row each on a shared time axis, like a network waterfall.

### Patch Changes

- 20104b4: StackedBarChart scales every row by the same factor when totals pass 1e300, so rows stay comparable and the axis shows real numbers. The dashed "example data" outline uses a new `--gryt-chart-placeholder` token, which reaches 3:1 in the light theme too.

## 0.59.0

### Minor Changes

- b7ce5e0: `ReactionPill` draws a small red cross for a `:name:` reaction that is neither a standard shortcode nor in `customEmojis`, where it used to show the name as text. The tooltip still shows the name. The new `customEmojisLoaded` prop keeps that space blank while the server's list is still loading.

## 0.58.0

### Minor Changes

- 4a66f73: Export the member card's `PatternPicker` and `PatternTuning`, so a DM theme can use the same pattern controls. `PatternPicker` takes `ids` to show only some patterns, and `PatternTuning` takes its own copy for the held note and the ink reset.

### Patch Changes

- Updated dependencies [4175832]
  - @gryt/theme@0.14.1

## 0.57.2

### Patch Changes

- Updated dependencies [d694ce7]
- Updated dependencies [dd97152]
  - @gryt/theme@0.14.0

## 0.57.1

### Patch Changes

- fefa5a2: Emoji text treats England, Scotland and Wales flags as one emoji, so an emoji pack can draw them.

## 0.57.0

### Minor Changes

- 9f42af0: `EmojiImagesProvider` lets an app draw Unicode emoji from its own pictures. `EmojiText`, reaction pills and the emoji picker use it, and fall back to the system font for any emoji it has no picture for.

## 0.56.0

### Minor Changes

- 1b68263: `gameIconUrl` and the member card load game icons from the reader's Gryt server: pass `serverBase` to `MemberCard`. Without it the card draws the empty icon slot instead of loading from jsdelivr.

## 0.55.2

### Patch Changes

- Updated dependencies [47fe36d]
  - @gryt/owl@0.9.0

## 0.55.1

### Patch Changes

- 1632fd4: Member card: a Whole card banner fills the card again, at a fixed size from the top, so a card that grows doesn't zoom it. Only its bottom fades into the card colour, and No fade leaves it bare.

## 0.55.0

### Minor Changes

- 7d6b5f8: MediaCropper: frame a picture, GIF or video in a square (with a circle for round pictures), with a live preview beside it. Stills come back cropped; GIFs and videos come back with the box to keep.

## 0.54.0

### Minor Changes

- e7ceaf3: Adds 15 fill icons for the Gryt Cloud console to `@gryt/ui/icons`: Bank, Briefcase, Certificate, ClockCounterClockwise, Compass, CreditCard, Headset, HourglassMedium, LinkBreak, MapPin, Planet, ShieldStar, Siren, Trash, Truck.

### Patch Changes

- 9158628: The dark theme's hover surface is `#363c4a`, step 7 of the neutral ramp, instead of the slate `#334155`. It's just as visible on hovered buttons, menu rows and pressed toggles, and grey like the surfaces around it. The preset themes keep their own hover colours.
- Updated dependencies [9158628]
- Updated dependencies [de5af68]
  - @gryt/theme@0.13.1
  - @gryt/owl@0.8.1

## 0.53.0

### Minor Changes

- 6c37f88: Add ListGroup and ListRow, rows in a rounded group with an icon tile, a title, a value and a trailing control, and Steps, small bars for "step 2 of 4".

## 0.52.0

### Minor Changes

- 44154e6: Add `DiscordLogo`, Discord's own mark, to `@gryt/ui/icons` and `@gryt/ui-native`, so the site, the client and the phone draw the same one.
- 8bbd6b9: Add Gryt's flat mark, face and wings: `GRYT_MARK` and `grytMarkSvg` in `@gryt/owl`, `GrytLogo` in `@gryt/ui/icons` and `@gryt/ui-native`. For linking to Gryt from other sites and apps, the way they use Discord's mark.

### Patch Changes

- Updated dependencies [8bbd6b9]
  - @gryt/owl@0.8.0

## 0.51.2

### Patch Changes

- e263794: Member card: a Whole card banner spans the card's width from the top at the same scale on every card, instead of covering whatever height the card has, and its fade ends in solid card colour. The Pattern tab stays open in Whole card mode, since the pattern still draws the member-list row.

## 0.51.1

### Patch Changes

- d713f2f: Icons: sparkle, lightning and crosshair, at fill weight.

## 0.51.0

### Minor Changes

- 4d8c789: Member card: a Whole card banner height, which puts the banner picture or video behind the whole card.

## 0.50.1

### Patch Changes

- e8651ad: `VideoPlayer` keeps the poster, or the placeholder when there is none, in place until the video's first frame is decoded. Pressing play no longer blacks the player out or shrinks it while the file starts loading.

## 0.50.0

### Minor Changes

- fdea5d6: Add `ChannelItem` and `ChannelGlyph`, the client's channel row: the icon for text, voice, forum and automated channels, the accent pill on the open one, bold when unread, a lock and dimming when you can't join, and the tint on the call you're in. Also at `@gryt/ui/channel-item`.
- bb7f3bc: Add `MemberItem`, the client's member list row: role colour, a status line, an activity line, and the person's card drawn behind the row on hover. Also at `@gryt/ui/member-item`.

## 0.49.0

### Minor Changes

- db07ca9: `MessageBubble` takes `highlighted`, which draws it as hovered without the pointer on it, for while its menu or emoji picker is open. The `.gryt-message-bubble` class reads it as `data-highlighted`.

## 0.48.0

### Minor Changes

- dec5081: `Composer` draws the client's message box: a round + (with `onAdd`), a pill field with an emoji button (with `onEmoji`), and a round send button once there's text. Enter sends, Shift+Enter starts a new line. `unencrypted` turns the field's edge red. `submitLabel` is now the send button's accessible name.
- 92317ca: `ConversationItem` now draws the client's direct-message row: a larger avatar with an optional presence dot, the time and a pin beside the title, the last message under it, and an unread count. New optional props: `meta`, `note`, `unread`, `pinned`, `hidden`, `presence`. `title` and `subtitle` take any node. `PresenceDot` is exported on its own too.
- a1a7d31: `EmojiText` (turns `:shortcode:` into emoji, with a server's own emoji passed in as `customEmojis`) and the message hover toolbar from the client, as `@gryt/ui/emoji-text`, `@gryt/ui/message-hover-toolbar` and from the root.
- 32a56e6: `MessageBubble` draws the client's bubbles: neutral for others, the accent for you, a step lighter on hover, and a `toolbar` slot that floats over its top edge. New `MessageGroup` puts a face, name and time over a person's bubbles, with your own on the right and no face.
- 2810abb: `ReactionPill` (one reaction under a message: the emoji, the count, who in the tooltip, tinted when it's yours) and `AddReactionButton` (the + after them), from the client.

## 0.47.0

### Minor Changes

- 3880238: The call bar's buttons from the client: `CallControlButton`, `SplitControl`, `SplitArrow`, `controlState` and their classes, as `@gryt/ui/call-controls` and from the root.
- 5adae10: The icon set the client draws, each icon fixed at the weight the app uses, is now `@gryt/ui/icons`.

## 0.46.0

### Minor Changes

- 4ebd6b9: The card's icons are Phosphor now, in the same weights as the client's voice controls. The editor offers colours from a video banner and from the avatar with the new `avatarUrl` prop. The pattern picker names each tile, and repaints its tiles in batches so changing a colour doesn't lag the page.
- 3c3a0fb: `MemberCard` takes `compact`, one row in the member's own colours with their moving picture, and `statusText` for what the row says under the name.

## 0.45.2

### Patch Changes

- 2b54914: `createGrytTheme()` returns `GrytThemeVars` now, which is `CSSProperties` plus every `--gryt-*` and `--color-gryt-*` variable as a string. It still goes straight into a `style` prop. Code that reads the variables back no longer has to cast through `unknown` to do it. `GrytThemeVars` is exported from `@gryt/theme`.
- b576b57: The unread colour is coral now instead of bright red: `#ed756e` on dark, at the same lightness as the accent, and `#d15c56` on light, where the dark coral would be under 3:1. The count on it is `#2a0c0a`. `grytLightUnread` is exported from `@gryt/theme`, and `color.unread` still overrides both.
- Updated dependencies [2b54914]
- Updated dependencies [b576b57]
  - @gryt/theme@0.13.0

## 0.45.1

### Patch Changes

- f2229ec: `GrytProvider` takes `overlayInsetTop`, the height of anything the app draws across the top of the window, like a desktop title bar. Tooltips, menus, popovers, selects, comboboxes and context menus keep that far from the top, and flip below their trigger rather than covering it. An app that doesn't use `GrytProvider` can wrap itself in `OverlayInsetProvider` instead.
- bd9f83f: The member card shows presence as a dot at the bottom right of the picture, not as a ring around it. A ring around a face means that person is talking, everywhere else in Gryt, so the card was the odd one out.

## 0.45.0

### Minor Changes

- a10c415: The emoji picker is bigger and easier to read. It's 440 by 520, with eight columns of larger emoji, the categories as icons in a rail down the left, and a bar along the bottom naming the emoji you point at. Enter in the search picks the first match. The member card's pattern picker uses it too, so its categories show icons now instead of dots.
- 2c1e268: New: `Thumb`, the tab on the right edge of a phone screen that opens a drawer with its links at the bottom. It sits in the lower half, where your thumb already is, and opens on a tap because a swipe from the edge is the phone's own back gesture. gryt.chat has used it since GRYT-1708. Hide it on wide screens with `tabClassName`.

### Patch Changes

- 3d88e6a: The member card follows the theme's corners all the way through. The avatar, chips, game icon, party pips, tooltip and menu rows had their own fixed radii, so on Square or Crisp the card kept round avatars and pill chips. On the default theme nothing changes.
- Updated dependencies [b5b3b09]
- Updated dependencies [112c29b]
  - @gryt/owl@0.7.0

## 0.44.0

### Minor Changes

- 6eb7bd1: `OwlDesigner` and `OwlDesignerDialog` take an optional `shareLink`, which adds a Copy link button for the owl as it stands (GRYT-1673).

## 0.43.2

### Patch Changes

- 62e0e29: `react-dom` is an optional peer now. The `card-core` and `card-tiles` entries never touch it, and the phone app, which imports only those, failed `expo-doctor` for not having it.

## 0.43.1

### Patch Changes

- 516484d: A card's emoji pattern whose server emoji isn't on this server, or won't load, strews the default ✨ instead of leaving the banner empty.

## 0.43.0

### Minor Changes

- 18a3ad1: card-core exports the scatter marks (`GRYT_MARK`, `owlMark`, `unicodeEmojiMark`, `DEFAULT_EMOJI`), and the new `card-tiles` entry exports every tile pattern's paths, so the phone can draw the same patterns.

## 0.42.0

### Minor Changes

- b6a3f9e: `@gryt/ui/card-core` exports the member card's logic without its web components: style parsing and share codes, `cardVars`, the colour helpers, pattern SVGs and the game card helpers. It imports nothing outside the package, so a React Native app can use it to draw its own card.

## 0.41.1

### Patch Changes

- 731728f: A card's status line no longer sits in a coloured band. It keeps its "Status" label and its text on the card itself; only a game gets the band.

## 0.41.0

### Minor Changes

- b8a39ed: Card styles take `bannerSize: "short"`, which draws the banner at its low height even with a picture or pattern. The editor's Colour tab has a Banner height choice for it, and it survives the wire format and share links. Absent is tall, as before.

## 0.40.0

### Minor Changes

- 4520633: `MemberCard` plays a video avatar: `avatarType="video"` with `avatarPoster` for the still that shows until it starts. Card videos now set the `muted` attribute themselves, which autoplay needs and React leaves out. The card builder can try a video avatar or banner.

## 0.39.3

### Patch Changes

- 90bbd40: A card coloured all over draws its text in its own ink again. Since the outline frame was added, the colours were set on the frame and the card's own defaults won underneath, so "Playing" and other small text could be nearly invisible on a light card.

## 0.39.2

### Patch Changes

- bd65000: Fix a render loop when opening card emoji controls or rendering patterns without custom emoji groups.

## 0.39.1

### Patch Changes

- 62bb4bf: Render silent looping video banners in member cards.

## 0.39.0

### Minor Changes

- 7b744db: Let member cards use a chosen Phosphor icon, Unicode emoji, or current-server custom emoji as their pattern.

## 0.38.0

### Minor Changes

- cf046a9: Add a searchable, keyboard-accessible emoji picker with standard Unicode and custom image emoji support.

## 0.37.8

### Patch Changes

- d2f896a: Keep the banner fade control and its saved value available when colour fills only the banner.
- 079f2ba: Give thick card outlines their own rounded frame, tinted by the card colour and finished with a faint inner highlight.

## 0.37.7

### Patch Changes

- 2641723: Clip card banners to the inside of thick rounded outlines.

## 0.37.6

### Patch Changes

- 97cb5fc: Keep patterns visible when colour only fills the banner, and let thick card outlines clip banner corners cleanly.
- f457449: Randomize the card builder on fresh visits, remove game activity backgrounds, improve colour tabs, and keep editor navigation stable.

## 0.37.5

### Patch Changes

- 43ab6dd: Drawer and sheet backdrops stay at a fixed shade while panels slide. Member card tooltips appear after 120ms.

## 0.37.4

### Patch Changes

- c402ddd: Member cards: "No fade" is a third choice for the banner, leaving a hard edge. A thick outline no longer leaves a gap at the banner's corners.

## 0.37.3

### Patch Changes

- 4ae5819: `MemberCard` takes `onAvatarClick`. With it the picture on the card is a button, so an app can open it larger.
- 4ae5819: A portrait or landscape photo as the avatar on a member card stays inside its ring. It used to stretch into an oval and hang over the band below.
- 4ae5819: The card editor's Styles tab is gone, with its four presets. Surprise me sits beside the tabs now, so it's there on every tab.
- 4ae5819: `OwlDesigner` takes `initialWorn`, to open on a look somebody shared, and `onUseInApp`, which adds an "Open in Gryt" button for a page outside the app.

## 0.37.2

### Patch Changes

- c77d401: The card editor's sliders (gradient angle, outline, and the pattern's size, rotation, line weight and strength) are the Gryt UI Slider now. They used to be the browser's own range input.

## 0.37.1

### Patch Changes

- 1f38330: The same code as 0.37.0, which never reached npm: banner colours for the card, a pattern in front of the banner, line weight and outline.

## 0.37.0

### Minor Changes

- 489b213: Member cards: the editor reads an uploaded banner and offers its colours for the card, with the bottom edge first, so the banner runs into the card. A pattern can sit in front of a banner picture as well as behind it, and still cover the whole card. Line patterns have a line weight, and the card's outline has a thickness. Game art behind the band is removed, along with the `gameArtUrl` prop.

## 0.36.2

### Patch Changes

- 0a349a0: Game art behind the band is shown at full strength now, under a scrim that's the opposite of the text: dark under light text, light under dark. It used to be so faint it was hard to see.
- fc5fc4c: On a card whose colour fills the banner and band, the status word ("Online") takes the band's text colour. It used to stay presence green, which couldn't be read on a green or teal card.

## 0.36.1

### Patch Changes

- 0a545b1: Surprise me in the card editor now rolls every field: the owl's colour as well as solid and gradient, where the colour fills, the banner fade, the pattern's fade, strength, colour and shuffle, and the icon pattern with an icon. It used to leave most of those at their defaults.

## 0.36.0

### Minor Changes

- 5a340cd: The card editor is laid out like the owl designer now: a rail with Colour, Pattern and Styles on the left, and one pane at a time, so it barely scrolls. An app adds its own panes with `panes`. The style-code box and "Use this style" are gone, and so is `shareLink`. `CopyCardLink` copies a link to the card builder instead, and goes wherever the app wants it. A pattern set to cover the whole card on a solid colour showed no pattern at all, and it does now.

### Patch Changes

- 514ce2a: The card editor's panes are tabs across the top instead of a rail down the side, which gives the panes the height back.

## 0.35.3

### Patch Changes

- 206a0c3: `MemberCardEditor`'s colour pickers follow a style set from outside, such as a pasted link or a Surprise me button beside the card.

## 0.35.2

### Patch Changes

- 2fc64a9: `MemberCard` takes `gameArtUrl`, drawn faintly behind the game band and fading out towards the text.

## 0.35.1

### Patch Changes

- c881425: `@gryt/ui/member-card.css` is the member card's stylesheet on its own, for apps that import `components.css` instead of `styles.css`. Without it the card drew unstyled there.

## 0.35.0

### Minor Changes

- ac809cf: The member card now lives here. `MemberCard` draws it, `MemberCardEditor` edits its style, and `encodeGrytCard`/`decodeGrytCard` turn a style into a link or code in the same format as a theme link. It brings 306 tile patterns (loaded only when one is drawn), scatter patterns, built-in styles and `randomCardStyle`. Icon patterns need the app to hand over a loader with `setCardIconLoader`. The docs have a "Build your own card" page at /card that copies a link, which Edit my card in the app accepts.

### Patch Changes

- 198d15f: A game card can be of the `using` kind, which reads "Using Figma", for apps rather than games.

## 0.34.4

### Patch Changes

- 0fae613: WebhookCard sits on its own surface now: the app background inside its hairline border, so a hovered message row stops at the card's edge instead of showing through it. Field chips and picture placeholders use the raised surface. A click or tap anywhere on the card opens its link, with a pointer, a hover state and the focus ring on the card itself. Links, buttons and pictures inside the card still open on their own. A drag that selected text opens nothing, and only http(s) URLs become links.

## 0.34.3

### Patch Changes

- 8a93091: Dialog and AlertDialog no longer grow past the browser viewport. Their popups keep the same 1.5rem edge clearance they already use horizontally, cap against the dynamic viewport height, and scroll vertically when their content is taller than the available space.

## 0.34.2

### Patch Changes

- 79ebfe3: `Select` doesn't run off the bottom of the window any more when it has a lot of options. The popup stops at the edge of the window and never grows past 24rem. The list scrolls inside it, and the popup keeps its padding, corners and group labels.

  The popup opens below the trigger now, or above it if there's more room there. For mouse and keyboard users it used to open on top of the trigger. Base UI sizes the popup itself in that mode, so there was no way to cap it.

  `Menu` and `ContextMenu` popups stop at the edge of the window too, and scroll when they have to. They don't have a fixed ceiling. `Combobox` and `Autocomplete` keep their 16rem ceiling, but on a short screen they stop at the edge of the window first. All of these popups keep 8px clear of the edge, up from Base UI's 5px. Pass `collisionPadding` to a Positioner to change that.

## 0.34.1

### Patch Changes

- ebd13a6: `Select` cuts a long selected label off with an ellipsis now. It used to wrap onto two or more lines, centred in the trigger, and a label with no spaces or hyphens set the width of the whole Select.

  In a flex row, a Select still widens to fit its label unless you give it `min-w-0`. The wrapper doesn't get it by default, because two Selects side by side would then split the row evenly and cut off the longer label.

## 0.34.0

### Minor Changes

- d9102d2: Add `WebhookCard`, which draws a card a webhook posted: author, title, description, fields, a thumbnail, an image, a footer and a timestamp. The payload colour only draws a dot, so a webhook can't make its card unreadable. Pass `renderMarkdown` for the description and field values.

## 0.33.0

### Minor Changes

- 73b840f: Every component now has its own entry point, like `@gryt/ui/button` and `@gryt/ui/video-player`. The build keeps one file per source module, and interactive components keep their `"use client"`. A Next.js server component can import them now, and a page that uses one Button ships about 12 KB gzipped of @gryt/ui instead of about 228 KB. `@gryt/ui` still exports everything, and existing imports don't need to change.

## 0.32.0

### Minor Changes

- 1710954: `VideoPlayer` takes an `onError` prop, called when the video fails to load or play. Hand back a new `src` from it, like a URL with a fresh file token, and the player loads that and carries on from the same spot. It keeps playing if it was playing, and the error doesn't show. It only does this once. If the new `src` fails too before playback gets past that spot, you get the error as before.

  There's an `onPosterError` too, called when the poster fails to load, so a parent can swap in a fresh poster URL as well.

  Try again keeps the position now too, where it used to start over from 0.

## 0.31.0

### Minor Changes

- 527d6ca: Adds `VideoPlayer`, a video player for chat attachments. It shows the poster and loads nothing until play is pressed, unless `autoLoad` is set. Volume is controlled with `volume` (0 to 100) and `onVolumeChange`. Space or K plays and pauses, the arrow keys skip 5 seconds, M mutes and F goes fullscreen.

### Patch Changes

- 3aaf7e2: `VideoPlayer`'s seek thumb now stays whole at the start and end of a video. The seek bar used to sit on the player's bottom edge, where the edge and the rounded corner cut the thumb off. It still thins to a line along the edge when the controls hide.

## 0.30.0

### Minor Changes

- 09144e0: An unread colour of its own, and a Badge tone that uses it.

  `--gryt-unread` and `--gryt-on-unread`, one literal shared by both appearances
  rather than a step of a family. Every theme inherits it without doing anything,
  and a themer overrides it with `color.unread` or by setting the variable.

  `danger` was carrying this job. It measured 2.56:1 against the light surface,
  under the 3:1 a filled shape wants, which is why an unread badge read as soft
  rather than as something to look at. The new value is 4.75:1 on the dark
  sidebar and 3.28:1 on the light one, at chroma 0.23 against danger's 0.17.

  `Badge` takes `tone="unread"`. Its tone union is its own now: the shared `Tone`
  stays closed so Checkbox, Radio, Switch and Slider cannot invent a colour.

### Patch Changes

- Updated dependencies [09144e0]
  - @gryt/theme@0.12.0

## 0.29.1

### Patch Changes

- d53a79c: Button and IconButton keep no underline when they are rendered as a link.

  Neither set `text-decoration`, which went unnoticed while every consumer reset
  `a { text-decoration: none }` globally. The site stopped doing that, and a
  Button given an `href` — which Base UI renders as an anchor — came out with a
  line through it.

  Only the control rendered _as_ the anchor needs this. One sitting inside a link
  is `inline-flex`, and an ancestor's decoration does not propagate into an atomic
  inline-level box, so Chip and the rest are already unaffected.

## 0.29.0

### Minor Changes

- 8607df4: Give a text field its own corner, and name the one a button uses.

  `fieldControl` asked for `--gryt-radius-xl`, which is 28px. A browser clamps a
  border radius to half the shorter side, so one declared value produced three
  different corners: a pill on a 36px input, a near-pill at 22px on a 44px one,
  and a soft 28px rectangle on a textarea — the only place the number you asked
  for actually rendered.

  There is a `--gryt-radius-field` now, derived from `md` rather than fixed, so a
  theme that squares everything off squares its inputs too. SQUARE gets 4, PUFFY
  16, CRISP 6, and none of the eleven presets had to say so. A theme that wants
  something else sets `radius.field`.

  `--gryt-radius-control` is the same idea for the things you press — Button,
  IconButton, Toggle and Chip. All four are pills today and this only gives that
  a name, so nothing moves; the point is that a theme wanting square buttons and
  rounded inputs had to override `full`, which is also what a drawer handle uses.

  `fieldRadius()` and `controlRadius()` are exported for anything computing
  tokens itself.

- 07f5dcc: Finish the radius roles: `--gryt-radius-surface` and `--gryt-radius-popup`.

  A panel you read and a panel that floats now each have a name, both derived
  from `lg` and both overridable. That settles two splits nothing was deciding:
  Card and Accordion sat on xl next to a Dialog on lg, so a card and the dialog
  opening over it had different corners; and Menu had to leave the shared popup
  surface behind to stay concentric with its own rows, which is the right
  relationship for every popup with rows in it rather than Menu's exception.

  The Select trigger, the Composer and the theme editor's URL input move to
  `--gryt-radius-field`. All three are things you type into or pick from, and all
  three were on xl — the Select trigger sat next to text fields at a different
  corner from them.

  Two things keep xl and are documented as deliberate. A message bubble is a
  speech shape rather than a panel, and the softness is the look of a chat log. A
  conversation row is about 46px tall, so xl clamps to 23 and it renders as a
  pill — the one place the clamping works in the design's favour.

  A Tooltip stays on `md`: it is a label rather than a panel, and at roughly 28px
  tall a 20px radius would clamp to 14.

- 1626f94: `Select` takes groups.

  `options` now accepts `{ label, options }` entries mixed in with plain ones, so
  a caller that never needed groups doesn't change and nothing existing breaks.
  Groups render through Base UI's `Select.Group` and `Select.GroupLabel`.

  The theme library is what asked for it. The presets went to forty-seven across
  ten collections in 0.28.0, and the docs switcher was putting the collection into
  every label to make one flat list scannable. That reads well enough, and it says
  "Winter" forty-seven times to a screen reader instead of naming the group once.
  The switcher passes real groups now.

  One thing worth knowing if you write another grouped select: Base UI reads
  `items` to turn a value back into a label for the trigger, so it needs the
  options rather than the groups they sit in. Hand it the array you were given and
  everything looks right until something is selected and the trigger shows the raw
  value. `Select.test.tsx` holds that case.

### Patch Changes

- 2c539d7: Winter Arc's ink now clears the bar it was being held to.

  Text sitting on a filled colour is held to 7:1 here rather than 4.5, because it
  is the only text in the library that always has a saturated background under it.
  Winter Arc missed on four of its six pairs: 6.07 and 4.96 in the dark half, 4.68
  and 5.27 in the light one. It was excluded from the check by id when the
  collections landed, on the grounds that changing a shipped theme's colour is a
  separate decision.

  The secondary and the danger moved in both halves. Lightness only — hue and
  chroma are untouched — and each is the smallest step that clears 7:1, which is
  between 0.04 and 0.09 in OKLCH. The `-Light` partners moved with their bases so
  the gap between them is what it was.

  **This changes what Winter Arc looks like** for anyone wearing it. The dark
  danger is the one you would notice: it had to come up from 0.62 to 0.71
  lightness, because nothing below about 0.70 can carry dark ink at 7:1.

  A theme with a split `lightHue` was carrying a second set of fills that nothing
  ever checked, which is why the light half of this went unnoticed. The test now
  holds that set to the same bar, for the generated collections. Ported palettes
  stay out of it: every one with a `lightHue` misses this bar, Nord's light accent
  measures 3.50 against its own ink, and those are published values.

- Updated dependencies [8607df4]
- Updated dependencies [07f5dcc]
- Updated dependencies [2c539d7]
  - @gryt/theme@0.11.0

## 0.28.0

### Minor Changes

- f366191: Twenty-eight more presets, and collections to hold them.

  The library shipped nineteen presets in one flat list, and both the client and
  the docs switcher just rendered it top to bottom. That doesn't work at
  forty-seven. So a preset now names a collection, and `grytPresetsByCollection`
  hands back the whole set grouped, in the order a picker should show them: Gryt,
  Owl, Midnight, Winter, Spring, Summer, Autumn, Nature, Pastel, Brands. Owl is
  the six palettes that were already there under `Gryt owl palettes`. Brands is
  the ported ones that used to be `group: "Ported"`.

  **`GrytThemePreset.group` is now `collection`**, and it takes one of ten names
  instead of `"Gryt" | "Ported"`. That's the breaking part. Nothing else in the
  type moved. `GRYT_THEME_COLLECTIONS` is the ordered list, and
  `grytCollectionNotes` is the line that sits under each name.

  The new palettes were generated in OKLCH rather than picked by eye. Every one
  clears fourteen contrast rules across both halves: text, muted, border and
  accent, plus 7:1 for ink sitting on a filled colour. `presets.test.ts` re-checks
  that on every run. It also catches the duller failure, where a preset's
  collection is spelled wrong so it shows up in no group and nobody can pick it.

  They were measured against each other too, in OKLab. The closest pair among
  everything new scores 0.41, against a median of 0.95. Four pairs come in tighter
  than that and all four were already shipping, including Gryt and Gryt Rounded,
  which are the same palette at two radii.

  Two things this doesn't do. Ported palettes keep their published values and are
  held to AA rather than Gryt's own bar, so Catppuccin Latte stays at the 6.57 its
  authors chose. And Winter Arc's ink-on-secondary measures 6.07 against a bar of 7. It's excluded by id with a comment on it, because changing a shipped theme's
  colour is a separate decision from adding new ones.

### Patch Changes

- Updated dependencies [f366191]
  - @gryt/theme@0.10.0

## 0.27.0

### Minor Changes

- 93a95a6: Style the menu parts that were being handed through from Base UI unstyled.

  `ContextMenu` took `Popup`, `Item` and `Separator` from `Menu` and re-exported
  `Group`, `GroupLabel`, `SubmenuRoot` and `SubmenuTrigger` straight from Base UI,
  which ship with no class on them at all. In the client's server menu that put
  the group heading and the whole Notifications submenu twelve pixels to the left
  of every other row, with no highlight and no caret. `Menu` now styles all of
  them, plus `CheckboxItem`, `RadioGroup` and `RadioItem`, and `ContextMenu` is
  the passthrough it always claimed to be.

  A menu popup is also `--gryt-radius-lg` with an 8px inset rather than
  `--gryt-radius-xl` with 4px, so its corner is concentric with the rows inside
  it. At 28px the corner curved away from the highlighted row and showed a
  crescent of surface behind the first and last item. `popupSurface` keeps xl for
  dialogs and drawers; its colours are now separately exported as
  `popupSurfaceColors` for anything that needs a corner of its own.

  `Badge` takes a `placement` for the corner it pins to, a `tone` from the shared
  set, and with no children it renders the pill on its own in normal flow — for a
  row that ends in a count rather than an avatar wearing one. Two tones is what a
  channel list needs: neutral for messages that are merely unread, primary for the
  conversation that named you.

## 0.26.0

### Minor Changes

- b679291: The component-layer rules ship on their own, as components.css

  `dist/styles.css` carries a full Tailwind utilities layer. An app that builds
  its own Tailwind and imports it as well gets two of them, and the second copy
  wins: `.flex-col` from the library landed after `.md:flex-row` from the app, so
  the owl designer stayed a column at any width. The desktop client dropped the
  import over that in GRYT-858 and scans `dist` for class names instead.

  Scanning finds utilities. It cannot find these, because they are not utilities.
  `.gryt-message-bubble`, `.gryt-composer`, `.gryt-composer-textarea`,
  `.gryt-conversation-item`, `.gryt-progress-indeterminate` and the hover that
  makes a label act like the control it wraps are hand-written rules, so the
  client has been running without them since, and the welcome dialog's message
  bubble has been a square with no padding.

  `@gryt/ui/components.css` is those rules and nothing else. Shipped unprocessed,
  like theme.css, so the `@apply` calls resolve against the consuming app's own
  Tailwind build.

  `dist/styles.css` is byte-identical to 0.25.1, so nothing changes for an app
  that imports it.

## 0.25.1

### Patch Changes

- c470f2f: The owl designer lays itself out from its own width, not the window's

  `OwlDesigner` used `md:` for the switch between its stacked layout and its
  three columns. `md:` asks about the viewport, and what decides whether three
  columns fit is how wide the dialog is — `w-[64rem]` capped by
  `max-w-[calc(100vw-2rem)]`. Those are different questions, and the gap between
  them is a 1024px dialog stacking itself in a window a little under 768px:
  the category rail across the top, the grid full width beneath it, and Use this
  owl below the fold of a panel whose scroll is not where anybody looks.

  Now a container query on the panel, at the same 48rem. Nothing changes for a
  dialog at its full width; the breakpoint is measured against the thing it
  describes.

## 0.25.0

### Minor Changes

- e9fc69e: The owl designer moves into the library.

  It lived in two places: `packages/client`, and a copy the site took for its front
  page during GRYT-640. The client is not published to npm and a path dependency
  across repositories does not build in CI, so copying was the only way to get it
  onto gryt.chat. The two had already drifted — the site's copy gained a
  `lookFromSeed` and split the editor out of its dialog, and the client's never got
  either.

  `OwlDesigner` is the editor on its own, for a host that wants it inline.
  `OwlDesignerDialog` wraps it in a dialog, which is what the client uses.
  `AvatarChoiceDialog` is the picker that offers designing an owl or uploading a
  picture. The export helpers, the wardrobe and the seen-cosmetics record come with
  them.

  The nine `react-icons/pi` icons became `@phosphor-icons/react` with an explicit
  `weight`, since that is what the rest of the library already uses.

## 0.24.0

### Minor Changes

- cef19b9: A theme carries how Gryt moves.

  `GrytTheme.motion` is a speed and a curve. Optional and null means the
  library's own, so every theme written before this renders and moves exactly as
  it did.

  **Speed is one multiplier over every tier**, not a slider each. The tiers are
  already in proportion — a drawer takes longer than a button because it travels
  further — and five sliders would be re-deciding that with no way to tell it had
  gone wrong except by opening a drawer. `0` means nothing animates, which is a
  real setting rather than a degenerate one.

  **Curve** is `spring`, `smooth`, `linear`, or a cubic bezier you drag on a
  graph. The named ones keep the library's two curves apart: the overshooting
  spring for things that grow in place, the critically damped one for things
  that travel inside their bounds. A bezier cannot be both, so drawing one
  collapses them — the panel says so, because a curve that overshoots is fine on
  a button and throws a drawer outside its own container.

  The graph draws whichever curve is actually in effect. A spring is not a cubic
  bezier, so a named curve renders as its samples with no handles rather than as
  a prominent line that is not the curve you have.

  `prefers-reduced-motion` beats the theme, and needs `!important` to do it: a
  theme's durations arrive as inline style on the root element, and an inline
  declaration beats a media query. Without that, opening a link somebody sent
  would start a machine moving for a person who had turned movement off.

  Also corrects a comment in `theme.css` that said changing a duration moves
  where the overshoot lands. It does not — `linear()` samples are positions
  against normalised time — and `motion.ts` said the opposite two files away.
  Measured in Chrome: the same `--ease-spring` at 200ms and 2000ms puts the
  element at the same six positions at the same six fractions, identical to two
  decimals, peaking at the same 10.6% past target. That false warning is why a
  theme could not offer a speed control before: it said the safe thing was
  dangerous.

- fb817a9: A theme carries its typefaces.

  Three roles — `body`, `display` for headings, `mono` for code, hex values and
  timestamps. Three because that is what the interface actually distinguishes;
  finer is a knob nobody turns, and coarser loses the one that matters, which is
  that a proportional face cannot do the third job.

  `GrytTheme.fonts` is optional and null means the library's own, so every theme
  written before this and every link already shared renders exactly as it did.
  `createGrytTheme` emits `--gryt-font-body|display|mono` only for what a theme
  sets, and the stylesheet's `--font-sans`, the new `--font-display` and
  `--font-mono` fall through them. A theme that names no fonts emits no
  variables and changes nothing.

  Whole CSS stacks rather than family names, because the fallback is the point:
  a theme names a face the reader may not have, and what it falls back to
  decides whether that reads as a different choice or a broken one.

  `isFontStack` refuses anything that could close a CSS declaration and start
  another — braces, semicolons, comment markers, `url(`, `@import`. A font stack
  has no legitimate use for any of them, and this is the first field in a theme
  that is free text rather than a hex value. A role that fails the check falls
  back to the library's instead of taking the value, so one bad parameter in a
  link costs that parameter rather than the theme.

  `ThemeEditor` grows a Type group: a curated list of thirteen faces, a
  free-text box for everything else, and a specimen line set in whichever face
  is chosen. Faces that need fetching are marked, and `remoteFontsAllowed`
  lets a host say they will not be — the client keeps that behind a setting, so
  the picker can say a choice will not take effect rather than leaving somebody
  to wonder why nothing changed.

  The list is curated rather than Google's catalogue on purpose. The catalogue
  is about sixteen hundred families and fetching it is itself a request to
  Google, which would leave the picker empty for exactly the people who left
  that setting off.

### Patch Changes

- Updated dependencies [cef19b9]
- Updated dependencies [fb817a9]
  - @gryt/theme@0.9.0

## 0.23.0

### Minor Changes

- c2d2a46: `ThemeEditor`, the theme controls as a component.

  They were a page on the docs site, which made the docs site the only place a
  theme could be built. What somebody wants to know is whether a colour survives
  a member list, a voice tile and a mention, and none of those are on a
  documentation page — the client needs the same controls over the top of the
  running app.

  Controlled: `value`, `onChange`, `appearance`, `onAppearanceChange`. Two slots
  for what differs between hosts — `actions` at the end of the header row, where
  the docs site puts Copy link, and `footer` under the controls, where it puts
  the export tabs.

  Everything the page had is in it: presets, name, Generate, the appearance
  toggle, the split-hue and automatic-label checkboxes, all seven neutrals per
  half with their scale strips, all eleven hues, the five radius sliders, the
  contrast report with its repair button, and import by pasting a link or JSON.

  Three things stay with the host, because they are not the editor's:

  - **The preview.** In the docs it is a panel of specimens; in the client it is
    the client.
  - **The address bar.** The docs page writes the theme into the query string so
    what is in the bar is what you paste. A desktop app has no bar.
  - **Export as code.** Rendering `createGrytTheme` needs a syntax highlighter,
    which is a docs dependency rather than a component library one.

  `ThemeDraft`, `grytDraft`, `cloneDraft`, `themeStyle`, `encodeDraft`,
  `importTheme`, `themeCode` and `themeJson` come out with it, so a host can hold
  a theme and put one in a link.

### Patch Changes

- Updated dependencies [c8f4978]
  - @gryt/theme@0.8.0

## 0.22.0

### Minor Changes

- 98cf483: `Avatar` takes an `eggSeed` and draws that seed's eggs, the same way `seed` draws
  a person's owl.

  ```tsx
  <Avatar eggSeed={chat.id} className="rounded-(--gryt-radius-md)" />
  ```

  Named for the drawing rather than for what it stands for, because that has
  already changed once — these were written for server icons and are now the
  generated image for a group chat, with server icons getting their own generator.

  The corner belongs to the caller. `Avatar` clips to whatever radius its class
  sets and the drawing is square, so it gets the theme's radius in pixels rather
  than a fraction of the box baked into the SVG — which would be a different corner
  at every size.

  Separate from `seed` rather than a flag on it: passing the wrong one should give
  you the wrong kind of thing rather than the same thing in another colour. Both at
  once draws the person.

### Patch Changes

- Updated dependencies [0a3c9e3]
  - @gryt/owl@0.6.0

## 0.21.1

### Patch Changes

- Updated dependencies [6c18ef4]
  - @gryt/owl@0.5.0

## 0.21.0

### Minor Changes

- bf345c6: `Tabs.Tab` scales under the cursor and on press, matching `Button` — 1.03 on
  hover, 0.96 pressed, on the spring duration and curve.

  It animated its colour and nothing else, which read as not being a button at
  all next to anything that did move. The owl designer's rail was reported as
  "not using the Gryt UI tabs" for precisely that reason, and it was.

  Colour-only under `prefers-reduced-motion`.

### Patch Changes

- Updated dependencies [d11a52c]
- Updated dependencies [04ac872]
- Updated dependencies [f9b3c21]
  - @gryt/owl@0.4.0
  - @gryt/theme@0.7.0

## 0.20.1

### Patch Changes

- Updated dependencies [93dfe88]
  - @gryt/owl@0.3.0

## 0.20.0

### Minor Changes

- a55dc06: `--font-sans` names Atkinson Hyperlegible Next, and `--font-mono` names Atkinson Hyperlegible Mono.

  Gryt is set in Atkinson Hyperlegible everywhere it renders — the client, the site, the docs, the Keycloak login theme — and it is an accessibility choice rather than a taste one. The Braille Institute drew it for character differentiation: `I`, `l` and `1` are unmistakable, `b`/`d` and `p`/`q` are subtly asymmetric, and `c`, `e` and `s` keep open apertures at small sizes.

  This token named Inter, so the default the library shipped was a face Gryt does not use, and every consumer had to override it. There was no `--font-mono` at all.

  The font files are not shipped here. Naming a family only decides what is asked for first, and a consumer that does not load it falls through to the same `ui-sans-serif, system-ui` stack as before.

### Patch Changes

- Updated dependencies [481dd0f]
- Updated dependencies [a55dc06]
  - @gryt/owl@0.2.0

## 0.19.0

### Minor Changes

- 6a7255d: `Avatar` takes a `seed` and draws that person's owl.

  Without one it behaves as it always has: `src` if there is one, initials if
  there is not. With a seed and no `src` it renders the owl from `@gryt/owl`, and
  with both it keeps the owl underneath, so an uploaded avatar whose URL 404s
  lands back on this person's face rather than on a letter.

  The owl is a plain `<img>` in the fallback rather than a `BaseAvatar.Image`.
  Base UI's Image renders nothing until the browser reports the image loaded,
  which is right for a URL over the network and wrong for a data URI already in
  memory — it would blank the avatar for a frame on every mount.

  `avatarSeed` is re-exported here, because `seed` wants a normalised nickname and
  a caller who passes the raw one gets an owl drawn from a seed nothing else uses.

### Patch Changes

- Updated dependencies [6a7255d]
  - @gryt/owl@0.1.0

## 0.18.1

### Patch Changes

- Updated dependencies [2f7a532]
  - @gryt/theme@0.6.0

## 0.18.0

### Minor Changes

- c929d2b: GrytProvider gains `containOverlays`, which renders overlays inside the provider's own element rather than in `document.body`.

  Off by default, and it should stay off for an app with one theme — the body is the right place for a popup, and `:root` already carries the variables it needs. Turn it on when a provider is one theme inside a page that has another, where an overlay in the body comes up in the surrounding page's colours instead.

  `Select` and `Tooltip` were the two components that portalled internally with no way through; both now follow the provider. The rest already re-export Base UI's `Portal`, so callers could pass a container themselves.

## 0.17.1

### Patch Changes

- b576d22: A disabled button loses its fill instead of fading.

  Every tone shared one 50% opacity. On the quiet tones that reads — they are
  already low-contrast, so halving them puts them under the surrounding text. On a
  filled tone it does not: the accent at half opacity over a dark page is still a
  saturated purple button, and there is nothing in it that says it will not
  respond.

  So `primary`, `secondary` and `danger` now take the surface colour when
  disabled, with a muted label. Same size, same word, no longer claiming to be the
  action. `neutral` already sat on that surface and only its label changes.
  `ghost` has no fill to lose and its label is already muted, so the opacity is
  what carries it there.

  The opacity stays, lighter at 60%, because `startIcon` and `endIcon` are the
  caller's elements with the caller's colours — nothing inside the button can mute
  those, and an icon at full strength on a dead button is the same problem in
  miniature.

  Both packages, so the two do not disagree about what disabled looks like.

## 0.17.0

### Minor Changes

- 2909e19: A Drawer slides and nothing about it fades, and a Sheet takes longer to arrive.

  **The Drawer's scrim no longer fades in and out.** The panel already only
  translated — that is the whole distinction between a drawer and a dialog — but
  the scrim was still fading up alongside it, which put a second, slower animation
  on top of the one that matters. It is up when the drawer is up.

  The drag term stays, and it is a different thing: pushing the panel off lightens
  the scrim in proportion, so a half-gone drawer does not sit under a
  full-strength one. That is the web's own rule in its own words.

  This is not a return to the bug GRYT-395 fixed. There the scrim was a flat
  colour that vanished with the Modal _before_ the panel had moved, so a drawer
  animating out sat under a full-strength scrim for 700ms and then blinked off.
  The Modal now unmounts once the panel has finished travelling, so the scrim is
  up for exactly as long as the panel is on screen — which is the fix, rather than
  fading it.

  **`grytDurations.springSlow` — 900ms — and `Sheet` uses it.** A drawer crosses
  its own width; a sheet at 82% comes up from off the bottom edge and covers
  nearly all of the screen. The same duration over a longer distance is a faster
  animation, and at `springSoft` the sheet arrived quickly enough to read as a
  snap rather than a slide.

  `--gryt-dur-spring-slow` is declared alongside it, and the motion token test
  derives its names rather than listing them, so it covered the new one without
  being told.

### Patch Changes

- Updated dependencies [2909e19]
  - @gryt/theme@0.5.0

## 0.16.0

### Minor Changes

- c1d7384: An indeterminate Progress actually shows something.

  Both platforms rendered an empty track. The web passed `value={null}` to Base UI,
  which marks the indicator indeterminate and leaves its width unset, and nothing
  styled that — no keyframes anywhere in the package and no rule for
  `data-indeterminate`. React Native had written the same gap down as a parity
  exception, which made a shared hole look like a one-sided one.

  Now a bar 40% of the track sweeps across it on a loop, from the same
  description on both: fully off the left edge to fully off the right, so the loop
  seam is invisible. `grytDurations.sweep` and `--gryt-dur-sweep` are the one
  duration, kept equal by the test that already covers the others.

  Reduce-motion gets a full-width dimmed bar rather than a frozen partial one,
  which would read as a job that stalled 40% in.

### Patch Changes

- Updated dependencies [c1d7384]
  - @gryt/theme@0.4.0

## 0.15.2

### Patch Changes

- cce56cf: `--gryt-dur-fast` is declared, so ScrollArea and OtpField animate at all.

  Both used `duration-(--gryt-dur-fast)` and nothing declared it, so the scrollbar
  fade and the focused-cell tint were instant. `@gryt/theme` has had the value —
  150ms — the whole time; the stylesheet just never got it.

  The duration test now derives its variable names from `grytDurations` instead of
  listing three by hand, which is what let this through: `fast` was simply not
  among the names anyone had thought to check.

- Updated dependencies [50a13f5]
- Updated dependencies [fe584b0]
  - @gryt/theme@0.3.0

## 0.15.1

### Patch Changes

- Updated dependencies [64cbe56]
  - @gryt/theme@0.2.0

## 0.15.0

### Minor Changes

- 73d1712: Move the design tokens into `@gryt/theme`, so React Native stops installing a web renderer.

  `@gryt/ui-native` needed the tokens and nothing else, but the only way to get them was `@gryt/ui/theme` — which meant depending on `@gryt/ui`, which depends on Base UI and Phosphor, both of which require `react-dom`. A React Native app was installing about 85 MB of DOM code to read some colours. It is now 824 kB, with no `react-dom`, Base UI, Phosphor or Floating UI anywhere in the tree.

  Nothing about the API changed. `@gryt/ui` re-exports the whole layer from both its root entry and `@gryt/ui/theme`, so every existing import keeps resolving and web code needs no edits. `@gryt/ui-native` exports the same things it did.

  New code without a DOM should depend on `@gryt/theme` directly.

## 0.14.0

### Minor Changes

- 96b5c90: Export the ramp builders — `neutralScale`, `neutralScaleLight`, `hueScale`, `hueScaleLight`, `alphaScale`, `hexToRgb` and `rgbToHex` — from both the root and the `./theme` entry.

  `createGrytTheme` composes these into CSS custom properties, which React Native cannot use. `@gryt/ui-native` composes the same functions into plain values instead, so the two renderers share one implementation of the OKLab maths rather than keeping a copy each.

## 0.13.1

### Patch Changes

- a8e9250: Give every popup positioner a class an app can select.

  `Select`, `Tooltip` and `NavigationMenu` rendered their positioner with no
  `gryt-` class, so an app had no way to reach the element that Base UI positions.
  The other six popups already carried one. `NavigationMenu.Positioner` was a raw
  re-export and is now wrapped like the rest, forwarding its ref and merging any
  className it is given.

  This matters for stacking. An app that puts its dialogs on a z-index scale has
  to be able to put the popups somewhere too, and a popup opened from inside a
  dialog has to sit above it. Without a class there was nothing to write the rule
  against, so the popups stayed at `z-index: auto` and dialogs covered them.

## 0.13.0

### Minor Changes

- 9855be3: Remove `Select`'s `portalContainer` prop. It made the popup render inside a dialog, where Base UI's positioning resolves against the dialog and counts its offset twice, so the list opened away from its trigger. Portalling to the document body positions correctly and already renders above the dialog.

### Patch Changes

- 13822ef: Ship the MIT license text with the package. The manifest has said MIT since the first release, but no LICENSE file was included in the tarball.

## 0.12.2

### Patch Changes

- bbbdeae: Fix Select dropdowns inside modal dialogs by supporting a custom portal container.

## 0.12.1

### Patch Changes

- 8596215: Use pointer cursors for interactive controls, menu and select items, tabs, and
  other ARIA-backed controls. Disabled controls now use the not-allowed cursor.

## 0.12.0

### Minor Changes

- b48c944: Dialog and AlertDialog default to 32rem instead of 24rem.

  The old default was narrower than anything either component was actually used
  for, so every dialog in the client carried a width override to undo it. Radix
  Themes, which the client is migrating away from, gives its dialog 600px — a
  dialog ported across shrank by a third for no reason anybody chose.

  Both components move together, because AlertDialog is meant to be styled
  identically to Dialog, and there is a test for that now. An explicit `w-*` in
  `className` still wins, so anything already setting its own width is unchanged.

## 0.11.1

### Patch Changes

- b8bad69: Documentation only: code blocks on the docs site follow the appearance.

  They kept the dark half of whatever theme was on, in both appearances, because Shiki writes its colours inline and one theme's worth of them under a light surface puts near-white keywords on near-white paper. There is a light theme now, and every block is highlighted with both — Shiki's dual-theme output puts `--shiki-light` and `--shiki-dark` on each span, and the `.light` block picks. Nothing re-highlights when somebody toggles, because both sets are already in the markup.

## 0.11.0

### Minor Changes

- 784768c: The theme presets ship with the library, and `GrytProvider` stops overriding the root.

  `grytPresets` is the eleven the generator has been offering — Gryt, Ember, Paper, Signal, Dracula, Nord, Catppuccin, GitHub, Claude, shadcn and Solarized — as `GrytTheme` documents. They were in the docs site, where only the generator could see them; the client offers the same list, and it should get a new one by taking a newer `@gryt/ui` rather than by somebody copying eleven palettes across by hand.

  `GrytProvider` with no `theme` prop now paints nothing. It used to write the full default palette onto its wrapper div, which looked harmless and was not: the stylesheet already declares those values on `:root`, so the copy added nothing, and it sat below the root in the cascade. An app theming itself the documented way — variables on the root element, where overlays portalled to `document.body` can still read them — found every one of them overridden by a provider restating the defaults. Passing a theme behaves exactly as before.

## 0.10.1

### Patch Changes

- 0b2b26c: Status colours are readable in light mode.

  A success Chip was bright green text on a pale green pill; Alert did the same in all four severities, and so did every tone that draws text in a hue — IconButton, the shared `toneAccent` behind Checkbox, Radio, Switch and Slider, TextField's error helper, the Spinner, and the Select and Combobox indicators.

  One substitution, repeated. They all asked for `text-gryt-success`, which is the flat token, which is step 9 — the solid fill, and the same colour in both appearances by design so that a filled button does not change colour when somebody switches. That is exactly what makes it wrong as text: on a dark page it happens to read, and on a white panel it does not. They use step 11 now, the step that means low-contrast text, with step 3 for the tint underneath and step 6 for the hairline.

  Light step 11 also moved from L 0.5 to 0.46 in OKLCH. It has to carry text on step 3 as well as on the page — a Chip, an Alert and a Toast are all that pairing — and at 0.5 the secondary hue measured 4.48:1 against its own tint.

  Two tests came with it: one that measures every tone's text step against its tint and against both backgrounds in both appearances, and one that reads the component sources and fails if a hue's flat name is ever used as a text colour again. Neither existed, which is why this shipped — the contrast tests were measuring step 11, the step nothing was using.

## 0.10.0

### Minor Changes

- 7790552: A theme can be called something, and the name travels with it.

  `GrytTheme` takes an optional `name`, `encodeGrytTheme` puts it in the link, and `decodeGrytTheme` reads it back — from the JSON form too. It is metadata rather than a colour: `grytThemeToOptions` drops it, so nothing about what a theme looks like depends on whether it has one.

  It exists because a link full of hex values says nothing about what it is, and the person who made it already knew. The generator names a theme where it is built; the client fills in its name field from what arrived instead of asking again.

  Names are trimmed, their whitespace collapsed, and capped at 60 characters on the way in, so a link cannot carry a paragraph.

## 0.9.0

### Minor Changes

- 8eff169: A theme is a document now, and the document has a link.

  `createGrytTheme` takes the colours for one appearance, which is the right shape for a caller who wants one theme and the wrong shape for a theme that travels: dark and light do not derive from each other, so a shared theme has to carry both. `GrytTheme` is that — two sets of neutrals, one set of hues, and `lightHue` for the palettes whose accent genuinely differs between halves — with `grytThemeToOptions(theme, appearance)` to get back to what `createGrytTheme` takes.

  `encodeGrytTheme` and `decodeGrytTheme` are the link. Only what differs from Gryt's own values is carried, so a theme that changed one colour is a link with one parameter in it, and `decodeGrytTheme` takes any of the three things somebody might paste: a whole URL, a bare query string, or the JSON form.

  This moved out of the docs site because it stopped being the only reader. The generator writes these links; the client imports them. A second copy of the format in the client would be the copy that goes stale.

## 0.8.0

### Minor Changes

- 33521b8: Export `contrast`, `hexToOklch`, `oklchToHex` and the `Oklch` type.

  Anything that builds a theme rather than consuming one needs the maths the scales are built from. The docs site's theme generator measures contrast against the theme somebody is editing, as they edit it, and picks the label colour for a filled control from the colour underneath it — both of which mean the same OKLab matrices the library already carries. Keeping them internal would have meant a second copy of them somewhere, which is the thing one generator was meant to stop.

### Patch Changes

- 47cced1: Two token corrections, both found by building a theme against the library rather than reading it.

  `.light` never set `--gryt-surface-hover`. It is declared once in `@theme` as `#334155`, so in a light subtree it stayed on that dark slate: a neutral Button hovered to a slate block on a white panel, a pressed Toggle was a slate block, and every neutral tone in `styles.ts` did the same. It is now step 4 of whichever neutral ramp is in play — the step that already means "component background, hovered" — in the `.light` block and in `createGrytTheme({ appearance: "light" })`, which had the same gap because `grytLightTokens` names six anchors and this was not one of them.

  `--gryt-on-accent` and `--gryt-on-danger` were 6.66:1 and 6.71:1 against the fills they sit on. That clears AA and misses AAA, on the one piece of text in the library that always sits on a saturated colour and is usually a verb somebody is about to press. All three label colours are now the fill's own hue with the lightness dropped until they clear 7:1 — a shade darker on a colour that was already nearly black, so nothing looks different. `theme.test.ts` asserts both, since neither pair was measured before.

## 0.7.1

### Patch Changes

- 6a1b6ad: Fix the light palette leaving the Tailwind colour names on their dark values.

  The `.light` block aliased `--gryt-surface` and friends onto the light scale but not `--color-gryt-surface`, which is what the utilities compile against — so `bg-gryt-surface` stayed on the dark literal from `@theme`. In practice a dialog came out dark on a light page while every scale value around it had switched correctly. Both prefixes are aliased now, and a test asserts it.

## 0.7.0

### Minor Changes

- b42eeb6: Twelve-step colour scales — `neutral`, `accent`, `secondary`, `success`, `danger`, `warning` — plus alpha scales for neutral and accent.

  The library shipped about a dozen flat tokens, which covered backgrounds, borders and text but had no way to say "this component, hovered" or "this border, hovered". Each family now has the twelve steps those states need, as CSS variables (`--gryt-neutral-4`), as Tailwind colours (`bg-gryt-neutral-4`, `text-gryt-accent-11`), and readable from `grytScales`.

  Generated in OKLCH from the tokens already shipped, so the ramp is perceptually even. **Nothing that ships today moves:** every step an existing token covered is that token unchanged, and the flat names are aliases onto the scale — `surface` is `neutral-2`, `accent` is `accent-9`.

  **`createGrytTheme` regenerates a whole scale from an overridden anchor.** `createGrytTheme({ color: { accent: "#ff5c00" } })` now emits all twelve accent steps and their alphas in the new hue, not just `--gryt-accent`. Without that, a theme would have moved the flat token and left the components — which read the scale — on the old colour.

  Contrast is measured, not assumed, and a test fails the build if it regresses: neutral 11 clears 4.5:1 on steps 1, 2 and 3; every hue's text step clears 4.5:1 on the app background; every hue ramps in one direction.

- d28e66c: A light palette. `.light` on an ancestor swaps every scale value; `:root` stays dark.

  The library shipped one palette and it was dark, which only became visible when the client dropped Radix Themes and light mode lost its colours entirely — the class landed on the DOM and every surface stayed dark.

  It is not the dark ramp inverted. In dark a surface sits lighter than the page; in light it is white and the page is the grey one, so neutral 1 and 2 run light-grey then white and the ramp is deliberately not monotonic across them. Step 9 is the same brand colour in both appearances, so a filled button does not change colour when somebody switches, and step 10 darkens on hover where the dark set lightens.

  `createGrytTheme({ appearance: "light" })` builds the light set, and an overridden anchor regenerates it the same way the dark one does. `grytScalesLight`, `grytAlphaScalesLight` and `grytLightTokens` are exported for reading.

  Contrast is measured on this set rather than assumed from the other, and tested: neutral 11 clears 4.5:1 on both the page and a white panel, neutral 12 clears 7:1 on both, and every hue's step 11 clears 4.5:1 on both.

## 0.6.0

### Minor Changes

- 84da4c9: A pass over the things that were wrong when you looked closely.

  - **Checkbox, Radio and Switch react to their label.** Clicking the label already toggled the control; now hovering the text grows it and pressing anywhere presses it, so the whole hit target looks like the hit target. Nothing to pass — any wrapping label does it, including `Field.Label`.
  - **Combobox and Autocomplete look like fields.** Their input asked for `rounded-(--gryt-radius-input)`, a token that has never existed, so it rendered square-cornered next to a fully rounded TextField. All three now share one `fieldControl` constant.
  - **Toast takes a `severity`**: `neutral`, `info`, `success`, `warning` or `danger`. The border is a white hairline rather than the full `--gryt-border` line, which was drawing a box around a card that floats over the page with nothing behind it.
  - **Progress no longer bounces.** A bar that overshoots 100% says the job finished, then unfinished, then finished. It is `ease-out` now. Meter gained a 120ms move so a polled reading no longer teleports, short enough that a fast feed still lands on every value.
  - **Skeleton is visible.** `--gryt-surface-raised` on `--gryt-surface` is four points of luminance; it is a white wash now, and works on any surface rather than only the one it was picked against.
  - **Popup triggers no longer grow on hover.** Base UI positions a popup against its trigger's measured box and keeps measuring, so a trigger that scaled dragged its own menu sideways whenever the pointer crossed it. Buttons carrying `aria-haspopup` skip the hover scale.

  `focusRingWithin`, `fieldControl` and `fieldSizes` are exported for anything building on the same shapes.

## 0.5.0

### Minor Changes

- a21b9aa: Slider travel is animated, and the thumb has a focus ring.

  The thumb and the fill move on a spring instead of jumping when the value arrives from a click, an arrow key, or elsewhere. Under a dragging pointer they still snap, because a transition there means the thumb lags behind the cursor.

  Adds `--ease-spring-tight`, a critically damped version of the existing spring, for anything whose travel is bounded by its own container. The standard spring overshoots 12% of the travel, which is texture on a control that scales in place and a problem on a slider: a full-track jump measured 110% along the track, 96px outside the control. The thumb still scales on the standard spring.

  The focus ring is a fix, not a flourish. Base UI puts focus on a visually hidden input inside the thumb, so `focus-visible` on the thumb never matched and the slider was the one control in the library you could not see yourself tab to. Also exported as `focusRingWithin` for any other control with a hidden focusable child.

- 1f5b601: Tabs takes `orientation="vertical"`, for a rail of destinations rather than a row of them.

  The prop goes on `Tabs.Root` and nowhere else. Every part styles itself from the `data-orientation` Base UI writes to the DOM, so the list stacks, the labels left-align, and the accent pill travels down the rail instead of across the row — and the arrow keys follow it too, up and down rather than left and right. Horizontal is unchanged.

## 0.4.0

### Minor Changes

- abc8104: Add the chat and voice Base UI primitives: `ContextMenu`, `Popover`, `Toast`, `ScrollArea`, `Toggle`, `ToggleGroup` and `Meter`.

  `ContextMenu` reuses `Menu`'s styled popup and items, because Base UI builds it from Menu's own parts — the two cannot drift apart.

  `Meter` is deliberately separate from `Progress`. Progress is task completion heading for 100%; a meter is a reading inside a range, where 100% is often the bad case. They also announce differently to a screen reader. Its indicator has no transition, since the common caller is a mic level updating every frame.

  `useToastManager` is re-exported so raising a toast does not mean importing Base UI directly.

- 68d5fa3: Rebuild `Drawer` on Base UI's `drawer` primitive, so it can be dragged away to dismiss and becomes a bottom sheet on small screens.

  It was a `dialog` pinned to an edge, which looks like a drawer and does none of what one is for — it could not be dragged, did not follow the finger, and did not know which edge it belonged to.

  **Breaking:** `side` moves from `Drawer.Popup` to `Drawer.Root`, because the swipe direction is Root's business and both Viewport and Popup have to agree with it. A `Drawer.Viewport` is now required between `Portal` and `Popup`.

  ```diff
  - <Drawer.Root>
  + <Drawer.Root side="right">
      <Drawer.Portal>
        <Drawer.Backdrop />
  -     <Drawer.Popup side="right">
  +     <Drawer.Viewport>
  +       <Drawer.Popup>
  ```

  Under 768px the panel becomes a bottom sheet regardless of `side`; pass `sheetOnMobile={false}` to keep the side at every width. Corners are rounded only on the edges away from the origin, so a sheet still reads as attached to the edge it came from. `Drawer.Grabber` renders the drag bar on top and bottom sheets.

- f861f10: Style the remaining Base UI primitives, closing the gap: `AlertDialog`, `Autocomplete`, `CheckboxGroup`, `Collapsible`, `Combobox`, `Fieldset`, `Form`, `Menubar`, `NavigationMenu`, `NumberField`, `OtpField`, `PreviewCard` and `Toolbar`.

  `Combobox` and `Autocomplete` share item and input styling, the way `ContextMenu` shares `Menu`'s — two lists that look different for no reason is worse than one that looks the same. The difference between them is what the value may be: Combobox requires a choice from the list, Autocomplete treats the typed text as the answer.

  `AlertDialog` is styled identically to `Dialog` on purpose; the difference is behaviour, not looks. Escape and the backdrop do nothing, so answering means picking a button.

  Base UI's `input` is deliberately not wrapped: `TextField` already builds on `field`, and `Field.Control` is the input.

  `useMediaQuery` is now exported.

## 0.3.0

### Minor Changes

- 46a28fe: Ship the design tokens as `@gryt/ui/theme.css`, importable into a consuming app's Tailwind entry.

  `dist/styles.css` cannot serve this purpose. It is compiled output, so by the time it reaches a consumer the `@theme` block has already been resolved into `:root` variables — useful at runtime, useless as theme configuration. An app that wants to write `bg-gryt-accent` in its own components had to restate the whole palette, and two copies of a palette drift.

  `theme.css` is copied verbatim into `dist` rather than built, so the `@theme` block arrives intact:

  ```css
  @import "tailwindcss";
  @import "@gryt/ui/theme.css";
  ```

  It carries the `--color-gryt-*` tokens and the raw `--gryt-*` names together — radius, spring durations, backdrop blur, drawer bleed — because the components reference those directly in arbitrary values (`rounded-(--gryt-radius-lg)`, `duration-(--gryt-dur-spring)`) and an app writing the same needs them too. One file, the whole token surface.

  `styles.css` still carries every component style and utility it did. What it no longer carries is Tailwind's preflight. A component library has no business carrying a CSS reset — that is the consuming app's decision, made once for its whole document, and shipping one means any app importing us silently gets its own reset overwritten. The Gryt client is mid-migration and still resting on Radix Themes' reset, where this would not be a matter of taste but a broken layout. Apps that want preflight import it from their own entry, which is what the docs site does.

## 0.2.0

### Minor Changes

- 5694a81: Rebuild the library on Base UI (`@base-ui/react`) styled with Tailwind. `@mui/material`, `@mui/system`, `@emotion/react` and `@emotion/styled` are gone from the dependency tree, and there is no CSS-in-JS runtime left.

  `dist/index.js` goes from 200 kB to 37 kB (gzip 47.5 kB to 8.1 kB). Most of that is Base UI and Phosphor now being externalised rather than inlined — the build's `external` list was hand-written and had gone stale.

  Several components move from MUI's controlled shape to Base UI's compositional one. The pattern is the same in each case: a namespace with parts, rather than one component plus sibling helpers.

  **Dialog** — `DialogTitle` / `DialogContent` / `DialogActions` are replaced by `Dialog.Root`, `Dialog.Trigger`, `Dialog.Portal`, `Dialog.Backdrop`, `Dialog.Popup`, `Dialog.Title`, `Dialog.Description`, `Dialog.Footer` and `Dialog.Close`.

  **Menu** — `MenuItem` is no longer exported. Use `Menu.Root`, `Menu.Trigger`, `Menu.Portal`, `Menu.Positioner`, `Menu.Popup`, `Menu.Item` and `Menu.Separator`. There is no `anchorEl`; the trigger anchors itself.

  **Tabs** — `Tab` with a `label` prop is replaced by `Tabs.List`, `Tabs.Tab` and `Tabs.Panel`, keyed by string `value` rather than a numeric index. `onChange(event, value)` becomes `onValueChange(value)`.

  **Accordion** — `AccordionSummary` and `AccordionDetails` are replaced by `Accordion.Item`, `Accordion.Trigger` and `Accordion.Panel`. `defaultExpanded` becomes `defaultValue={["item-id"]}`.

  **Drawer** — same parts as Dialog, plus `side` on `Drawer.Popup` for which edge it pins to.

  **Radio** — must now live inside a `RadioGroup`, which owns the value. Per-radio `checked` and `onChange` are gone.

  **Select** — `onChange(event)` becomes `onValueChange(value)`.

  Prop renames, for consistency with Button and IconButton, which already used `tone`:

  - `color` becomes `tone` on Checkbox, Radio, Switch, Slider and Chip
  - the `error` tone value becomes `danger`
  - `Tone` is exported, and now includes `warning`

  Smaller changes:

  - `TextField` drops `variant` and gains `error`, `helperText` and `multiline` with `minRows`
  - `Progress` drops `variant`; omitting `value` gives an indeterminate bar
  - `Spinner` takes `size` and is drawn with Phosphor's `CircleNotch`
  - `Avatar` gains `size`, `src` and `fallback`
  - `Badge` gains `max` and `showZero`
  - `Chip` gains `onDelete` and `icon`
  - `Surface` no longer renders a shadow, matching the flat treatment everywhere else

  `createGrytTheme` no longer returns a MUI theme. It returns CSS custom properties, so it drops into a `style` prop and overriding one token leaves the rest of the palette alone:

  ```tsx
  const theme = createGrytTheme({ color: { accent: "#b4afff" } });

  <GrytProvider theme={theme}>...</GrytProvider>;
  ```

  `GrytProvider` loses `disableBaseline` — there is no CssBaseline to disable — and gains `tooltipDelay`, since Base UI shares tooltip hover timing across triggers at the provider rather than per tooltip.

- 85b1a66: Add spring motion to the interactive components, as CSS rather than a motion library.

  `--ease-spring` is a damped-spring solution sampled into CSS `linear()`. It is the real curve of a spring, not an approximation of one — which is why no JS physics engine is involved. Damping 0.5591, peaking 12% past target and settling without a second visible swing.

  One curve, two durations — the shape is duration-invariant, so a separate "soft" curve was the same curve written twice:

  - **`--gryt-dur-spring` (500ms)** — Button and IconButton hover/press, Switch thumb, Slider thumb, the Accordion caret, and every popup (Dialog, Menu, Select, Tooltip).
  - **`--gryt-dur-spring-soft` (700ms)** — things that travel further: the Accordion panel height, the Drawer slide, the Progress bar.

  Button hover scales to 1.03 and presses to 0.96; IconButton to 1.06 and 0.94; the Slider thumb to 1.12 and 0.94. The press travels further than the hover, so the control reads as being pushed down rather than merely acknowledging the cursor. Those numbers, not the damping, are what makes the motion legible — overshoot is a percentage of the travel, so on a 93px button 12% comes to well under a pixel. The ring is texture you feel; the scale and the duration are what you see.

  Checkbox and Radio indicators scale in rather than toggling `hidden`, so they have motion to spring at all. Both set `keepMounted` — without it Base UI unmounts the indicator whenever the control is unchecked, so `data-unchecked` applies to nothing and there is no element to transition from.

  The tick and the dot scale from 0, not from something near 1. Overshoot is a percentage of the travel, so a tick going 0 → 1 overshoots to 1.12 and visibly springs, while one going 0.95 → 1 overshoots by 0.006 and does nothing.

  Checkbox, Radio and Switch also grow on hover and depress on press, like the buttons, and their borders take the accent on hover — so the control reacts to the cursor before it is clicked rather than only after.

  `Tabs` gains `Tabs.Indicator`, a pill that slides between tabs on the spring curve instead of the fill snapping from one to the next. The tab itself now only changes text colour.

  `Drawer` now overruns the viewport edge by `--gryt-drawer-bleed` (4rem), with matching padding on that side so content sits exactly where it did. A spring settles onto its target from both directions; without the bleed, the instant the panel sits a fraction short of flush you get a seam of backdrop down the edge. Overrunning means an undershoot reveals more drawer instead. Nothing shifts visually and the page gains no horizontal scroll, since the panel is `fixed`.

  Colour transitions stay on a plain ease. A spring on a colour overshoots the hue, which means nothing.

  Cost: **+0.26 kB** (37.20 kB from 36.94 kB). A motion library would have been 30–40 kB gzip for the same visual result on state transitions.

  `linear()` needs Chrome/Edge 113+, Safari 17.2+, Firefox 112+. Below that the declaration is invalid and the browser keeps the preceding timing function, so it degrades to a plain ease rather than breaking. Everything stays behind `motion-safe` / `motion-reduce`.

  Gesture-driven work — drag-to-dismiss sheets, swipe, shared-layout transitions — is not covered by this and is where a motion library would genuinely earn its place.

  Dialog and Drawer backdrops gain a 3px `backdrop-blur`, behind `--gryt-backdrop-blur`. Small enough to separate the panel from the page without the scrim becoming an effect of its own.

## 0.1.3

### Patch Changes

- 760830f: Improve npm README install and usage documentation.

## 0.1.2

### Patch Changes

- 77201b6: Fix npm package repository metadata.

## 0.1.1

### Patch Changes

- ff61e8b: Fix package test and type validation in CI by declaring test peers and emitting Node16-compatible declaration exports.
