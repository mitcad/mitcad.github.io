# `print_min_gap`

Finds the pairs of bodies printed in place that are closer than a gap and could fuse, with their closest points.

A query of [Narrow gaps between bodies printed in place](../topics/narrow-gaps-between-bodies-printed-in-place.md). Asked as `{"query": "print_min_gap", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `bodies` |  |  |  |  | (body uids; empty or left out: the printed bodies at the marker, solids and mesh bodies), or `plate` (a [print plate](../topics/print-plates.md) by id or name: the printed bodies that print on it; not both) |
| `gap` | value | mm |  |  | (mm, greater than zero; left out: the design's user parameter `print_in_place_gap` when it is a length greater than zero, else 0.3 mm) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "print_min_gap"
}
```

```json
{
  "gap": 0.4,
  "plate": "Hinge",
  "query": "print_min_gap"
}
```

```json
{
  "bodies": [
    "F9.b0",
    "F11.b0"
  ],
  "query": "print_min_gap"
}
```

## Result

`gap`, `gap_from` (`query`, `parameter` or `default`), `bodies` (how many were checked), `pairs`: [{`a`, `b` (body uids), `names`, `distance` (mm), `on_a`, `on_b` (the closest points, design coordinates), `touches` (the bodies touch elsewhere: the gap is beside their contact)}], the closest first, `closest` (the smallest distance, `null` without pairs), `touching` (pairs that touch or overlap; their contact is `interference`'s), `unmeasured` (pairs that touch whose faces the kernel could not measure: a narrow gap beside their contact is not ruled out)

## In the reference

Parts printed in place (a hinge and its pin, a captive part) fuse when the gap between them is under about 0.3 mm. `interference` finds bodies that overlap; `print_min_gap` finds those that lie too close where they do not touch. It is an analysis only: no body, feature or export changes.

```json
{"query": "print_min_gap"}
{"query": "print_min_gap", "plate": "Hinge", "gap": 0.4}
→ {"gap": 0.4, "gap_from": "query", "bodies": 2, "closest": 0.2, "touching": 0, "unmeasured": 0,
   "pairs": [{"a": "F2.b0", "b": "F4.b0", "names": ["Pin", "Knuckle"], "distance": 0.2,
              "on_a": [20, 10, 10], "on_b": [20.2, 10, 10], "touches": false}]}
{"query": "print_min_gap", "bodies": ["F9.b0", "F11.b0"]}
→ {"gap": 0.3, "gap_from": "default", "bodies": 2, "closest": 0.1, "touching": 1, "unmeasured": 0,
   "pairs": [{"a": "F9.b0", "b": "F11.b0", "names": ["Plate", "Wheel"], "distance": 0.1,
              "on_a": [112.6, 10, -2.5], "on_b": [112.5, 10, -2.5], "touches": true}]}
```

The second is a wheel lying on a plate with its peg in the plate's hole, 0.1 mm wider all round: the bodies touch, and the gap is the peg's.

## Also described in

- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
- [Manufacturing check](../topics/manufacturing-check.md)
- [Narrow gaps between bodies printed in place](../topics/narrow-gaps-between-bodies-printed-in-place.md)
- [Design review](../topics/design-review.md)
