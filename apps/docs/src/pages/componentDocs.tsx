import {
  Accordion,
  Alert,
  AlertDialog,
  Autocomplete,
  Avatar,
  Badge,
  BUILTIN_CARD_STYLES,
  CARD_PATTERNS,
  decodeGrytCard,
  Button,
  Card,
  CardIcon,
  CheckboxGroup,
  Collapsible,
  Combobox,
  Fieldset,
  Form,
  Menubar,
  NavigationMenu,
  NumberField,
  OtpField,
  PreviewCard,
  Toolbar,
  CardActions,
  CardContent,
  CardHeader,
  Checkbox,
  Chip,
  Composer,
  ContextMenu,
  ConversationItem,
  Dialog,
  Divider,
  Drawer,
  EmojiPicker,
  IconButton,
  Menu,
  MemberCard,
  MessageBubble,
  Meter,
  Popover,
  Progress,
  Radio,
  RadioGroup,
  ScrollArea,
  Select,
  Skeleton,
  Slider,
  Spinner,
  Surface,
  Switch,
  Tabs,
  TextField,
  Thumb,
  Toast,
  Toggle,
  ToggleGroup,
  Tooltip,
  VideoPlayer,
  WebhookCard,
  standardEmojiGroups,
  useToastManager
} from "@gryt/ui";
import { avatarSeed, owlAvatarColour, owlAvatarDataUri } from "@gryt/owl";
import { Bell, DotsThree, PaperPlaneTilt } from "@phosphor-icons/react";
import type {
  BadgePlacement,
  DrawerSide,
  Tone,
  ToastSeverity,
  WebhookCardData
} from "@gryt/ui";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { CodeBlock } from "../components/CodeBlock";
import { Preview } from "../components/Preview";

import type { ComponentDoc } from "../componentMeta";
import { componentDocs } from "../componentMeta";
import { NestedDialogs } from "../examples/NestedDialogs";
import { type ComponentExample, componentExamples } from "./componentExamples";
import { useSiteTheme } from "../lib/theme/siteTheme";

const emojiPickerGroups = [
  {
    id: "server",
    label: "Gryt server",
    icon: "✦",
    items: [
      {
        id: "server:gryt",
        name: "gryt",
        imageUrl: "/gryt-logo.svg",
        keywords: ["custom", "server"]
      }
    ]
  },
  ...standardEmojiGroups()
];

// The registry moved to ../componentMeta so a build script can read it without
// pulling in @gryt/ui and its stylesheet. Re-exported here so the pages and
// components that already import it from this module keep working.
export type { ComponentDoc, ComponentNavSection } from "../componentMeta";
export { componentDocs, componentNavSections } from "../componentMeta";

const docsBySlug = new Map(componentDocs.map((doc) => [doc.slug, doc]));

export function ComponentDocPage() {
  const { component } = useParams();
  const doc = component ? docsBySlug.get(component) : undefined;

  if (!doc) {
    return <Navigate replace to="/components/button" />;
  }

  const sections = interactiveExamples[doc.slug] ?? componentExamples[doc.slug];
  const index = componentDocs.findIndex((entry) => entry.slug === doc.slug);
  const previous = componentDocs[index - 1];
  const next = componentDocs[index + 1];

  return (
    <article>
      {/* Label stacks above the heading in the same column. The tag-left /
          heading-right split is the templated-editorial tell. */}
      <header className="pb-(--space-md)">
        <p className="m-0 font-mono text-xs tracking-wide text-gryt-accent-11">
          {doc.importName}
        </p>
        <h1 className="mt-2 font-display text-[length:var(--text-2xl)] font-semibold leading-tight tracking-[-0.022em] text-gryt-text">
          {doc.name}
        </h1>
        <p className="mt-2 max-w-[62ch] text-[length:var(--text-md)] leading-7 text-gryt-muted">
          {doc.description}
        </p>
      </header>

      <Preview>
        <ComponentPreview preview={doc.preview} />
      </Preview>
      {sections ? (
        <CodeBlock code={`import { ${doc.importName} } from "@gryt/ui";`} language="tsx" title="Import" />
      ) : (
        <CodeBlock code={doc.code} language="tsx" title={`${doc.name}.tsx`} />
      )}

      {sections?.map((example) => (
        <section key={example.title} className="mt-(--space-lg) border-t border-gryt-border pt-(--space-md)">
          <h2 className="m-0 font-display text-[length:var(--text-lg)] font-semibold tracking-[-0.015em] text-gryt-text">
            {example.title}
          </h2>
          {example.note && <p className="mt-1 max-w-[62ch] text-sm leading-6 text-gryt-muted">{example.note}</p>}
          <Preview>
            <div className="flex flex-wrap items-center gap-3">{example.preview}</div>
          </Preview>
          <CodeBlock code={example.code} language="tsx" title={`${example.title}.tsx`} />
        </section>
      ))}

      {doc.examples?.map((example) => (
        <section key={example.title} className="mt-(--space-lg) border-t border-gryt-border pt-(--space-md)">
          <h2 className="m-0 font-display text-[length:var(--text-lg)] font-semibold tracking-[-0.015em] text-gryt-text">
            {example.title}
          </h2>
          <p className="mt-1 max-w-[62ch] text-sm leading-6 text-gryt-muted">{example.note}</p>
          <Preview>
            <ComponentPreview preview={example.preview} />
          </Preview>
          <CodeBlock code={example.code} language="tsx" title={`${example.title}.tsx`} />
        </section>
      ))}

      <nav
        aria-label="Component pagination"
        className="mt-(--space-lg) flex flex-col gap-2 border-t border-gryt-border pt-(--space-md) sm:flex-row sm:justify-between"
      >
        {previous ? (
          <Link className={pagerClass} to={`/components/${previous.slug}`}>
            <span className="block text-xs text-gryt-muted">Previous</span>
            <span className="block font-medium text-gryt-text">
              {previous.name}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            className={`${pagerClass} sm:text-right`}
            to={`/components/${next.slug}`}
          >
            <span className="block text-xs text-gryt-muted">Next</span>
            <span className="block font-medium text-gryt-text">
              {next.name}
            </span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}

const pagerClass =
  "min-w-0 rounded-(--gryt-radius-md) border border-gryt-border px-4 py-2.5 text-sm transition-colors hover:border-gryt-accent-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gryt-accent-light";

/**
 * Exported for the theme generator, which previews a theme against the same
 * demos this page documents. A second set built for the generator would drift
 * from these the first time one of them was improved.
 */
export function ComponentPreview({
  preview
}: {
  preview: ComponentDoc["preview"];
}) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [inputDevice, setInputDevice] = useState("studio");
  const [radioMode, setRadioMode] = useState("voice");
  const [tabValue, setTabValue] = useState("chat");
  const [muted, setMuted] = useState(false);
  const [layout, setLayout] = useState<string[]>(["grid"]);

  if (preview === "member-card-chips") return <MemberCardRoles />;
  if (preview === "member-card-moderation") return <MemberCardRoles moderation />;
  if (preview === "member-card-owls") return <MemberCardOwls />;
  if (preview === "member-card-my-owl") return <MemberCardOwls pattern="my-owl" />;
  if (preview.startsWith("member-card-style-")) return <MemberCardStyle id={preview.slice(18)} />;
  if (preview.startsWith("member-card-patterns-")) return <MemberCardPatterns group={preview.slice(21)} />;
  if (preview.startsWith("member-card-status-")) return <MemberCardStatus status={preview.slice(19)} />;

  switch (preview) {
    case "button":
      return (
        <div className="grid w-full gap-5">
          <ExampleSection title="Tones">
            <Button>Primary</Button>
            <Button tone="secondary">Secondary</Button>
            <Button tone="neutral">Neutral</Button>
            <Button tone="danger">Danger</Button>
            <Button tone="ghost">Ghost</Button>
          </ExampleSection>
          <ExampleSection title="Sizes">
            <Button size="xsmall">Extra small</Button>
            <Button size="small">Small</Button>
            <Button size="medium">Medium</Button>
            <Button size="large">Large</Button>
          </ExampleSection>
        </div>
      );
    case "icon-button":
      return (
        <div className="grid w-full gap-5">
          <ExampleSection title="Tones">
            <IconButton tone="primary" aria-label="Notifications">
              <Bell size={18} />
            </IconButton>
            <IconButton tone="secondary" aria-label="Send">
              <PaperPlaneTilt size={18} />
            </IconButton>
            <IconButton tone="neutral" aria-label="More options">
              <DotsThree size={18} />
            </IconButton>
            <IconButton tone="danger" aria-label="Warnings">
              <Bell size={18} />
            </IconButton>
            <IconButton tone="ghost" aria-label="Ghost action">
              <DotsThree size={18} />
            </IconButton>
          </ExampleSection>
          <ExampleSection title="Sizes">
            <IconButton size="xsmall" aria-label="Extra small">
              <Bell size={14} />
            </IconButton>
            <IconButton size="small" aria-label="Small">
              <Bell size={16} />
            </IconButton>
            <IconButton size="medium" aria-label="Medium">
              <Bell size={18} />
            </IconButton>
            <IconButton size="large" aria-label="Large">
              <Bell size={22} />
            </IconButton>
          </ExampleSection>
        </div>
      );
    case "text-field":
      return (
        <div className="grid w-full gap-4 md:grid-cols-2">
          <TextField label="Workspace" defaultValue="Gryt Chat" />
          <TextField
            label="Server slug"
            size="small"
            defaultValue="design-sync"
          />
          <TextField label="Topic" defaultValue="Voice settings" />
          <TextField label="Notes" multiline minRows={3} />
        </div>
      );
    case "emoji-picker":
      return (
        <EmojiPicker
          groups={emojiPickerGroups}
          onSelect={() => undefined}
          autoFocus={false}
          className="mx-auto"
        />
      );
    case "select":
      return (
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
          <Select
            label="Input device"
            value={inputDevice}
            onValueChange={(next) => setInputDevice(String(next))}
            options={[
              { label: "Studio mic", value: "studio" },
              { label: "Headset", value: "headset" },
              { label: "System default", value: "system" }
            ]}
          />
          <Select
            label="Output device"
            defaultValue="speakers"
            size="small"
            options={[
              { label: "Speakers", value: "speakers" },
              { label: "Headphones", value: "headphones" },
              { label: "Unavailable display", value: "display", disabled: true }
            ]}
          />
          <Select
            label="Channel"
            defaultValue="deploys"
            options={[
              { label: "# general", value: "general" },
              {
                label: "# deployment-notifications-from-the-production-cluster",
                value: "deploys"
              }
            ]}
          />
        </div>
      );
    case "checkbox":
      return (
        <ControlGrid>
          <ControlExample label="Primary">
            <Checkbox defaultChecked tone="primary" aria-label="Primary" />
          </ControlExample>
          <ControlExample label="Secondary">
            <Checkbox defaultChecked tone="secondary" aria-label="Secondary" />
          </ControlExample>
          <ControlExample label="Success">
            <Checkbox defaultChecked tone="success" aria-label="Success" />
          </ControlExample>
          <ControlExample label="Warning">
            <Checkbox defaultChecked tone="warning" aria-label="Warning" />
          </ControlExample>
          <ControlExample label="Danger">
            <Checkbox defaultChecked tone="danger" aria-label="Danger" />
          </ControlExample>
        </ControlGrid>
      );
    case "radio":
      return (
        <div className="grid w-full gap-4">
          <div className="grid gap-2">
            <RadioGroup
              value={radioMode}
              onValueChange={(next) => setRadioMode(String(next))}
            >
              <RadioOption
                tone="primary"
                label="Voice activity"
                value="voice"
              />
              <RadioOption tone="secondary" label="Push to talk" value="push" />
              <RadioOption tone="danger" label="Muted" value="muted" />
            </RadioGroup>
          </div>
          <p className="text-sm text-gryt-muted">
            Selected: <span className="text-gryt-text">{radioMode}</span>
          </p>
        </div>
      );
    case "switch":
      return (
        <ControlGrid>
          <ControlExample label="Primary">
            <Switch defaultChecked tone="primary" aria-label="Primary" />
          </ControlExample>
          <ControlExample label="Secondary">
            <Switch defaultChecked tone="secondary" aria-label="Secondary" />
          </ControlExample>
          <ControlExample label="Success">
            <Switch defaultChecked tone="success" aria-label="Success" />
          </ControlExample>
          <ControlExample label="Warning">
            <Switch defaultChecked tone="warning" aria-label="Warning" />
          </ControlExample>
          <ControlExample label="Danger">
            <Switch defaultChecked tone="danger" aria-label="Danger" />
          </ControlExample>
        </ControlGrid>
      );
    case "slider":
      return (
        <div className="grid w-full gap-5">
          <SliderExample
            label="Input"
            value={64}
            tone="primary"
            ariaLabel="Input volume"
          />
          <SliderExample
            label="Output"
            value={42}
            tone="secondary"
            ariaLabel="Output volume"
          />
          <SliderExample
            label="Warning"
            value={72}
            tone="warning"
            ariaLabel="Warning threshold"
          />
          <SliderExample
            label="Danger"
            value={88}
            tone="danger"
            ariaLabel="Danger threshold"
          />
        </div>
      );
    case "avatar":
      return (
        <div className="grid w-full gap-6">
          <ExampleSection title="Initials">
            <Avatar size="small">G</Avatar>
            <Avatar>G</Avatar>
            <Avatar size="large">G</Avatar>
          </ExampleSection>
          <ExampleSection title="Image">
            {/* The fallback is what shows while the image is still loading or
                if it never arrives, so it is initials rather than a spinner. */}
            <Avatar size="small" src={LOGO} alt="Gryt" fallback="G" />
            <Avatar src={LOGO} alt="Gryt" fallback="G" />
            <Avatar size="large" src={LOGO} alt="Gryt" fallback="G" />
          </ExampleSection>
          <ExampleSection title="Generated">
            {/* No src, so each of these is drawn from the seed. The same
                nickname is the same owl on every client and forever, which is
                the point of the thing — see @gryt/owl. */}
            {MEMBERS.slice(0, 4).map((member) => (
              <Avatar key={member} seed={avatarSeed(member)} alt={member} />
            ))}
          </ExampleSection>
        </div>
      );
    case "badge":
      return (
        <div className="grid w-full gap-6">
          <ExampleSection title="Count">
            <Badge badgeContent={3}>
              <Avatar size="small" src={LOGO} alt="Gryt" fallback="G" />
            </Badge>
            <Badge badgeContent={12}>
              <Avatar src={LOGO} alt="Gryt" fallback="G" />
            </Badge>
            {/* Over max it reads 99+, so a badge can never outgrow the thing
                it is pinned to. */}
            <Badge badgeContent={240}>
              <Avatar size="large" src={LOGO} alt="Gryt" fallback="G" />
            </Badge>
          </ExampleSection>
          <ExampleSection title="Unread">
            <Badge badgeContent={4} tone="unread">
              <Avatar src={LOGO} alt="Gryt" fallback="G" />
            </Badge>
          </ExampleSection>
          <ExampleSection title="Dot">
            <Badge badgeContent="">
              <Avatar size="small">G</Avatar>
            </Badge>
            <Badge badgeContent="">
              <Avatar>G</Avatar>
            </Badge>
            <Badge badgeContent="">
              <Avatar size="large">G</Avatar>
            </Badge>
          </ExampleSection>
          <ExampleSection title="Corner">
            {(
              [
                "top-right",
                "top-left",
                "bottom-right",
                "bottom-left"
              ] as BadgePlacement[]
            ).map((placement) => (
              <Badge key={placement} badgeContent={7} placement={placement}>
                <Avatar src={LOGO} alt="Gryt" fallback="G" />
              </Badge>
            ))}
          </ExampleSection>
          {/* No children, so the pill is the whole thing and sits in normal
              flow. A channel row ends in one of these, where an absolutely
              positioned badge would hang off the row's corner instead of
              lining up with the name. */}
          <ExampleSection title="On its own">
            <div className="grid w-full max-w-xs gap-1">
              {[
                ["general", 4],
                ["announcements", 128],
                ["off-topic", 0]
              ].map(([name, count]) => (
                <div
                  key={name}
                  className="flex items-center gap-2 rounded-(--gryt-radius-md) px-3 py-2 text-sm"
                >
                  <span className="flex-1 truncate text-gryt-muted">
                    # {name}
                  </span>
                  {/* Neutral for messages that are merely unread, primary for
                      the one that named you. */}
                  <Badge
                    badgeContent={count as number}
                    tone={name === "announcements" ? "primary" : "neutral"}
                  />
                </div>
              ))}
            </div>
          </ExampleSection>
        </div>
      );
    case "chip":
      return (
        <div className="flex flex-wrap gap-3">
          <Chip label="Connected" tone="success" />
          <Chip label="Beta" tone="secondary" />
          <Chip label="Muted" tone="warning" />
          <Chip label="Danger" tone="danger" />
        </div>
      );
    case "tooltip":
      // Laid out where each one points, so the grid itself shows the prop.
      return (
        <div className="grid w-full max-w-xs grid-cols-3 place-items-center gap-2">
          <span />
          <Tooltip title="Top" side="top">
            <IconButton aria-label="Top">
              <Bell size={18} />
            </IconButton>
          </Tooltip>
          <span />
          <Tooltip title="Left" side="left">
            <IconButton aria-label="Left">
              <Bell size={18} />
            </IconButton>
          </Tooltip>
          <span className="text-xs text-gryt-muted">side</span>
          <Tooltip title="Right" side="right">
            <IconButton aria-label="Right">
              <Bell size={18} />
            </IconButton>
          </Tooltip>
          <span />
          <Tooltip title="Bottom" side="bottom">
            <IconButton aria-label="Bottom">
              <Bell size={18} />
            </IconButton>
          </Tooltip>
          <span />
        </div>
      );
    case "video-player":
      return <VideoPlayerExample />;
    case "webhook-card":
      return <WebhookCardExample />;
    case "member-card":
      return <MemberCardShowcase />;
    case "member-card-compact":
      return <MemberCardExample people={["Selma", "Jonas", "Kari", "Magnus"]} compact />;
    case "member-card-video":
      return <MemberCardExample people={["Jonas", "Kari"]} media="video" />;
    case "member-card-picture":
      return <MemberCardExample people={["Magnus", "Ingrid"]} media="picture" />;
    case "member-card-avatar":
      return <MemberCardExample people={["Ingrid", "Selma"]} media="avatar" />;
    case "thumb":
      return (
        <Thumb>
          <a href="/components/button">Button</a>
          <a href="/components/drawer">Drawer</a>
        </Thumb>
      );
    case "divider":
      return (
        <div className="w-full">
          <p className="text-sm text-gryt-muted">Before</p>
          <Divider className="my-4" />
          <p className="text-sm text-gryt-muted">After</p>
        </div>
      );
    case "alert":
      return (
        <div className="grid w-full gap-3">
          <Alert severity="success">Connected to Gryt.</Alert>
          <Alert severity="info">New voice region available.</Alert>
          <Alert severity="warning">Input level is peaking.</Alert>
          <Alert severity="error">Connection failed.</Alert>
        </div>
      );
    case "progress":
      return <AnimatedProgressPreview />;
    case "spinner":
      return <Spinner size={28} />;
    case "skeleton":
      return (
        <div className="flex flex-wrap items-center gap-4">
          <Skeleton variant="text" width={160} />
          <Skeleton variant="rounded" width={160} height={42} />
          <Skeleton variant="circular" width={42} height={42} />
          <Skeleton variant="rectangular" width={160} height={42} />
        </div>
      );
    case "menu":
      return (
        <div>
          <Menu.Root>
            <Menu.Trigger render={<IconButton aria-label="Open menu" />}>
              <DotsThree size={18} />
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner align="start">
                <Menu.Popup>
                  <Menu.Item>Edit server</Menu.Item>
                  <Menu.Item>Invite people</Menu.Item>
                  <Menu.Separator />
                  <Menu.Item>Leave</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
      );
    case "tabs":
      return (
        <div className="grid w-full gap-6">
          <ExampleSection title="Horizontal">
            <Tabs value={tabValue} onValueChange={setTabValue}>
              <Tabs.List aria-label="Views">
                <Tabs.Tab value="chat">Chat</Tabs.Tab>
                <Tabs.Tab value="voice">Voice</Tabs.Tab>
                <Tabs.Tab value="files">Files</Tabs.Tab>
                <Tabs.Indicator />
              </Tabs.List>
            </Tabs>
          </ExampleSection>
          <ExampleSection title="Vertical">
            <Tabs
              className="w-full max-w-md"
              orientation="vertical"
              value={tabValue}
              onValueChange={setTabValue}
            >
              <Tabs.List aria-label="Views" className="w-40">
                <Tabs.Tab value="chat">Chat</Tabs.Tab>
                <Tabs.Tab value="voice">Voice</Tabs.Tab>
                <Tabs.Tab value="files">Files</Tabs.Tab>
                <Tabs.Indicator />
              </Tabs.List>
              <Tabs.Panel value="chat">Messages, threads and pins.</Tabs.Panel>
              <Tabs.Panel value="voice">
                Input, output and suppression.
              </Tabs.Panel>
              <Tabs.Panel value="files">
                Uploads shared in this channel.
              </Tabs.Panel>
            </Tabs>
          </ExampleSection>
        </div>
      );
    case "accordion":
      return (
        <Accordion defaultValue={["voice"]}>
          <Accordion.Item value="voice">
            <Accordion.Trigger>Voice settings</Accordion.Trigger>
            <Accordion.Panel>
              Input, output, threshold, and suppression controls belong here.
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="video">
            <Accordion.Trigger>Video settings</Accordion.Trigger>
            <Accordion.Panel>
              Camera, resolution, and background blur belong here.
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      );
    case "surface":
      return (
        <Surface elevated className="p-4">
          Panel content on a Gryt surface.
        </Surface>
      );
    case "card":
      return (
        <Card>
          <CardHeader title="Server status" subheader="Gryt voice region" />
          <CardContent>
            Latency stable. Voice activity detection active.
          </CardContent>
          <CardActions>
            <Button size="small">Open</Button>
            <Button tone="neutral" size="small">
              Details
            </Button>
          </CardActions>
        </Card>
      );
    case "dialog":
      return (
        <>
          <Dialog.Root open={dialogOpen} onOpenChange={setDialogOpen}>
            <Dialog.Trigger render={<Button />}>Open dialog</Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop />
              <Dialog.Popup>
                <Dialog.Title>Join Gryt server?</Dialog.Title>
                <Dialog.Description>
                  Flat Gryt surface and border, no shadow, on the Base UI
                  dialog.
                </Dialog.Description>
                <Dialog.Footer>
                  <Dialog.Close render={<Button tone="neutral" />}>
                    Cancel
                  </Dialog.Close>
                  <Dialog.Close render={<Button />}>Join</Dialog.Close>
                </Dialog.Footer>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>

          <div className="mt-6 border-t border-gryt-border pt-6">
            <h3 className="mb-1 text-sm font-semibold text-gryt-text">
              A dialog inside a dialog
            </h3>
            <p className="mb-3 text-sm text-gryt-muted">
              Base UI drops a nested dialog&rsquo;s backdrop. That also takes
              click-outside-to-dismiss with it, because a dialog only treats an
              outside press as a dismissal when the click landed on its own
              backdrop. <code>forceRender</code> gives it back.
            </p>
            <NestedDialogs />
          </div>
        </>
      );
    case "drawer":
      return <DrawerExample />;
    case "message-bubble":
      return (
        <div className="space-y-3">
          <MessageBubble from="assistant">
            Rounded bubble on a Gryt surface.
          </MessageBubble>
          <MessageBubble from="user">
            Use the Gryt code-theme colors.
          </MessageBubble>
          <MessageBubble from="system">System status message.</MessageBubble>
        </div>
      );
    case "composer":
      return <Composer submitLabel="Send" />;
    case "conversation-item":
      return (
        <Surface className="max-w-sm space-y-1 p-3" elevated>
          <ConversationItem
            title="Gryt UI"
            subtitle="Component system"
            active
          />
          <ConversationItem
            title="Design tokens"
            subtitle="Code-theme palette"
          />
          <ConversationItem title="Publishing" subtitle="npm package" />
        </Surface>
      );
    case "toggle":
      return (
        <div className="grid w-full gap-5">
          <ExampleSection title="Pressed state">
            <Toggle tone="danger" pressed={muted} onPressedChange={setMuted}>
              {muted ? "Unmute" : "Mute"}
            </Toggle>
            <Toggle tone="primary" defaultPressed>
              Deafen
            </Toggle>
            <Toggle tone="neutral">Camera</Toggle>
            <Toggle disabled>Unavailable</Toggle>
          </ExampleSection>
          <ExampleSection title="Sizes">
            <Toggle size="xsmall" defaultPressed>
              Extra small
            </Toggle>
            <Toggle size="small" defaultPressed>
              Small
            </Toggle>
            <Toggle size="medium" defaultPressed>
              Medium
            </Toggle>
            <Toggle size="large" defaultPressed>
              Large
            </Toggle>
          </ExampleSection>
        </div>
      );
    case "toggle-group":
      return (
        <ToggleGroup value={layout} onValueChange={setLayout}>
          <Toggle value="grid" size="small">
            Grid
          </Toggle>
          <Toggle value="list" size="small">
            List
          </Toggle>
          <Toggle value="focus" size="small">
            Focus
          </Toggle>
        </ToggleGroup>
      );
    case "meter":
      return <MeterExample />;
    case "context-menu":
      return <ContextMenuExample />;
    case "popover":
      return (
        <div className="grid w-full gap-6">
          <ExampleSection title="Sides">
            {SIDES.map((side) => (
              <Popover.Root key={side}>
                <Popover.Trigger
                  render={<Button size="small" tone="neutral" />}
                >
                  {side}
                </Popover.Trigger>
                <Popover.Portal>
                  {/* side and align are Base UI's, and both flip on their own
                      when the popup would leave the viewport — so "top" means
                      "top if it fits". */}
                  <Popover.Positioner side={side}>
                    <Popover.Popup className="w-56">
                      <Popover.Title>side=&quot;{side}&quot;</Popover.Title>
                      <Popover.Description>
                        Flips to the opposite side when there is no room.
                      </Popover.Description>
                    </Popover.Popup>
                  </Popover.Positioner>
                </Popover.Portal>
              </Popover.Root>
            ))}
          </ExampleSection>
          <ExampleSection title="Alignment">
            {ALIGNMENTS.map((align) => (
              <Popover.Root key={align}>
                <Popover.Trigger
                  render={<Button size="small" tone="neutral" />}
                >
                  {align}
                </Popover.Trigger>
                <Popover.Portal>
                  <Popover.Positioner align={align} side="bottom">
                    <Popover.Popup className="w-56">
                      <Popover.Title>align=&quot;{align}&quot;</Popover.Title>
                      <Popover.Description>
                        Where the popup sits along the chosen side.
                      </Popover.Description>
                    </Popover.Popup>
                  </Popover.Positioner>
                </Popover.Portal>
              </Popover.Root>
            ))}
          </ExampleSection>
          <ExampleSection title="Member card">
            <PopoverMember />
          </ExampleSection>
        </div>
      );
    case "toast":
      return <ToastExample />;
    case "scroll-area":
      return (
        <ScrollArea.Root className="h-56 w-full max-w-sm rounded-(--gryt-radius-xl) border border-gryt-border bg-gryt-surface">
          <ScrollArea.Viewport className="p-3">
            <ScrollArea.Content className="grid gap-2">
              {SCROLL_ROWS.map((row) => (
                <ConversationItem
                  key={row.title}
                  title={row.title}
                  subtitle={row.subtitle}
                />
              ))}
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar orientation="vertical" />
        </ScrollArea.Root>
      );
    case "alert-dialog":
      return (
        <AlertDialog.Root>
          <AlertDialog.Trigger render={<Button tone="danger" />}>
            Leave server
          </AlertDialog.Trigger>
          <AlertDialog.Portal>
            <AlertDialog.Backdrop />
            <AlertDialog.Popup>
              <AlertDialog.Title>Leave this server?</AlertDialog.Title>
              <AlertDialog.Description>
                You will need a new invite to come back. Escape and the backdrop
                do nothing here.
              </AlertDialog.Description>
              <div className="flex justify-end gap-2">
                <AlertDialog.Close render={<Button tone="neutral" />}>
                  Stay
                </AlertDialog.Close>
                <AlertDialog.Close render={<Button tone="danger" />}>
                  Leave
                </AlertDialog.Close>
              </div>
            </AlertDialog.Popup>
          </AlertDialog.Portal>
        </AlertDialog.Root>
      );
    case "collapsible":
      return (
        <Collapsible.Root className="w-full max-w-sm">
          <Collapsible.Trigger>Voice channels</Collapsible.Trigger>
          <Collapsible.Panel>
            <div className="grid gap-1 px-2 pt-2 text-sm text-gryt-muted">
              <span>General</span>
              <span>Gaming</span>
              <span>AFK</span>
            </div>
          </Collapsible.Panel>
        </Collapsible.Root>
      );
    case "checkbox-group":
      return (
        <CheckboxGroup allValues={PERMISSIONS} defaultValue={["read"]}>
          <label className="flex items-center gap-2 text-sm text-gryt-text">
            <Checkbox parent name="all" />
            All permissions
          </label>
          {PERMISSION_LABELS.map((permission) => (
            <label
              key={permission.name}
              className="flex items-center gap-2 pl-6 text-sm text-gryt-muted"
            >
              <Checkbox name={permission.name} value={permission.name} />
              {permission.label}
            </label>
          ))}
        </CheckboxGroup>
      );
    case "number-field":
      return (
        <div className="flex flex-wrap gap-6">
          <NumberField
            label="Output volume"
            defaultValue={80}
            min={0}
            max={100}
          />
          <NumberField
            label="Bitrate (kbps)"
            defaultValue={64}
            step={8}
            scrubbable
          />
        </div>
      );
    case "otp-field":
      return <OtpField length={6} />;
    case "combobox":
      return (
        <Combobox.Root items={MEMBERS}>
          <Combobox.Input placeholder="Add a member" />
          <Combobox.Portal>
            <Combobox.Positioner>
              <Combobox.Popup>
                <Combobox.Empty>No members found</Combobox.Empty>
                <Combobox.List>
                  {(member: string) => (
                    <Combobox.Item key={member} value={member}>
                      {member}
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      );
    case "autocomplete":
      return (
        <Autocomplete.Root items={SEARCHES}>
          <Autocomplete.Input placeholder="Search messages" />
          <Autocomplete.Portal>
            <Autocomplete.Positioner>
              <Autocomplete.Popup>
                <Autocomplete.List>
                  {(item: string) => (
                    <Autocomplete.Item key={item} value={item}>
                      {item}
                    </Autocomplete.Item>
                  )}
                </Autocomplete.List>
              </Autocomplete.Popup>
            </Autocomplete.Positioner>
          </Autocomplete.Portal>
        </Autocomplete.Root>
      );
    case "preview-card":
      return (
        <div className="grid w-full gap-6">
          <ExampleSection title="Sides">
            {SIDES.map((side) => (
              <PreviewCard.Root key={side}>
                <PreviewCard.Trigger className="cursor-default text-gryt-accent-11 underline-offset-4 hover:underline">
                  @{side}
                </PreviewCard.Trigger>
                <PreviewCard.Portal>
                  <PreviewCard.Positioner side={side}>
                    <PreviewCard.Popup className="w-56">
                      <p className="m-0 text-sm font-semibold text-gryt-text">
                        side=&quot;{side}&quot;
                      </p>
                      <p className="mt-1 mb-0 text-xs leading-5 text-gryt-muted">
                        Hover rather than click, so it opens on its own.
                      </p>
                    </PreviewCard.Popup>
                  </PreviewCard.Positioner>
                </PreviewCard.Portal>
              </PreviewCard.Root>
            ))}
          </ExampleSection>
          <ExampleSection title="Member card">
            <PreviewCardMember />
          </ExampleSection>
        </div>
      );
    case "toolbar":
      return (
        <Toolbar.Root aria-label="Call controls">
          <Toolbar.Button render={<IconButton aria-label="Mute" />}>
            <Bell size={18} />
          </Toolbar.Button>
          <Toolbar.Button render={<IconButton aria-label="More" />}>
            <DotsThree size={18} />
          </Toolbar.Button>
          <Toolbar.Separator />
          <Toolbar.Button
            render={<IconButton aria-label="Send" tone="primary" />}
          >
            <PaperPlaneTilt size={18} />
          </Toolbar.Button>
        </Toolbar.Root>
      );
    case "menubar":
      return (
        <Menubar>
          {MENUBAR_MENUS.map((menu) => (
            <Menu.Root key={menu.label}>
              <Menu.Trigger className="cursor-default rounded-(--gryt-radius-md) border-0 bg-transparent px-3 py-1.5 text-sm text-gryt-text outline-none select-none hover:bg-gryt-surface-raised data-popup-open:bg-gryt-surface-raised">
                {menu.label}
              </Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner align="start">
                  <Menu.Popup>
                    {menu.items.map((item) => (
                      <Menu.Item key={item}>{item}</Menu.Item>
                    ))}
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          ))}
        </Menubar>
      );
    case "navigation-menu":
      return (
        <NavigationMenu.Root>
          <NavigationMenu.List className="flex items-center gap-1">
            <NavigationMenu.Item>
              <NavigationMenu.Trigger>Product</NavigationMenu.Trigger>
              <NavigationMenu.Content className="grid w-56 gap-1 p-2">
                <NavigationMenu.Link href="#voice">Voice</NavigationMenu.Link>
                <NavigationMenu.Link href="#chat">Chat</NavigationMenu.Link>
                <NavigationMenu.Link href="#servers">
                  Servers
                </NavigationMenu.Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavigationMenu.Trigger>Docs</NavigationMenu.Trigger>
              <NavigationMenu.Content className="grid w-56 gap-1 p-2">
                <NavigationMenu.Link href="#guide">Guide</NavigationMenu.Link>
                <NavigationMenu.Link href="#api">API</NavigationMenu.Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          </NavigationMenu.List>
          <NavigationMenu.Portal>
            <NavigationMenu.Positioner sideOffset={8}>
              <NavigationMenu.Popup>
                <NavigationMenu.Viewport />
              </NavigationMenu.Popup>
            </NavigationMenu.Positioner>
          </NavigationMenu.Portal>
        </NavigationMenu.Root>
      );
    case "form":
      return (
        // gap-4 and a self-start button: Form is a <form> with no layout of
        // its own, so without this the field and the button sit flush against
        // each other and the button stretches the full width.
        <Form className="flex w-full max-w-sm flex-col gap-4">
          <TextField
            name="displayName"
            label="Display name"
            defaultValue="Sivert"
          />
          <Button className="self-start" type="submit">
            Save
          </Button>
        </Form>
      );
    case "fieldset":
      return (
        <Fieldset.Root className="w-full max-w-sm">
          <Fieldset.Legend>Server details</Fieldset.Legend>
          <TextField name="name" label="Name" defaultValue="Gryt" />
          <TextField
            name="topic"
            label="Topic"
            placeholder="What is this for?"
          />
        </Fieldset.Root>
      );
  }
}

/* Served from apps/docs/public: the current Gryt logo, copied from the client's
   public/logo-square.svg, so the avatar examples show a real image. */
const LOGO = "/gryt-logo.svg";

const PERMISSIONS = ["read", "write", "manage"];
const PERMISSION_LABELS = [
  { name: "read", label: "Read messages" },
  { name: "write", label: "Send messages" },
  { name: "manage", label: "Manage channel" }
];
const MEMBERS = ["sivert", "kasper", "nora", "tobias", "ida"];
const SEARCHES = ["deploy", "design tokens", "release notes", "sfu"];
const MENUBAR_MENUS = [
  { label: "Server", items: ["Invite people", "Server settings"] },
  { label: "View", items: ["Compact mode", "Show member list"] }
];

const SCROLL_ROWS = [
  { title: "general", subtitle: "Sivert: pushed the OG images" },
  { title: "design", subtitle: "Tokens now ship as theme.css" },
  { title: "voice-lobby", subtitle: "3 people connected" },
  { title: "releases", subtitle: "server v1.3.1-beta.1" },
  { title: "incidents", subtitle: "Beta tunnel returned 502" },
  { title: "off-topic", subtitle: "Anyone up for a round?" },
  { title: "docs", subtitle: "Key rotation is documented" },
  { title: "sfu", subtitle: "SVC layers landed" }
];

// The mic level a client would feed from an analyser node. Driven here on an
// interval so the meter is doing the thing it exists for rather than sitting
// at a fixed number.
// One volume shared by all of them, the way the client ties players to its media volume setting.
function VideoPlayerExample() {
  const [volume, setVolume] = useState(80);
  // Starts on a missing file, so the first play fails and onError swaps in the real one.
  const [src, setSrc] = useState("/missing-video.mp4");

  return (
    <div className="grid w-full gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <ExampleBlock title="Click to load">
          <VideoPlayer
            src="/video-demo.mp4"
            poster="/video-demo-poster.jpg"
            fileName="sample-clip.mp4"
            volume={volume}
            onVolumeChange={setVolume}
          />
        </ExampleBlock>
        <ExampleBlock title="autoLoad">
          <VideoPlayer
            src="/video-demo.mp4"
            fileName="sample-clip.mp4"
            autoLoad
            volume={volume}
            onVolumeChange={setVolume}
          />
        </ExampleBlock>
        <ExampleBlock title="onError hands back a working src">
          <VideoPlayer
            src={src}
            fileName="sample-clip.mp4"
            onError={() => setSrc("/video-demo.mp4")}
            volume={volume}
            onVolumeChange={setVolume}
          />
        </ExampleBlock>
        <ExampleBlock title="Can't be played">
          <VideoPlayer
            src="/missing-video.mp4"
            fileName="missing.mp4"
            autoLoad
            volume={volume}
            onVolumeChange={setVolume}
          />
        </ExampleBlock>
      </div>
      <p className="m-0 text-sm text-gryt-muted">Volume: {volume}%</p>
    </div>
  );
}

const sampleCard: WebhookCardData = {
  author: {
    name: "Build runner",
    url: "https://example.com/runner",
    iconUrl: "/webhook-cards/sample-icon.png"
  },
  title: "Deploy finished: api v2.14.0",
  url: "https://example.com/deploys/2140",
  description:
    "Rolled out to **eu-north** and **us-east** in 4 minutes.\nTwo migrations ran, `0047_threads` took the longest. [Full log](https://example.com/deploys/2140/log)",
  color: "#3fb27f",
  fields: [
    { name: "Environment", value: "production", inline: true },
    { name: "Commit", value: "a1b2c3d", inline: true },
    { name: "Duration", value: "4m 12s", inline: true },
    {
      name: "Changes",
      value:
        "Thread replies keep their scroll position.\nUploads over 50 MB resume after a dropped connection."
    }
  ],
  thumbnailUrl: "/webhook-cards/sample-thumb.jpg",
  imageUrl: "/webhook-cards/sample-image.jpg",
  footer: { text: "ci.example.com", iconUrl: "/webhook-cards/sample-icon.png" },
  timestamp: "2026-09-15T07:42:00Z"
};

// The three cards the shared notifier really posts: a CI run, a push, and a release.
const ciCard: WebhookCardData = {
  author: { name: "example/app", url: "https://github.com/example/app" },
  title: "❌ CI failed",
  url: "https://github.com/example/app/actions/runs/4127",
  description: "**Failed jobs**\n- e2e (chromium)\n- typecheck",
  color: "#e5484d",
  fields: [
    { name: "Branch", value: "main", inline: true },
    { name: "Run", value: "#4127", inline: true },
    { name: "Commit", value: "8f65a09", inline: true },
    {
      name: "Actor",
      value: "[@octocat](https://github.com/octocat)",
      inline: true
    },
    { name: "Event", value: "push", inline: true }
  ],
  footer: { text: "Gryt CI · main" },
  timestamp: "2026-09-21T08:12:00Z"
};

const pushCard: WebhookCardData = {
  author: { name: "example/app", url: "https://github.com/example/app" },
  title: "2 commits pushed to main",
  url: "https://github.com/example/app/compare/a1b2c3d...e4f5a6b",
  description:
    "- [a1b2c3d](https://github.com/example/app/commit/a1b2c3d) Keep dialogs inside the viewport — octocat\n- [e4f5a6b](https://github.com/example/app/commit/e4f5a6b) Version Packages — octocat",
  color: "#968ff8",
  fields: [
    {
      name: "Actor",
      value: "[@octocat](https://github.com/octocat)",
      inline: true
    },
    { name: "Context", value: "main", inline: true }
  ],
  footer: { text: "GitHub · Push" },
  timestamp: "2026-09-19T14:03:00Z"
};

const releaseCard: WebhookCardData = {
  author: { name: "Gryt Releases", url: "https://github.com/Gryt-chat" },
  title: "client v1.12.0",
  url: "https://github.com/Gryt-chat/client/releases",
  description:
    "New desktop build is available.\n\n**Highlights**\n- Thread replies keep their scroll position.\n- Uploads over 50 MB resume after a dropped connection.",
  color: "#3fb27f",
  fields: [
    { name: "Component", value: "client", inline: true },
    { name: "Channel", value: "Stable", inline: true },
    { name: "Version", value: "1.12.0", inline: true },
    {
      name: "Downloads",
      value:
        "[macOS](https://gryt.chat/download) · [Windows](https://gryt.chat/download) · [Linux](https://gryt.chat/download)"
    }
  ],
  footer: { text: "Gryt Releases · Gryt-chat/client" },
  timestamp: "2026-09-21T09:00:00Z"
};

const statusFields = [
  ["api", "200 · 84 ms"],
  ["auth", "503 · timeout"],
  ["sfu-eu", "200 · 31 ms"],
  ["sfu-us", "200 · 122 ms"],
  ["uploads", "502 · bad gateway"],
  ["docs", "200 · 19 ms"],
  ["reports", "200 · 40 ms"],
  ["tasks", "timeout after 10 s"]
].map(([name, value]) => ({ name, value, inline: true }));

const MARKDOWN_TOKEN = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/;

// Enough markdown for the samples: bold, code, links and line breaks. The apps pass their own renderer.
function docsMarkdown(text: string): ReactNode {
  return text.split("\n").map((line, row) => (
    <span key={row} className="block">
      {line.split(MARKDOWN_TOKEN).map((part, index) => {
        if (part.startsWith("**"))
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("`")) {
          return (
            <code
              key={index}
              className="rounded-sm bg-gryt-surface-raised px-1 font-mono text-[0.9em]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          return (
            <a
              key={index}
              href={link[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gryt-accent-11 underline-offset-2 hover:underline"
            >
              {link[1]}
            </a>
          );
        }
        return part || "\u00a0";
      })}
    </span>
  ));
}

// A chat row like the client's, hover colour included, so the card's own surface shows holding.
function MessageRow({ children }: { children: ReactNode }) {
  return (
    <div className="-mx-2 flex gap-3 rounded-(--gryt-radius-md) px-2 py-1.5 transition-colors hover:bg-gryt-surface-hover">
      <div
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gryt-surface-raised text-sm font-semibold text-gryt-text"
      >
        C
      </div>
      <div className="grid min-w-0 flex-1 gap-1">
        <p className="m-0 flex items-center gap-2 text-sm leading-6">
          <span className="font-semibold text-gryt-text">Gryt CI</span>
          <span className="rounded-sm bg-gryt-accent-a3 px-1 text-[10px] font-semibold tracking-wide text-gryt-accent-11">
            BOT
          </span>
          <span className="text-xs text-gryt-muted">09:42</span>
        </p>
        {children}
      </div>
    </div>
  );
}

// What a webhook really sends: the notifier's three cards, everything at once, the least, and a wall of fields.
type DemoMedia = "video" | "picture" | "avatar";

// c1 is sampled from where each banner meets the card, so the two run together.
const MEMBER_CARD_PEOPLE: Record<string, { status: string; pronouns: string | null; bio: string | null; c1: string; c2: string; banner: string; avatar: string }> = {
  Kari: { status: "online", pronouns: null, bio: null, c1: "#130f39", c2: "#0b0920", banner: "/member-card/waves-banner.mp4", avatar: "/member-card/saitama.gif" },
  Ingrid: { status: "offline", pronouns: null, bio: null, c1: "#8c71c6", c2: "#3d2a6e", banner: "/member-card/pink-banner.jpg", avatar: "/member-card/chrome-face.jpg" },
  Jonas: { status: "in_voice", pronouns: "Giga/Chad", bio: null, c1: "#0b0b0b", c2: "#040404", banner: "/member-card/chrome-banner.mp4", avatar: "/member-card/dark-figure.jpg" },
  Selma: { status: "online", pronouns: null, bio: "keyboards > people", c1: "#141118", c2: "#08070a", banner: "/member-card/sphere-banner.jpg", avatar: "/member-card/lilac-face.jpg" },
  Magnus: { status: "online", pronouns: null, bio: null, c1: "#252847", c2: "#0f1128", banner: "/member-card/cool-banner.jpg", avatar: "/member-card/gamer-cat.jpg" }
};

function MemberCardExample({ people, compact, media }: { people: string[]; compact?: boolean; media?: DemoMedia }) {
  const { appearance } = useSiteTheme();
  return (
    <div className={compact ? "grid w-full max-w-[320px] gap-3" : "grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] items-start gap-4"}>
      {people.map((name) => {
        const person = MEMBER_CARD_PEOPLE[name];
        const isVideo = person.banner.endsWith(".mp4");
        const showBanner = media === undefined ? true : media !== "avatar";
        const avatar = media === "avatar" ? `/member-card/${name === "Ingrid" ? "chrome" : "waves"}-avatar.mp4` : person.avatar;
        const videoAvatar = avatar.endsWith(".mp4");
        return (
          <MemberCard
            key={name}
            name={name}
            status={person.status}
            channelName={person.status === "in_voice" ? "Lounge" : undefined}
            owlHex={person.c1}
            avatarSrc={avatar}
            avatarType={videoAvatar ? "video" : "image"}
            bannerType={isVideo ? "video" : "image"}
            bannerUrl={showBanner ? person.banner : null}
            appearance={appearance}
            seedKey={name}
            compact={compact}
            profile={{
              cardStyle: { ...BUILTIN_CARD_STYLES[0].style, fill: "gradient", c1: person.c1, c2: person.c2, angle: 180 },
              bio: person.bio,
              pronouns: person.pronouns,
              statusLine: null
            }}
          >
            {compact ? <a className="shrink-0 text-xs underline" href="#compact">Full card</a> : CARD_ACTIONS}
          </MemberCard>
        );
      })}
    </div>
  );
}

const DEMO_USERS: { name: string; bio: string | null }[] = [
  { name: "frostbyte", bio: null },
  { name: "mossy", bio: ":3" },
  { name: "kebabmaster", bio: null },
  { name: "nightowl_", bio: null },
  { name: "Vortex", bio: null },
  { name: "sleepyhead", bio: null },
  { name: "Rusty", bio: null },
  { name: "lemon", bio: null },
  { name: "xX_Toast_Xx", bio: "lol" },
  { name: "Hexa", bio: null },
  { name: "wafflezz", bio: null },
  { name: "Grimm", bio: null },
  { name: "pixelpia", bio: "Streamer and cat person" },
  { name: "Bjorn", bio: null },
  { name: "zuzu", bio: null },
  { name: "Tank", bio: null },
  { name: "noodle", bio: ":)" },
  { name: "Ravenwood", bio: null },
  { name: "mikkel02", bio: null },
  { name: "Static", bio: null },
  { name: "Cloudy", bio: "admin on the mc server" },
  { name: "Pepper", bio: null },
  { name: "dusk", bio: null },
  { name: "Kodiak", bio: null }
];

// Picked once per page load, so a card doesn't change while it's on screen.
const demoUsers = [...DEMO_USERS].sort(() => Math.random() - 0.5);
// Colours stay the owl's own, so only the pattern is random.
const DEMO_PATTERNS = ["none", "dots", "contours", "weave", "gradient", "dusk", "my-owl", "gryt-faces"];
const demoStyles = demoUsers.map(() => ({
  ...BUILTIN_CARD_STYLES[0].style,
  pattern: DEMO_PATTERNS[Math.floor(Math.random() * DEMO_PATTERNS.length)]
}));
const demoUser = (slot: number) => demoUsers[slot % demoUsers.length];
const demoStyle = (slot: number) => demoStyles[slot % demoStyles.length];
const demoProfile = (slot: number) => ({ bio: demoUser(slot).bio, pronouns: null, statusLine: null });

// The row a real card ends in. Drawn only, since these cards aren't connected to a server.
const CARD_ACTIONS = (
  <div className="gmc-acts" aria-hidden="true">
    <span className="gmc-ib"><CardIcon.chat /></span>
    <span className="gmc-ib"><CardIcon.friend /></span>
    <span className="gmc-ib quiet"><CardIcon.at /></span>
    <span className="sp" />
    <span className="gmc-ib danger"><CardIcon.flag /></span>
    <span className="gmc-ib quiet"><CardIcon.more /></span>
  </div>
);

const CARD_MODERATION = (
  <div className="gmc-mod" aria-hidden="true">
    <div className="gmc-mod-h">
      <span>Moderation</span>
      <span>You outrank them</span>
    </div>
    <div className="gmc-acts">
      <span className="gmc-ib text"><CardIcon.roles /> Roles <CardIcon.caret /></span>
      <span className="gmc-ib"><CardIcon.mic /></span>
      <span className="gmc-ib"><CardIcon.deaf /></span>
      <span className="gmc-ib"><CardIcon.disc /></span>
      <span className="sp" />
      <span className="gmc-ib danger"><CardIcon.kick /></span>
      <span className="gmc-ib danger"><CardIcon.ban /></span>
    </div>
  </div>
);

function MemberCardRoles({ moderation }: { moderation?: boolean }) {
  const { appearance } = useSiteTheme();
  return (
    <div className={CARD_GRID}>
      {[16, 17].map((slot, i) => (
        <MemberCard
          key={slot}
          {...owlCard(demoUser(slot).name)}
          status={moderation ? "in_voice" : "online"}
          channelName={moderation ? "Lounge" : undefined}
          chips={i === 0 ? [{ id: "admin", name: "Admin" }, { id: "contributor", name: "Contributor" }] : [{ id: "beta", name: "Beta Tester" }]}
          appearance={appearance}
          profile={{ ...demoProfile(slot), cardStyle: demoStyle(slot) }}
        >
          {CARD_ACTIONS}
          {moderation && CARD_MODERATION}
        </MemberCard>
      ))}
    </div>
  );
}

function owlCard(name: string) {
  const seed = avatarSeed(name) ?? name;
  return { name, owlHex: owlAvatarColour(seed), avatarSrc: owlAvatarDataUri(seed), seedKey: name, worn: seed };
}
const PLAIN_PROFILE = { bio: null, pronouns: null, statusLine: null };
const CARD_GRID = "grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] items-start gap-4";

function MemberCardStyle({ id, ids }: { id?: string; ids?: string[] }) {
  const { appearance } = useSiteTheme();
  const shown = ids ?? [id ?? "owl"];
  const first = 3 + BUILTIN_CARD_STYLES.findIndex((s) => s.id === shown[0]);
  return (
    <div className={CARD_GRID}>
      {shown.map((styleId, i) => (
        <MemberCard
          key={styleId}
          {...owlCard(demoUser(first + i).name)}
          status="online"
          appearance={appearance}
          profile={{ ...demoProfile(first + i), cardStyle: BUILTIN_CARD_STYLES.find((s) => s.id === styleId)?.style ?? BUILTIN_CARD_STYLES[0].style }}
        >
          {CARD_ACTIONS}
        </MemberCard>
      ))}
    </div>
  );
}

// The icon and emoji patterns need a picker's choice to draw, so they aren't sampled here.
type ShowcaseCard = {
  name: string;
  bio: string;
  c1: string;
  c2: string;
  avatar: string;
  banner?: string;
  pattern?: string;
  emoji?: string;
  /** A style link from the card builder. Wins over the colours above. */
  style?: string;
  status?: string;
  chips?: string[];
  moderation?: boolean;
  game?: string;
  activity?: { appId: string; details: string; state: string; party: { size: number; max: number } };
  span: string;
  compact?: boolean;
};

// Each card's colours are sampled from its own banner and picture, so nothing clashes.
const SHOWCASE: ShowcaseCard[] = [
  { name: "Kari", chips: ["Owner"], bio: "", c1: "#130f39", c2: "#0b0920", avatar: "saitama.gif", banner: "waves-banner.mp4", span: "lg:col-span-4" },
  { name: "Anon", bio: "", c1: "#010101", c2: "#010101", avatar: "bubble-person.jpg", banner: "keycap-banner.jpg", style: "card=b4b&colour=solid&c1=010101&cover=card&fade=none&pScale=200&pRotate=14&pOpacity=10&pFade=top&pSeed=3008&pStroke=109&edge=0", span: "lg:col-span-2" },
  { name: "Magnus", chips: ["Moderator"], bio: "gn every thursday, dm me", c1: "#252847", c2: "#0f1128", avatar: "gamer-cat.jpg", banner: "cool-banner.jpg", span: "lg:col-span-2" },
  { name: "D0nk", chips: ["Featured"], moderation: true, bio: "", c1: "#030204", c2: "#030204", avatar: "d0nk.jpg", banner: "swirls-banner.jpg", game: "Counter-Strike 2", activity: { appId: "1158877933042143272", details: "Premier · Ancient", state: "In a match", party: { size: 5, max: 5 } }, style: "card=b4b&colour=solid&c1=030204&fade=full&pScale=50&pOpacity=22&pSeed=1422&pInk=080808&pIcon=heart&pEmoji=unicode%3A%F0%9F%A9%B6&pStroke=200&pLayer=front&edge=0&bannerSize=short", span: "lg:col-span-2 lg:row-span-2" },
  { name: "Ingrid", chips: ["Contributor", "Beta Tester"], bio: "", c1: "#8c71c6", c2: "#3d2a6e", avatar: "chrome-face.jpg", banner: "pink-banner.jpg", span: "lg:col-span-2" },
  { name: "Emily", bio: ":3", c1: "#e698a8", c2: "#e698a8", avatar: "pink-cat.jpg", banner: "heart-clouds-banner.jpg", style: "card=b4b&colour=solid&c1=e698a8&pattern=stars-6&cover=card&fade=full&pScale=200&pRotate=14&pOpacity=10&pFade=top&pSeed=3008&pStroke=109&edge=2", span: "lg:col-span-2" }
];
const SHOWCASE_COMPACT: ShowcaseCard[] = [
  { name: "Selma", bio: "", c1: "#141118", c2: "#08070a", avatar: "lilac-face.jpg", banner: "sphere-banner.jpg", span: "" },
  { name: "Aksel", bio: "", c1: "#7a7a7a", c2: "#2a2a2a", avatar: "chrome-head.jpg", pattern: "contours", span: "" }
];

function ShowcaseMemberCard({ card }: { card: ShowcaseCard }) {
  const { appearance } = useSiteTheme();
  const video = card.banner?.endsWith(".mp4");
  return (
    <MemberCard
      name={card.name}
      seedKey={card.name}
      owlHex={card.c1}
      avatarSrc={`/member-card/${card.avatar}`}
      status={card.status ?? "online"}
      bannerType={video ? "video" : "image"}
      bannerUrl={card.banner ? `/member-card/${card.banner}` : null}
      game={card.game ? { type: "playing", name: card.game, startedAt: Date.now() - 1_500_000, ...card.activity } : undefined}
      compact={card.compact}
      chips={card.chips?.map((name) => ({ id: name, name }))}
      appearance={appearance}
      profile={{
        bio: card.bio || null,
        pronouns: null,
        statusLine: null,
        cardStyle: (card.style ? decodeGrytCard(card.style) : null) ?? { ...BUILTIN_CARD_STYLES[0].style, fill: "gradient", c1: card.c1, c2: card.c2, angle: 180, pattern: card.pattern ?? "none", ...(card.emoji ? { pEmoji: card.emoji, pOpacity: 40, pScale: 150 } : {}) }
      }}
    >
      {card.compact ? (
        <a className="shrink-0 text-xs underline" href="#compact">Full card</a>
      ) : (
        <>
          {CARD_ACTIONS}
          {card.moderation && CARD_MODERATION}
        </>
      )}
    </MemberCard>
  );
}

function MemberCardShowcase() {
  const { appearance } = useSiteTheme();
  return (
    <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-6 [&_.gmc-frame]:w-full! [&>div>.gmc-frame]:h-full! [&>div>.gmc-frame>.gmc]:h-full!">
      {SHOWCASE.map((card) => (
        <div key={card.name} className={`min-w-0 ${card.span}`}>
          <ShowcaseMemberCard card={card} />
        </div>
      ))}
      <div className="flex min-w-0 flex-col justify-center gap-3 lg:col-span-2">
        {SHOWCASE_COMPACT.map((card) => (
          <div key={card.name}>
            <ShowcaseMemberCard card={{ ...card, compact: true }} />
          </div>
        ))}
      </div>
      <div className="min-w-0 lg:col-span-2">
        <ShowcaseMemberCard card={{ name: "Ingy", bio: "stardew addict 🌱", c1: "#b6957a", c2: "#b6957a", avatar: "bunny.jpg", game: "Stardew Valley", activity: { appId: "359509387670192128", details: "Summer 12, Year 2", state: "Pelican Town", party: { size: 2, max: 4 } }, style: "card=b4b&colour=solid&c1=b6957a&pattern=icon&cover=card&fade=none&pScale=50&pOpacity=22&pSeed=1422&pInk=080808&pIcon=heart&pEmoji=unicode%3A%F0%9F%A9%B6&pStroke=200&pLayer=front&edge=2&bannerSize=short", span: "" }} />
      </div>
      <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
        <div>
          <ShowcaseMemberCard card={{ name: "Frogert", bio: "", c1: "#0b1913", c2: "#0b1913", avatar: "frogert.png", banner: "frogert-banner.jpg", style: "card=b4b&colour=solid&c1=0b1913&cover=card&fade=none&pScale=106&pRotate=30&pFade=bottom&pSeed=25362&pInk=4a87dc&pStroke=150&pLayer=front&bannerSize=short", span: "" }} />
        </div>
          <div className="min-h-0 flex-1 [&_.gmc-frame]:h-full! [&_.gmc]:h-full!">
            <MemberCard {...owlCard(demoUser(13).name)} status="online" appearance={appearance} profile={{ ...demoProfile(13), cardStyle: demoStyle(13) }}>{CARD_ACTIONS}</MemberCard>
          </div>
      </div>
      <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
          <div className="min-h-0 flex-1 [&_.gmc-frame]:h-full! [&_.gmc]:h-full!">
            <MemberCard {...owlCard(demoUser(14).name)} status="online" appearance={appearance} profile={{ ...demoProfile(14), cardStyle: demoStyle(14) }}>{CARD_ACTIONS}</MemberCard>
          </div>
          <div className="min-h-0 flex-1 [&_.gmc-frame]:h-full! [&_.gmc]:h-full!">
            <MemberCard {...owlCard(demoUser(15).name)} status="online" appearance={appearance} profile={{ ...demoProfile(15), cardStyle: demoStyle(15) }}>{CARD_ACTIONS}</MemberCard>
          </div>
      </div>
    </div>
  );
}

function VideoDemo({ src, poster, autoLoad, recover }: { src: string; poster?: string; autoLoad?: boolean; recover?: boolean }) {
  const [volume, setVolume] = useState(80);
  const [current, setCurrent] = useState(src);
  return (
    <div className="w-full max-w-md">
      <VideoPlayer
        src={current}
        poster={poster}
        fileName="sample-clip.mp4"
        autoLoad={autoLoad}
        volume={volume}
        onVolumeChange={setVolume}
        onError={recover ? () => setCurrent("/video-demo.mp4") : undefined}
      />
    </div>
  );
}

const WEBHOOK_WIDE = "w-full max-w-md";
const webhook = (title: string, card: WebhookCardData, code: string, markdown = true): ComponentExample => ({
  title,
  code,
  preview: (
    <div className={WEBHOOK_WIDE}>
      <WebhookCard card={card} renderMarkdown={markdown ? docsMarkdown : undefined} />
    </div>
  )
});
const toastExample = (severity: ToastSeverity): ComponentExample => ({
  title: severity[0].toUpperCase() + severity.slice(1),
  code: `const toast = useToastManager();

toast.add({ title: "Heads up", data: { severity: "${severity}" } });`,
  preview: <ToastExample only={severity} />
});
const drawerExample = (side: DrawerSide): ComponentExample => ({
  title: side[0].toUpperCase() + side.slice(1),
  code: `<Drawer.Root side="${side}">...</Drawer.Root>`,
  preview: <DrawerExample only={side} />
});

const interactiveExamples: Record<string, ComponentExample[]> = {
  "emoji-picker": [
    { title: "Standard emoji", code: "<EmojiPicker groups={standardEmojiGroups()} onSelect={pick} />", preview: <EmojiPicker groups={standardEmojiGroups()} onSelect={() => undefined} autoFocus={false} /> },
    { title: "With server emoji", note: "Your own group goes ahead of the standard ones.", code: "<EmojiPicker groups={[serverGroup, ...standardEmojiGroups()]} onSelect={pick} />", preview: <EmojiPicker groups={emojiPickerGroups} onSelect={() => undefined} autoFocus={false} /> }
  ],
  "video-player": [
    { title: "Click to load", code: `<VideoPlayer src="/clip.mp4" poster="/poster.jpg" fileName="clip.mp4" />`, preview: <VideoDemo src="/video-demo.mp4" poster="/video-demo-poster.jpg" /> },
    { title: "Auto load", code: `<VideoPlayer src="/clip.mp4" fileName="clip.mp4" autoLoad />`, preview: <VideoDemo src="/video-demo.mp4" autoLoad /> },
    { title: "Recovers from an error", note: "The first play fails, and onError hands back a working file.", code: `<VideoPlayer src={src} fileName="clip.mp4" onError={() => setSrc(freshUrl)} />`, preview: <VideoDemo src="/missing-video.mp4" recover /> },
    { title: "Can't be played", code: `<VideoPlayer src="/missing.mp4" fileName="missing.mp4" autoLoad />`, preview: <VideoDemo src="/missing-video.mp4" autoLoad /> }
  ],
  "webhook-card": [
    webhook("Every part", sampleCard, "<WebhookCard card={card} renderMarkdown={render} />"),
    webhook("CI result", ciCard, "<WebhookCard card={ciCard} renderMarkdown={render} />"),
    webhook("A push", pushCard, "<WebhookCard card={pushCard} renderMarkdown={render} />"),
    webhook("A release", releaseCard, "<WebhookCard card={releaseCard} renderMarkdown={render} />"),
    webhook("Title and description", { title: "Backup completed", description: "Nightly snapshot finished without errors." }, `<WebhookCard card={{ title: "Backup completed", description: "Nightly snapshot finished." }} />`, false),
    webhook("A picture that failed", { title: "Weekly traffic", imageUrl: "/webhook-cards/missing.jpg" }, `<WebhookCard card={{ title: "Weekly traffic", imageUrl: "/missing.jpg" }} />`, false)
  ],
  toast: (["neutral", "info", "success", "warning", "danger"] as ToastSeverity[]).map(toastExample),
  "context-menu": [
    { title: "Everything", note: "Groups, a submenu with radio items, and separators. Right-click to open.", code: `<ContextMenu.Root>
  <ContextMenu.Trigger>Right-click here</ContextMenu.Trigger>
  <ContextMenu.Portal>
    <ContextMenu.Positioner>
      <ContextMenu.Popup>
        <ContextMenu.Item>Reply</ContextMenu.Item>
      </ContextMenu.Popup>
    </ContextMenu.Positioner>
  </ContextMenu.Portal>
</ContextMenu.Root>`, preview: <ContextMenuExample /> }
  ],
  drawer: (["right", "left", "top", "bottom"] as DrawerSide[]).map(drawerExample),
  thumb: [
    { title: "Default", note: "Look at the right edge of this page.", code: `<Thumb tabClassName="md:hidden">
  <a href="/features">Features</a>
</Thumb>`, preview: <span className="text-sm text-gryt-muted">The tab is on the right edge of the page.</span> }
  ]
};

function MemberCardOwls({ pattern = "none" }: { pattern?: string }) {
  const { appearance } = useSiteTheme();
  return (
    <div className={CARD_GRID}>
      {[0, 1, 2].map((slot) => (
        <MemberCard
          key={slot}
          {...owlCard(demoUser(slot).name)}
          status="online"
          appearance={appearance}
          profile={{ ...demoProfile(slot), cardStyle: { ...BUILTIN_CARD_STYLES[0].style, pattern } }}
        >
          {CARD_ACTIONS}
        </MemberCard>
      ))}
    </div>
  );
}

function MemberCardPatterns({ group }: { group: string }) {
  const { appearance } = useSiteTheme();
  const patterns = CARD_PATTERNS.filter((p) => p.group === group && p.id !== "icon" && p.id !== "emoji" && p.id !== "none").slice(0, 3);
  return (
    <div className={CARD_GRID}>
      {patterns.map((pattern) => (
        <MemberCard
          key={pattern.id}
          {...owlCard(pattern.name)}
          status="online"
          appearance={appearance}
          profile={{
            ...PLAIN_PROFILE,
            cardStyle: { ...BUILTIN_CARD_STYLES[0].style, fill: "gradient", c1: "#2d2760", c2: "#5b2a86", angle: 135, pattern: pattern.id }
          }}
        >
          {CARD_ACTIONS}
        </MemberCard>
      ))}
    </div>
  );
}

const STATUS_SLOTS: Record<string, number> = { online: 8, offline: 9, in_voice: 10, playing: 11 };

function MemberCardStatus({ status }: { status: string }) {
  const { appearance } = useSiteTheme();
  const playing = status === "playing";
  return (
    <div className={CARD_GRID}>
      <MemberCard
        {...owlCard(demoUser(STATUS_SLOTS[status] ?? 8).name)}
        status={playing ? "online" : status}
        channelName={status === "in_voice" ? "Lounge" : undefined}
        game={playing ? { type: "playing", name: "Counter-Strike 2", startedAt: Date.now() - 1_500_000 } : undefined}
        appearance={appearance}
        profile={{ ...demoProfile(STATUS_SLOTS[status] ?? 8), cardStyle: demoStyle(STATUS_SLOTS[status] ?? 8) }}
      >
        {CARD_ACTIONS}
      </MemberCard>
    </div>
  );
}

function WebhookCardExample() {
  return (
    <div className="grid w-full gap-6 md:grid-cols-2">
      <div className="grid content-start gap-6">
        <ExampleBlock title="Every part">
          <WebhookCard card={sampleCard} renderMarkdown={docsMarkdown} />
        </ExampleBlock>
        <ExampleBlock title="In a message row">
          <MessageRow>
            <WebhookCard card={ciCard} renderMarkdown={docsMarkdown} />
          </MessageRow>
        </ExampleBlock>
        <ExampleBlock title="Title and description">
          <WebhookCard
            card={{
              title: "Backup completed",
              description:
                "Nightly snapshot of the media bucket finished without errors. 18.4 GB, 212 new files."
            }}
          />
        </ExampleBlock>
      </div>
      <div className="grid content-start gap-6">
        <ExampleBlock title="A push">
          <WebhookCard card={pushCard} renderMarkdown={docsMarkdown} />
        </ExampleBlock>
        <ExampleBlock title="A release">
          <WebhookCard card={releaseCard} renderMarkdown={docsMarkdown} />
        </ExampleBlock>
        <ExampleBlock title="Lots of fields">
          <WebhookCard
            card={{
              author: { name: "Uptime check" },
              title: "2 of 8 checks failing",
              url: "https://example.com/status",
              color: "#e5484d",
              fields: [
                ...statusFields,
                {
                  name: "Last healthy",
                  value: "07:31 UTC, 11 minutes before the first failure"
                }
              ],
              footer: { text: "Checked every 60 s" },
              timestamp: "2026-09-15T07:42:00Z"
            }}
          />
        </ExampleBlock>
        <ExampleBlock title="A picture that failed">
          <WebhookCard
            card={{
              title: "Weekly traffic",
              imageUrl: "/webhook-cards/missing.jpg"
            }}
          />
        </ExampleBlock>
      </div>
    </div>
  );
}

function ExampleBlock({
  title,
  children
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="grid content-start gap-2">
      <p className="m-0 text-xs font-semibold uppercase tracking-wider text-gryt-muted">
        {title}
      </p>
      {children}
    </div>
  );
}

function ContextMenuExample() {
  const [notifications, setNotifications] = useState("mentions");

  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger
        render={
          <Surface
            className="grid h-28 w-full max-w-sm place-items-center text-sm text-gryt-muted select-none"
            elevated
          />
        }
      >
        Right-click anywhere in here
      </ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Positioner>
          <ContextMenu.Popup>
            <ContextMenu.Group>
              <ContextMenu.GroupLabel>#general</ContextMenu.GroupLabel>
              <ContextMenu.Item>Reply</ContextMenu.Item>
              <ContextMenu.Item>Copy text</ContextMenu.Item>
              <ContextMenu.Item>Pin to channel</ContextMenu.Item>
            </ContextMenu.Group>
            <ContextMenu.Separator />
            <ContextMenu.SubmenuRoot>
              <ContextMenu.SubmenuTrigger>
                Notifications
              </ContextMenu.SubmenuTrigger>
              <ContextMenu.Portal>
                <ContextMenu.Positioner>
                  <ContextMenu.Popup>
                    <ContextMenu.RadioGroup
                      value={notifications}
                      onValueChange={(value) => setNotifications(String(value))}
                    >
                      <ContextMenu.RadioItem value="all">
                        Everything
                      </ContextMenu.RadioItem>
                      <ContextMenu.RadioItem value="mentions">
                        Only mentions
                      </ContextMenu.RadioItem>
                      <ContextMenu.RadioItem value="none">
                        Nothing
                      </ContextMenu.RadioItem>
                    </ContextMenu.RadioGroup>
                  </ContextMenu.Popup>
                </ContextMenu.Positioner>
              </ContextMenu.Portal>
            </ContextMenu.SubmenuRoot>
            <ContextMenu.Separator />
            <ContextMenu.Item>Delete</ContextMenu.Item>
          </ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
}

function MeterExample() {
  const [level, setLevel] = useState(42);

  useEffect(() => {
    const id = setInterval(() => {
      setLevel((current) => {
        const next = current + (Math.random() * 34 - 17);
        return Math.max(4, Math.min(96, Math.round(next)));
      });
    }, 420);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="grid w-full max-w-sm gap-4">
      <Meter value={level} label="Microphone" showValue />
      <Meter value={88} label="Server capacity" tone="warning" showValue />
      <Meter value={97} label="Disk" tone="danger" showValue />
    </div>
  );
}

function ToastExample({ only }: { only?: ToastSeverity }) {
  return (
    <Toast.Provider>
      <ToastTrigger only={only} />
      <Toast.Portal>
        <Toast.Viewport>
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

/* Severity rides along in the toast's `data`, which is Base UI's escape hatch
   for anything the manager does not model itself. The alternative is a second
   store keyed by toast id, kept in sync by hand. */
const TOAST_SEVERITIES: Array<{
  severity: ToastSeverity;
  label: string;
  title: string;
  description: string;
}> = [
  {
    severity: "neutral",
    label: "Neutral",
    title: "Invite copied",
    description: "The link expires in 24 hours."
  },
  {
    severity: "info",
    label: "Info",
    title: "New voice region",
    description: "eu-north is now closer to you than eu-west."
  },
  {
    severity: "success",
    label: "Success",
    title: "Server created",
    description: "You are the owner of gryt.chat/design."
  },
  {
    severity: "warning",
    label: "Warning",
    title: "Input is peaking",
    description: "Lower the microphone gain by a few decibels."
  },
  {
    severity: "danger",
    label: "Danger",
    title: "Connection lost",
    description: "Reconnecting to the voice server."
  }
];

function ToastTrigger({ only }: { only?: ToastSeverity }) {
  const toast = useToastManager();

  return (
    <div className="flex flex-wrap gap-2">
      {TOAST_SEVERITIES.filter((entry) => !only || entry.severity === only).map((entry) => (
        <Button
          key={entry.severity}
          size="small"
          tone={entry.severity === "neutral" ? "primary" : "neutral"}
          onClick={() =>
            toast.add({
              title: entry.title,
              description: entry.description,
              data: { severity: entry.severity }
            })
          }
        >
          {entry.label}
        </Button>
      ))}
    </div>
  );
}

function ToastList() {
  const { toasts } = useToastManager();

  return toasts.map((toast) => (
    <Toast.Root
      key={toast.id}
      toast={toast}
      severity={
        (toast.data as { severity?: ToastSeverity } | undefined)?.severity
      }
    >
      <Toast.Title />
      <Toast.Description />
      <Toast.Close />
    </Toast.Root>
  ));
}

/** Base UI's four sides and three alignments, in the order the docs show them. */
const SIDES = ["top", "right", "bottom", "left"] as const;
const DRAWER_SIDES: DrawerSide[] = ["left", "right", "top", "bottom"];
const ALIGNMENTS = ["start", "center", "end"] as const;

function DrawerExample({ only }: { only?: DrawerSide }) {
  // One open state and one side, rather than four independent drawers: only
  // one can be open at a time anyway, and four Roots means four backdrops
  // stacked on top of each other the moment two are open at once.
  const [side, setSide] = useState<DrawerSide | null>(null);

  return (
    <>
      <ExampleSection title="Side">
        {DRAWER_SIDES.filter((entry) => !only || entry === only).map((entry) => (
          <Button
            key={entry}
            size="small"
            tone={entry === "right" ? "primary" : "neutral"}
            onClick={() => setSide(entry)}
          >
            {entry}
          </Button>
        ))}
      </ExampleSection>

      <Drawer.Root
        open={side !== null}
        onOpenChange={(open) => setSide(open ? side : null)}
        side={side ?? "right"}
      >
        <Drawer.Portal>
          <Drawer.Backdrop />
          <Drawer.Viewport>
            <Drawer.Popup>
              <Drawer.Grabber />
              <Drawer.Title className="text-lg font-semibold text-gryt-text">
                side=&quot;{side ?? "right"}&quot;
              </Drawer.Title>
              <Drawer.Description className="text-sm text-gryt-muted">
                Drag it back towards its own edge to dismiss. Narrow the window
                below 768px and left and right become bottom sheets.
              </Drawer.Description>
              <Drawer.Close render={<Button tone="neutral" />}>
                Close
              </Drawer.Close>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    </>
  );
}

function PopoverMember() {
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button tone="neutral" />}>
        Open member card
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner>
          <Popover.Popup>
            <div className="flex items-center gap-3">
              <Avatar fallback="S" />
              <div>
                <Popover.Title>Sivert</Popover.Title>
                <p className="m-0 text-xs text-gryt-muted">In voice</p>
              </div>
            </div>
            <Popover.Description>
              Joined the channel at 20:14. Speaking through a Shure SM7B.
            </Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

function PreviewCardMember() {
  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger className="cursor-default text-gryt-accent-11 underline-offset-4 hover:underline">
        @sivert
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner>
          <PreviewCard.Popup>
            <div className="flex items-center gap-3">
              <Avatar fallback="S" />
              <div>
                <p className="m-0 text-sm font-semibold text-gryt-text">
                  Sivert
                </p>
                <p className="m-0 text-xs text-gryt-muted">In voice</p>
              </div>
            </div>
            <p className="mt-3 mb-0 text-sm leading-6 text-gryt-muted">
              Maintains Gryt. Joined the channel at 20:14.
            </p>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}

function ExampleSection({
  title,
  children
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <p className="text-xs font-semibold uppercase tracking-wider text-gryt-muted">
        {title}
      </p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

function ControlGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {children}
    </div>
  );
}

function ControlExample({
  label,
  children
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="flex min-h-14 items-center justify-between gap-3 rounded-lg border border-gryt-border bg-gryt-surface px-3 py-2 text-sm text-gryt-muted">
      <span>{label}</span>
      {children}
    </label>
  );
}

function RadioOption({
  tone,
  label,
  value
}: {
  tone: Tone;
  label: string;
  value: string;
}) {
  return (
    <label className="flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-lg border border-gryt-border bg-gryt-surface px-3 py-2 text-sm text-gryt-muted transition-colors hover:border-gryt-accent-light hover:text-gryt-text">
      <span>{label}</span>
      <Radio tone={tone} value={value} />
    </label>
  );
}

function SliderExample({
  label,
  value,
  tone,
  ariaLabel
}: {
  label: string;
  value: number;
  tone: Tone;
  ariaLabel: string;
}) {
  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-gryt-text">{label}</span>
        <span className="text-gryt-muted">{value}%</span>
      </div>
      <Slider defaultValue={value} tone={tone} aria-label={ariaLabel} />
    </div>
  );
}

function AnimatedProgressPreview() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setValue((current) => (current >= 100 ? 0 : current + 10));
    }, 500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="grid w-full gap-3">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-gryt-text">Upload progress</span>
        <span className="text-gryt-muted">{value}%</span>
      </div>
      {/* A progressbar with no name is a bar nothing can announce. Base UI
          leaves naming to the caller, so the caller names it. */}
      <Progress aria-label="Upload progress" value={value} />
      <Progress aria-label="Working" />
    </div>
  );
}
