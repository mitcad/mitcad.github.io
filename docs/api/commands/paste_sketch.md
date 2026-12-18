# `paste_sketch`

Pastes a copy of a planar sketch as a new sketch of its own at the timeline marker, in the source's component, on the source's plane or face with its placement, geometry, constraints and dimensions. The copy's dimensions are parameters of its own (new names), so editing, moving (sketch.redefine_plane) or deleting the copy leaves the source and its features as they are; the design's parameters it uses are shared. One undo step.

A command of [Sketch commands › Texts in exported files](../topics/sketch-commands.md#texts-in-exported-files). Run as `{"cmd": "paste_sketch", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `sketch` | string |  |  | yes | The planar sketch to copy (its uid, F1) |

## Example

```json
{
  "cmd": "paste_sketch",
  "sketch": "F1"
}
```

## Result

uid, name, parameters (made for the copy), status, and error or warnings when a reference taken from the source does not resolve at the marker.

Notes: a copy of the sketch as a sketch feature of its own at the timeline marker, with parameters of its own; result `uid`, `name` (the next free `Sketch<n>`), `parameters` (the names made for the copy), `status` (as the `feature` query's), `warnings` (when any), and as every command's answer `error` (null, or the failure, with `failed_features`); undo step `Paste Sketch3` (the copy's name); see [Paste a sketch as a new sketch](../topics/sketch-commands.md#paste-a-sketch-as-a-new-sketch)

## Also described in

- [Sketch commands › Paste a sketch as a new sketch](../topics/sketch-commands.md#paste-a-sketch-as-a-new-sketch)
