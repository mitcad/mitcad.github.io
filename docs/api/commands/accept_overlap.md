# `accept_overlap`

Accepts overlaps that are meant (a press fit, a squeezed seal): the interference query then lists them under accepted, not under pairs, until they get larger or deeper than the limits or move to another place on the bodies. Each overlap is measured when the command runs. Accept only what the design intends, never to make a check pass. One undo step, saved with the design.

A command of [Accepted overlaps](../topics/accepted-overlaps.md). Run as `{"cmd": "accept_overlap", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `note` | string |  |  | yes | Why the overlap is meant (H7/p6 press fit); an agent must give one |
| `pairs` | array of object |  |  | yes | The pairs of bodies, as the interference query gives them (a and b with their occurrences) |
| `depth_limit` | number | mm |  | no | How much deeper it may get, mm (default 0.01) |
| `every` | boolean |  | `false` | no | Every placement of both bodies, also those added later, each with the same limits; else the two placements given |
| `threads` | boolean |  | `true` | no | Take off what matching threads share by design first, as the interference query does |
| `volume_limit` | number |  |  | no | How much larger the overlap may get before the check tells it again, percent of the accepted volume (default 10) |

## Example

```json
{
  "cmd": "accept_overlap",
  "note": "H7/p6 press fit",
  "pairs": [
    {
      "a": "F2.b0",
      "b": "F4.b0"
    }
  ]
}
```

```json
{
  "cmd": "accept_overlap",
  "depth_limit": 0.02,
  "every": true,
  "note": "Dowel pins",
  "pairs": [
    {
      "a": {
        "body": "F2.b0",
        "occurrence": "O1"
      },
      "b": {
        "body": "F4.b0",
        "occurrence": "O2"
      }
    }
  ]
}
```

## Result

accepted (id, note, volume, depth, limits, every, names).

`accepted`: each overlap accepted, `id`, `names`, `note`, `volume`, `depth`, `volume_limit`, `depth_limit`, `every`; undo step `Accept Overlap` / `Accept 3 Overlaps`

## In the reference

```json
{"cmd": "accept_overlap", "pairs": [{"a": "F2.b0", "b": "F4.b0"}], "note": "H7/p6 press fit"}
{"accepted": [{"id": 1, "names": ["Plate", "Pin"], "note": "H7/p6 press fit",
  "volume": 3.141, "depth": 0.02, "volume_limit": 10, "depth_limit": 0.01, "every": false}]}

{"query": "interference"}
{"bodies": 2, "pairs": [], "accepted": [{"a": "F2.b0", "b": "F4.b0", "names": ["Plate", "Pin"],
  "volume": 3.141, "excused_volume": 0, "remaining_volume": 3.141, "kind": "solid",
  "state": "accepted", "depth": 0.02,
  "accepted": {"id": 1, "note": "H7/p6 press fit", "volume": 3.141, "depth": 0.02,
    "volume_limit": 10, "depth_limit": 0.01, "every": false}}]}
```

## Also described in

- [Accepted overlaps](../topics/accepted-overlaps.md)
