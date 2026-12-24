# `find_simulation_bolts`

Finds a simulation study's bolts: each study body that is an inserted library fastener with a nominal diameter and length (M5x20) or has a modelled external thread, and whose shank passes through holes of at least two other study bodies, becomes a bolt body with its pretension section in the middle of the clamped body under the head and a proposed force preload (70 % of a property class 8.8 bolt's yield strength over its stress area); bolts added by hand stay, a found bolt keeps its name, preload and suppression. One undo step (none when nothing changes).

A command of [Simulation studies: bolts found on the design](../topics/simulation-studies-bolts-found-on-the-design.md). Run as `{"cmd": "find_simulation_bolts", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The study |

## Example

```json
{
  "cmd": "find_simulation_bolts",
  "name": "Bracket"
}
```

## Result

bolts.

`bolts`: the study's bolts after the finding; undo step `Edit Joint` (none when nothing changes)

## In the reference

`find_simulation_bolts` proposes a bolt body for each study body that is a bolt and passes through two of the study's other bodies; the user keeps, edits or suppresses each as a contact found by `find_simulation_contacts`.

```json
{"cmd": "find_simulation_bolts", "name": "Joint"}
→ {"bolts": [{"name": "Bolt1", "bolt": "body", "body": "F4.b0",
              "section": {"origin": [0, 0, -4], "direction": [0, 0, 1]},
              "preload": "force", "force": 6354, "automatic": true,
              "nominal": {"source": "library", "designation": "M5x20",
                          "diameter": 5, "length": 20, "pitch": 0.8}}]}
```

## Also described in

- [Simulation studies: bolts found on the design](../topics/simulation-studies-bolts-found-on-the-design.md)
- [Simulation studies: bodies where their occurrences place them](../topics/simulation-studies-bodies-where-their-occurrences-place-them.md)
- [Simulation studies: a component placed more than once](../topics/simulation-studies-a-component-placed-more-than-once.md)
