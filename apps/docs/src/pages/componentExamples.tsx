import {
  Accordion,
  Alert,
  AlertDialog,
  Autocomplete,
  Avatar,
  Badge,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Checkbox,
  CheckboxGroup,
  Chip,
  Collapsible,
  Combobox,
  Composer,
  ConversationItem,
  Dialog,
  Divider,
  Fieldset,
  Form,
  IconButton,
  Menu,
  Menubar,
  MessageBubble,
  Meter,
  NavigationMenu,
  NumberField,
  OtpField,
  Popover,
  PreviewCard,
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
  Toggle,
  ToggleGroup,
  Toolbar,
  Tooltip
} from "@gryt/ui";
import { avatarSeed } from "@gryt/owl";
import { Bell, DotsThree, PaperPlaneTilt } from "@phosphor-icons/react";
import type { ReactNode } from "react";

import { NestedDialogs } from "../examples/NestedDialogs";

export interface ComponentExample {
  title: string;
  note?: string;
  code: string;
  preview: ReactNode;
}

/** One small section per state or type. The code strings are what the previews render. */
export const componentExamples: Record<string, ComponentExample[]> = {
  "button": [
    {
      title: "Primary",
      code: "<Button>Primary</Button>",
      preview: (
        <Button>Primary</Button>
      )
    },
    {
      title: "Secondary",
      code: "<Button tone=\"secondary\">Secondary</Button>",
      preview: (
        <Button tone="secondary">Secondary</Button>
      )
    },
    {
      title: "Neutral",
      code: "<Button tone=\"neutral\">Neutral</Button>",
      preview: (
        <Button tone="neutral">Neutral</Button>
      )
    },
    {
      title: "Danger",
      code: "<Button tone=\"danger\">Danger</Button>",
      preview: (
        <Button tone="danger">Danger</Button>
      )
    },
    {
      title: "Ghost",
      code: "<Button tone=\"ghost\">Ghost</Button>",
      preview: (
        <Button tone="ghost">Ghost</Button>
      )
    },
    {
      title: "Extra small",
      code: "<Button size=\"xsmall\">Extra small</Button>",
      preview: (
        <Button size="xsmall">Extra small</Button>
      )
    },
    {
      title: "Small",
      code: "<Button size=\"small\">Small</Button>",
      preview: (
        <Button size="small">Small</Button>
      )
    },
    {
      title: "Medium",
      code: "<Button size=\"medium\">Medium</Button>",
      preview: (
        <Button size="medium">Medium</Button>
      )
    },
    {
      title: "Large",
      code: "<Button size=\"large\">Large</Button>",
      preview: (
        <Button size="large">Large</Button>
      )
    },
    {
      title: "Start icon",
      code: "<Button startIcon={<PaperPlaneTilt size={16} />}>Send</Button>",
      preview: (
        <Button startIcon={<PaperPlaneTilt size={16} />}>Send</Button>
      )
    },
    {
      title: "End icon",
      code: "<Button endIcon={<PaperPlaneTilt size={16} />}>Send</Button>",
      preview: (
        <Button endIcon={<PaperPlaneTilt size={16} />}>Send</Button>
      )
    },
    {
      title: "Disabled",
      code: "<Button disabled>Disabled</Button>",
      preview: (
        <Button disabled>Disabled</Button>
      )
    },
  ],
  "icon-button": [
    {
      title: "Primary",
      code: "<IconButton tone=\"primary\" aria-label=\"Notifications\">\n  <Bell size={18} />\n</IconButton>",
      preview: (
        <IconButton tone="primary" aria-label="Notifications">
          <Bell size={18} />
        </IconButton>
      )
    },
    {
      title: "Secondary",
      code: "<IconButton tone=\"secondary\" aria-label=\"Notifications\">\n  <Bell size={18} />\n</IconButton>",
      preview: (
        <IconButton tone="secondary" aria-label="Notifications">
          <Bell size={18} />
        </IconButton>
      )
    },
    {
      title: "Neutral",
      code: "<IconButton tone=\"neutral\" aria-label=\"Notifications\">\n  <Bell size={18} />\n</IconButton>",
      preview: (
        <IconButton tone="neutral" aria-label="Notifications">
          <Bell size={18} />
        </IconButton>
      )
    },
    {
      title: "Danger",
      code: "<IconButton tone=\"danger\" aria-label=\"Notifications\">\n  <Bell size={18} />\n</IconButton>",
      preview: (
        <IconButton tone="danger" aria-label="Notifications">
          <Bell size={18} />
        </IconButton>
      )
    },
    {
      title: "Ghost",
      code: "<IconButton tone=\"ghost\" aria-label=\"Notifications\">\n  <Bell size={18} />\n</IconButton>",
      preview: (
        <IconButton tone="ghost" aria-label="Notifications">
          <Bell size={18} />
        </IconButton>
      )
    },
    {
      title: "Extra small",
      code: "<IconButton size=\"xsmall\" aria-label=\"Notifications\">\n  <Bell size={14} />\n</IconButton>",
      preview: (
        <IconButton size="xsmall" aria-label="Notifications">
          <Bell size={14} />
        </IconButton>
      )
    },
    {
      title: "Small",
      code: "<IconButton size=\"small\" aria-label=\"Notifications\">\n  <Bell size={16} />\n</IconButton>",
      preview: (
        <IconButton size="small" aria-label="Notifications">
          <Bell size={16} />
        </IconButton>
      )
    },
    {
      title: "Medium",
      code: "<IconButton size=\"medium\" aria-label=\"Notifications\">\n  <Bell size={18} />\n</IconButton>",
      preview: (
        <IconButton size="medium" aria-label="Notifications">
          <Bell size={18} />
        </IconButton>
      )
    },
    {
      title: "Large",
      code: "<IconButton size=\"large\" aria-label=\"Notifications\">\n  <Bell size={22} />\n</IconButton>",
      preview: (
        <IconButton size="large" aria-label="Notifications">
          <Bell size={22} />
        </IconButton>
      )
    },
    {
      title: "Disabled",
      code: "<IconButton disabled aria-label=\"Notifications\">\n  <Bell size={18} />\n</IconButton>",
      preview: (
        <IconButton disabled aria-label="Notifications">
          <Bell size={18} />
        </IconButton>
      )
    },
  ],
  "text-field": [
    {
      title: "Default",
      code: "<TextField label=\"Workspace\" defaultValue=\"Gryt Chat\" />",
      preview: (
        <TextField label="Workspace" defaultValue="Gryt Chat" />
      )
    },
    {
      title: "Small",
      code: "<TextField label=\"Server slug\" size=\"small\" defaultValue=\"design-sync\" />",
      preview: (
        <TextField label="Server slug" size="small" defaultValue="design-sync" />
      )
    },
    {
      title: "Placeholder",
      code: "<TextField label=\"Topic\" placeholder=\"What is this for?\" />",
      preview: (
        <TextField label="Topic" placeholder="What is this for?" />
      )
    },
    {
      title: "Helper text",
      code: "<TextField label=\"Invite link\" helperText=\"Anyone with the link can join.\" />",
      preview: (
        <TextField label="Invite link" helperText="Anyone with the link can join." />
      )
    },
    {
      title: "Error",
      code: "<TextField label=\"Server name\" error helperText=\"That name is taken.\" defaultValue=\"Gryt\" />",
      preview: (
        <TextField label="Server name" error helperText="That name is taken." defaultValue="Gryt" />
      )
    },
    {
      title: "Disabled",
      code: "<TextField label=\"Region\" disabled defaultValue=\"eu-north\" />",
      preview: (
        <TextField label="Region" disabled defaultValue="eu-north" />
      )
    },
    {
      title: "Multiline",
      code: "<TextField label=\"Notes\" multiline minRows={3} />",
      preview: (
        <TextField label="Notes" multiline minRows={3} />
      )
    },
  ],
  "select": [
    {
      title: "Default",
      code: "<Select\n  label=\"Input device\"\n  defaultValue=\"studio\"\n  options={[\n    { label: \"Studio mic\", value: \"studio\" },\n    { label: \"Headset\", value: \"headset\" }\n  ]}\n/>",
      preview: (
        <Select
          label="Input device"
          defaultValue="studio"
          options={[
            { label: "Studio mic", value: "studio" },
            { label: "Headset", value: "headset" }
          ]}
        />
      )
    },
    {
      title: "Small",
      code: "<Select\n  label=\"Input device\"\n  size=\"small\"\n  defaultValue=\"studio\"\n  options={[\n    { label: \"Studio mic\", value: \"studio\" },\n    { label: \"Headset\", value: \"headset\" }\n  ]}\n/>",
      preview: (
        <Select
          label="Input device"
          size="small"
          defaultValue="studio"
          options={[
            { label: "Studio mic", value: "studio" },
            { label: "Headset", value: "headset" }
          ]}
        />
      )
    },
    {
      title: "Placeholder",
      code: "<Select\n  label=\"Input device\"\n  placeholder=\"Pick one\"\n  options={[\n    { label: \"Studio mic\", value: \"studio\" },\n    { label: \"Headset\", value: \"headset\" }\n  ]}\n/>",
      preview: (
        <Select
          label="Input device"
          placeholder="Pick one"
          options={[
            { label: "Studio mic", value: "studio" },
            { label: "Headset", value: "headset" }
          ]}
        />
      )
    },
    {
      title: "Disabled option",
      code: "<Select\n  label=\"Output device\"\n  defaultValue=\"speakers\"\n  options={[\n    { label: \"Speakers\", value: \"speakers\" },\n    { label: \"Unavailable display\", value: \"display\", disabled: true }\n  ]}\n/>",
      preview: (
        <Select
          label="Output device"
          defaultValue="speakers"
          options={[
            { label: "Speakers", value: "speakers" },
            { label: "Unavailable display", value: "display", disabled: true }
          ]}
        />
      )
    },
    {
      title: "Groups",
      code: "<Select\n  label=\"Channel\"\n  defaultValue=\"general\"\n  options={[\n    { label: \"Text\", options: [{ label: \"# general\", value: \"general\" }] },\n    { label: \"Voice\", options: [{ label: \"Lounge\", value: \"lounge\" }] }\n  ]}\n/>",
      preview: (
        <Select
          label="Channel"
          defaultValue="general"
          options={[
            { label: "Text", options: [{ label: "# general", value: "general" }] },
            { label: "Voice", options: [{ label: "Lounge", value: "lounge" }] }
          ]}
        />
      )
    },
    {
      title: "Disabled",
      code: "<Select\n  label=\"Input device\"\n  disabled\n  defaultValue=\"studio\"\n  options={[\n    { label: \"Studio mic\", value: \"studio\" },\n    { label: \"Headset\", value: \"headset\" }\n  ]}\n/>",
      preview: (
        <Select
          label="Input device"
          disabled
          defaultValue="studio"
          options={[
            { label: "Studio mic", value: "studio" },
            { label: "Headset", value: "headset" }
          ]}
        />
      )
    },
  ],
  "checkbox": [
    {
      title: "Unchecked",
      code: "<Checkbox aria-label=\"Unchecked\" />",
      preview: (
        <Checkbox aria-label="Unchecked" />
      )
    },
    {
      title: "Primary",
      code: "<Checkbox defaultChecked tone=\"primary\" aria-label=\"Primary\" />",
      preview: (
        <Checkbox defaultChecked tone="primary" aria-label="Primary" />
      )
    },
    {
      title: "Secondary",
      code: "<Checkbox defaultChecked tone=\"secondary\" aria-label=\"Secondary\" />",
      preview: (
        <Checkbox defaultChecked tone="secondary" aria-label="Secondary" />
      )
    },
    {
      title: "Success",
      code: "<Checkbox defaultChecked tone=\"success\" aria-label=\"Success\" />",
      preview: (
        <Checkbox defaultChecked tone="success" aria-label="Success" />
      )
    },
    {
      title: "Warning",
      code: "<Checkbox defaultChecked tone=\"warning\" aria-label=\"Warning\" />",
      preview: (
        <Checkbox defaultChecked tone="warning" aria-label="Warning" />
      )
    },
    {
      title: "Danger",
      code: "<Checkbox defaultChecked tone=\"danger\" aria-label=\"Danger\" />",
      preview: (
        <Checkbox defaultChecked tone="danger" aria-label="Danger" />
      )
    },
    {
      title: "Disabled",
      code: "<Checkbox disabled defaultChecked aria-label=\"Disabled\" />",
      preview: (
        <Checkbox disabled defaultChecked aria-label="Disabled" />
      )
    },
    {
      title: "With a label",
      code: "<label className=\"flex items-center gap-2 text-sm text-gryt-text\">\n  <Checkbox defaultChecked />\n  Notify me\n</label>",
      preview: (
        <label className="flex items-center gap-2 text-sm text-gryt-text">
          <Checkbox defaultChecked />
          Notify me
        </label>
      )
    },
  ],
  "switch": [
    {
      title: "Unchecked",
      code: "<Switch aria-label=\"Unchecked\" />",
      preview: (
        <Switch aria-label="Unchecked" />
      )
    },
    {
      title: "Primary",
      code: "<Switch defaultChecked tone=\"primary\" aria-label=\"Primary\" />",
      preview: (
        <Switch defaultChecked tone="primary" aria-label="Primary" />
      )
    },
    {
      title: "Secondary",
      code: "<Switch defaultChecked tone=\"secondary\" aria-label=\"Secondary\" />",
      preview: (
        <Switch defaultChecked tone="secondary" aria-label="Secondary" />
      )
    },
    {
      title: "Success",
      code: "<Switch defaultChecked tone=\"success\" aria-label=\"Success\" />",
      preview: (
        <Switch defaultChecked tone="success" aria-label="Success" />
      )
    },
    {
      title: "Warning",
      code: "<Switch defaultChecked tone=\"warning\" aria-label=\"Warning\" />",
      preview: (
        <Switch defaultChecked tone="warning" aria-label="Warning" />
      )
    },
    {
      title: "Danger",
      code: "<Switch defaultChecked tone=\"danger\" aria-label=\"Danger\" />",
      preview: (
        <Switch defaultChecked tone="danger" aria-label="Danger" />
      )
    },
    {
      title: "Disabled",
      code: "<Switch disabled defaultChecked aria-label=\"Disabled\" />",
      preview: (
        <Switch disabled defaultChecked aria-label="Disabled" />
      )
    },
  ],
  "radio": [
    {
      title: "Primary",
      code: "<RadioGroup defaultValue=\"on\">\n  <label className=\"flex items-center gap-2 text-sm text-gryt-text\">\n    <Radio tone=\"primary\" value=\"on\" />\n    Voice activity\n  </label>\n  <label className=\"flex items-center gap-2 text-sm text-gryt-text\">\n    <Radio tone=\"primary\" value=\"off\" />\n    Push to talk\n  </label>\n</RadioGroup>",
      preview: (
        <RadioGroup defaultValue="on">
          <label className="flex items-center gap-2 text-sm text-gryt-text">
            <Radio tone="primary" value="on" />
            Voice activity
          </label>
          <label className="flex items-center gap-2 text-sm text-gryt-text">
            <Radio tone="primary" value="off" />
            Push to talk
          </label>
        </RadioGroup>
      )
    },
    {
      title: "Secondary",
      code: "<RadioGroup defaultValue=\"on\">\n  <label className=\"flex items-center gap-2 text-sm text-gryt-text\">\n    <Radio tone=\"secondary\" value=\"on\" />\n    Voice activity\n  </label>\n  <label className=\"flex items-center gap-2 text-sm text-gryt-text\">\n    <Radio tone=\"secondary\" value=\"off\" />\n    Push to talk\n  </label>\n</RadioGroup>",
      preview: (
        <RadioGroup defaultValue="on">
          <label className="flex items-center gap-2 text-sm text-gryt-text">
            <Radio tone="secondary" value="on" />
            Voice activity
          </label>
          <label className="flex items-center gap-2 text-sm text-gryt-text">
            <Radio tone="secondary" value="off" />
            Push to talk
          </label>
        </RadioGroup>
      )
    },
    {
      title: "Danger",
      code: "<RadioGroup defaultValue=\"on\">\n  <label className=\"flex items-center gap-2 text-sm text-gryt-text\">\n    <Radio tone=\"danger\" value=\"on\" />\n    Voice activity\n  </label>\n  <label className=\"flex items-center gap-2 text-sm text-gryt-text\">\n    <Radio tone=\"danger\" value=\"off\" />\n    Push to talk\n  </label>\n</RadioGroup>",
      preview: (
        <RadioGroup defaultValue="on">
          <label className="flex items-center gap-2 text-sm text-gryt-text">
            <Radio tone="danger" value="on" />
            Voice activity
          </label>
          <label className="flex items-center gap-2 text-sm text-gryt-text">
            <Radio tone="danger" value="off" />
            Push to talk
          </label>
        </RadioGroup>
      )
    },
    {
      title: "Disabled",
      code: "<RadioGroup defaultValue=\"on\" disabled>\n  <label className=\"flex items-center gap-2 text-sm text-gryt-muted\">\n    <Radio value=\"on\" />\n    Voice activity\n  </label>\n</RadioGroup>",
      preview: (
        <RadioGroup defaultValue="on" disabled>
          <label className="flex items-center gap-2 text-sm text-gryt-muted">
            <Radio value="on" />
            Voice activity
          </label>
        </RadioGroup>
      )
    },
  ],
  "slider": [
    {
      title: "Primary",
      code: "<Slider className=\"w-full max-w-sm\" tone=\"primary\" defaultValue={64} aria-label=\"Primary\" />",
      preview: (
        <Slider className="w-full max-w-sm" tone="primary" defaultValue={64} aria-label="Primary" />
      )
    },
    {
      title: "Secondary",
      code: "<Slider className=\"w-full max-w-sm\" tone=\"secondary\" defaultValue={42} aria-label=\"Secondary\" />",
      preview: (
        <Slider className="w-full max-w-sm" tone="secondary" defaultValue={42} aria-label="Secondary" />
      )
    },
    {
      title: "Success",
      code: "<Slider className=\"w-full max-w-sm\" tone=\"success\" defaultValue={50} aria-label=\"Success\" />",
      preview: (
        <Slider className="w-full max-w-sm" tone="success" defaultValue={50} aria-label="Success" />
      )
    },
    {
      title: "Warning",
      code: "<Slider className=\"w-full max-w-sm\" tone=\"warning\" defaultValue={72} aria-label=\"Warning\" />",
      preview: (
        <Slider className="w-full max-w-sm" tone="warning" defaultValue={72} aria-label="Warning" />
      )
    },
    {
      title: "Danger",
      code: "<Slider className=\"w-full max-w-sm\" tone=\"danger\" defaultValue={88} aria-label=\"Danger\" />",
      preview: (
        <Slider className="w-full max-w-sm" tone="danger" defaultValue={88} aria-label="Danger" />
      )
    },
    {
      title: "Disabled",
      code: "<Slider className=\"w-full max-w-sm\" disabled defaultValue={30} aria-label=\"Disabled\" />",
      preview: (
        <Slider className="w-full max-w-sm" disabled defaultValue={30} aria-label="Disabled" />
      )
    },
  ],
  "avatar": [
    {
      title: "Initials",
      code: "<Avatar>G</Avatar>",
      preview: (
        <Avatar>G</Avatar>
      )
    },
    {
      title: "Picture",
      note: "The fallback shows while the picture loads, or if it never arrives.",
      code: "<Avatar src=\"/gryt-logo.svg\" alt=\"Gryt\" fallback=\"G\" />",
      preview: (
        <Avatar src="/gryt-logo.svg" alt="Gryt" fallback="G" />
      )
    },
    {
      title: "Generated",
      note: "The same seed draws the same owl on every client.",
      code: "<Avatar seed={avatarSeed(\"nora\")} alt=\"nora\" />",
      preview: (
        <Avatar seed={avatarSeed("nora")} alt="nora" />
      )
    },
    {
      title: "Small",
      code: "<Avatar size=\"small\" src=\"/gryt-logo.svg\" alt=\"Gryt\" fallback=\"G\" />",
      preview: (
        <Avatar size="small" src="/gryt-logo.svg" alt="Gryt" fallback="G" />
      )
    },
    {
      title: "Medium",
      code: "<Avatar size=\"medium\" src=\"/gryt-logo.svg\" alt=\"Gryt\" fallback=\"G\" />",
      preview: (
        <Avatar size="medium" src="/gryt-logo.svg" alt="Gryt" fallback="G" />
      )
    },
    {
      title: "Large",
      code: "<Avatar size=\"large\" src=\"/gryt-logo.svg\" alt=\"Gryt\" fallback=\"G\" />",
      preview: (
        <Avatar size="large" src="/gryt-logo.svg" alt="Gryt" fallback="G" />
      )
    },
  ],
  "badge": [
    {
      title: "Count",
      code: "<Badge badgeContent={3}>\n  <Avatar src=\"/gryt-logo.svg\" alt=\"Gryt\" fallback=\"G\" />\n</Badge>",
      preview: (
        <Badge badgeContent={3}>
          <Avatar src="/gryt-logo.svg" alt="Gryt" fallback="G" />
        </Badge>
      )
    },
    {
      title: "Over the maximum",
      note: "Over max it reads 99+.",
      code: "<Badge badgeContent={240}>\n  <Avatar src=\"/gryt-logo.svg\" alt=\"Gryt\" fallback=\"G\" />\n</Badge>",
      preview: (
        <Badge badgeContent={240}>
          <Avatar src="/gryt-logo.svg" alt="Gryt" fallback="G" />
        </Badge>
      )
    },
    {
      title: "Unread",
      code: "<Badge badgeContent={4} tone=\"unread\">\n  <Avatar src=\"/gryt-logo.svg\" alt=\"Gryt\" fallback=\"G\" />\n</Badge>",
      preview: (
        <Badge badgeContent={4} tone="unread">
          <Avatar src="/gryt-logo.svg" alt="Gryt" fallback="G" />
        </Badge>
      )
    },
    {
      title: "Dot",
      code: "<Badge badgeContent=\"\">\n  <Avatar src=\"/gryt-logo.svg\" alt=\"Gryt\" fallback=\"G\" />\n</Badge>",
      preview: (
        <Badge badgeContent="">
          <Avatar src="/gryt-logo.svg" alt="Gryt" fallback="G" />
        </Badge>
      )
    },
    {
      title: "Top right",
      code: "<Badge badgeContent={7} placement=\"top-right\">\n  <Avatar src=\"/gryt-logo.svg\" alt=\"Gryt\" fallback=\"G\" />\n</Badge>",
      preview: (
        <Badge badgeContent={7} placement="top-right">
          <Avatar src="/gryt-logo.svg" alt="Gryt" fallback="G" />
        </Badge>
      )
    },
    {
      title: "Top left",
      code: "<Badge badgeContent={7} placement=\"top-left\">\n  <Avatar src=\"/gryt-logo.svg\" alt=\"Gryt\" fallback=\"G\" />\n</Badge>",
      preview: (
        <Badge badgeContent={7} placement="top-left">
          <Avatar src="/gryt-logo.svg" alt="Gryt" fallback="G" />
        </Badge>
      )
    },
    {
      title: "Bottom right",
      code: "<Badge badgeContent={7} placement=\"bottom-right\">\n  <Avatar src=\"/gryt-logo.svg\" alt=\"Gryt\" fallback=\"G\" />\n</Badge>",
      preview: (
        <Badge badgeContent={7} placement="bottom-right">
          <Avatar src="/gryt-logo.svg" alt="Gryt" fallback="G" />
        </Badge>
      )
    },
    {
      title: "Bottom left",
      code: "<Badge badgeContent={7} placement=\"bottom-left\">\n  <Avatar src=\"/gryt-logo.svg\" alt=\"Gryt\" fallback=\"G\" />\n</Badge>",
      preview: (
        <Badge badgeContent={7} placement="bottom-left">
          <Avatar src="/gryt-logo.svg" alt="Gryt" fallback="G" />
        </Badge>
      )
    },
    {
      title: "On its own",
      note: "With no children the pill sits in normal flow, at the end of a channel row.",
      code: "<Badge badgeContent={12} tone=\"neutral\" />",
      preview: (
        <Badge badgeContent={12} tone="neutral" />
      )
    },
  ],
  "chip": [
    {
      title: "Neutral",
      code: "<Chip label=\"Neutral\" tone=\"neutral\" />",
      preview: (
        <Chip label="Neutral" tone="neutral" />
      )
    },
    {
      title: "Primary",
      code: "<Chip label=\"Primary\" tone=\"primary\" />",
      preview: (
        <Chip label="Primary" tone="primary" />
      )
    },
    {
      title: "Secondary",
      code: "<Chip label=\"Secondary\" tone=\"secondary\" />",
      preview: (
        <Chip label="Secondary" tone="secondary" />
      )
    },
    {
      title: "Success",
      code: "<Chip label=\"Success\" tone=\"success\" />",
      preview: (
        <Chip label="Success" tone="success" />
      )
    },
    {
      title: "Warning",
      code: "<Chip label=\"Warning\" tone=\"warning\" />",
      preview: (
        <Chip label="Warning" tone="warning" />
      )
    },
    {
      title: "Danger",
      code: "<Chip label=\"Danger\" tone=\"danger\" />",
      preview: (
        <Chip label="Danger" tone="danger" />
      )
    },
    {
      title: "With an icon",
      code: "<Chip label=\"Notifications\" icon={<Bell size={14} />} />",
      preview: (
        <Chip label="Notifications" icon={<Bell size={14} />} />
      )
    },
    {
      title: "Removable",
      code: "<Chip label=\"general\" onDelete={() => undefined} />",
      preview: (
        <Chip label="general" onDelete={() => undefined} />
      )
    },
  ],
  "tooltip": [
    {
      title: "Top",
      code: "<Tooltip title=\"Top\" side=\"top\">\n  <IconButton aria-label=\"Top\">\n    <Bell size={18} />\n  </IconButton>\n</Tooltip>",
      preview: (
        <Tooltip title="Top" side="top">
          <IconButton aria-label="Top">
            <Bell size={18} />
          </IconButton>
        </Tooltip>
      )
    },
    {
      title: "Right",
      code: "<Tooltip title=\"Right\" side=\"right\">\n  <IconButton aria-label=\"Right\">\n    <Bell size={18} />\n  </IconButton>\n</Tooltip>",
      preview: (
        <Tooltip title="Right" side="right">
          <IconButton aria-label="Right">
            <Bell size={18} />
          </IconButton>
        </Tooltip>
      )
    },
    {
      title: "Bottom",
      code: "<Tooltip title=\"Bottom\" side=\"bottom\">\n  <IconButton aria-label=\"Bottom\">\n    <Bell size={18} />\n  </IconButton>\n</Tooltip>",
      preview: (
        <Tooltip title="Bottom" side="bottom">
          <IconButton aria-label="Bottom">
            <Bell size={18} />
          </IconButton>
        </Tooltip>
      )
    },
    {
      title: "Left",
      code: "<Tooltip title=\"Left\" side=\"left\">\n  <IconButton aria-label=\"Left\">\n    <Bell size={18} />\n  </IconButton>\n</Tooltip>",
      preview: (
        <Tooltip title="Left" side="left">
          <IconButton aria-label="Left">
            <Bell size={18} />
          </IconButton>
        </Tooltip>
      )
    },
  ],
  "divider": [
    {
      title: "Horizontal",
      code: "<div className=\"w-full\">\n  <p className=\"text-sm text-gryt-muted\">Before</p>\n  <Divider className=\"my-4\" />\n  <p className=\"text-sm text-gryt-muted\">After</p>\n</div>",
      preview: (
        <div className="w-full">
          <p className="text-sm text-gryt-muted">Before</p>
          <Divider className="my-4" />
          <p className="text-sm text-gryt-muted">After</p>
        </div>
      )
    },
    {
      title: "Vertical",
      code: "<div className=\"flex h-8 items-center gap-4 text-sm text-gryt-muted\">\n  Before\n  <Divider orientation=\"vertical\" />\n  After\n</div>",
      preview: (
        <div className="flex h-8 items-center gap-4 text-sm text-gryt-muted">
          Before
          <Divider orientation="vertical" />
          After
        </div>
      )
    },
  ],
  "alert": [
    {
      title: "Success",
      code: "<Alert severity=\"success\">Connected to Gryt.</Alert>",
      preview: (
        <Alert severity="success">Connected to Gryt.</Alert>
      )
    },
    {
      title: "Info",
      code: "<Alert severity=\"info\">New voice region available.</Alert>",
      preview: (
        <Alert severity="info">New voice region available.</Alert>
      )
    },
    {
      title: "Warning",
      code: "<Alert severity=\"warning\">Input level is peaking.</Alert>",
      preview: (
        <Alert severity="warning">Input level is peaking.</Alert>
      )
    },
    {
      title: "Error",
      code: "<Alert severity=\"error\">Connection failed.</Alert>",
      preview: (
        <Alert severity="error">Connection failed.</Alert>
      )
    },
  ],
  "progress": [
    {
      title: "Value",
      code: "<Progress className=\"w-full max-w-sm\" value={60} />",
      preview: (
        <Progress className="w-full max-w-sm" value={60} />
      )
    },
    {
      title: "Empty",
      code: "<Progress className=\"w-full max-w-sm\" value={0} />",
      preview: (
        <Progress className="w-full max-w-sm" value={0} />
      )
    },
    {
      title: "Full",
      code: "<Progress className=\"w-full max-w-sm\" value={100} />",
      preview: (
        <Progress className="w-full max-w-sm" value={100} />
      )
    },
    {
      title: "Unknown",
      note: "null means nobody knows how long it will take.",
      code: "<Progress className=\"w-full max-w-sm\" value={null} />",
      preview: (
        <Progress className="w-full max-w-sm" value={null} />
      )
    },
  ],
  "meter": [
    {
      title: "Primary",
      code: "<Meter className=\"w-full max-w-sm\" tone=\"primary\" label=\"Input level\" value={50} />",
      preview: (
        <Meter className="w-full max-w-sm" tone="primary" label="Input level" value={50} />
      )
    },
    {
      title: "Success",
      code: "<Meter className=\"w-full max-w-sm\" tone=\"success\" label=\"Input level\" value={35} />",
      preview: (
        <Meter className="w-full max-w-sm" tone="success" label="Input level" value={35} />
      )
    },
    {
      title: "Warning",
      code: "<Meter className=\"w-full max-w-sm\" tone=\"warning\" label=\"Input level\" value={72} />",
      preview: (
        <Meter className="w-full max-w-sm" tone="warning" label="Input level" value={72} />
      )
    },
    {
      title: "Danger",
      code: "<Meter className=\"w-full max-w-sm\" tone=\"danger\" label=\"Input level\" value={92} />",
      preview: (
        <Meter className="w-full max-w-sm" tone="danger" label="Input level" value={92} />
      )
    },
    {
      title: "With its value",
      code: "<Meter className=\"w-full max-w-sm\" label=\"Disk\" value={64} showValue />",
      preview: (
        <Meter className="w-full max-w-sm" label="Disk" value={64} showValue />
      )
    },
  ],
  "spinner": [
    {
      title: "16 px",
      code: "<Spinner size={16} />",
      preview: (
        <Spinner size={16} />
      )
    },
    {
      title: "28 px",
      code: "<Spinner size={28} />",
      preview: (
        <Spinner size={28} />
      )
    },
    {
      title: "40 px",
      code: "<Spinner size={40} />",
      preview: (
        <Spinner size={40} />
      )
    },
  ],
  "skeleton": [
    {
      title: "Text",
      code: "<Skeleton variant=\"text\" width={160} />",
      preview: (
        <Skeleton variant="text" width={160} />
      )
    },
    {
      title: "Rounded",
      code: "<Skeleton variant=\"rounded\" width={160} height={42} />",
      preview: (
        <Skeleton variant="rounded" width={160} height={42} />
      )
    },
    {
      title: "Circular",
      code: "<Skeleton variant=\"circular\" width={42} height={42} />",
      preview: (
        <Skeleton variant="circular" width={42} height={42} />
      )
    },
    {
      title: "Rectangular",
      code: "<Skeleton variant=\"rectangular\" width={160} height={42} />",
      preview: (
        <Skeleton variant="rectangular" width={160} height={42} />
      )
    },
  ],
  "menu": [
    {
      title: "Default",
      code: "<Menu.Root>\n  <Menu.Trigger render={<IconButton aria-label=\"Open menu\" />}>\n    <DotsThree size={18} />\n  </Menu.Trigger>\n  <Menu.Portal>\n    <Menu.Positioner align=\"start\">\n      <Menu.Popup>\n        <Menu.Item>Edit server</Menu.Item>\n        <Menu.Item>Invite people</Menu.Item>\n      </Menu.Popup>\n    </Menu.Positioner>\n  </Menu.Portal>\n</Menu.Root>",
      preview: (
        <Menu.Root>
          <Menu.Trigger render={<IconButton aria-label="Open menu" />}>
            <DotsThree size={18} />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner align="start">
              <Menu.Popup>
                <Menu.Item>Edit server</Menu.Item>
                <Menu.Item>Invite people</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      )
    },
    {
      title: "Separator and disabled item",
      code: "<Menu.Root>\n  <Menu.Trigger render={<Button tone=\"neutral\" />}>Server</Menu.Trigger>\n  <Menu.Portal>\n    <Menu.Positioner align=\"start\">\n      <Menu.Popup>\n        <Menu.Item>Edit server</Menu.Item>\n        <Menu.Item disabled>Transfer</Menu.Item>\n        <Menu.Separator />\n        <Menu.Item>Leave</Menu.Item>\n      </Menu.Popup>\n    </Menu.Positioner>\n  </Menu.Portal>\n</Menu.Root>",
      preview: (
        <Menu.Root>
          <Menu.Trigger render={<Button tone="neutral" />}>Server</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner align="start">
              <Menu.Popup>
                <Menu.Item>Edit server</Menu.Item>
                <Menu.Item disabled>Transfer</Menu.Item>
                <Menu.Separator />
                <Menu.Item>Leave</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      )
    },
  ],
  "tabs": [
    {
      title: "Horizontal",
      code: "<Tabs defaultValue=\"chat\">\n  <Tabs.List aria-label=\"Views\">\n    <Tabs.Tab value=\"chat\">Chat</Tabs.Tab>\n    <Tabs.Tab value=\"voice\">Voice</Tabs.Tab>\n    <Tabs.Tab value=\"files\">Files</Tabs.Tab>\n    <Tabs.Indicator />\n  </Tabs.List>\n</Tabs>",
      preview: (
        <Tabs defaultValue="chat">
          <Tabs.List aria-label="Views">
            <Tabs.Tab value="chat">Chat</Tabs.Tab>
            <Tabs.Tab value="voice">Voice</Tabs.Tab>
            <Tabs.Tab value="files">Files</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs>
      )
    },
    {
      title: "With panels",
      code: "<Tabs defaultValue=\"chat\">\n  <Tabs.List aria-label=\"Views\">\n    <Tabs.Tab value=\"chat\">Chat</Tabs.Tab>\n    <Tabs.Tab value=\"voice\">Voice</Tabs.Tab>\n    <Tabs.Tab value=\"files\">Files</Tabs.Tab>\n    <Tabs.Indicator />\n  </Tabs.List>\n  <Tabs.Panel value=\"chat\">Messages and pins.</Tabs.Panel>\n  <Tabs.Panel value=\"voice\">Input and output.</Tabs.Panel>\n  <Tabs.Panel value=\"files\">Uploads.</Tabs.Panel>\n</Tabs>",
      preview: (
        <Tabs defaultValue="chat">
          <Tabs.List aria-label="Views">
            <Tabs.Tab value="chat">Chat</Tabs.Tab>
            <Tabs.Tab value="voice">Voice</Tabs.Tab>
            <Tabs.Tab value="files">Files</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
          <Tabs.Panel value="chat">Messages and pins.</Tabs.Panel>
          <Tabs.Panel value="voice">Input and output.</Tabs.Panel>
          <Tabs.Panel value="files">Uploads.</Tabs.Panel>
        </Tabs>
      )
    },
    {
      title: "Vertical",
      code: "<Tabs className=\"w-full max-w-md\" orientation=\"vertical\" defaultValue=\"chat\">\n  <Tabs.List aria-label=\"Views\" className=\"w-40\">\n    <Tabs.Tab value=\"chat\">Chat</Tabs.Tab>\n    <Tabs.Tab value=\"voice\">Voice</Tabs.Tab>\n    <Tabs.Tab value=\"files\">Files</Tabs.Tab>\n    <Tabs.Indicator />\n  </Tabs.List>\n  <Tabs.Panel value=\"chat\">Messages and pins.</Tabs.Panel>\n  <Tabs.Panel value=\"voice\">Input and output.</Tabs.Panel>\n  <Tabs.Panel value=\"files\">Uploads.</Tabs.Panel>\n</Tabs>",
      preview: (
        <Tabs className="w-full max-w-md" orientation="vertical" defaultValue="chat">
          <Tabs.List aria-label="Views" className="w-40">
            <Tabs.Tab value="chat">Chat</Tabs.Tab>
            <Tabs.Tab value="voice">Voice</Tabs.Tab>
            <Tabs.Tab value="files">Files</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
          <Tabs.Panel value="chat">Messages and pins.</Tabs.Panel>
          <Tabs.Panel value="voice">Input and output.</Tabs.Panel>
          <Tabs.Panel value="files">Uploads.</Tabs.Panel>
        </Tabs>
      )
    },
  ],
  "accordion": [
    {
      title: "Closed",
      code: "<Accordion className=\"w-full\">\n  <Accordion.Item value=\"voice\">\n    <Accordion.Trigger>Voice settings</Accordion.Trigger>\n    <Accordion.Panel>Input, output and suppression.</Accordion.Panel>\n  </Accordion.Item>\n  <Accordion.Item value=\"video\">\n    <Accordion.Trigger>Video settings</Accordion.Trigger>\n    <Accordion.Panel>Camera and resolution.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>",
      preview: (
        <Accordion className="w-full">
          <Accordion.Item value="voice">
            <Accordion.Trigger>Voice settings</Accordion.Trigger>
            <Accordion.Panel>Input, output and suppression.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="video">
            <Accordion.Trigger>Video settings</Accordion.Trigger>
            <Accordion.Panel>Camera and resolution.</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      )
    },
    {
      title: "One open",
      code: "<Accordion className=\"w-full\" defaultValue={[\"voice\"]}>\n  <Accordion.Item value=\"voice\">\n    <Accordion.Trigger>Voice settings</Accordion.Trigger>\n    <Accordion.Panel>Input, output and suppression.</Accordion.Panel>\n  </Accordion.Item>\n  <Accordion.Item value=\"video\">\n    <Accordion.Trigger>Video settings</Accordion.Trigger>\n    <Accordion.Panel>Camera and resolution.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>",
      preview: (
        <Accordion className="w-full" defaultValue={["voice"]}>
          <Accordion.Item value="voice">
            <Accordion.Trigger>Voice settings</Accordion.Trigger>
            <Accordion.Panel>Input, output and suppression.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="video">
            <Accordion.Trigger>Video settings</Accordion.Trigger>
            <Accordion.Panel>Camera and resolution.</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      )
    },
    {
      title: "Several open",
      code: "<Accordion className=\"w-full\" multiple defaultValue={[\"voice\", \"video\"]}>\n  <Accordion.Item value=\"voice\">\n    <Accordion.Trigger>Voice settings</Accordion.Trigger>\n    <Accordion.Panel>Input, output and suppression.</Accordion.Panel>\n  </Accordion.Item>\n  <Accordion.Item value=\"video\">\n    <Accordion.Trigger>Video settings</Accordion.Trigger>\n    <Accordion.Panel>Camera and resolution.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>",
      preview: (
        <Accordion className="w-full" multiple defaultValue={["voice", "video"]}>
          <Accordion.Item value="voice">
            <Accordion.Trigger>Voice settings</Accordion.Trigger>
            <Accordion.Panel>Input, output and suppression.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="video">
            <Accordion.Trigger>Video settings</Accordion.Trigger>
            <Accordion.Panel>Camera and resolution.</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      )
    },
  ],
  "surface": [
    {
      title: "Flat",
      code: "<Surface className=\"p-4\">Panel content on a surface.</Surface>",
      preview: (
        <Surface className="p-4">Panel content on a surface.</Surface>
      )
    },
    {
      title: "Elevated",
      code: "<Surface elevated className=\"p-4\">Panel content, raised.</Surface>",
      preview: (
        <Surface elevated className="p-4">Panel content, raised.</Surface>
      )
    },
  ],
  "card": [
    {
      title: "Header and content",
      code: "<Card>\n  <CardHeader title=\"Server status\" subheader=\"Gryt voice region\" />\n  <CardContent>Latency stable.</CardContent>\n</Card>",
      preview: (
        <Card>
          <CardHeader title="Server status" subheader="Gryt voice region" />
          <CardContent>Latency stable.</CardContent>
        </Card>
      )
    },
    {
      title: "Content only",
      code: "<Card>\n  <CardContent>Latency stable.</CardContent>\n</Card>",
      preview: (
        <Card>
          <CardContent>Latency stable.</CardContent>
        </Card>
      )
    },
    {
      title: "With actions",
      code: "<Card>\n  <CardHeader title=\"Server status\" />\n  <CardContent>Latency stable.</CardContent>\n  <CardActions>\n    <Button size=\"small\">Open</Button>\n    <Button tone=\"neutral\" size=\"small\">Details</Button>\n  </CardActions>\n</Card>",
      preview: (
        <Card>
          <CardHeader title="Server status" />
          <CardContent>Latency stable.</CardContent>
          <CardActions>
            <Button size="small">Open</Button>
            <Button tone="neutral" size="small">Details</Button>
          </CardActions>
        </Card>
      )
    },
  ],
  "dialog": [
    {
      title: "Default",
      code: "<Dialog.Root>\n  <Dialog.Trigger render={<Button />}>Open dialog</Dialog.Trigger>\n  <Dialog.Portal>\n    <Dialog.Backdrop />\n    <Dialog.Popup>\n      <Dialog.Title>Join Gryt server?</Dialog.Title>\n      <Dialog.Description>You can leave at any time.</Dialog.Description>\n      <Dialog.Footer>\n        <Dialog.Close render={<Button tone=\"neutral\" />}>Cancel</Dialog.Close>\n        <Dialog.Close render={<Button />}>Join</Dialog.Close>\n      </Dialog.Footer>\n    </Dialog.Popup>\n  </Dialog.Portal>\n</Dialog.Root>",
      preview: (
        <Dialog.Root>
          <Dialog.Trigger render={<Button />}>Open dialog</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop />
            <Dialog.Popup>
              <Dialog.Title>Join Gryt server?</Dialog.Title>
              <Dialog.Description>You can leave at any time.</Dialog.Description>
              <Dialog.Footer>
                <Dialog.Close render={<Button tone="neutral" />}>Cancel</Dialog.Close>
                <Dialog.Close render={<Button />}>Join</Dialog.Close>
              </Dialog.Footer>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      )
    },
    {
      title: "A dialog inside a dialog",
      note: "Base UI drops a nested dialog's backdrop, and click-outside goes with it. forceRender gives it back.",
      code: "<NestedDialogs />",
      preview: (
        <NestedDialogs />
      )
    },
  ],
  "message-bubble": [
    {
      title: "Assistant",
      code: "<MessageBubble from=\"assistant\">Rounded bubble on a surface.</MessageBubble>",
      preview: (
        <MessageBubble from="assistant">Rounded bubble on a surface.</MessageBubble>
      )
    },
    {
      title: "User",
      code: "<MessageBubble from=\"user\">Use the theme colours.</MessageBubble>",
      preview: (
        <MessageBubble from="user">Use the theme colours.</MessageBubble>
      )
    },
    {
      title: "System",
      code: "<MessageBubble from=\"system\">System status message.</MessageBubble>",
      preview: (
        <MessageBubble from="system">System status message.</MessageBubble>
      )
    },
  ],
  "composer": [
    {
      title: "Default",
      code: "<Composer submitLabel=\"Send\" />",
      preview: (
        <Composer submitLabel="Send" />
      )
    },
    {
      title: "Placeholder",
      code: "<Composer submitLabel=\"Send\" placeholder=\"Message #general\" />",
      preview: (
        <Composer submitLabel="Send" placeholder="Message #general" />
      )
    },
    {
      title: "Disabled",
      code: "<Composer submitLabel=\"Send\" disabled placeholder=\"You can't post here\" />",
      preview: (
        <Composer submitLabel="Send" disabled placeholder="You can't post here" />
      )
    },
  ],
  "conversation-item": [
    {
      title: "Default",
      code: "<ConversationItem title=\"Design tokens\" subtitle=\"Code-theme palette\" />",
      preview: (
        <ConversationItem title="Design tokens" subtitle="Code-theme palette" />
      )
    },
    {
      title: "Active",
      code: "<ConversationItem title=\"Gryt UI\" subtitle=\"Component system\" active />",
      preview: (
        <ConversationItem title="Gryt UI" subtitle="Component system" active />
      )
    },
    {
      title: "Title only",
      code: "<ConversationItem title=\"Publishing\" />",
      preview: (
        <ConversationItem title="Publishing" />
      )
    },
    {
      title: "With an avatar",
      code: "<ConversationItem title=\"nora\" subtitle=\"Back on Monday\" avatar={<Avatar seed={avatarSeed(\"nora\")} alt=\"nora\" />} />",
      preview: (
        <ConversationItem title="nora" subtitle="Back on Monday" avatar={<Avatar seed={avatarSeed("nora")} alt="nora" />} />
      )
    },
  ],
  "toggle": [
    {
      title: "Primary",
      code: "<Toggle tone=\"primary\" defaultPressed>Primary</Toggle>",
      preview: (
        <Toggle tone="primary" defaultPressed>Primary</Toggle>
      )
    },
    {
      title: "Danger",
      code: "<Toggle tone=\"danger\" defaultPressed>Danger</Toggle>",
      preview: (
        <Toggle tone="danger" defaultPressed>Danger</Toggle>
      )
    },
    {
      title: "Neutral",
      code: "<Toggle tone=\"neutral\">Neutral</Toggle>",
      preview: (
        <Toggle tone="neutral">Neutral</Toggle>
      )
    },
    {
      title: "Not pressed",
      code: "<Toggle>Camera</Toggle>",
      preview: (
        <Toggle>Camera</Toggle>
      )
    },
    {
      title: "Disabled",
      code: "<Toggle disabled>Unavailable</Toggle>",
      preview: (
        <Toggle disabled>Unavailable</Toggle>
      )
    },
    {
      title: "Extra small",
      code: "<Toggle size=\"xsmall\" defaultPressed>Extra small</Toggle>",
      preview: (
        <Toggle size="xsmall" defaultPressed>Extra small</Toggle>
      )
    },
    {
      title: "Small",
      code: "<Toggle size=\"small\" defaultPressed>Small</Toggle>",
      preview: (
        <Toggle size="small" defaultPressed>Small</Toggle>
      )
    },
    {
      title: "Medium",
      code: "<Toggle size=\"medium\" defaultPressed>Medium</Toggle>",
      preview: (
        <Toggle size="medium" defaultPressed>Medium</Toggle>
      )
    },
    {
      title: "Large",
      code: "<Toggle size=\"large\" defaultPressed>Large</Toggle>",
      preview: (
        <Toggle size="large" defaultPressed>Large</Toggle>
      )
    },
  ],
  "toggle-group": [
    {
      title: "One at a time",
      code: "<ToggleGroup defaultValue={[\"grid\"]}>\n  <Toggle value=\"grid\" size=\"small\">Grid</Toggle>\n  <Toggle value=\"list\" size=\"small\">List</Toggle>\n  <Toggle value=\"focus\" size=\"small\">Focus</Toggle>\n</ToggleGroup>",
      preview: (
        <ToggleGroup defaultValue={["grid"]}>
          <Toggle value="grid" size="small">Grid</Toggle>
          <Toggle value="list" size="small">List</Toggle>
          <Toggle value="focus" size="small">Focus</Toggle>
        </ToggleGroup>
      )
    },
    {
      title: "Several at once",
      code: "<ToggleGroup multiple defaultValue={[\"grid\", \"list\"]}>\n  <Toggle value=\"grid\" size=\"small\">Grid</Toggle>\n  <Toggle value=\"list\" size=\"small\">List</Toggle>\n  <Toggle value=\"focus\" size=\"small\">Focus</Toggle>\n</ToggleGroup>",
      preview: (
        <ToggleGroup multiple defaultValue={["grid", "list"]}>
          <Toggle value="grid" size="small">Grid</Toggle>
          <Toggle value="list" size="small">List</Toggle>
          <Toggle value="focus" size="small">Focus</Toggle>
        </ToggleGroup>
      )
    },
    {
      title: "Disabled",
      code: "<ToggleGroup disabled defaultValue={[\"grid\"]}>\n  <Toggle value=\"grid\" size=\"small\">Grid</Toggle>\n  <Toggle value=\"list\" size=\"small\">List</Toggle>\n  <Toggle value=\"focus\" size=\"small\">Focus</Toggle>\n</ToggleGroup>",
      preview: (
        <ToggleGroup disabled defaultValue={["grid"]}>
          <Toggle value="grid" size="small">Grid</Toggle>
          <Toggle value="list" size="small">List</Toggle>
          <Toggle value="focus" size="small">Focus</Toggle>
        </ToggleGroup>
      )
    },
  ],
  "popover": [
    {
      title: "Top",
      code: "<Popover.Root>\n  <Popover.Trigger render={<Button size=\"small\" tone=\"neutral\" />}>top</Popover.Trigger>\n  <Popover.Portal>\n    <Popover.Positioner side=\"top\">\n      <Popover.Popup className=\"w-56\">\n        <Popover.Title>Opens top</Popover.Title>\n        <Popover.Description>Flips when there is no room.</Popover.Description>\n      </Popover.Popup>\n    </Popover.Positioner>\n  </Popover.Portal>\n</Popover.Root>",
      preview: (
        <Popover.Root>
          <Popover.Trigger render={<Button size="small" tone="neutral" />}>top</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner side="top">
              <Popover.Popup className="w-56">
                <Popover.Title>Opens top</Popover.Title>
                <Popover.Description>Flips when there is no room.</Popover.Description>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      )
    },
    {
      title: "Right",
      code: "<Popover.Root>\n  <Popover.Trigger render={<Button size=\"small\" tone=\"neutral\" />}>right</Popover.Trigger>\n  <Popover.Portal>\n    <Popover.Positioner side=\"right\">\n      <Popover.Popup className=\"w-56\">\n        <Popover.Title>Opens right</Popover.Title>\n        <Popover.Description>Flips when there is no room.</Popover.Description>\n      </Popover.Popup>\n    </Popover.Positioner>\n  </Popover.Portal>\n</Popover.Root>",
      preview: (
        <Popover.Root>
          <Popover.Trigger render={<Button size="small" tone="neutral" />}>right</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner side="right">
              <Popover.Popup className="w-56">
                <Popover.Title>Opens right</Popover.Title>
                <Popover.Description>Flips when there is no room.</Popover.Description>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      )
    },
    {
      title: "Bottom",
      code: "<Popover.Root>\n  <Popover.Trigger render={<Button size=\"small\" tone=\"neutral\" />}>bottom</Popover.Trigger>\n  <Popover.Portal>\n    <Popover.Positioner side=\"bottom\">\n      <Popover.Popup className=\"w-56\">\n        <Popover.Title>Opens bottom</Popover.Title>\n        <Popover.Description>Flips when there is no room.</Popover.Description>\n      </Popover.Popup>\n    </Popover.Positioner>\n  </Popover.Portal>\n</Popover.Root>",
      preview: (
        <Popover.Root>
          <Popover.Trigger render={<Button size="small" tone="neutral" />}>bottom</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner side="bottom">
              <Popover.Popup className="w-56">
                <Popover.Title>Opens bottom</Popover.Title>
                <Popover.Description>Flips when there is no room.</Popover.Description>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      )
    },
    {
      title: "Left",
      code: "<Popover.Root>\n  <Popover.Trigger render={<Button size=\"small\" tone=\"neutral\" />}>left</Popover.Trigger>\n  <Popover.Portal>\n    <Popover.Positioner side=\"left\">\n      <Popover.Popup className=\"w-56\">\n        <Popover.Title>Opens left</Popover.Title>\n        <Popover.Description>Flips when there is no room.</Popover.Description>\n      </Popover.Popup>\n    </Popover.Positioner>\n  </Popover.Portal>\n</Popover.Root>",
      preview: (
        <Popover.Root>
          <Popover.Trigger render={<Button size="small" tone="neutral" />}>left</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner side="left">
              <Popover.Popup className="w-56">
                <Popover.Title>Opens left</Popover.Title>
                <Popover.Description>Flips when there is no room.</Popover.Description>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      )
    },
    {
      title: "Align start",
      code: "<Popover.Root>\n  <Popover.Trigger render={<Button size=\"small\" tone=\"neutral\" />}>start</Popover.Trigger>\n  <Popover.Portal>\n    <Popover.Positioner side=\"bottom\" align=\"start\">\n      <Popover.Popup className=\"w-56\">\n        <Popover.Title>Aligned start</Popover.Title>\n      </Popover.Popup>\n    </Popover.Positioner>\n  </Popover.Portal>\n</Popover.Root>",
      preview: (
        <Popover.Root>
          <Popover.Trigger render={<Button size="small" tone="neutral" />}>start</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner side="bottom" align="start">
              <Popover.Popup className="w-56">
                <Popover.Title>Aligned start</Popover.Title>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      )
    },
    {
      title: "Align center",
      code: "<Popover.Root>\n  <Popover.Trigger render={<Button size=\"small\" tone=\"neutral\" />}>center</Popover.Trigger>\n  <Popover.Portal>\n    <Popover.Positioner side=\"bottom\" align=\"center\">\n      <Popover.Popup className=\"w-56\">\n        <Popover.Title>Aligned center</Popover.Title>\n      </Popover.Popup>\n    </Popover.Positioner>\n  </Popover.Portal>\n</Popover.Root>",
      preview: (
        <Popover.Root>
          <Popover.Trigger render={<Button size="small" tone="neutral" />}>center</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner side="bottom" align="center">
              <Popover.Popup className="w-56">
                <Popover.Title>Aligned center</Popover.Title>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      )
    },
    {
      title: "Align end",
      code: "<Popover.Root>\n  <Popover.Trigger render={<Button size=\"small\" tone=\"neutral\" />}>end</Popover.Trigger>\n  <Popover.Portal>\n    <Popover.Positioner side=\"bottom\" align=\"end\">\n      <Popover.Popup className=\"w-56\">\n        <Popover.Title>Aligned end</Popover.Title>\n      </Popover.Popup>\n    </Popover.Positioner>\n  </Popover.Portal>\n</Popover.Root>",
      preview: (
        <Popover.Root>
          <Popover.Trigger render={<Button size="small" tone="neutral" />}>end</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner side="bottom" align="end">
              <Popover.Popup className="w-56">
                <Popover.Title>Aligned end</Popover.Title>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      )
    },
  ],
  "scroll-area": [
    {
      title: "Vertical",
      code: "<ScrollArea.Root className=\"h-56 w-full max-w-sm rounded-(--gryt-radius-xl) border border-gryt-border\">\n  <ScrollArea.Viewport className=\"p-3\">\n    <ScrollArea.Content className=\"grid gap-2\">\n      <ConversationItem title=\"general\" />\n      <ConversationItem title=\"design\" />\n      <ConversationItem title=\"voice-lobby\" />\n      <ConversationItem title=\"releases\" />\n      <ConversationItem title=\"incidents\" />\n      <ConversationItem title=\"off-topic\" />\n      <ConversationItem title=\"docs\" />\n      <ConversationItem title=\"sfu\" />\n    </ScrollArea.Content>\n  </ScrollArea.Viewport>\n  <ScrollArea.Scrollbar orientation=\"vertical\" />\n</ScrollArea.Root>",
      preview: (
        <ScrollArea.Root className="h-56 w-full max-w-sm rounded-(--gryt-radius-xl) border border-gryt-border">
          <ScrollArea.Viewport className="p-3">
            <ScrollArea.Content className="grid gap-2">
              <ConversationItem title="general" />
              <ConversationItem title="design" />
              <ConversationItem title="voice-lobby" />
              <ConversationItem title="releases" />
              <ConversationItem title="incidents" />
              <ConversationItem title="off-topic" />
              <ConversationItem title="docs" />
              <ConversationItem title="sfu" />
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar orientation="vertical" />
        </ScrollArea.Root>
      )
    },
  ],
  "alert-dialog": [
    {
      title: "Destructive",
      note: "Escape and the backdrop do nothing here, so it takes an answer.",
      code: "<AlertDialog.Root>\n  <AlertDialog.Trigger render={<Button tone=\"danger\" />}>Leave server</AlertDialog.Trigger>\n  <AlertDialog.Portal>\n    <AlertDialog.Backdrop />\n    <AlertDialog.Popup>\n      <AlertDialog.Title>Leave this server?</AlertDialog.Title>\n      <AlertDialog.Description>You will need a new invite to come back.</AlertDialog.Description>\n      <div className=\"flex justify-end gap-2\">\n        <AlertDialog.Close render={<Button tone=\"neutral\" />}>Stay</AlertDialog.Close>\n        <AlertDialog.Close render={<Button tone=\"danger\" />}>Leave</AlertDialog.Close>\n      </div>\n    </AlertDialog.Popup>\n  </AlertDialog.Portal>\n</AlertDialog.Root>",
      preview: (
        <AlertDialog.Root>
          <AlertDialog.Trigger render={<Button tone="danger" />}>Leave server</AlertDialog.Trigger>
          <AlertDialog.Portal>
            <AlertDialog.Backdrop />
            <AlertDialog.Popup>
              <AlertDialog.Title>Leave this server?</AlertDialog.Title>
              <AlertDialog.Description>You will need a new invite to come back.</AlertDialog.Description>
              <div className="flex justify-end gap-2">
                <AlertDialog.Close render={<Button tone="neutral" />}>Stay</AlertDialog.Close>
                <AlertDialog.Close render={<Button tone="danger" />}>Leave</AlertDialog.Close>
              </div>
            </AlertDialog.Popup>
          </AlertDialog.Portal>
        </AlertDialog.Root>
      )
    },
  ],
  "collapsible": [
    {
      title: "Closed",
      code: "<Collapsible.Root className=\"w-full max-w-sm\">\n  <Collapsible.Trigger>Voice channels</Collapsible.Trigger>\n  <Collapsible.Panel>\n    <div className=\"grid gap-1 px-2 pt-2 text-sm text-gryt-muted\">\n      <span>General</span>\n      <span>AFK</span>\n    </div>\n  </Collapsible.Panel>\n</Collapsible.Root>",
      preview: (
        <Collapsible.Root className="w-full max-w-sm">
          <Collapsible.Trigger>Voice channels</Collapsible.Trigger>
          <Collapsible.Panel>
            <div className="grid gap-1 px-2 pt-2 text-sm text-gryt-muted">
              <span>General</span>
              <span>AFK</span>
            </div>
          </Collapsible.Panel>
        </Collapsible.Root>
      )
    },
    {
      title: "Open",
      code: "<Collapsible.Root className=\"w-full max-w-sm\" defaultOpen>\n  <Collapsible.Trigger>Voice channels</Collapsible.Trigger>\n  <Collapsible.Panel>\n    <div className=\"grid gap-1 px-2 pt-2 text-sm text-gryt-muted\">\n      <span>General</span>\n      <span>AFK</span>\n    </div>\n  </Collapsible.Panel>\n</Collapsible.Root>",
      preview: (
        <Collapsible.Root className="w-full max-w-sm" defaultOpen>
          <Collapsible.Trigger>Voice channels</Collapsible.Trigger>
          <Collapsible.Panel>
            <div className="grid gap-1 px-2 pt-2 text-sm text-gryt-muted">
              <span>General</span>
              <span>AFK</span>
            </div>
          </Collapsible.Panel>
        </Collapsible.Root>
      )
    },
    {
      title: "Disabled",
      code: "<Collapsible.Root className=\"w-full max-w-sm\" disabled>\n  <Collapsible.Trigger>Voice channels</Collapsible.Trigger>\n  <Collapsible.Panel>\n    <div className=\"grid gap-1 px-2 pt-2 text-sm text-gryt-muted\">\n      <span>General</span>\n      <span>AFK</span>\n    </div>\n  </Collapsible.Panel>\n</Collapsible.Root>",
      preview: (
        <Collapsible.Root className="w-full max-w-sm" disabled>
          <Collapsible.Trigger>Voice channels</Collapsible.Trigger>
          <Collapsible.Panel>
            <div className="grid gap-1 px-2 pt-2 text-sm text-gryt-muted">
              <span>General</span>
              <span>AFK</span>
            </div>
          </Collapsible.Panel>
        </Collapsible.Root>
      )
    },
  ],
  "checkbox-group": [
    {
      title: "Some checked",
      code: "<CheckboxGroup allValues={[\"read\", \"write\"]} defaultValue={[\"read\"]}>\n  <label className=\"flex items-center gap-2 text-sm text-gryt-text\">\n    <Checkbox parent name=\"all\" />\n    All permissions\n  </label>\n  <label className=\"flex items-center gap-2 pl-6 text-sm text-gryt-muted\">\n    <Checkbox name=\"read\" value=\"read\" />\n    Read messages\n  </label>\n  <label className=\"flex items-center gap-2 pl-6 text-sm text-gryt-muted\">\n    <Checkbox name=\"write\" value=\"write\" />\n    Send messages\n  </label>\n</CheckboxGroup>",
      preview: (
        <CheckboxGroup allValues={["read", "write"]} defaultValue={["read"]}>
          <label className="flex items-center gap-2 text-sm text-gryt-text">
            <Checkbox parent name="all" />
            All permissions
          </label>
          <label className="flex items-center gap-2 pl-6 text-sm text-gryt-muted">
            <Checkbox name="read" value="read" />
            Read messages
          </label>
          <label className="flex items-center gap-2 pl-6 text-sm text-gryt-muted">
            <Checkbox name="write" value="write" />
            Send messages
          </label>
        </CheckboxGroup>
      )
    },
    {
      title: "All checked",
      code: "<CheckboxGroup allValues={[\"read\", \"write\"]} defaultValue={[\"read\", \"write\"]}>\n  <label className=\"flex items-center gap-2 text-sm text-gryt-text\">\n    <Checkbox parent name=\"all\" />\n    All permissions\n  </label>\n  <label className=\"flex items-center gap-2 pl-6 text-sm text-gryt-muted\">\n    <Checkbox name=\"read\" value=\"read\" />\n    Read messages\n  </label>\n  <label className=\"flex items-center gap-2 pl-6 text-sm text-gryt-muted\">\n    <Checkbox name=\"write\" value=\"write\" />\n    Send messages\n  </label>\n</CheckboxGroup>",
      preview: (
        <CheckboxGroup allValues={["read", "write"]} defaultValue={["read", "write"]}>
          <label className="flex items-center gap-2 text-sm text-gryt-text">
            <Checkbox parent name="all" />
            All permissions
          </label>
          <label className="flex items-center gap-2 pl-6 text-sm text-gryt-muted">
            <Checkbox name="read" value="read" />
            Read messages
          </label>
          <label className="flex items-center gap-2 pl-6 text-sm text-gryt-muted">
            <Checkbox name="write" value="write" />
            Send messages
          </label>
        </CheckboxGroup>
      )
    },
    {
      title: "None checked",
      code: "<CheckboxGroup allValues={[\"read\", \"write\"]} defaultValue={[]}>\n  <label className=\"flex items-center gap-2 text-sm text-gryt-text\">\n    <Checkbox parent name=\"all\" />\n    All permissions\n  </label>\n  <label className=\"flex items-center gap-2 pl-6 text-sm text-gryt-muted\">\n    <Checkbox name=\"read\" value=\"read\" />\n    Read messages\n  </label>\n  <label className=\"flex items-center gap-2 pl-6 text-sm text-gryt-muted\">\n    <Checkbox name=\"write\" value=\"write\" />\n    Send messages\n  </label>\n</CheckboxGroup>",
      preview: (
        <CheckboxGroup allValues={["read", "write"]} defaultValue={[]}>
          <label className="flex items-center gap-2 text-sm text-gryt-text">
            <Checkbox parent name="all" />
            All permissions
          </label>
          <label className="flex items-center gap-2 pl-6 text-sm text-gryt-muted">
            <Checkbox name="read" value="read" />
            Read messages
          </label>
          <label className="flex items-center gap-2 pl-6 text-sm text-gryt-muted">
            <Checkbox name="write" value="write" />
            Send messages
          </label>
        </CheckboxGroup>
      )
    },
  ],
  "number-field": [
    {
      title: "Range",
      code: "<NumberField label=\"Output volume\" defaultValue={80} min={0} max={100} />",
      preview: (
        <NumberField label="Output volume" defaultValue={80} min={0} max={100} />
      )
    },
    {
      title: "Scrubbable",
      note: "Drag the label to change the value.",
      code: "<NumberField label=\"Bitrate (kbps)\" defaultValue={64} step={8} scrubbable />",
      preview: (
        <NumberField label="Bitrate (kbps)" defaultValue={64} step={8} scrubbable />
      )
    },
    {
      title: "Disabled",
      code: "<NumberField label=\"Seats\" defaultValue={8} disabled />",
      preview: (
        <NumberField label="Seats" defaultValue={8} disabled />
      )
    },
  ],
  "otp-field": [
    {
      title: "4 digits",
      code: "<OtpField length={4} />",
      preview: (
        <OtpField length={4} />
      )
    },
    {
      title: "6 digits",
      code: "<OtpField length={6} />",
      preview: (
        <OtpField length={6} />
      )
    },
    {
      title: "Disabled",
      code: "<OtpField length={6} disabled />",
      preview: (
        <OtpField length={6} disabled />
      )
    },
  ],
  "combobox": [
    {
      title: "Default",
      code: "<Combobox.Root items={[\"sivert\", \"kasper\", \"nora\"]}>\n  <Combobox.Input placeholder=\"Add a member\" />\n  <Combobox.Portal>\n    <Combobox.Positioner>\n      <Combobox.Popup>\n        <Combobox.Empty>Nothing found</Combobox.Empty>\n        <Combobox.List>\n          {(item: string) => (\n            <Combobox.Item key={item} value={item}>{item}</Combobox.Item>\n          )}\n        </Combobox.List>\n      </Combobox.Popup>\n    </Combobox.Positioner>\n  </Combobox.Portal>\n</Combobox.Root>",
      preview: (
        <Combobox.Root items={["sivert", "kasper", "nora"]}>
          <Combobox.Input placeholder="Add a member" />
          <Combobox.Portal>
            <Combobox.Positioner>
              <Combobox.Popup>
                <Combobox.Empty>Nothing found</Combobox.Empty>
                <Combobox.List>
                  {(item: string) => (
                    <Combobox.Item key={item} value={item}>{item}</Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      )
    },
    {
      title: "Disabled",
      code: "<Combobox.Root items={[\"sivert\", \"kasper\", \"nora\"]} disabled>\n  <Combobox.Input placeholder=\"Add a member\" />\n  <Combobox.Portal>\n    <Combobox.Positioner>\n      <Combobox.Popup>\n        <Combobox.Empty>Nothing found</Combobox.Empty>\n        <Combobox.List>\n          {(item: string) => (\n            <Combobox.Item key={item} value={item}>{item}</Combobox.Item>\n          )}\n        </Combobox.List>\n      </Combobox.Popup>\n    </Combobox.Positioner>\n  </Combobox.Portal>\n</Combobox.Root>",
      preview: (
        <Combobox.Root items={["sivert", "kasper", "nora"]} disabled>
          <Combobox.Input placeholder="Add a member" />
          <Combobox.Portal>
            <Combobox.Positioner>
              <Combobox.Popup>
                <Combobox.Empty>Nothing found</Combobox.Empty>
                <Combobox.List>
                  {(item: string) => (
                    <Combobox.Item key={item} value={item}>{item}</Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      )
    },
  ],
  "autocomplete": [
    {
      title: "Default",
      code: "<Autocomplete.Root items={[\"deploy\", \"design tokens\", \"release notes\"]}>\n  <Autocomplete.Input placeholder=\"Search messages\" />\n  <Autocomplete.Portal>\n    <Autocomplete.Positioner>\n      <Autocomplete.Popup>\n        <Autocomplete.Empty>Nothing found</Autocomplete.Empty>\n        <Autocomplete.List>\n          {(item: string) => (\n            <Autocomplete.Item key={item} value={item}>{item}</Autocomplete.Item>\n          )}\n        </Autocomplete.List>\n      </Autocomplete.Popup>\n    </Autocomplete.Positioner>\n  </Autocomplete.Portal>\n</Autocomplete.Root>",
      preview: (
        <Autocomplete.Root items={["deploy", "design tokens", "release notes"]}>
          <Autocomplete.Input placeholder="Search messages" />
          <Autocomplete.Portal>
            <Autocomplete.Positioner>
              <Autocomplete.Popup>
                <Autocomplete.Empty>Nothing found</Autocomplete.Empty>
                <Autocomplete.List>
                  {(item: string) => (
                    <Autocomplete.Item key={item} value={item}>{item}</Autocomplete.Item>
                  )}
                </Autocomplete.List>
              </Autocomplete.Popup>
            </Autocomplete.Positioner>
          </Autocomplete.Portal>
        </Autocomplete.Root>
      )
    },
    {
      title: "Disabled",
      code: "<Autocomplete.Root items={[\"deploy\", \"design tokens\", \"release notes\"]} disabled>\n  <Autocomplete.Input placeholder=\"Search messages\" />\n  <Autocomplete.Portal>\n    <Autocomplete.Positioner>\n      <Autocomplete.Popup>\n        <Autocomplete.Empty>Nothing found</Autocomplete.Empty>\n        <Autocomplete.List>\n          {(item: string) => (\n            <Autocomplete.Item key={item} value={item}>{item}</Autocomplete.Item>\n          )}\n        </Autocomplete.List>\n      </Autocomplete.Popup>\n    </Autocomplete.Positioner>\n  </Autocomplete.Portal>\n</Autocomplete.Root>",
      preview: (
        <Autocomplete.Root items={["deploy", "design tokens", "release notes"]} disabled>
          <Autocomplete.Input placeholder="Search messages" />
          <Autocomplete.Portal>
            <Autocomplete.Positioner>
              <Autocomplete.Popup>
                <Autocomplete.Empty>Nothing found</Autocomplete.Empty>
                <Autocomplete.List>
                  {(item: string) => (
                    <Autocomplete.Item key={item} value={item}>{item}</Autocomplete.Item>
                  )}
                </Autocomplete.List>
              </Autocomplete.Popup>
            </Autocomplete.Positioner>
          </Autocomplete.Portal>
        </Autocomplete.Root>
      )
    },
  ],
  "preview-card": [
    {
      title: "Top",
      code: "<PreviewCard.Root>\n  <PreviewCard.Trigger className=\"cursor-default text-gryt-accent-11 underline\">@top</PreviewCard.Trigger>\n  <PreviewCard.Portal>\n    <PreviewCard.Positioner side=\"top\">\n      <PreviewCard.Popup className=\"w-56\">\n        <p className=\"m-0 text-sm text-gryt-text\">Opens on hover.</p>\n      </PreviewCard.Popup>\n    </PreviewCard.Positioner>\n  </PreviewCard.Portal>\n</PreviewCard.Root>",
      preview: (
        <PreviewCard.Root>
          <PreviewCard.Trigger className="cursor-default text-gryt-accent-11 underline">@top</PreviewCard.Trigger>
          <PreviewCard.Portal>
            <PreviewCard.Positioner side="top">
              <PreviewCard.Popup className="w-56">
                <p className="m-0 text-sm text-gryt-text">Opens on hover.</p>
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </PreviewCard.Root>
      )
    },
    {
      title: "Right",
      code: "<PreviewCard.Root>\n  <PreviewCard.Trigger className=\"cursor-default text-gryt-accent-11 underline\">@right</PreviewCard.Trigger>\n  <PreviewCard.Portal>\n    <PreviewCard.Positioner side=\"right\">\n      <PreviewCard.Popup className=\"w-56\">\n        <p className=\"m-0 text-sm text-gryt-text\">Opens on hover.</p>\n      </PreviewCard.Popup>\n    </PreviewCard.Positioner>\n  </PreviewCard.Portal>\n</PreviewCard.Root>",
      preview: (
        <PreviewCard.Root>
          <PreviewCard.Trigger className="cursor-default text-gryt-accent-11 underline">@right</PreviewCard.Trigger>
          <PreviewCard.Portal>
            <PreviewCard.Positioner side="right">
              <PreviewCard.Popup className="w-56">
                <p className="m-0 text-sm text-gryt-text">Opens on hover.</p>
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </PreviewCard.Root>
      )
    },
    {
      title: "Bottom",
      code: "<PreviewCard.Root>\n  <PreviewCard.Trigger className=\"cursor-default text-gryt-accent-11 underline\">@bottom</PreviewCard.Trigger>\n  <PreviewCard.Portal>\n    <PreviewCard.Positioner side=\"bottom\">\n      <PreviewCard.Popup className=\"w-56\">\n        <p className=\"m-0 text-sm text-gryt-text\">Opens on hover.</p>\n      </PreviewCard.Popup>\n    </PreviewCard.Positioner>\n  </PreviewCard.Portal>\n</PreviewCard.Root>",
      preview: (
        <PreviewCard.Root>
          <PreviewCard.Trigger className="cursor-default text-gryt-accent-11 underline">@bottom</PreviewCard.Trigger>
          <PreviewCard.Portal>
            <PreviewCard.Positioner side="bottom">
              <PreviewCard.Popup className="w-56">
                <p className="m-0 text-sm text-gryt-text">Opens on hover.</p>
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </PreviewCard.Root>
      )
    },
    {
      title: "Left",
      code: "<PreviewCard.Root>\n  <PreviewCard.Trigger className=\"cursor-default text-gryt-accent-11 underline\">@left</PreviewCard.Trigger>\n  <PreviewCard.Portal>\n    <PreviewCard.Positioner side=\"left\">\n      <PreviewCard.Popup className=\"w-56\">\n        <p className=\"m-0 text-sm text-gryt-text\">Opens on hover.</p>\n      </PreviewCard.Popup>\n    </PreviewCard.Positioner>\n  </PreviewCard.Portal>\n</PreviewCard.Root>",
      preview: (
        <PreviewCard.Root>
          <PreviewCard.Trigger className="cursor-default text-gryt-accent-11 underline">@left</PreviewCard.Trigger>
          <PreviewCard.Portal>
            <PreviewCard.Positioner side="left">
              <PreviewCard.Popup className="w-56">
                <p className="m-0 text-sm text-gryt-text">Opens on hover.</p>
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </PreviewCard.Root>
      )
    },
  ],
  "toolbar": [
    {
      title: "Buttons",
      code: "<Toolbar.Root aria-label=\"Call controls\">\n  <Toolbar.Button render={<IconButton aria-label=\"Mute\" />}>\n    <Bell size={18} />\n  </Toolbar.Button>\n  <Toolbar.Button render={<IconButton aria-label=\"More\" />}>\n    <DotsThree size={18} />\n  </Toolbar.Button>\n</Toolbar.Root>",
      preview: (
        <Toolbar.Root aria-label="Call controls">
          <Toolbar.Button render={<IconButton aria-label="Mute" />}>
            <Bell size={18} />
          </Toolbar.Button>
          <Toolbar.Button render={<IconButton aria-label="More" />}>
            <DotsThree size={18} />
          </Toolbar.Button>
        </Toolbar.Root>
      )
    },
    {
      title: "Separator",
      code: "<Toolbar.Root aria-label=\"Call controls\">\n  <Toolbar.Button render={<IconButton aria-label=\"Mute\" />}>\n    <Bell size={18} />\n  </Toolbar.Button>\n  <Toolbar.Separator />\n  <Toolbar.Button render={<IconButton aria-label=\"Send\" tone=\"primary\" />}>\n    <PaperPlaneTilt size={18} />\n  </Toolbar.Button>\n</Toolbar.Root>",
      preview: (
        <Toolbar.Root aria-label="Call controls">
          <Toolbar.Button render={<IconButton aria-label="Mute" />}>
            <Bell size={18} />
          </Toolbar.Button>
          <Toolbar.Separator />
          <Toolbar.Button render={<IconButton aria-label="Send" tone="primary" />}>
            <PaperPlaneTilt size={18} />
          </Toolbar.Button>
        </Toolbar.Root>
      )
    },
  ],
  "menubar": [
    {
      title: "Two menus",
      code: "<Menubar>\n  <Menu.Root>\n    <Menu.Trigger className=\"cursor-default rounded-(--gryt-radius-md) border-0 bg-transparent px-3 py-1.5 text-sm text-gryt-text hover:bg-gryt-surface-raised\">Server</Menu.Trigger>\n    <Menu.Portal>\n      <Menu.Positioner align=\"start\">\n        <Menu.Popup>\n          <Menu.Item>Invite people</Menu.Item>\n          <Menu.Item>Settings</Menu.Item>\n        </Menu.Popup>\n      </Menu.Positioner>\n    </Menu.Portal>\n  </Menu.Root>\n  <Menu.Root>\n    <Menu.Trigger className=\"cursor-default rounded-(--gryt-radius-md) border-0 bg-transparent px-3 py-1.5 text-sm text-gryt-text hover:bg-gryt-surface-raised\">View</Menu.Trigger>\n    <Menu.Portal>\n      <Menu.Positioner align=\"start\">\n        <Menu.Popup>\n          <Menu.Item>Compact mode</Menu.Item>\n          <Menu.Item>Member list</Menu.Item>\n        </Menu.Popup>\n      </Menu.Positioner>\n    </Menu.Portal>\n  </Menu.Root>\n</Menubar>",
      preview: (
        <Menubar>
          <Menu.Root>
            <Menu.Trigger className="cursor-default rounded-(--gryt-radius-md) border-0 bg-transparent px-3 py-1.5 text-sm text-gryt-text hover:bg-gryt-surface-raised">Server</Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner align="start">
                <Menu.Popup>
                  <Menu.Item>Invite people</Menu.Item>
                  <Menu.Item>Settings</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
          <Menu.Root>
            <Menu.Trigger className="cursor-default rounded-(--gryt-radius-md) border-0 bg-transparent px-3 py-1.5 text-sm text-gryt-text hover:bg-gryt-surface-raised">View</Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner align="start">
                <Menu.Popup>
                  <Menu.Item>Compact mode</Menu.Item>
                  <Menu.Item>Member list</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </Menubar>
      )
    },
  ],
  "navigation-menu": [
    {
      title: "Two groups",
      code: "<NavigationMenu.Root>\n  <NavigationMenu.List className=\"flex items-center gap-1\">\n    <NavigationMenu.Item>\n      <NavigationMenu.Trigger>Product</NavigationMenu.Trigger>\n      <NavigationMenu.Content className=\"grid w-56 gap-1 p-2\">\n        <NavigationMenu.Link href=\"#voice\">Voice</NavigationMenu.Link>\n        <NavigationMenu.Link href=\"#chat\">Chat</NavigationMenu.Link>\n      </NavigationMenu.Content>\n    </NavigationMenu.Item>\n    <NavigationMenu.Item>\n      <NavigationMenu.Trigger>Docs</NavigationMenu.Trigger>\n      <NavigationMenu.Content className=\"grid w-56 gap-1 p-2\">\n        <NavigationMenu.Link href=\"#guide\">Guide</NavigationMenu.Link>\n      </NavigationMenu.Content>\n    </NavigationMenu.Item>\n  </NavigationMenu.List>\n  <NavigationMenu.Portal>\n    <NavigationMenu.Positioner sideOffset={8}>\n      <NavigationMenu.Popup>\n        <NavigationMenu.Viewport />\n      </NavigationMenu.Popup>\n    </NavigationMenu.Positioner>\n  </NavigationMenu.Portal>\n</NavigationMenu.Root>",
      preview: (
        <NavigationMenu.Root>
          <NavigationMenu.List className="flex items-center gap-1">
            <NavigationMenu.Item>
              <NavigationMenu.Trigger>Product</NavigationMenu.Trigger>
              <NavigationMenu.Content className="grid w-56 gap-1 p-2">
                <NavigationMenu.Link href="#voice">Voice</NavigationMenu.Link>
                <NavigationMenu.Link href="#chat">Chat</NavigationMenu.Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavigationMenu.Trigger>Docs</NavigationMenu.Trigger>
              <NavigationMenu.Content className="grid w-56 gap-1 p-2">
                <NavigationMenu.Link href="#guide">Guide</NavigationMenu.Link>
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
      )
    },
  ],
  "form": [
    {
      title: "One field",
      note: "Form has no layout of its own, so the gap is yours to set.",
      code: "<Form className=\"flex w-full max-w-sm flex-col gap-4\">\n  <TextField name=\"displayName\" label=\"Display name\" defaultValue=\"Sivert\" />\n  <Button className=\"self-start\" type=\"submit\">Save</Button>\n</Form>",
      preview: (
        <Form className="flex w-full max-w-sm flex-col gap-4">
          <TextField name="displayName" label="Display name" defaultValue="Sivert" />
          <Button className="self-start" type="submit">Save</Button>
        </Form>
      )
    },
  ],
  "fieldset": [
    {
      title: "Default",
      code: "<Fieldset.Root className=\"w-full max-w-sm\">\n  <Fieldset.Legend>Server details</Fieldset.Legend>\n  <TextField name=\"name\" label=\"Name\" defaultValue=\"Gryt\" />\n  <TextField name=\"topic\" label=\"Topic\" placeholder=\"What is this for?\" />\n</Fieldset.Root>",
      preview: (
        <Fieldset.Root className="w-full max-w-sm">
          <Fieldset.Legend>Server details</Fieldset.Legend>
          <TextField name="name" label="Name" defaultValue="Gryt" />
          <TextField name="topic" label="Topic" placeholder="What is this for?" />
        </Fieldset.Root>
      )
    },
    {
      title: "Disabled",
      code: "<Fieldset.Root className=\"w-full max-w-sm\" disabled>\n  <Fieldset.Legend>Server details</Fieldset.Legend>\n  <TextField name=\"name\" label=\"Name\" defaultValue=\"Gryt\" />\n</Fieldset.Root>",
      preview: (
        <Fieldset.Root className="w-full max-w-sm" disabled>
          <Fieldset.Legend>Server details</Fieldset.Legend>
          <TextField name="name" label="Name" defaultValue="Gryt" />
        </Fieldset.Root>
      )
    },
  ],
};
