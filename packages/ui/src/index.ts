import "./styles/index.css";

export { GrytProvider } from "./GrytProvider";
export type { GrytProviderProps } from "./GrytProvider";
export { OverlayInsetProvider } from "./OverlayInsetProvider";
export {
  createGrytTheme,
  grytAlphaScales,
  grytAlphaScalesLight,
  grytLightTokens,
  grytScales,
  grytScalesLight,
  grytTokens
} from "@gryt/theme";
export type { GrytThemeOptions, GrytTokens } from "@gryt/theme";
// The colour maths the scales are built from. Exported because anything that builds a
// theme needs it, and keeping it internal means a second copy of the OKLab matrices.
export { contrast, hexToOklch, oklchToHex } from "@gryt/theme";
/* The typeface half of a theme. `isFontStack` is exported because a host taking a font
   name from a person has to check it, and the check belongs with the format. */
export {
  GRYT_FONT_KEYS,
  GRYT_FONT_STACK_MAX,
  grytFonts,
  isFontStack
} from "@gryt/theme";
export type { GrytFontKey, GrytFonts } from "@gryt/theme";
/* The motion half. `grytDurations` and the two sample arrays are already
   exported below; these are what a theme carries rather than what it ships. */
export {
  GRYT_MOTION_CURVES,
  GRYT_MOTION_SCALE_MAX,
  grytMotion,
  isBezier,
  isValidBezier
} from "@gryt/theme";
export type {
  GrytBezier,
  GrytMotion,
  GrytMotionCurve,
  GrytNamedCurve
} from "@gryt/theme";
export {
  alphaScale,
  hexToRgb,
  hueScale,
  hueScaleLight,
  neutralScale,
  neutralScaleLight,
  rgbToHex
} from "@gryt/theme";
export type { Oklch } from "@gryt/theme";
// A whole theme as a document, and the link it travels in. Two apps read this, so the
// format lives with createGrytTheme rather than in either of them.
export {
  GRYT_HUE_KEYS,
  GRYT_NEUTRAL_KEYS,
  GRYT_RADIUS_KEYS,
  GRYT_THEME_NAME_MAX,
  cloneGrytTheme,
  decodeGrytTheme,
  encodeGrytTheme,
  grytTheme,
  grytThemeHues,
  grytThemeToOptions,
  isHexColor,
  normalizeHexColor,
  normalizeThemeName
} from "@gryt/theme";
export {
  GRYT_THEME_COLLECTIONS,
  grytCollectionNotes,
  grytPresets,
  grytPresetsByCollection,
  grytPresetsById
} from "@gryt/theme";
export type { GrytThemeCollection, GrytThemePreset } from "@gryt/theme";
export type {
  DecodedGrytTheme,
  GrytAppearance,
  GrytHueKey,
  GrytHues,
  GrytNeutralKey,
  GrytNeutrals,
  GrytRadiusKey,
  GrytTheme
} from "@gryt/theme";

export { Button } from "./components/Button/Button";
export type { ButtonProps } from "./components/Button/Button";
export { IconButton } from "./components/IconButton/IconButton";
export type { IconButtonProps } from "./components/IconButton/IconButton";
export {
  BAR_BUTTON_STYLE,
  BAR_SOLO_CLASS,
  CallControlButton,
  LEAVE_CLASS,
  SPLIT_BUTTON_CLASS,
  SplitArrow,
  SplitControl
} from "./components/CallControls/CallControls";
export { controlState } from "./components/CallControls/controlState";
export type { CallControlButtonProps, CallControlState } from "./components/CallControls/CallControls";
export { EmojiText } from "./components/EmojiText/EmojiText";
export type { EmojiTextProps } from "./components/EmojiText/EmojiText";
export { EmojiImagesProvider, UnicodeEmoji } from "./components/EmojiText/emojiImages";
export { EMOJI_RUN } from "./components/EmojiText/emojiRun";
export type { EmojiImageResolver } from "./components/EmojiText/emojiImages";
export { MessageHoverToolbar } from "./components/MessageHoverToolbar/MessageHoverToolbar";
export { Surface } from "./components/Surface/Surface";
export type { SurfaceProps } from "./components/Surface/Surface";
export { MessageBubble } from "./components/MessageBubble/MessageBubble";
export type { MessageBubbleProps } from "./components/MessageBubble/MessageBubble";
export { MessageGroup } from "./components/MessageGroup/MessageGroup";
export type { MessageGroupProps } from "./components/MessageGroup/MessageGroup";
export { AddReactionButton, ReactionPill } from "./components/ReactionPill/ReactionPill";
export type { ReactionPillProps } from "./components/ReactionPill/ReactionPill";
export { TextField } from "./components/TextField/TextField";
export type { TextFieldProps } from "./components/TextField/TextField";
export { EmojiPicker } from "./components/EmojiPicker/EmojiPicker";
export type {
  EmojiPickerGroup,
  EmojiPickerItem,
  EmojiPickerProps
} from "./components/EmojiPicker/EmojiPicker";
export { standardEmojiGroups } from "./components/EmojiPicker/emojiData";
export { filterEmojiItems } from "./components/EmojiPicker/emojiSearch";
export { Composer } from "./components/Composer/Composer";
export type { ComposerProps } from "./components/Composer/Composer";
export { ConversationItem } from "./components/ConversationItem/ConversationItem";
export type { ConversationItemProps } from "./components/ConversationItem/ConversationItem";
export { PresenceDot } from "./components/PresenceDot/PresenceDot";
export type { PresenceStatus } from "./components/PresenceDot/PresenceDot";
export { MemberItem } from "./components/MemberItem/MemberItem";
export type { MemberItemCardKind, MemberItemProps } from "./components/MemberItem/MemberItem";
export { ChannelGlyph, ChannelItem } from "./components/ChannelItem/ChannelItem";
export type { ChannelItemProps, ChannelKind } from "./components/ChannelItem/ChannelItem";
export { Avatar } from "./components/Avatar/Avatar";
export type { AvatarProps } from "./components/Avatar/Avatar";
// The seed rule, re-exported rather than left to be looked up: Avatar's `seed` wants a
// normalised nickname, and the raw one draws an owl from a seed nothing else uses.
export { avatarSeed } from "@gryt/owl";
export { Badge } from "./components/Badge/Badge";
export type { BadgePlacement, BadgeProps, BadgeTone } from "./components/Badge/Badge";
export { Chip } from "./components/Chip/Chip";
export type { ChipProps, ChipTone } from "./components/Chip/Chip";
export { Checkbox } from "./components/Checkbox/Checkbox";
export type { CheckboxProps } from "./components/Checkbox/Checkbox";
export { Radio, RadioGroup } from "./components/Radio/Radio";
export type { RadioGroupProps, RadioProps } from "./components/Radio/Radio";
export { Switch } from "./components/Switch/Switch";
export type { SwitchProps } from "./components/Switch/Switch";
export { Slider } from "./components/Slider/Slider";
export type { SliderProps } from "./components/Slider/Slider";
export { VideoPlayer } from "./components/VideoPlayer/VideoPlayer";
export type { VideoPlayerProps } from "./components/VideoPlayer/VideoPlayer";
export type { VideoPlayerState } from "./components/VideoPlayer/useVideoPlayer";
export { Select } from "./components/Select/Select";
export type {
  SelectOption,
  SelectOptionGroup,
  SelectProps
} from "./components/Select/Select";
export { Tooltip, TooltipProvider } from "./components/Tooltip/Tooltip";
export type { TooltipProps } from "./components/Tooltip/Tooltip";
export { WebhookCard } from "./components/WebhookCard/WebhookCard";
export type {
  WebhookCardAuthor,
  WebhookCardData,
  WebhookCardField,
  WebhookCardFooter,
  WebhookCardProps
} from "./components/WebhookCard/WebhookCard";
export { Divider } from "./components/Divider/Divider";
export type { DividerProps } from "./components/Divider/Divider";
export {
  Card,
  CardActions,
  CardContent,
  CardHeader
} from "./components/Card/Card";
export type { CardHeaderProps, CardProps } from "./components/Card/Card";
export { Alert } from "./components/Alert/Alert";
export type { AlertProps, AlertSeverity } from "./components/Alert/Alert";
export { Progress, Spinner } from "./components/Progress/Progress";
export type { ProgressProps, SpinnerProps } from "./components/Progress/Progress";
export { Skeleton } from "./components/Skeleton/Skeleton";
export type { SkeletonProps } from "./components/Skeleton/Skeleton";
export { Dialog } from "./components/Dialog/Dialog";
export type {
  DialogBackdropProps,
  DialogDescriptionProps,
  DialogFooterProps,
  DialogPopupProps,
  DialogTitleProps
} from "./components/Dialog/Dialog";
export { Drawer } from "./components/Drawer/Drawer";
export { Thumb } from "./components/Thumb/Thumb";
export type { ThumbProps } from "./components/Thumb/Thumb";
export type {
  DrawerPopupProps,
  DrawerRootProps,
  DrawerSide,
  DrawerViewportProps
} from "./components/Drawer/Drawer";
export { Menu } from "./components/Menu/Menu";
export type {
  MenuCheckboxItemProps,
  MenuGroupLabelProps,
  MenuGroupProps,
  MenuItemProps,
  MenuPopupProps,
  MenuRadioGroupProps,
  MenuRadioItemProps,
  MenuSubmenuTriggerProps
} from "./components/Menu/Menu";
export { Tabs, Tab } from "./components/Tabs/Tabs";
export type {
  TabProps,
  TabsIndicatorProps,
  TabsProps
} from "./components/Tabs/Tabs";
export { Accordion } from "./components/Accordion/Accordion";
export type {
  AccordionItemProps,
  AccordionPanelProps,
  AccordionProps,
  AccordionTriggerProps
} from "./components/Accordion/Accordion";
export { ContextMenu } from "./components/ContextMenu/ContextMenu";
export type { ContextMenuPositionerProps } from "./components/ContextMenu/ContextMenu";
export { Popover } from "./components/Popover/Popover";
export type {
  PopoverPopupProps,
  PopoverPositionerProps
} from "./components/Popover/Popover";
export { Toast, useToastManager } from "./components/Toast/Toast";
export type {
  ToastRootProps,
  ToastSeverity,
  ToastViewportProps
} from "./components/Toast/Toast";
export { ScrollArea } from "./components/ScrollArea/ScrollArea";
export type {
  ScrollAreaRootProps,
  ScrollAreaScrollbarProps,
  ScrollAreaViewportProps
} from "./components/ScrollArea/ScrollArea";
export { ThemeEditor } from "./components/ThemeEditor/ThemeEditor";
export type { ThemeEditorProps } from "./components/ThemeEditor/ThemeEditor";
/* The editor's own vocabulary. A host needs the draft type to hold one, and
   the encoder to put it in a link; the rest is the editor's business. */
export {
  cloneDraft,
  grytDraft,
  themeStyle
} from "./components/ThemeEditor/draft";
export type { ThemeDraft } from "./components/ThemeEditor/draft";
export { encodeDraft, importTheme, themeCode, themeJson } from "./components/ThemeEditor/share";

/* The owl designer, which lived in two places until GRYT-641. `OwlDesigner` is the editor
   on its own; `OwlDesignerDialog` is that in a dialog, which is what the client uses. */
export { AvatarChoiceDialog, OwlDesigner, OwlDesignerDialog } from "./components/OwlDesigner/owlDesigner";
export { EXPORT_FORMATS, EXPORT_SIZE, exportFilename, renderOwl } from "./components/OwlDesigner/owlExport";
export type { ExportFormat } from "./components/OwlDesigner/owlExport";
export { markAllCosmeticsSeen, markCosmeticSeen, readNewCosmetics } from "./components/OwlDesigner/owlSeen";
export { forgetLook, readWardrobe, rememberLook } from "./components/OwlDesigner/owlWardrobe";
export type { WardrobeEntry } from "./components/OwlDesigner/owlWardrobe";
export { Toggle, ToggleGroup } from "./components/Toggle/Toggle";
export type { ToggleGroupProps, ToggleProps } from "./components/Toggle/Toggle";
export { MediaCropper } from "./components/MediaCropper/MediaCropper";
export type { MediaCropResult, MediaCropperProps } from "./components/MediaCropper/MediaCropper";
export { initialBox, isAnimated, moveBox, renderCrop, resizeBox, scaleBox } from "./components/MediaCropper/cropBox";
export type { CropBox, CropCorner } from "./components/MediaCropper/cropBox";
export { Meter } from "./components/Meter/Meter";
export type { MeterProps, MeterTone } from "./components/Meter/Meter";
export { BarChart, PairedBarChart } from "./components/Chart/BarChart";
export type {
  BarChartProps,
  BarChartRow,
  PairedBarChartProps,
  PairedBarChartRow
} from "./components/Chart/BarChart";
export { PieChart } from "./components/Chart/PieChart";
export type { PieChartProps, PieChartSlice } from "./components/Chart/PieChart";
export { DotPlot } from "./components/Chart/DotPlot";
export type { DotPlotProps, DotPlotRow } from "./components/Chart/DotPlot";
export { DumbbellChart } from "./components/Chart/DumbbellChart";
export type {
  DumbbellChartProps,
  DumbbellChartRow
} from "./components/Chart/DumbbellChart";
export { Histogram } from "./components/Chart/Histogram";
export type { HistogramMark, HistogramProps } from "./components/Chart/Histogram";
export { LineChart } from "./components/Chart/LineChart";
export type {
  LineChartProps,
  LineChartSeries,
  LineChartX
} from "./components/Chart/LineChart";
export { SlopeChart } from "./components/Chart/SlopeChart";
export type { SlopeChartProps, SlopeChartRow } from "./components/Chart/SlopeChart";
export { Sparkline } from "./components/Chart/Sparkline";
export { StackedBarChart } from "./components/Chart/StackedBarChart";
export type {
  StackedBarChartProps,
  StackedBarChartRow
} from "./components/Chart/StackedBarChart";
export type { SparklineProps } from "./components/Chart/Sparkline";
export { StatTile } from "./components/Chart/StatTile";
export { Timeline } from "./components/Chart/Timeline";
export type { TimelineProps, TimelineRow } from "./components/Chart/Timeline";
export type { StatTileProps } from "./components/Chart/StatTile";
export { ListGroup, ListRow } from "./components/ListGroup/ListGroup";
export type { ListGroupProps, ListRowLinkProps, ListRowProps, ListRowTone } from "./components/ListGroup/ListGroup";
export { Steps } from "./components/Steps/Steps";
export type { StepsProps } from "./components/Steps/Steps";
export { AlertDialog } from "./components/AlertDialog/AlertDialog";
export type { AlertDialogPopupProps } from "./components/AlertDialog/AlertDialog";
export { Autocomplete } from "./components/Autocomplete/Autocomplete";
export { CheckboxGroup } from "./components/Checkbox/CheckboxGroup";
export type { CheckboxGroupProps } from "./components/Checkbox/CheckboxGroup";
export { Collapsible } from "./components/Collapsible/Collapsible";
export type {
  CollapsiblePanelProps,
  CollapsibleTriggerProps
} from "./components/Collapsible/Collapsible";
export { Combobox } from "./components/Combobox/Combobox";
export type { ComboboxPopupProps } from "./components/Combobox/Combobox";
export { Fieldset, Form } from "./components/Form/Form";
export type { FieldsetProps, FormProps } from "./components/Form/Form";
export { Menubar, NavigationMenu } from "./components/NavigationMenu/NavigationMenu";
export type { MenubarProps } from "./components/NavigationMenu/NavigationMenu";
export { NumberField } from "./components/NumberField/NumberField";
export type { NumberFieldProps } from "./components/NumberField/NumberField";
export { OtpField } from "./components/OtpField/OtpField";
export type { OtpFieldProps } from "./components/OtpField/OtpField";
export { PreviewCard } from "./components/PreviewCard/PreviewCard";
export type {
  PreviewCardPopupProps,
  PreviewCardPositionerProps
} from "./components/PreviewCard/PreviewCard";
export { Toolbar } from "./components/Toolbar/Toolbar";
export type { ToolbarRootProps } from "./components/Toolbar/Toolbar";
export { cn } from "./components/utils/cn";
export { useMediaQuery } from "./components/utils/useMediaQuery";
export type { Tone } from "./components/utils/styles";

/* The member card and its editor, moved here from the client so the phone and the docs'
   card builder draw the same card. Style codes use the theme generator's link format. */
export * from "./entries/member-card";
