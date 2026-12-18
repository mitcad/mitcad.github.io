# `parts_list`

Lists the components with their designations, quantities and library details: the rows of the Parts List.

A query of [Component libraries › Library parts](../topics/component-libraries.md#library-parts). Asked as `{"query": "parts_list", …}`.

## Fields

No fields.

## Example

```json
{
  "group_identical": true,
  "query": "parts_list"
}
```

```json
{
  "group_identical": true,
  "query": "parts_list",
  "view": "parts"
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

## Result

`rows`, one per component other than the root in the order they were made: `component`, `name`, `designation` (a library part's, else the name), `quantity` (how many times the design places it, through every occurrence of the components it is in), `linked`, `library`, `version`, `config`, `license`, `authors`, `url` (with `properties`, a list of keys `Key` or `Set/Key`: each row's `properties`, the text of each key's value or null; [Properties](../topics/properties.md))

components with options count in one row by source, values (per-occurrence ones left out) and designation

a component with options has `options`: `part`, `source`, `config`, `parameters` (its values as written: the part's own expression, or the name of the design's parameter), `row`, `designation`, `error` (the rule a bound value breaks, or why the source cannot be made; null) and `options` (as the `configure` query's)

## Also described in

- [Property value formats](../topics/property-value-formats.md)
- [An assembly's Volume, Area and Mass as totals of its components](../topics/an-assemblys-volume-area-and-mass-as-totals-of-its-components.md)
- [Decimals of physical properties](../topics/decimals-of-physical-properties.md)
- [Bill of Materials editing](../topics/bill-of-materials-editing.md)
- [Snap to Grid on a drawing's sheets](../topics/snap-to-grid-on-a-drawings-sheets.md)
- [Property values that refer to other values, and linked designs' properties](../topics/property-values-that-refer-to-other-values-and-linked-designs-properties.md)
- [Component libraries › Standards and suppliers of library rows](../topics/component-libraries.md#standards-and-suppliers-of-library-rows)
- [BUILD: profile assemblies › Sources](../topics/build-profile-assemblies.md#sources)
- [BUILD: profile assemblies › End caps](../topics/build-profile-assemblies.md#end-caps)
- [Printable bearings](../topics/printable-bearings.md)
- [Tables on drawing views](../topics/tables-on-drawing-views.md)
- [Flex › Queries](../topics/flex.md#queries)
- [Bill of Materials kinds and the Sheet Metal list](../topics/bill-of-materials-kinds-and-the-sheet-metal-list.md)
- [BOM Structure and the Bill of Materials' views](../topics/bom-structure-and-the-bill-of-materials-views.md)
- [A whole design linked with its components](../topics/a-whole-design-linked-with-its-components.md)
- [Weld › The `welds` query](../topics/weld.md#the-welds-query)
- [Gear Drive: housing, lists, edit in place and the worm drive](../topics/gear-drive-housing-lists-edit-in-place-and-the-worm-drive.md)
- [Purchased items of a design](../topics/purchased-items-of-a-design.md)
