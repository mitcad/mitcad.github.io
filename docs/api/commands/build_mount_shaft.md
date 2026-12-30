# `build_mount_shaft`

Mounts a component as a shaft into a hole of any body of the design: its round face (or its shaft mount frame) goes coaxially into the hole's round wall or rim, its tip into the hole from the side the hole opens on, flush with the mouth at depth 0. One joint in the Build host (revolute by default, rigid with an angle about the axis); nothing is cut. A component mounted as a shaft already is mounted again (its edit), its shaft and hole kept when left out. With series it joins the operation of another mounted component (build_mounts' operation), which the timeline shows as one cell. One undo step.

A command of [Mount Component: a shaft into a hole](../topics/mount-component-a-shaft-into-a-hole.md). Run as `{"cmd": "build_mount_shaft", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component to mount (uid or name) |
| `angle` | number or string | mm or rad |  | no | A rigid joint's turn about the axis (a number in radians or a text with its unit): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `clearance` | number or string | mm or rad |  | no | How much smaller than the hole the shaft may be without a warning, mm (0.5 when left out): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `depth` | number or string | mm or rad |  | no | How far the tip goes into the hole past its mouth, mm; negative: out of it; 0 (flush) when left out: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `flip` | boolean |  | `false` | no | The round face's other end into the hole |
| `hole` | object |  |  | no | The hole: {"occurrence" (the path from the Build host to the hole's component, "" for the host's own bodies), "geometry" (the hole's round face, its rim or the joint origin of its mount frame) or "frame" (the name of its mount frame), "point" (the click in the Build host, which picks the end of a hole open at both ends)}; an edit keeps its record's when left out |
| `joint` | one of `revolute`, `rigid` |  |  | no | revolute (the shaft turns freely about its axis, the default) or rigid |
| `point` | array of number |  |  | no | The preview's only; the command refuses it |
| `series` | string |  |  | no | A component mounted by Mount Component (uid or name) whose operation this mount joins, on a profile or as a shaft; a shaft that is in it already stays one mount of it |
| `shaft` | object |  |  | no | The shaft's round face on the component ({"body", "face"}); left out: its shaft mount frame, or in an edit the face its record keeps |

## Example

```json
{
  "cmd": "build_mount_shaft",
  "component": "Rod",
  "depth": 5,
  "hole": {
    "geometry": {
      "body": "F2.b0",
      "face": "F3:wall"
    },
    "occurrence": "Block:1"
  },
  "shaft": {
    "body": "F4.b0",
    "face": "F4:side0"
  }
}
```

```json
{
  "cmd": "build_mount_shaft",
  "component": "Pin",
  "hole": {
    "frame": "bore",
    "occurrence": "Block:1"
  },
  "series": "Rod"
}
```

## Result

component, occurrence, joint, warnings (a shaft larger than the hole, or smaller by more than the clearance; deeper than a blind hole). The build_mount_shaft_preview query previews it. model_reference {"section": "Mount Component: a shaft into a hole"}.

as `build_mount`'s: `component`, `occurrence`, `joint`, empty `points`, `holes` and `hardware`, `warnings`; one undo step `Mount <name>` (`Edit <name>` when it mounts a shaft mount again)

## In the reference

```json
{"cmd": "build_mount_shaft", "component": "Rod",
 "shaft": {"body": "F4.b0", "face": "F4:side0"},
 "hole": {"occurrence": "Block:1", "geometry": {"body": "F2.b0", "face": "F3:wall"},
          "point": [20, 203, 1]},
 "depth": 10, "joint": "revolute"}
```

## Also described in

- [Mount Component](../topics/mount-component.md)
- [Mount Component: a shaft into a hole](../topics/mount-component-a-shaft-into-a-hole.md)
- [Placing on a hole frame](../topics/placing-on-a-hole-frame.md)
- [The mounts of one operation](../topics/the-mounts-of-one-operation.md)
- [Frames in flexible occurrences](../topics/frames-in-flexible-occurrences.md)
