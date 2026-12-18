# Changelog

## 0.6.2

- The attribute picker lists attributes whose current value is empty (`null` or an empty text), so they can be added to the chart.
- An attribute whose value is an empty text stays with the text series instead of moving to a separate numeric graph.
- Update ha-better-history to 0.8.1.

## 0.6.1

- A recorded state without a value (a `null` or missing attribute, an `unavailable` or `unknown` state) ends the previous value: the series shows a gap until the next value, in every line mode, in text and boolean rows and in the tooltip, instead of drawing the previous value through it.
- Update ha-better-history to 0.8.0.

## 0.6.0

- Series option `multiplier`, in the series editor and in YAML: a factor applied to every numeric value of the series, for example `60` to show a value published per minute as per hour. Set `unit` to match.
- Update ha-better-history to 0.7.0.

## 0.5.1

- Fix the first graph being hidden behind the date and entity picker header when many graphs are displayed.
- Update ha-better-history to 0.6.3.

## 0.5.0

- The tooltip no longer covers the hovered point: with a mouse it sits beside the cursor and the dashed axis line, and switches sides near the edge of the chart.
- On touch screens the tooltip shows only colored dots and values, pinned to the side of the graph that clears the finger.
- Tooltip values include the series unit.
- Right-click or long-press the chip of an entity added with the target picker to edit its unit and graph group; the unit is pre-filled with the one Home Assistant reports.
- Update ha-better-history to 0.6.2.

## 0.4.1

- Show selected targets as compact chips again with Home Assistant 2026.9 and later, which replaced them with a list. Right-click or long-press an entity chip to select its attributes.
- Closing a picker in the card editor preview no longer closes the editor or asks to save changes.
- Card editor: the preview no longer shows its own entity picker, and the attribute menu and Done button of the Entities tab stay above the preview.
- Update ha-better-history to 0.5.1 and Vite to 8.3.8.

## 0.4.0

- Add per-series tooltip decimals with Home Assistant sensor defaults, editor controls, and runtime badge settings.
- Format Y-axis labels from tick spacing, remove trailing zeros, and adapt label density to graph height.
- Preserve decimal overrides in dashboard YAML and history JSON exports without rounding historical values.

## [0.3.2]

- Update ha-better-history package to 0.4.2, Vite to 8.3.5, and YAML to 2.9.1.

 ## [0.3.1]

- Add context menu on entity badges to open attribute picker
- fix attribute badges position

 ## [0.3.0]

 - Add dashboard yaml card export button
 Will display a dialog with copiable yaml code of the current graph to add on your dashboard
 - Add native home assistant target selection.
 Now you can add entities by label, device, rooms.
 Only selecting one entity will display the attribute picker.
 - update npm packages

 ## [0.2.0]
- fix unavailable numeric series classification ( #6)
 - update ha-better-history to 0.3.0
  - Add optional optimized series point markers
- expose optional series point markers

## [0.1.12]
- update ha-better-history to 0.2.10 ( fix #5 )
 . fix date range arrow navigation issue

## [0.1.11]
- fix ha css colors in series
- fix stacked graph x-axis alignment
- fixed timeline/ribbon series placement: non-numeric ribbons now render next to their matching graph group or same-entity graph instead of always being attached to the first graph.
- update ha-better-history to 0.2.9

## [0.1.10]
- Keep the embedded history config reference stable between Home Assistant live updates to avoid repeated loading/clipping on future-ended graphs.
- update ha-better-history component to 0.2.7

## [0.1.9]
- ha-better-history 0.2.6
  . add pinch/wheel zomm in/out + vertical mouse drag on zoomed graph

## [0.1.8]
- ha-better-history 0.2.5
  . fix race condition when adding multiple attributes at the same time
  . fix legend padding when a segment is displayed under the graph
  . fix long press on chips clearing the popup on release.

## [0.1.7]
- ha-better-history 0.2.4:
  . fix temperature sensors not merging climate entities chart

## [0.1.6]

- ha-better-history 0.2.3:
  . fix chart clipping on loading multiple sources
  . add colored dots near scales
  . prevent scale ticks to appear above the chart.
  . allow to manually split/join scales for same unit graphs by dragging colored dots to the wated scale side.
  . auto scale splitting is more conservative
  . prevent splitting when there's 2 different units ( forced to one scale per unit )
  . prevent more than 2 different units per graph

## [0.1.5]


- add card background color and opacity style options
- displayed charts now have implicit numeric group names by position (1,2,3,... )
- few fixes and UI/UX improvement in ha-better-history components

## [0.1.4]

- update ha-better-history to 0.2.1
  . set units and scale group to attributes and entities from the graph by right click/long press the attributes chips

## [0.1.3]

- update ha-better-history to 0.2.0
  . now we can set units and scale group to attributes from the graph by right click/long press the attributes chips
  . some UI fixes

## [0.1.2]

- updated ha-better-history-component to 0.1.8
  . better UX on mobile
  . improved range selection slider handling on mobile & desktop.
- use private custom-element tag to avoid versionning conflict with other card using history component
- handle browser history

## [0.1.1]

- update ha-better-history lib to 0.1.7
 . fix climate overlay position
 . fix attribute picker not closing when clicking on top

## [0.1.0]

- Initial release
