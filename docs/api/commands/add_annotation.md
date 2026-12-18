# `add_annotation`

Adds an annotation: a dimension of one or two picks or a leader note (a note, datum label, feature control frame, hole callout, material or process note) on one, ISO 129 style in mm.

A command of [Annotations](../topics/annotations.md). Run as `{"cmd": "add_annotation", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `a` | object |  |  | yes | The first pick: a body ("F2.b0") with an optional face, edge or vertex by its name, or a datum ("F5", "xy"), with the occurrence that places it ("O1/O4"; left out in the root) |
| `at` | array of number |  |  | no | A note's, datum's or frame's point as picked, in the pick's own coordinates |
| `b` | object |  |  | no | The second pick: a body ("F2.b0") with an optional face, edge or vertex by its name, or a datum ("F5", "xy"), with the occurrence that places it ("O1/O4"; left out in the root) |
| `color` | string |  |  | no | #rrggbb, or auto (the automatic colour) |
| `format` | object |  |  | no | A dimension's format |
| `frame` | object |  |  | no | A feature control frame's geometric tolerance (ISO 1101) |
| `group` | string |  |  | no | A group's name (Manufacturing) |
| `kind` | one of `distance`, `angle`, `offset`, `axis_distance`, `center_distance`, `radius`, `diameter`, `note`, `datum`, `frame`, `hole_callout`, `material`, `process_note` |  |  | no | What it is; left out: what the picks give first, note when a text is given |
| `letter` | string |  |  | no | A datum label's letter; default the next free one |
| `line_offset` | number | mm |  | no | A length's dimension line from its ends, mm, signed; an angle's arc radius; left out: placed automatically |
| `name` | string |  |  | no | Its name; default the next free <Kind><n> |
| `on` | string |  |  | no | A frame: the dimension (its name) it stands under instead of a leader |
| `plane` | object |  |  | no | The plane it lies in: {"normal": [x, y, z]} (with "x", the direction a note's or a diameter's text runs along), directions in the first pick's own coordinates; or {"pick": <pick>}, a planar face or datum plane it lies parallel to. Left out: chosen from the picks |
| `preview` | boolean |  | `false` | no | Only what it would add, nothing stored |
| `text` | string |  |  | no | A note's text, lines split at \n |
| `text_offset` | array of number | mm |  | no | [along, across], mm in its plane: the text from its default place (a note's from its arrow's point) |
| `tolerance` | object | mm |  | no | A dimension's tolerance, mm for lengths and degrees for angles: {"type": "symmetric", "value"}, {"type": "deviations" or "limits", "upper", "lower"}, or {"type": "fit", "code" (ISO 286, H7, g6), "deviations"} |
| `view` | object |  |  | no | The view it is added in, which suggests its plane and side: direction (the way the view looks), up, pixel (taken, not used) |
| `visible` | boolean |  | `true` | no | Shown |

## Example

```json
{
  "a": {
    "datum": "xy"
  },
  "at": [
    0,
    0,
    0
  ],
  "cmd": "add_annotation",
  "kind": "note",
  "text": "Bead blast"
}
```

```json
{
  "a": {
    "body": "F2.b0",
    "face": "F2:top"
  },
  "b": {
    "body": "F2.b0",
    "face": "F2:bottom"
  },
  "cmd": "add_annotation",
  "format": {
    "decimals": 1
  },
  "kind": "offset",
  "tolerance": {
    "type": "symmetric",
    "value": 0.1
  }
}
```

## Result

name, kind; with preview the annotation it would add, nothing stored.

`name`, `kind`; undo step `Add Distance1`; with `preview`, the annotation it would add (below), nothing stored

## Refusals and errors

- `add_annotation` with `"preview": true` checks and places the annotation as it would be added (the same checks, the same refusals, the same view's suggestion) and returns it as the `annotations` query will list it once added — its `name` (the next free one), `kind`, `label`, `drawing` laid out after the annotations there, its texts' height with it among them — with `"preview": true`, without storing anything: the document and the undo stack stay as they were (one that would be broken at once is refused with why).

## In the reference

Dimensions and leader notes kept in the design, grown from the [measurement objects](../topics/measurement-objects.md): every measurement object is an annotation and the measurement commands are short forms of these. ISO 129 style and millimetres. An annotation is a dimension (`kind` one of the measurement kinds) or a leader note (`kind` `note`); it has the measurement's `name`, `color`, `visible` and picks, and:

- The other places are left to the defaults, in text heights, which follow the design's text height (none in the view's pixels frozen when an annotation is added).
- **A preview**. `add_annotation` with `"preview": true` checks and places the annotation as it would be added (the same checks, the same refusals, the same view's suggestion) and returns it as the `annotations` query will list it once added — its `name` (the next free one), `kind`, `label`, `drawing` laid out after the annotations there, its texts' height with it among them — with `"preview": true`, without storing anything: the document and the undo stack stay as they were (one that would be broken at once is refused with why). The Make tab's Annotate panels draw it, dimmed, before Add, so the preview and the annotation added come from the same code (`a_preview_is_what_add_annotation_adds_and_changes_nothing`).

## Also described in

- [Annotations](../topics/annotations.md)
- [Annotations › Datums and feature control frames](../topics/annotations.md#datums-and-feature-control-frames)
- [Annotations' look: text height, Auto colour and placement](../topics/annotations-look-text-height-auto-colour-and-placement.md)
- [Hole callouts and the reference look](../topics/hole-callouts-and-the-reference-look.md)
- [Material and process notes](../topics/material-and-process-notes.md)
