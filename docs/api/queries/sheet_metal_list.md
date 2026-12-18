# `sheet_metal_list`

Lists every sheet-metal body the design places with its quantity, thickness, material and developed size: the rows of the Sheet Metal list.

A query of [Bills of Materials › `sheet_metal_list`](../topics/bills-of-materials.md#sheet_metal_list). Asked as `{"query": "sheet_metal_list", …}`.

## Fields

none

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

## Result

`rows`: every sheet-metal body at the marker whose component the design places, in the order of the bodies' ids

## Also described in

- [Bills of Materials](../topics/bills-of-materials.md)
- [Panelize › Panelize's Sheet Parts](../topics/panelize.md#panelizes-sheet-parts)
