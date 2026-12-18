# `add_shop_drawings`

Makes shop drawings of the wooden parts in one undo step (Shop Drawings Drawing1): a drawing with a sheet per part, named after it, with a base view looking at its largest face, the views right of it and above it (the dados, grooves and tongues on its edges), the drawing's automatic dimensions, and notes: its size (a Build panel's as cut, from the cut list), material, grain, edge banding and size before banding, and the joints it is in. The parts: the bodies given, else every Build panel and every body a Wood Joint joins (a casework's panels too). Refused in words without parts.

A command of [Shop drawings](../topics/shop-drawings.md). Run as `{"cmd": "add_shop_drawings", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` | array of string |  |  | no | The parts' body uids; left out: every panel and every body a wood joint joins |
| `name` | string |  |  | no | The drawing's name; default the next free Drawing<n> |

## Example

```json
{
  "cmd": "add_shop_drawings"
}
```

```json
{
  "bodies": [
    "F2.b0",
    "F5.b0"
  ],
  "cmd": "add_shop_drawings",
  "name": "Bookshelf"
}
```

## Result

drawing, name, sheets [{sheet, body, name, views, notes}]. model_reference {"section": "Shop drawings"}.

`drawing`, `name`, `sheets` `[{sheet, body, name, views, notes}]`; undo step `Shop Drawings <name>`

## Refusals and errors

- Refused in words without parts.

## In the reference

```json
{"cmd": "add_shop_drawings"}
{"cmd": "add_shop_drawings", "bodies": ["F2.b0", "F5.b0"], "name": "Bookshelf"}
```

The drawing (of the root, its automatic dimensions on) has a sheet per part, named after it (a BUILD panel's component's name, else the body's):

## Also described in

- [Shop drawings](../topics/shop-drawings.md)
