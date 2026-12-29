# `assembly_path`

Checks the way a body goes into place: it is slid along a direction or turned about an axis past other bodies, and the answer gives the first position where it runs into one of them.

A query of [Assembly paths](../topics/assembly-paths.md). Asked as `{"query": "assembly_path", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  | (the body that moves, as `measure` takes a body: a uid or name, or `{"body", "occurrence"}` for an occurrence's body as that occurrence places it, by ids or names) |
| `against` | value | mm or rad | `20` | no | (the bodies it moves past, the same way; at least one), and either `slide` {`direction` (a vector in the design's coordinates, or an axis reference whose direction is taken: `"z"`, a construction… |
| `tolerance` | value | mm | `0.001` | no | (mm of motion of the body's farthest point, 0.000 001 to 1, default 0.001) |
| `min_volume` | value | mm³ | `1e-6` | no | (mm³, the smallest overlap that counts, as `interference`'s; zero or more, default 1e-6) |
| `max_probes` |  |  | `no limit` | no | (1 to 1 000 000 positions measured at most; default no limit) and `time_limit` (s the search may measure, more than 0 to 86 400; default 300) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "against": [
    "Plate"
  ],
  "body": "Peg",
  "query": "assembly_path",
  "slide": {
    "direction": [
      0,
      0,
      -1
    ],
    "distance": 10
  },
  "steps": 10
}
```

```json
{
  "against": [
    {
      "body": "F8.b0",
      "occurrence": "Hub:1"
    }
  ],
  "body": {
    "body": "F11.b0",
    "occurrence": "Shaft:1"
  },
  "query": "assembly_path",
  "turn": {
    "angle": 0.1,
    "axis": {
      "direction": [
        0,
        0,
        1
      ],
      "origin": [
        100,
        0,
        0
      ]
    }
  }
}
```

## Result

`body` and `against` ({`body`, `name`, `occurrence`}), `motion` (`slide` or `turn`), `unit` (`mm` or `rad`: the unit of every position), `length`, `steps`, `tolerance`, `resolution` (the tolerance in the path's unit), `hit` (null: the body goes all the way; else {`step` (the first step at or past the contact deeper than the tolerance; 0 when the body overlaps another before it moves), `at` (the furthest position found clear: how far the body goes, within `resolution` of the contact; `at_deg` too for a turn), `contact` (the first position found overlapping), `at_start`, `bodies` ({`body`, `name`, `occurrence`, `volume_at_step`: mm³ of overlap at that step} the bodies it runs into), `faces` ({`moving_face`, `face` (topological names), `body`, `occurrence`, `distance`, `on_moving`, `on_other`} the pairs of faces that meet, measured at `at`), `point` (where they meet, design coordinates), `faces_error` when the kernel could not measure the faces}), `min_clearance` ({`clearance` (mm), `at`, `closest` (the body nearest there)}: the smallest clearance before the hit, 0 with a hit; null when the body overlaps at the start), `path` ({`at`, `clearance`} at each step from the start up to the hit), `touches_at_end` (the body meets another within the tolerance of the path's end: its seat, no hit), `certified`, `probes` (positions measured), `stopped` (null: the search ran to its end; else {`limit` (`probes` or `time`), `checked_to` (the path is checked from the start up to this position), `message` (for an agent)}: a partial answer)

## In the reference

The `assembly_path` query checks the way a body goes into place, where `interference` checks bodies only where they are: the body is slid along a direction or turned about an axis, and the answer gives the first position where it runs into one of the other bodies (a contact deeper than the tolerance), the bodies and faces that meet there, and the clearance along the path. A push-fit peg slid into its hole, a component with a lug tried past a rim, a keyed component turned from its key angle. It runs on the exact shapes and changes nothing.

```json
{"query": "assembly_path", "body": "Peg", "against": ["Plate"], "slide": {"direction": [0, 0, -1], "distance": 10}, "steps": 10}
{"query": "assembly_path", "body": {"body": "F11.b0", "occurrence": "Shaft:1"}, "against": [{"body": "F8.b0", "occurrence": "Hub:1"}], "turn": {"axis": {"origin": [100, 0, 0], "direction": [0, 0, 1]}, "angle": 0.1}}
```

## Also described in

- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
- [Interference](../topics/interference.md)
- [Interference over a motion](../topics/interference-over-a-motion.md)
- [Assembly paths](../topics/assembly-paths.md)
- [Interference checks › Interference where the design places the bodies](../topics/interference-checks.md#interference-where-the-design-places-the-bodies)
- [Pairs whose overlap could not be computed](../topics/pairs-whose-overlap-could-not-be-computed.md)
- [Joints and motion studies checked for collisions](../topics/joints-and-motion-studies-checked-for-collisions.md)
