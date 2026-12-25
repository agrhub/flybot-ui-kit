# FlyBot

**Smart insect traps: the camera shoots, the AI counts.**

FlyBot watches sticky and lure traps through EZVIZ cameras, counts insects on each photo with AI (fruit flies first) and alerts growers when a trap crosses its threshold. It runs in the browser and installs on the phone, in Vietnamese and English. This system is extracted from the `client` app (Vue 3 + Element Plus + Tailwind for layout), file `src/assets/main.css` and `UI_GUIDELINES.md`.

## Content fundamentals

- **Voice:** plain, calm, practical for growers. Short sentences, concrete numbers ("Flies per trap per day", "2 of 14 traps over threshold"). No hype, no emoji in UI.
- **Casing:** sentence case for titles, buttons and labels. Units follow the number in a quieter style.
- **Languages:** every string exists in English and Vietnamese (`en.json`, `vi.json`); layouts must tolerate Vietnamese being longer.
- **Examples:** "Add camera", "Caught today", "Over threshold", "Confirm count".

## Visual foundations

- **Colour:** a mint brand (`brand` #3ecf8e) on near-white (`page-bg`) or near-black green-grey in dark mode. Dark is the default theme. Light mode uses the deeper `primary` #007a4d so text reaches 4.5:1; dark mode uses the mint itself with `on-primary` deep green ink on filled controls.
- **Status** comes from `success`, `warning`, `danger`, `info` via the component `type`, never custom classes.
- **No** gradients, glows, coloured shadows or Tailwind palette colours in UI chrome. Chart series are the one exception.
- **Surfaces:** flat. Cards are `surface-raised` with a 1px `border` and `radius-2xl` (16px); controls use `radius-xl` (12px); pills `radius-full`. Shadows only for floating elements (`shadow-soft`).
- **Type:** Outfit (fallback Inter) from Google Fonts; code in the system mono stack (`--font-mono`). Page title 22/600, section title 15 to 16/600, body 14, captions 12 to 13 in `text-secondary`. Avoid `font-black`, uppercase tracking and text under 12px.
- **Spacing:** 4px steps (`space-1` to `space-8`); 16px between cards, 24px under page headers.
- **Phones:** dialogs become near full-width, drawers full screen, touch targets 36px, notifications span the screen.
- **Focus:** 2px `primary` outline, 2px offset, on every focusable custom control.
- **Motion:** minimal (0.2s theme colour transitions, a 2s pulse on live dots). Respect `prefers-reduced-motion`.

## Iconography

Element Plus icons only (`@element-plus/icons-vue`): `<el-button :icon="Refresh">` or `<el-icon><VideoCamera /></el-icon>`. No hand-drawn SVG icons except charts and Leaflet map markers. The only brand image is the mascot in `assets/Logos` (the repo's `src/assets/logo.svg` is the Vue template default and is not part of the brand).

## Components

`Button`, `StatusTag`, `StatCard`, `PageHeader`, `DataTable`, `Pagination`, `ChartPalette`, `FormInputs`, `Dialog`, `Tabs`, `Tooltip`, `Alert`, `EmptyState`, `Skeleton`, `Badge`, `Avatar`, `DropdownMenu`, `Toast`, `ProgressBar`, `Breadcrumb`, `DatePicker`, `Sidebar`, `Stepper`, `StepperVertical`, `StepperClickable`, `StepperMobile`, `StepperScroll`, `StepperSwipe`, `TabsOverflow`, `TabsVertical`, `TabsCard`, `TabsLazy`, `TabsBadge`, `TabsReorder`, `TabsSticky`, `TabsShortcut`, `TabsContextMenu`, `TabsProgress`, `TabsBottomBar`, `TabsScrollArrows`, `TabsDisabled`, `TabsRTL`, `TabsDensity`, `TabsPill`, `TabsSlidingIndicator`, `TabsKeepAlive`, `TabsUrlSync`, `TabsRemember`, `TabsLeaveGuard`, `TabsNested`, `TabsResponsive`, `TabsScrollSpy`, `TabsHoverPreview`, `TabsDragHandle`, `TabsActions`, `TabsIconOnly`, `TabsIconRail`, `TabsSidebarText`, `TabsBorderBox`, `TabsThemes`, `TabsPrint`, `TabsSkeleton`, `TabsSwipe`, `TabsPinned`, `TabsOverflowBadge`, `TabsReorderMotion`, `TabsShortcutHelp`, `TabsError`, `TabsLabelLoading`, `TabsTruncate`, `TabsContextBadge`, `TabsTaskProgress`, `TabsSound`, `TabsFocus`, `TabsTooltipDelay`, `TabsEmptyPanel`, `TabsShimmer`, `TabsDragPreview`, `TabsDropIndicator`, `TabsDragCancel`, `TabsDragAutoScroll`, `TabsDragHandleTooltip`, `TabsDragHandleFocus`, `TabsDragHandleHover`, `TabsDragHandleActive`, `TabsDragHandleDisabled`, `TabsDragHandleLoading`, `TabsDragHandleError`, `TabsDragHandleSuccess`, `TabsDragHandleEmpty`, `TabsDragHandleTooltipDelay`, `TabsDragHandleTooltipPlacement`, `TabsDragHandleTooltipContent`, `TabsDragHandleTooltipArrow`, `TabsDragHandleTooltipShadow`, `TabsDragHandleTooltipBorder`, `TabsDragHandleTooltipMaxWidth`, `TabsDragHandleTooltipMinWidth`, `TabsDragHandleTooltipOffset`, `TabsDragHandleTooltipZIndex`, `TabsDragHandleTooltipAnimation`, `TabsDragHandleTooltipTransition`, `TabsDragHandleTooltipDismiss`, `TabsDragHandleTooltipFocusTrap`, `TabsDragHandlePopover`, `TabsDragHandlePopoverTrigger`, `TabsDragHandlePopoverContent`, `TabsDragHandlePopoverPlacement`, `TabsDragHandlePopoverOffset`, `TabsDragHandlePopoverZIndex`, `TabsDragHandlePopoverAnimation`, `TabsDragHandlePopoverTransition`, `TabsDragHandlePopoverDismiss`, `TabsDragHandlePopoverFocusTrap`, `ThemeVariants`, `FileUpload`, `Card`, `ImageGallery`, `Accordion`, `Select`, `Checkbox`, `Radio`, `Switch`, `Slider`, `TagInput`, `Textarea`, `ToggleGroup`, `Divider`, `TablePagination`, `Popover`, `TreeView`, `Timeline`, `Drawer`, `ContextMenu`, `Rating`, `Calendar`, `Popconfirm`, `NotificationCenter`, `SkeletonTable`, `MegaMenu`, `StatChart`, `DataGrid`, `FormValidation`, `Wizard`, `SearchBar`, `FilterPanel`, `PricingTable`, `Testimonial`, `LoadingSpinner`, `AvatarGroup`, `SkeletonCard`, `DropdownButton`, `SplitButton`, `ColorPicker`, `CodeBlock`, `MapLegend`, `StatComparison`, `KeyboardShortcut` and `CommandPalette` have guidelines and live previews. The rest of the app uses stock Element Plus: `el-table` with `el-pagination`, `el-drawer`, `el-descriptions`.

## Charts

Series use `chart-1` to `chart-8` in order (identical in both themes); map risk uses `risk-low|moderate|high`. Always label series, not colour alone.

## Usage rules

1. Colour only through tokens; in Element Plus, through the `--el-*` variables these tokens mirror.
2. One primary button per view.
3. Check every screen in light and dark.
4. Status = colour + words.

## Not extracted

Leaflet marker markup, PDF report styling and the landing-page marquee effects are not tokenised. Components are described, not bundled (the app's Vue components are not React).
