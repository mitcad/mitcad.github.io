# `build_panel_joint`

Joins a BUILD panel's edge that lies on another BUILD part's face: the other part loses a dado, a rabbet or a groove (kept in its cuts), and the panel's width or height grows by the depth so that the part in the joint is part of its size (a tongue: the panel also loses the shoulders beside it); the panel's other edges stay where they are. One undo step.

A command of [Panel joints](../topics/panel-joints.md). Run as `{"cmd": "build_panel_joint", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `depth` | number or string | mm or rad |  | yes | How far the joint goes into the other part, greater than 0: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `into` | string |  |  | yes | The part it goes into (uid or name) |
| `kind` | one of `dado`, `rabbet`, `tongue_and_groove` |  |  | yes | dado: the whole edge in a housing; rabbet: the same at the other part's edge, open there; tongue_and_groove: a tongue along the edge in a groove |
| `panel` | string |  |  | yes | The panel whose edge goes into the joint (uid or name) |
| `clearance` | number or string | mm or rad |  | no | The gap on each side of what goes into the cut (default 0.1 mm): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `offset_thickness` | number or string | mm or rad |  | no | tongue_and_groove: the tongue's middle from the panel's middle, across it (default 0): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `thickness` | number or string | mm or rad |  | no | tongue_and_groove: the tongue's thickness, less than the panel's: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "build_panel_joint",
  "depth": 6,
  "into": "C3",
  "kind": "dado",
  "panel": "C4"
}
```

```json
{
  "cmd": "build_panel_joint",
  "depth": 8,
  "into": "C3",
  "kind": "tongue_and_groove",
  "panel": "C5",
  "thickness": 6
}
```

## Result

kind, panel, into, parameter, size (the new value), depth, cut (kind, size, depth), shoulders, features. Refusals in words (an edge that does not meet the other part, a fixed size, a joint through the other part, a tongue as thick as the panel). model_reference {"section": "Panel joints"}.

`kind`, `panel`, `into`, `parameter` (the panel's size that grew: its width or height parameter), `size` (its new value), `depth`, `cut` (`{kind, size, depth}`: the other part's cut, `size` along the edge, across the panel and into the part), `shoulders` (a tongue's cuts in the panel, likewise), `features` (the two derived parts changed); undo step `Wood Joint Dado` (`Rabbet`, `Tongue and Groove`)

## Refusals and errors

- Refusals in words (an edge that does not meet the other part, a fixed size, a joint through the other part, a tongue as thick as the panel). model_reference {"section": "Panel joints"}.

## In the reference

```json
{"cmd": "build_panel_joint", "panel": "C4", "into": "C3", "kind": "dado", "depth": 6}
{"cmd": "build_panel_joint", "panel": "C5", "into": "C3", "kind": "tongue_and_groove", "depth": 8,
 "thickness": 6, "clearance": 0.2}
```

## Also described in

- [Panel joints' volumes on the geometry kernel](../topics/panel-joints-volumes-on-the-geometry-kernel.md)
- [Panel joints](../topics/panel-joints.md)
