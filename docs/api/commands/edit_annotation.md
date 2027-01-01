# `edit_annotation`

Changes one annotation (name) or several (names); null sets a field back to its default.

A command of [Annotations › `edit_annotation`](../topics/annotations.md#edit_annotation). Run as `{"cmd": "edit_annotation", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` | object |  |  | no | The first pick: a body ("F2.b0") with an optional face, edge or vertex by its name, or a datum ("F5", "xy"), or, for a note's first pick only, a sketch ("F3", planar or 3D) with one curve ("c4") or point ("p2") of it, construction geometry too, with the occurrence that places it ("O1/O4"; left out in the root) |
| `at` | array of number or null |  |  | no | A note's point; null: the default |
| `b` | object or null |  |  | no | The second pick; null: none |
| `color` | string |  |  | no | #rrggbb, or auto (the automatic color) |
| `format` | object |  |  | no | A dimension's format; only the fields given change, null sets one back |
| `frame` | object |  |  | no | A feature control frame's geometric tolerance (ISO 1101) |
| `group` | string or null |  |  | no | A group's name; null: none |
| `kind` | one of `distance`, `angle`, `offset`, `axis_distance`, `center_distance`, `radius`, `diameter`, `note`, `datum`, `frame`, `hole_callout`, `material`, `process_note` |  |  | no | What it is |
| `letter` | string |  |  | no | A datum label's letter |
| `line_offset` | number or null | mm |  | no | The dimension line's offset or an angle's arc radius, mm; null: automatic |
| `name` | string |  |  | no | The annotation (measurement) by its name (Distance1) |
| `names` | array of string |  |  | no | Several annotations by their names |
| `new_name` | string |  |  | no | Its new name |
| `on` | string or null |  |  | no | A frame's dimension it stands under; null: a leader again |
| `plane` | object or null |  |  | no | Its plane; null: chosen from the picks |
| `shows` | one of `full`, `name`, `number` |  |  | no | How it is shown on the model: in full, by its name or by its number; drawings and STEP files always have it in full |
| `text` | string |  |  | no | A note's text |
| `text_offset` | array of number or null | mm |  | no | [along, across], mm; null: the default place |
| `tolerance` | object or null |  |  | no | Its tolerance; null: none |
| `visible` | boolean |  |  | no | Shown |

## Example

```json
{
  "cmd": "edit_annotation",
  "name": "Distance1",
  "new_name": "Gap",
  "tolerance": null
}
```

```json
{
  "cmd": "edit_annotation",
  "group": "Manufacturing",
  "names": [
    "Distance1",
    "Angle1"
  ]
}
```

## Result

changed.

`changed`; one undo step `Edit Distance1` / `Edit 3 annotations`, none when nothing changes

## Also described in

- [Annotations › Datums and feature control frames](../topics/annotations.md#datums-and-feature-control-frames)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
- [Notes on sketch geometry](../topics/notes-on-sketch-geometry.md)
- [A length's line dragged](../topics/a-lengths-line-dragged.md)
- [Visibility and display › The eyes of a component's folders](../topics/visibility-and-display.md#the-eyes-of-a-components-folders)
