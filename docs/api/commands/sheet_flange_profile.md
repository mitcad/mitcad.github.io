# `sheet_flange_profile`

Makes a flange's profile sketch on the wall where the flange puts it (a flange_wall construction plane and a sketch on it, at the marker, one undo step), or moves the plane of the profile the definition names onto the wall.

A command of [Commands › sheet_flange_profile](../topics/commands.md#sheet_flange_profile). Run as `{"cmd": "sheet_flange_profile", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `def` | feature definition |  |  | yes | A feature definition: its `type` and that type's fields; see the [feature types](../index.md#feature-types). |

- def is a sheet_flange definition (model_reference {"feature": "sheet_flange"}).

## Example

```json
{
  "cmd": "sheet_flange_profile",
  "def": {
    "angle": 1.5,
    "body": "F3.b0",
    "boundary": {
      "curve": {
        "segment": "c2[c1,c3]",
        "sketch": "F2",
        "type": "sketch"
      },
      "panel": {
        "feature": "F3",
        "slot": 0
      }
    },
    "length": {
      "mode": "tangent",
      "value": 15
    },
    "position": "inside",
    "type": "sheet_flange"
  }
}
```

## Result

sketch, plane, added.

## Refusals and errors

- Unchanged, it gives the flange as it was. (An overhang with a root of 0 runs along the bend line past the boundary, which a profile does not take: such a sketch is refused until its overhangs are stepped up from the bend line.)
- A sketch that is not on a fixed or `flange_wall` plane of its own is refused.

## In the reference

Makes a flange's profile sketch on the wall where the flange puts it (Edit Profile in the Flange panel), or moves the plane of the profile a definition names onto the wall. The sketch is the flange's `profile` ([sheet_flange](../topics/feature-definitions.md#sheet_flange), its profile sketch).

```json
{"cmd": "sheet_flange_profile",
 "def":{"type":"sheet_flange","body":"F3.b0",
        "boundary":{"panel":{"feature":"F3","slot":0},
                    "curve":{"type":"sketch","sketch":"F2","segment":"c2[c1,c3]"}},
        "angle":1.5707963267948966,"length":{"mode":"tangent","value":15},
        "position":"inside"}}
```

`def` is a `sheet_flange` definition as `add_feature` takes it (its values may be expressions), read against the sheet at the timeline marker (while a Flange is edited the marker stands just before it). The command adds a hidden `flange_wall` construction plane on the wall and a sketch on it (`Plane1`, `Sketch2`), both at the marker, before the flange, in one undo step `Add Sketch2 as a flange's profile`. The sketch holds the wall the flange's length and width give: a rectangle over the part of the boundary the bend covers, its two corners on the bend line fixed there, its sides vertical, its far side horizontal and its length along the wall a dimension (a flange without a wall starts with 10 mm). A width from the middle that passes the boundary's ends gives the wall as the flange builds it: the side on the bend line over the boundary, and beside it each overhang, stepped out at its root (the width's `root`, or the bend relief's depth) and reaching past the end up to the wall's length; 8 lines with both overhangs, 6 with one, each side but the one on the bend line vertical or horizontal, the wall's length the distance from the bend line to the far side. Unchanged, it gives the flange as it was. (An overhang with a root of 0 runs along the bend line past the boundary, which a profile does not take: such a sketch is refused until its overhangs are stepped up from the bend line.)

For a `def` that has a `profile` already, the command makes that profile's plane a `flange_wall` plane (a fixed plane of an older design) with its stored frame where the definition's angle, radius and position put the wall, in one undo step `Move Plane1 onto the flange's wall`; nothing when it is such a plane there already. A sketch that is not on a fixed or `flange_wall` plane of its own is refused. Once the flange is in the timeline, the plane follows the flange as it is there.

Result: `{"sketch":"F5","plane":"F4","added":2}` (`added`: the features it put before the flange, 0 when it moved the plane). The flange then names the sketch: `"profile":"F5"`.
