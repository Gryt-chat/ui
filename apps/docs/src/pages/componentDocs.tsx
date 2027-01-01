import {
  Accordion,
  Alert,
  AlertDialog,
  Autocomplete,
  Avatar,
  Badge,
  BarChart,
  BUILTIN_CARD_STYLES,
  Button,
  Card,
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
  ChannelItem,
  ConversationItem,
  Dialog,
  Divider,
  Drawer,
  EmojiPicker,
  IconButton,
  Menu,
  MemberCard,
  MemberItem,
  MessageBubble,
  ListGroup,
  ListRow,
  Meter,
  PairedBarChart,
  DotPlot,
  DumbbellChart,
  Histogram,
  LineChart,
  PieChart,
  SlopeChart,
  Sparkline,
  StackedBarChart,
  StatTile,
  Timeline,
  Steps,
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
import { avatarSeed, owlAvatarDataUri } from "@gryt/owl";
import { Bell, CaretRight, DotsThree, Globe, LinkSimple, PaperPlaneTilt, Warning } from "@phosphor-icons/react";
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
      <CodeBlock code={doc.code} language="tsx" title={`${doc.name}.tsx`} />

      {doc.examples?.map((example) => (
        <section key={example.title} className="mt-(--space-lg)">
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
      return <MemberCardExample people={["Kari", "Jonas", "Mina"]} />;
    case "member-card-compact":
      return <MemberCardExample people={["Emil", "Mina", "Kari", "Sofie"]} compact />;
    case "member-card-video":
      return <MemberCardExample people={["Mina", "Kari"]} media="video" />;
    case "member-card-picture":
      return <MemberCardExample people={["Sofie", "Jonas"]} media="picture" />;
    case "member-card-avatar":
      return <MemberCardExample people={["Jonas", "Emil"]} media="avatar" />;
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
      return <Composer placeholder="Message #general" onAdd={() => {}} onEmoji={() => {}} />;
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
    case "member-item":
      return (
        <Surface className="grid w-full max-w-[260px] gap-0 p-2">
          <MemberItem name="Wren" nameColor="var(--gryt-accent-11)" avatar={<Avatar size="small" seed={avatarSeed("Wren")} alt="" />} status="In Voice" statusColor="var(--gryt-accent-9)" />
          <MemberItem name="Pepper" avatar={<Avatar size="small" seed={avatarSeed("Pepper")} alt="" />} activity="Playing co-op" />
          <MemberItem name="Basil" offline avatar={<Avatar size="small" seed={avatarSeed("Basil")} alt="" />} />
        </Surface>
      );
    case "channel-item":
      return (
        <Surface className="grid w-full max-w-[240px] gap-0.5 p-2">
          <ChannelItem kind="text" name="general" selected />
          <ChannelItem kind="text" name="clips" unread />
          <ChannelItem kind="forum" name="suggestions" />
          <ChannelItem kind="voice" name="Game night" inCall />
          <ChannelItem kind="voice" name="Staff" locked />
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
    case "list-group":
      return (
        <ListGroup className="w-full max-w-md">
          <ListRow icon={<Globe weight="fill" />} title="Server address" description="lancrew.gryt.host" trailing={<Button tone="neutral" size="small">Rename</Button>} />
          <ListRow href="#" icon={<LinkSimple weight="fill" />} title="Custom domain" trailing={<CaretRight className="text-gryt-muted" />} />
          <ListRow icon={<Warning weight="fill" />} iconTone="danger" title="Cancel subscription" />
        </ListGroup>
      );
    case "bar-chart":
      return (
        <div className="w-full max-w-2xl">
        <BarChart
          figure={1}
          title="Round trip to the voice server"
          caption="Median of a hundred pings, whisker to the p95."
          unit="ms"
          sort="ascending"
          rows={[
            { label: "Frankfurt", value: 31, whisker: 44 },
            { label: "Stockholm", value: 18, whisker: 25 },
            { label: "Your server", value: 6, whisker: 9, highlight: true }
          ]}
        />
        </div>
      );
    case "bar-chart-paired":
      return (
        <div className="w-full max-w-2xl">
        <PairedBarChart
          title="Memory use"
          unit="MB"
          labels={["Before", "After"]}
          rows={[
            { label: "Idle", before: 240, after: 60 },
            { label: "In a call", before: 310, after: 85 }
          ]}
        />
        </div>
      );
    case "bar-chart-horizontal":
      return (
        <div className="w-full max-w-2xl">
        <BarChart
          orientation="horizontal"
          title="Messages per channel"
          sort="descending"
          rows={[
            { label: "#general", value: 1530 },
            { label: "#voice-chat-text", value: 940 },
            { label: "#off-topic", value: 820 },
            { label: "#announcements", value: 210 }
          ]}
        />
        </div>
      );
    case "bar-chart-placeholder":
      return (
        <div className="w-full max-w-2xl">
        <BarChart
          placeholder
          title="CPU in a call"
          unit="%"
          rows={[
            { label: "Before", value: 9 },
            { label: "After", value: 3, highlight: true }
          ]}
        />
        </div>
      );
    case "pie-chart":
      return (
        <div className="w-full max-w-2xl">
        <PieChart
          title="What's in the installer"
          unit="MB"
          center={{ value: "72 MB", label: "total" }}
          slices={[
            { label: "App", value: 38 },
            { label: "Voice engine", value: 21 },
            { label: "Fonts and icons", value: 9 },
            { label: "Translations", value: 4 }
          ]}
        />
        </div>
      );
    case "stat-tile":
      return (
        <div className="w-full max-w-xs">
          <StatTile
            label="Memory when idle"
            value={56}
            unit="MB"
            before={448}
            better="lower"
          />
        </div>
      );
    case "stat-tile-trend":
      return (
        <div className="w-full max-w-xs">
          <StatTile
            label="Voice latency"
            value={18}
            unit="ms"
            before={31}
            better="lower"
            trend={[31, 29, 30, 26, 24, 21, 19, 18]}
          />
        </div>
      );
    case "stat-tile-placeholder":
      return (
        <div className="w-full max-w-xs">
          <StatTile
            placeholder
            label="Update install time"
            value={0.8}
            unit="s"
            before={14}
            better="lower"
          />
        </div>
      );
    case "sparkline":
      return (
        <div className="flex">
          <Sparkline
            label="Memory over a week"
            unit="MB"
            values={[61, 58, 60, 57, 59, 56, 56]}
          />
        </div>
      );
    case "sparkline-area":
      return (
        <div className="flex">
          <Sparkline
            area
            label="Messages per day"
            values={[820, 940, 1210, 1080, 1530, 990, 1300]}
          />
        </div>
      );
    case "line-chart":
      return (
        <div className="w-full max-w-2xl">
          <LineChart
            figure={2}
            title="Memory during a call"
            caption="One call, sampled every five minutes."
            unit="MB"
            formatX={(x) => `${x} min`}
            series={[
              {
                label: "Old app",
                points: [0, 5, 10, 15, 20, 25, 30].map((x, i) => ({
                  x,
                  y: [448, 470, 495, 512, 530, 548, 561][i]
                }))
              },
              {
                label: "New app",
                highlight: true,
                points: [0, 5, 10, 15, 20, 25, 30].map((x, i) => ({
                  x,
                  y: [56, 58, 59, 60, 61, 61, 62][i]
                }))
              }
            ]}
          />
        </div>
      );
    case "line-chart-dates":
      return (
        <div className="w-full max-w-2xl">
          <LineChart
            area
            title="Messages per day"
            band={{
              from: new Date("2027-01-03"),
              to: new Date("2027-01-05"),
              label: "Launch"
            }}
            series={[
              {
                label: "Messages",
                points: [820, 940, 1210, 1380, 1530, 1290, 1300].map((y, i) => ({
                  x: new Date(Date.UTC(2027, 0, 1 + i)),
                  y
                }))
              }
            ]}
          />
        </div>
      );
    case "line-chart-series":
      return (
        <div className="w-full max-w-2xl">
          <LineChart
            placeholder
            title="Latency by stream"
            unit="ms"
            formatX={(x) => `Week ${x}`}
            series={[
              { label: "Voice", points: [1, 2, 3, 4].map((x, i) => ({ x, y: [38, 35, 33, 31][i] })) },
              { label: "Video", points: [1, 2, 3, 4].map((x, i) => ({ x, y: [24, 22, 20, 18][i] })) },
              { label: "Screen share", points: [1, 2, 3, 4].map((x, i) => ({ x, y: [52, 49, 47, 44][i] })) }
            ]}
          />
        </div>
      );
    case "stacked-bar-chart":
      return (
        <div className="w-full max-w-2xl">
          <StackedBarChart
            figure={3}
            title="Messages by type"
            caption="One server, four weeks."
            series={["Text", "Images", "Voice notes"]}
            rows={[
              { label: "Week 1", values: [1240, 310, 80] },
              { label: "Week 2", values: [1380, 290, 95] },
              { label: "Week 3", values: [1510, 360, 120] },
              { label: "Week 4", values: [1460, 420, 150] }
            ]}
          />
        </div>
      );
    case "stacked-bar-chart-percent":
      return (
        <div className="w-full max-w-2xl">
          <StackedBarChart
            placeholder
            percent
            orientation="horizontal"
            title="Where a call's bandwidth goes"
            unit="kbps"
            series={["Audio", "Video", "Control"]}
            rows={[
              { label: "Voice call", values: [64, 0, 6] },
              { label: "Video call", values: [64, 1800, 20] },
              { label: "Screen share", values: [64, 4200, 30] }
            ]}
          />
        </div>
      );
    case "slope-chart":
      return (
        <div className="w-full max-w-2xl">
          <SlopeChart
            placeholder
            title="Memory, old app and new"
            unit="MB"
            labels={["Old app", "New app"]}
            rows={[
              { label: "Idle", before: 448, after: 56, highlight: true },
              { label: "In a call", before: 610, after: 95 },
              { label: "Sharing", before: 890, after: 180 }
            ]}
          />
        </div>
      );
    case "slope-chart-all":
      return (
        <div className="w-full max-w-2xl">
          <SlopeChart
            placeholder
            title="Members online"
            labels={["Monday", "Friday"]}
            rows={[
              { label: "General", before: 42, after: 61 },
              { label: "Gaming", before: 18, after: 57 },
              { label: "Music", before: 25, after: 22 },
              { label: "Dev", before: 11, after: 9 }
            ]}
          />
        </div>
      );
    case "dumbbell-chart":
      return (
        <div className="w-full max-w-2xl">
          <DumbbellChart
            placeholder
            title="Voice latency"
            unit="ms"
            labels={["Old app", "New app"]}
            rows={[
              { label: "Voice", before: 38, after: 14 },
              { label: "Video", before: 52, after: 23 },
              { label: "Screen share", before: 71, after: 41 },
              { label: "Shared browser", before: 128, after: 96 }
            ]}
          />
        </div>
      );
    case "dumbbell-chart-horizontal":
      return (
        <div className="w-full max-w-2xl">
          <DumbbellChart
            placeholder
            orientation="horizontal"
            title="Update download size"
            unit="MB"
            labels={["Old app", "New app"]}
            rows={[
              { label: "Full install", before: 92, after: 18 },
              { label: "Patch release", before: 92, after: 3 }
            ]}
          />
        </div>
      );
    case "dot-plot":
      return (
        <div className="w-full max-w-2xl">
          <DotPlot
            placeholder
            title="Voice latency, every call"
            unit="ms"
            rows={[
              {
                label: "Old app",
                samples: Array.from({ length: 40 }, (_, i) => 30 + ((i * 37) % 23))
              },
              {
                label: "New app",
                highlight: true,
                samples: Array.from({ length: 40 }, (_, i) => 12 + ((i * 29) % 9))
              }
            ]}
          />
        </div>
      );
    case "dot-plot-horizontal":
      return (
        <div className="w-full max-w-2xl">
          <DotPlot
            placeholder
            orientation="horizontal"
            sort="ascending"
            title="Time to join a call"
            unit="s"
            rows={[
              { label: "Desktop", samples: [0.4, 0.5, 0.5, 0.6, 0.6, 0.7, 0.9, 1.2] },
              { label: "Phone", samples: [0.6, 0.8, 0.9, 0.9, 1.1, 1.3, 1.6, 2.1] },
              { label: "Browser", samples: [0.5, 0.6, 0.7, 0.8, 0.8, 1, 1.1, 1.4] }
            ]}
          />
        </div>
      );
    case "histogram":
      return (
        <div className="w-full max-w-2xl">
          <Histogram
            placeholder
            title="Voice latency, every packet"
            unit="ms"
            values={Array.from({ length: 400 }, (_, i) => 10 + ((i * 37) % 17) + ((i * 11) % 7))}
            marks={[
              { value: 18, label: "median" },
              { value: 29, label: "p95" }
            ]}
          />
        </div>
      );
    case "histogram-highlight":
      return (
        <div className="w-full max-w-2xl">
          <Histogram
            placeholder
            title="Install time"
            unit="s"
            bins={8}
            highlight={[0, 1]}
            values={[0.4, 0.6, 0.7, 0.8, 0.8, 0.9, 0.9, 1.1, 1.2, 1.4, 1.5, 1.9, 2.3, 3.1]}
          />
        </div>
      );
    case "timeline":
      return (
        <div className="w-full max-w-2xl">
          <Timeline
            placeholder
            title="Joining a voice channel"
            unit="ms"
            rows={[
              { label: "Sign in to server", start: 0, end: 60 },
              { label: "Open voice transport", start: 60, end: 95 },
              { label: "First audio sent", start: 95, end: 110, highlight: true },
              { label: "First audio heard", start: 110, end: 135 }
            ]}
          />
        </div>
      );
    case "steps":
      return (
        <div className="grid gap-4">
          <Steps current={1} total={4} />
          <Steps current={3} total={4} />
        </div>
      );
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
  Kari: { status: "online", pronouns: "she/her", bio: "Mostly here for the voice channels.", c1: "#2d4b7c", c2: "#141f38", banner: "/video-demo.mp4", avatar: "" },
  Jonas: { status: "offline", pronouns: "he/him", bio: "Back on Monday.", c1: "#2c3a55", c2: "#141c2c", banner: "/webhook-cards/sample-image.jpg", avatar: "/video-demo.mp4" },
  Mina: { status: "in_voice", pronouns: "they/them", bio: "Up late fixing the server again.", c1: "#2d4b7c", c2: "#191a3f", banner: "/video-demo.mp4", avatar: "" },
  Emil: { status: "online", pronouns: null, bio: "Ask me about keyboards.", c1: "#324978", c2: "#121a2e", banner: "/video-demo.mp4", avatar: "/video-demo.mp4" },
  Sofie: { status: "online", pronouns: "she/her", bio: null, c1: "#2c3a55", c2: "#1a2233", banner: "/webhook-cards/sample-image.jpg", avatar: "" }
};

function MemberCardExample({ people, compact, media }: { people: string[]; compact?: boolean; media?: DemoMedia }) {
  const { appearance } = useSiteTheme();
  return (
    <div className={compact ? "grid w-full max-w-[320px] gap-3" : "grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] items-start gap-4"}>
      {people.map((name) => {
        const person = MEMBER_CARD_PEOPLE[name];
        const isVideo = person.banner.endsWith(".mp4");
        const showBanner = media === undefined ? true : media !== "avatar";
        const videoAvatar = person.avatar.endsWith(".mp4");
        return (
          <MemberCard
            key={name}
            name={name}
            status={person.status}
            channelName={person.status === "in_voice" ? "Lounge" : undefined}
            owlHex={person.c1}
            avatarSrc={person.avatar || owlAvatarDataUri(avatarSeed(name) ?? name)}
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
            {compact && <a className="shrink-0 text-xs underline" href="#compact">Full card</a>}
          </MemberCard>
        );
      })}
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

function ToastExample() {
  return (
    <Toast.Provider>
      <ToastTrigger />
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

function ToastTrigger() {
  const toast = useToastManager();

  return (
    <div className="flex flex-wrap gap-2">
      {TOAST_SEVERITIES.map((entry) => (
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

function DrawerExample() {
  // One open state and one side, rather than four independent drawers: only
  // one can be open at a time anyway, and four Roots means four backdrops
  // stacked on top of each other the moment two are open at once.
  const [side, setSide] = useState<DrawerSide | null>(null);

  return (
    <>
      <ExampleSection title="Side">
        {DRAWER_SIDES.map((entry) => (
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
