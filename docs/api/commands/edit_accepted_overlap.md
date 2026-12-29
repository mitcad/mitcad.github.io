# `edit_accepted_overlap`

Changes the note or the limits of an accepted overlap; what was accepted stays as measured. One undo step unless nothing changes.

A command of [Accepted overlaps](../topics/accepted-overlaps.md). Run as `{"cmd": "edit_accepted_overlap", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `id` | integer |  |  | yes | Its id in the interference query's accepted |
| `depth_limit` | number | mm |  | no | How much deeper it may get, mm (default 0.01) |
| `note` | string |  |  | no | Why the overlap is meant |
| `volume_limit` | number |  |  | no | How much larger the overlap may get before the check tells it again, percent of the accepted volume (default 10) |

## Example

```json
{
  "cmd": "edit_accepted_overlap",
  "depth_limit": 0.05,
  "id": 1
}
```

## Result

accepted.

`accepted`, as above; undo step `Edit Accepted Overlap`, none when nothing changes
