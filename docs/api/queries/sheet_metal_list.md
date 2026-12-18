# `sheet_metal_list`

Lists every sheet-metal body the design places with its quantity, thickness, material and developed size: the rows of the Sheet Metal list.

A query of [Bill of Materials kinds and the Sheet Metal list](../topics/bill-of-materials-kinds-and-the-sheet-metal-list.md). Asked as `{"query": "sheet_metal_list", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
[
  {
    "kind": [
      "Sheet part"
    ],
    "properties": [
      "Kind"
    ],
    "query": "parts_list"
  },
  {
    "query": "sheet_metal_list"
  },
  {
    "bodies": [
      {
        "body": "F3.b0",
        "count": 1
      },
      {
        "body": "F6.b0",
        "count": 2
      }
    ],
    "cmd": "add_cut_sheet",
    "flat": true
  }
]
```

## Refusals and errors

- A flat part takes no `face` (refused in `add_cut_sheet_parts` and `edit_cut_sheet_part`).
- Adding a body whose pattern cannot be developed is refused with the reason; a flat part whose body is gone or whose pattern can no longer be developed stays on the sheet with a warning (`part 2 (Body1): ...`), as a missing part does.

## In the reference

**Kind** is a computed component property (`Computed / Kind`, read-only, never stored; [Properties](../topics/properties.md)): the component's form and origin, worked out from its own bodies at the timeline marker. Each body takes the first of these that holds:

| Kind | When |
|---|---|
| `Sheet part` |  |
| `Build profile` | the component is a BUILD part that is a profile or cut to length |
| `Library part` | the component is a library part or a BUILD part |
| `Imported` | the body has no history: a base feature from an imported file (not the bodies of a design linked as a component) |
| `Solid` | any other body |

All bodies of one kind give the component that kind; bodies of different kinds give `Mixed`. A component without bodies of its own (a subassembly) is an `Assembly`; a library or BUILD part without them keeps its own kind. `Convert to Sheet Metal` makes an imported body sheet metal, so it is then a `Sheet part`.

Kind is usable wherever properties are: a `parts_list` query's `properties` column (`Kind`), a drawing parts list's column (`Kind`, sortable as any column), `property_search` (`Kind = Sheet part`).

**The `parts_list` query** gives each row its `kind` (a row of one body of a component of several says that body's kind) and takes a filter:

| Field |  |
|---|---|
| `kind` | kinds (`["Sheet part", "Imported"]`, any case; `Sheet metal` reads as `Sheet part`): only rows of these; every kind when empty or left out. A kind that is none is refused (`there is no kind Gadget; the kinds are Sheet part, ...`) |

**The `sheet_metal_list` query** (no fields) lists every sheet-metal body at the marker whose component the design places (`rows`, in the order of the bodies' ids): `body`, `name` (the body's), `component`, `component_name`, `quantity` (how many times the design places its component), `thickness` (mm), `material` (its material's name, or `No material`), `width` and `height` (the developed blank's box, mm), `area` (mm²) and `bends`, from the body's Flat Pattern with its own settings and side, or a new pattern's settings when it has none; a body whose Flat Pattern cannot be developed has no blank's values and says why in `problem`, in words. It changes nothing.

**Flat Pattern parts on cut sheets.** `add_cut_sheet` and `add_cut_sheet_parts` take `"flat": true`: each body's part is then its Flat Pattern instead of a face's silhouette, a new kind of part (`flat` in the file's part and in the queries): its developed blank from the body's own Flat Pattern settings and side, its outline (each region's exterior and holes, pieces of one line or circle joined again) as cut edges on `CUT_OUTER` and `CUT_INNER`, and its bends' centre lines on `BEND_UP` and `BEND_DOWN` as the Flat Pattern's DXF has them (in the SVG, layers of open paths). A body in `bodies` may give its own `count` (`{"body": "F6.b0", "count": 2}`). A flat part takes no `face` (refused in `add_cut_sheet_parts` and `edit_cut_sheet_part`). Adding a body whose pattern cannot be developed is refused with the reason; a flat part whose body is gone or whose pattern can no longer be developed stays on the sheet with a warning (`part 2 (Body1): ...`), as a missing part does. The `cut_sheet` query's parts add `flat` and `bends` (their count), with `geometry` `bend_lines` (`[{"line": [a, b], "up"}]` on the sheet) and `cut_lines` (its open cut lines, a kerf bend's slits and Tears' slits: commands.md, "Tears on the cut sheet and in Flat Pattern views"); `export_cut_sheet` answers `bends` too.

```json
[{"query": "parts_list", "properties": ["Kind"], "kind": ["Sheet part"]},
 {"query": "sheet_metal_list"},
 {"cmd": "add_cut_sheet", "flat": true,
  "bodies": [{"body": "F3.b0", "count": 1}, {"body": "F6.b0", "count": 2}]}]
```

The application's Bill of Materials window has the filter and a Sheet Metal tab (app/COMMANDS.md, *Cut List and Bill of Materials kinds*).

## Also described in

- [Panelize's Sheet Parts](../topics/panelizes-sheet-parts.md)
