# `cam_operation_auto`

Gives the values a new or edited milling operation takes for its empty fields, such as its heights, bottom, step down, feeds and stepover, with where each comes from, without changing the design.

A query of [CAM: the values of a milling operation's empty fields](../topics/cam-the-values-of-a-milling-operations-empty-fields.md). Asked as `{"query": "cam_operation_auto", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  | (id or name) |
| `operation` |  |  |  |  | (the id of the operation edited; a new one when left out) |
| `changes` |  |  |  |  | (the fields of `cam_operation_add`'s `operation`, a new one's with `kind` and `tool`; of `cam_operation_edit` for an edited one) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "changes": {
    "inputs": [
      {
        "body": "F1.b0",
        "face": "F2:bottom",
        "kind": "face"
      }
    ],
    "kind": {
      "type": "pocket"
    },
    "tool": 1
  },
  "query": "cam_operation_auto",
  "setup": 1
}
```

## Result

`values`: `{field: entry}` for the fields that can be worked out now

## In the reference

The query `cam_operation_auto` gives the values a milling operation takes for its empty fields, before anything is generated; the operation panels show them as their Auto values. They are worked out by the code the toolpath is computed with, so Generate, the toolpath preview and the post cut with them. The design is unchanged.

```json
{"query": "cam_operation_auto", "setup": 1,
 "changes": {"kind": {"type": "pocket"}, "tool": 1,
             "inputs": [{"kind": "face", "body": "F1.b0", "face": "F2:bottom"}]}}
```

An entry is `{value, source}` in millimetres (work Z for the heights and depths, millimetres per minute for the feeds, rpm for the spindle speed); `source` is `set` for a value the operation sets. The fields and the sources of their empty values:

## Also described in

- [Auto Bottom of a contour on picked edges](../topics/auto-bottom-of-a-contour-on-picked-edges.md)
- [Adaptive Clearing's Both Ways and the Ramp settings](../topics/adaptive-clearings-both-ways-and-the-ramp-settings.md)
- [CAM: Feed Height (LK4a)](../topics/cam-feed-height-lk4a.md)
- [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md)
- [CAM: the holes of a setup's bodies (H1a)](../topics/cam-the-holes-of-a-setups-bodies-h1a.md)
- [CAM: the Auto Bottom of an operation before it is kept](../topics/cam-the-auto-bottom-of-an-operation-before-it-is-kept.md)
- [CAM: the values of a milling operation's empty fields](../topics/cam-the-values-of-a-milling-operations-empty-fields.md)
- [CAM: machine libraries edited in place and tool tables](../topics/cam-machine-libraries-edited-in-place-and-tool-tables.md)
