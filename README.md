# a-better-history-card

A pair of Lovelace cards for Home Assistant that expose the full capabilities of the
[`@kipk/ha-better-history`](https://www.npmjs.com/package/@kipk/ha-better-history) web component —
multi-entity history graphs with per-series styling, groups, climate overlays, and more.

## Variants

| Card type                             | Description                                          |
| ------------------------------------- | ---------------------------------------------------- |
| `custom:a-better-history-card`        | Inline graph rendered directly in the Lovelace grid. |
| `custom:a-better-history-button-card` | Button that opens the graph in a dialog.             |

Both variants share the same configuration schema and the same visual editor.

---

## Features

### Entity attribute graphs — what native HA history cannot do

The native Home Assistant history panel only graphs **entity states**. Many of the most useful
values in HA live in **entity attributes** — the current temperature of a climate thermostat, the
battery level of a sensor, the power draw of a smart plug, the position of a cover, etc. These
are invisible to the built-in history.

`ha-better-history` graphs attributes as first-class series. You can mix state series and attribute
series on the same graph, with independent colors, labels, and groups:

```yaml
series:
  - entity: climate.living_room
    attribute: current_temperature   # not visible in native HA history
    label: Indoor temp
    group: temperature
  - entity: sensor.outdoor_temperature
    label: Outdoor temp
    group: temperature               # shares the same graph
```

> Because HA attributes carry no unit metadata, declare units via `attribute_units` so series
> can be matched onto a shared scale — see the [`attribute_units`](#data) option.
> Attribute chips added with the visual picker can also be edited directly: right-click the chip
> (or long-press on touch) to set its `unit` and `group` before it is saved to the card config.

### Other highlights

- **Multi-entity, multi-attribute** — combine as many series as needed on one graph.
- **Groups** — group series onto the same graph by unit or explicit `group` (e.g. all temperatures together, all humidity readings together).
- **Per-series styling** — color, line mode (stair / line / column), and line width per series.
- **Climate overlay** — heating/cooling state visualized as a background band on climate series.
- **Flexible time range** — rolling relative window (e.g. last 48 h) or fixed absolute date range, with an optional date-range picker in the graph.
- **Toolbar** — optional tools panel with zoom selector, line-mode buttons, and JSON data export/import.
- **Dashboard card YAML export** — capture the graph as an inline or button-card configuration and copy it into Home Assistant's card code editor.
- **Two card variants** — inline graph in the dashboard grid, or a button that opens a dialog.
- **Visual editor** — full tabbed UI editor; no YAML required.

---

## Screenshots

### Cards

![Screenshot](./assets/screens/dialog.png)
![Screenshot](./assets/screens/attributes_picker.png)
![Screenshot](./assets/screens/card-1graph.png)
![Screenshot](./assets/screens/card-2graphs.png)

### Configuration screen

![Screenshot](./assets/screens/config.png)

---

## Installation

### Via the Home Assistant Marketplace (HACS)

<!-- ha-marketplace:exclude-start -->
[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=KipK&repository=a-better-history-card&category=plugin)

Home Assistant older than 2026.11: [open it in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=KipK&repository=a-better-history-card&category=plugin).
<!-- ha-marketplace:exclude-end -->

1. Add this repository as a custom repository in the Marketplace (HACS before Home Assistant 2026.11) (type: **Dashboard**).
2. Install **a-better-history-card** from the Marketplace (HACS before Home Assistant 2026.11).
3. Clear browser cache and reload Home Assistant.

### Manual

1. Download `a-better-history-card.js` from the latest release.
2. Copy it to `www/community/a-better-history-card/`.
3. Add it as a Lovelace resource:

```yaml
url: /local/community/a-better-history-card/a-better-history-card.js
type: module
```

---

## Configuration via UI

Both cards ship with a full visual editor accessible from the Lovelace card picker.
The editor is organized into tabs:

- **Entities** — add, remove, reorder, and group entity/attribute series using the series picker.
- **Range** — choose relative hours or an absolute date range with a date-range picker.
- **Display** — toggle date picker, entity picker, legend, tooltip, grid, scale, and climate overlay.
- **Style** — set global line mode, line width, and title appearance.
- **Header** — configure dashboard-card export, tools, controls toggle, and fullscreen buttons.
- **Button** _(button-card only)_ — set button label, icon, color, and hover effect.
- **Advanced** — enable `debug_performance` and configure `attribute_units`.

You can configure every option through the UI without writing any YAML.

### Dashboard card YAML export

The **Create dashboard card** action captures the current runtime graph once. Its dialog switches immediately between `custom:a-better-history-card` and `custom:a-better-history-button-card` YAML without recapturing the graph. Copy the result and paste it manually into Home Assistant's card code editor; no dashboard is modified automatically.

This configuration export is distinct from the tools panel's JSON data export: historical points are never included. An unzoomed rolling window remains relative, while a zoomed or date-picker view is exported as an absolute ISO range. Area/device/floor/label targets are frozen as their resolved entities. Temporarily legend-hidden series remain included. Axis overrides that exist only on an auto-expanded climate child cannot be represented, and imported JSON history data cannot be converted into a card.

<img width="1038" height="765" alt="image" src="https://github.com/user-attachments/assets/6e9940c0-d44d-4435-8c06-96b17570b3e2" />


### Attribute chip unit and group

When adding attributes with the visual series picker, each selected attribute appears as a chip.
Right-click an attribute chip, or long-press it on touch screens, to open a small editor with:

- **Unit** — saved as the series `unit`, shown in the legend/tooltip, and used by the graph when choosing compatible scales.
- **Group** — saved as `group`; attributes with the same group share the same graph.

The chip of a numeric entity added with the target picker opens a similar editor with **Decimals**,
**Unit** (pre-filled with the unit Home Assistant reports for the entity; clearing the field returns
to it) and **Group**. Entities declared in the card configuration are edited in YAML.

Purely numeric groups (`1`, `2`, etc.) are special graph-order aliases: `1` joins the first
existing numeric graph, `2` joins the second, and so on. This is useful when you want a newly added
attribute to join a graph that is already lower in the chart without renaming every series in that
graph.

Non-numeric timeline ribbons, such as binary sensor states or climate action states, follow graph
grouping when possible. If a ribbon has the same `group` as numeric series, it is rendered under
that graph. If no explicit group matches, it is attached to a graph from the same entity when
possible. Otherwise it falls back to the first graph for compatibility.

---

## YAML Examples

### (a) Minimal inline graph card

```yaml
type: custom:a-better-history-card
entities:
  - sensor.outdoor_temperature
  - sensor.indoor_temperature
```

### (b) Rich inline graph — multi-entity with attribute series

```yaml
type: custom:a-better-history-card
title: Climate overview
range_mode: relative
hours: 48
show_legend: true
show_tooltip: true
show_grid: true
show_scale: true
show_date_picker: true
show_entity_picker: false
show_tools_button: true
show_controls_toggle: true
line_mode: line
line_width: 2
series:
  - entity: climate.living_room
    attribute: current_temperature
    label: Indoor temp
    color: "#42a5f5"
    group: temperature
    line_mode: line
    line_width: 2.5
    show_points: true
    point_radius: 3
  - entity: climate.living_room
    attribute: humidity
    label: Humidity
    color: "#66bb6a"
    group: humidity
    unit: "%"
  - entity: sensor.outdoor_temperature
    label: Outdoor temp
    color: "#ef5350"
    group: temperature
attribute_units:
  climate.living_room.humidity: "%"
```

### (c) Button card

```yaml
type: custom:a-better-history-button-card
button_label: Show history
button_icon: mdi:chart-line
button_show_name: true
button_show_icon: true
button_hover_effect: true
entities:
  - sensor.power_consumption
range_mode: relative
hours: 24
show_legend: true
```

---

## Options Reference

All options are optional unless noted. Defaults come from `normalizeConfig()`.

### Data

| Option            | Type                     | Default | Description                                                                                                  |
| ----------------- | ------------------------ | ------- | ------------------------------------------------------------------------------------------------------------ |
| `entities`        | `string[]`               | —       | Shorthand list of entity IDs to graph as state series.                                                       |
| `series`          | `CardSeriesConfig[]`     | —       | Explicit series definitions (see [Series options](#series-options) below). Takes precedence over `entities`. |
| `attribute_units` | `Record<string, string>` | —       | Map of `entity_id.attribute` → unit string. Required for attribute series — see note below.                  |

> **Why `attribute_units` matters.**
> Entity _states_ in Home Assistant carry a `unit_of_measurement` attribute, so the component can
> read the unit automatically. Entity _attributes_ (e.g. `current_temperature` on a `climate`
> entity, `battery` on a device tracker, etc.) carry **no unit metadata** — Home Assistant simply
> does not expose it. Without a declared unit, `ha-better-history` cannot match the attribute
> against other series for grouping or tooltip display.
>
> Declare the unit for every attribute series you want to match:
>
> ```yaml
> attribute_units:
>   climate.living_room.current_temperature: "°C"
>   climate.living_room.humidity: "%"
> ```
>
> The key format is `entity_id.attribute_name`. The value is the unit string shown in the tooltip
> and used to group compatible series via `group`.
>
> For attributes added through the visual picker, you can set the unit directly from the attribute
> chip popup instead of maintaining a global `attribute_units` entry.

### Range

| Option       | Type                         | Default      | Description                                             |
| ------------ | ---------------------------- | ------------ | ------------------------------------------------------- |
| `range_mode` | `"relative"` \| `"absolute"` | `"relative"` | Relative rolling window or fixed absolute date range.   |
| `hours`      | `number`                     | `24`         | Window size in hours when `range_mode` is `"relative"`. |
| `start_date` | ISO string                   | —            | Range start when `range_mode` is `"absolute"`.          |
| `end_date`   | ISO string                   | —            | Range end when `range_mode` is `"absolute"`.            |

### Display

| Option                     | Type      | Default | Description                                                                                    |
| -------------------------- | --------- | ------- | ---------------------------------------------------------------------------------------------- |
| `show_date_picker`         | `boolean` | `false` | Show the date-range picker control inside the graph.                                           |
| `show_entity_picker`       | `boolean` | `false` | Show the entity/attribute picker control inside the graph.                                     |
| `show_legend`              | `boolean` | `true`  | Show the series legend.                                                                        |
| `show_tooltip`             | `boolean` | `true`  | Show hover tooltip.                                                                            |
| `show_grid`                | `boolean` | `true`  | Show grid lines.                                                                               |
| `show_scale`               | `boolean` | `true`  | Show axis ticks, lines, and labels.                                                            |
| `show_controls`            | `boolean` | `true`  | Initial visibility state of the date/entity controls (when `show_controls_toggle` is enabled). |
| `show_export_button`       | `boolean` | `true`  | Show the export button in the tools panel. Requires `show_tools_button: true`.                 |
| `show_import_button`       | `boolean` | `false` | Show the import button in the tools panel. Requires `show_tools_button: true`.                 |
| `show_time_range_selector` | `boolean` | `true`  | Show the zoom range selector in the tools panel. Requires `show_tools_button: true`.           |
| `disable_climate_overlay`  | `boolean` | `false` | Disable the heating/cooling overlay rendered for climate entity series.                        |

### Style

| Option              | Type                                | Default   | Description                                                              |
| ------------------- | ----------------------------------- | --------- | ------------------------------------------------------------------------ |
| `title`             | `string`                            | —         | Title displayed in the card header.                                      |
| `title_font_family` | `string`                            | —         | CSS font-family for the title (inline card only).                        |
| `title_font_size`   | `string`                            | —         | CSS font-size for the title (inline card only).                          |
| `title_color`       | `string` \| `number[]`              | —         | CSS color or RGB array `[r, g, b]` for the title.                        |
| `card_background_color` | `string` \| `number[]`           | HA card background | CSS color or RGB array `[r, g, b]` for the card background.       |
| `card_background_opacity` | `number`                       | `100`     | Card background opacity from `0` to `100`; lower values make the card more transparent. |
| `line_mode`         | `"stair"` \| `"line"` \| `"column"` | `"stair"` | Global render mode for numeric series. Can be overridden per series.     |
| `line_width`        | `number` \| `string`                | `2.5`     | Global stroke width for line/stair series. Can be overridden per series. |

### Header & toolbar buttons

These buttons are rendered by the card above the `ha-better-history` component.

| Option                   | Type      | Default | Description                                                                                                                                            |
| ------------------------ | --------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `show_tools_button`      | `boolean` | `false` | Show the tools (`mdi:tools`) button that opens the tools panel.                                                                                        |
| `show_card_export_button` | `boolean` | `true` | Show the dashboard-card YAML export button. Available in the Header editor tab.                                                                        |
| `show_controls_toggle`   | `boolean` | `false` | Show the chevron button that toggles date/entity controls visibility. Only meaningful when `show_date_picker` or `show_entity_picker` is enabled.      |
| `show_fullscreen_button` | `boolean` | `false` | Show the fullscreen button. On the inline card this uses the browser Fullscreen API; in the button card it toggles `ha-dialog`'s fullscreen attribute. |
| `show_line_mode_buttons` | `boolean` | `true`  | Show stair/line/column toggle buttons in the tools panel. Requires `show_tools_button: true`.                                                          |

### Button card variant

These options apply only to `custom:a-better-history-button-card`.

| Option                | Type                   | Default            | Description                                                       |
| --------------------- | ---------------------- | ------------------ | ----------------------------------------------------------------- |
| `button_label`        | `string`               | `"History"`        | Text label on the button.                                         |
| `button_icon`         | `string`               | `"mdi:chart-line"` | MDI icon shown on the button.                                     |
| `button_show_name`    | `boolean`              | `true`             | Show the button label.                                            |
| `button_show_icon`    | `boolean`              | `true`             | Show the button icon.                                             |
| `button_color`        | `string` \| `number[]` | —                  | CSS color or RGB array `[r, g, b]` for the button icon and label. |
| `button_hover_color`  | `string` \| `number[]` | —                  | CSS color or RGB array for the hover halo.                        |
| `button_hover_effect` | `boolean`              | `true`             | Enable the hover halo animation.                                  |

### Layout

| Option         | Type                                                  | Default | Description                                                                    |
| -------------- | ----------------------------------------------------- | ------- | ------------------------------------------------------------------------------ |
| `grid_options` | `{ columns?: number\|string; rows?: number\|string }` | —       | Written by the Lovelace layout panel — see [Layout & sizing](#layout--sizing). |

### Debug

| Option              | Type      | Default | Description                                                                                                       |
| ------------------- | --------- | ------- | ----------------------------------------------------------------------------------------------------------------- |
| `debug_performance` | `boolean` | `false` | Enable performance profiling logs. **Activate only temporarily for profiling — never leave it on in production.** |

---

## Series options

Each item in the `series` list is a `CardSeriesConfig` object.

The optional `decimals` field accepts an integer from `0` to `20` for numeric tooltip values.
By default, sensor states use Home Assistant's display precision and attributes retain full
precision. Clear the field in the editor to return to automatic mode.

Y-axis labels independently choose their precision from tick spacing and omit trailing zeros.
Tick density adapts to graph height; tooltip precision does not round stored points or change
scale bounds. Right-click or long-press runtime attribute chips or direct entity ribbons to edit
decimals. Runtime changes last for the session and are retained by the dashboard YAML export.

| Option        | Type                                | Default      | Description                                                                                                                                       |
| ------------- | ----------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `entity`      | `string`                            | **required** | Entity ID.                                                                                                                                        |
| `decimals` | `number` | automatic | Numeric tooltip decimals, integer `0`–`20`; omit to follow HA sensor display precision or retain full attribute precision. |
| `multiplier` | `number` | — | Factor applied to every numeric value of the series, finite and non-zero (decimals and negative values are allowed); `0` or an invalid value is ignored and `1` means no scaling. Changing it reloads the history, and exported files hold the scaled points. For example, `60` shows a value published per minute as per hour; set `unit` to match. |
| `attribute`   | `string` \| `string[]`              | —            | Attribute dot-path(s). When omitted, the entity state is used.                                                                                    |
| `label`       | `string`                            | —            | Legend label. Defaults to the entity friendly name.                                                                                               |
| `color`       | `string`                            | —            | CSS color (e.g. `"#42a5f5"` or `"var(--primary-color)"`).                                                                                         |
| `unit`        | `string`                            | —            | Override the unit label shown in the legend and tooltip for this series. Also lets picker-added attributes use that unit for compatible grouping. |
| `group`       | `string`                            | —            | Shared graph group name. Purely numeric values (`1`, `2`, etc.) are graph-order aliases; mixed names are literal group names.                     |
| `scale_group` | `string`                            | —            | Deprecated alias for `group`, kept for existing YAML.                                                                                             |
| `scale_mode`  | `"auto"` \| `"manual"`              | `"auto"`     | `"manual"` enables `scale_min`/`scale_max`.                                                                                                       |
| `scale_min`   | `number`                            | —            | Y-axis minimum when `scale_mode: manual`.                                                                                                         |
| `scale_max`   | `number`                            | —            | Y-axis maximum when `scale_mode: manual`.                                                                                                         |
| `scale_preference` | `"auto"` \| `"primary"` \| `"secondary"` | `"auto"` | Preferred Y axis, including runtime axis-dot changes captured by card export.                                                        |
| `line_mode`   | `"stair"` \| `"line"` \| `"column"` | _(global)_   | Per-series render mode override.                                                                                                                  |
| `line_width`  | `number` \| `string`                | _(global)_   | Per-series stroke width override.                                                                                                                 |
| `show_points` | `boolean`                           | `false`      | Show data-point markers for numeric or boolean `line`/`stair` series.                                                                             |
| `point_radius` | `number`                           | `2.5`        | Marker radius, clamped to `1`–`8`. Changes marker size, not marker count or spacing.                                                              |
| `forced`      | `boolean`                           | `false`      | Keep this series even when the entity picker removes all user selections.                                                                         |

Point markers reuse the curve points retained by the existing display downsampling, so enabling
them does not request or retain additional Home Assistant history data. Render-only interpolation
or extension points at the visible range boundaries are not marked.

Non-numeric timeline ribbons use `group` too: set the same `group` on a ribbon and the numeric
series it belongs with to render the ribbon under that graph. Ungrouped ribbons are attached to a
same-entity graph when possible, otherwise they stay on the first graph for compatibility.

---

## Layout & sizing

The inline card (`custom:a-better-history-card`) is sized by the Lovelace grid.
Use the **Layout** panel in the visual editor to control the card footprint:

- **Columns** — number of grid columns the card occupies (1–12).
- **Rows** — number of grid rows. More rows = taller graph. By default the height is automatic (Home Assistant's standard card height).

These values are stored in the `grid_options` config key, which Home Assistant writes automatically.

```yaml
grid_options:
  columns: 12
  rows: auto
```

> **Tip:** The graph fills its host element. A taller `rows` value gives more vertical space to the
> history graph. There is no minimum-height constraint imposed by the card itself, so any row count works.

---

## Dependencies

This card bundles the
[`@kipk/ha-better-history`](https://www.npmjs.com/package/@kipk/ha-better-history)
web component. You do not need to install it separately — it is included in the card bundle.
The bundle registers its embedded history component as
`<a-better-history-card-history>` so it can coexist with other cards that may
bundle a different local `ha-better-history` version during development.
