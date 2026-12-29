# `parts_list`

Lists the components with their designations, quantities and library details: the rows of the Parts List.

A query of [Component libraries › The parts list](../topics/component-libraries.md#the-parts-list). Asked as `{"query": "parts_list", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `properties` |  |  |  |  | (a list of keys `Key` or `Set/Key`, [Properties](../topics/properties.md)) |
| `view` |  |  |  | no | (`list`, the default: every component; `structured`: as the assembly nests them; `parts`: the parts the design is made of; another is refused: `there is no view tree; ...`) |
| `kind` |  |  |  |  | (kinds, any case, `Sheet metal` read as `Sheet part`: only rows of these; every kind when empty or left out; a kind that is none is refused: `there is no kind Gadget; the kinds are Sheet part, ...`) |
| `bom_structure` |  |  |  |  | (structures, any case: only rows of these; every one when empty or left out; one that is none is refused: `there is no BOM Structure Ghost; the structures are Normal, ...`) |
| `group_identical` | boolean |  | `false` | no | (default false; true: equal measured parts combined) |
| `welds` |  |  |  |  | (true: the `welds` query's rows beside) |
| `order` |  |  |  |  | (true: each row's `order_parts`, [Order lists](../topics/order-lists.md)) |
| `equal_parts` |  |  |  |  | (true: each row's `equal_parts`, below) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "group_identical": true,
  "query": "parts_list"
}
```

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
    "group_identical": true,
    "query": "parts_list",
    "view": "parts"
  }
]
```

```json
[
  {
    "cmd": "set_property",
    "key": "BOM Structure",
    "owner": "C2",
    "set": "Bill of Materials",
    "value": "Phantom"
  },
  {
    "properties": [
      "BOM Structure"
    ],
    "query": "parts_list",
    "view": "structured"
  },
  {
    "bom_structure": [
      "Purchased"
    ],
    "query": "parts_list",
    "view": "parts"
  }
]
```

## Result

`rows`, one per component other than the root in the order they were made, each with `component`, `name`, `designation` (a library part's, else the name), `quantity` (how many times the design places it, through every occurrence of the components it is in), `linked`, `library`, `version`, `config`, `license`, `license_name` (the licence as the lists name it; both null for a component under the MitCad Part Library Licence, which asks nothing of the design), `authors`, `url`, `supplier`, `part_number`, `supplier_url`, `supplier_parts` and `supplier_parts_text`, `kind`, `bom_structure`, `owner` with `edit` (or `owners`), a component with options its `options` (as `library_parts`' gives them), a gear drive's parts `gear_drive`, and with `properties` each row's `properties` (the text of each key's value or null) and, while the digit group separator is on, `properties_plain`; then the purchased rows; `group_identical` as read; with `view` `structured` or `parts` the view's rows and `view`, `totals`; a filtered answer `kinds` and `bom_structures`; with `welds`, `welds`

## Refusals and errors

- `properties` (a list of keys `Key` or `Set/Key`, [Properties](../topics/properties.md)); `view` (`list`, the default: every component; `structured`: as the assembly nests them; `parts`: the parts the design is made of; another is refused: `there is no view tree; ...`); `kind` (kinds, any case, `Sheet metal` read as `Sheet part`: only rows of these; every kind when empty or left out; a kind that is none is refused: `there is no kind Gadget; the kinds are Sheet part, ...`); `bom_structure` (structures, any case: only rows of these; every one when empty or left out; one that is none is refused: `there is no BOM Structure Ghost; the structures are Normal, ...`); `group_identical` (default false; true: equal measured parts combined); `welds` (true: the `welds` query's rows beside); `order` (true: each row's `order_parts`, [Order lists](../topics/order-lists.md)); `equal_parts` (true: each row's `equal_parts`, below)

## In the reference

```json
[{"query": "parts_list", "properties": ["Kind"], "kind": ["Sheet part"]},
 {"query": "parts_list", "view": "parts", "group_identical": true}]
```

## Also described in

- [Drawing Only designs](../topics/drawing-only-designs.md)
- [Options of inserted components](../topics/options-of-inserted-components.md)
- [Properties](../topics/properties.md)
- [Properties › Values that refer to other values](../topics/properties.md#values-that-refer-to-other-values)
- [Properties › Linked designs' properties](../topics/properties.md#linked-designs-properties)
- [Properties › Property value formats](../topics/properties.md#property-value-formats)
- [Physical Properties › Volume, Area and Mass of a component](../topics/physical-properties.md#volume-area-and-mass-of-a-component)
- [Queries › welds](../topics/queries.md#welds)
- [Gear Drive › The lists](../topics/gear-drive.md#the-lists)
- [Flex items › Flex commands and queries](../topics/flex-items.md#flex-commands-and-queries)
- [A whole design linked with its components › Options of a linked tree](../topics/a-whole-design-linked-with-its-components.md#options-of-a-linked-tree)
- [Component libraries › The parts list](../topics/component-libraries.md#the-parts-list)
- [Component libraries › Standards and suppliers of library rows](../topics/component-libraries.md#standards-and-suppliers-of-library-rows)
- [Purchased items of a design](../topics/purchased-items-of-a-design.md)
- [Order lists](../topics/order-lists.md)
- [Libraries for Pro and Enterprise subscribers](../topics/libraries-for-pro-and-enterprise-subscribers.md)
- [Snap to Grid › What `drawing_snap` snaps](../topics/snap-to-grid.md#what-drawing_snap-snaps)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
- [Annotations on drawing views › Colours, letters and hidden annotations](../topics/annotations-on-drawing-views.md#colours-letters-and-hidden-annotations)
- [Tables on drawing views](../topics/tables-on-drawing-views.md)
