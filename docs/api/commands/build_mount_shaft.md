# `build_mount_shaft`

Mounts a component as a shaft into a hole of any body of the design: its round face (or its shaft mount frame) goes coaxially into the hole's round wall or rim, its tip into the hole from the side the hole opens on, flush with the mouth at depth 0. One joint in the Build host (revolute by default, rigid with an angle about the axis); nothing is cut. A component mounted as a shaft already is mounted again (its edit), its shaft and hole kept when left out. One undo step.

A command of [Mount Component: a shaft into a hole › `build_mount_shaft`](../topics/mount-component-a-shaft-into-a-hole.md#build_mount_shaft). Run as `{"cmd": "build_mount_shaft", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | yes | The component to mount (uid or name) |
| `angle` | number or string | mm or rad |  | no | A rigid joint's turn about the axis (a number in radians or a text with its unit): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `clearance` | number or string | mm or rad |  | no | How much smaller than the hole the shaft may be without a warning, mm (0.5 when left out): a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `depth` | number or string | mm or rad |  | no | How far the tip goes into the hole past its mouth, mm; negative: out of it; 0 (flush) when left out: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `flip` | boolean |  | `false` | no | The round face's other end into the hole |
| `hole` | object |  |  | no | The hole: {"occurrence" (the path from the Build host to the hole's component, "" for the host's own bodies), "geometry" (the hole's round face or its rim), "point" (the click in the Build host, which picks the end of a hole open at both ends)}; an edit keeps its record's when left out |
| `joint` | one of `revolute`, `rigid` |  |  | no | revolute (the shaft turns freely about its axis, the default) or rigid |
| `point` | array of number |  |  | no | The preview's only; the command refuses it |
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

## Result

component, occurrence, joint, warnings (a shaft larger than the hole, or smaller by more than the clearance; deeper than a blind hole). The build_mount_shaft_preview query previews it. model_reference {"section": "Mount Component: a shaft into a hole"}.

## Refusals and errors

- A Build part or a component mounted on a profile is refused in words.
- `shaft`: the shaft's round face on the component (a cylinder face with the material inside; a hole's wall is refused in words).
- Left out: the component's `shaft` mount frame (*Mount frames*: on its axis where it bears on the hole's rim, z towards its tip), refused in words when it has none.
- A hole in the component mounted itself is refused in words.
- `point` (top level): the preview's only, refused by the command.
- `build_mount_edit` (and Build's edit of a mounted component) mounts it again with the fields given over its record's (`hole`, `flip`; a profile mount's field is refused in words: `a shaft mount is changed by its shaft, hole, depth, joint, angle, flip and clearance`).
- A repeat or a pattern of a shaft mount is refused in words.
- The setup's refusal of a round face (`build_mount_setup`, Mount Face): `the face picked is round: a component picked by a round face is mounted as a shaft into a hole, without a mount setup; click the hole to put it in` instead of `the mount face is flat`.

## In the reference

```json
{"cmd": "build_mount_shaft", "component": "Rod",
 "shaft": {"body": "F4.b0", "face": "F4:side0"},
 "hole": {"occurrence": "Block:1", "geometry": {"body": "F2.b0", "face": "F3:wall"},
          "point": [20, 203, 1]},
 "depth": 10, "joint": "revolute"}
```

- `component`: the component to mount (uid or name). A component mounted as a shaft already is mounted again: the edit (one undo step `Edit <name>`, the same joint edited), its `shaft` and `hole` kept from its record when left out, the other fields as given (their defaults when left out). A Build part or a component mounted on a profile is refused in words.
- `shaft`: the shaft's round face on the component (a cylinder face with the material inside; a hole's wall is refused in words). Its tip, the end that goes in, is the end its axis points to; `flip` takes the other end. Left out: the component's `shaft` mount frame (*Mount frames*: on its axis where it bears on the hole's rim, z towards its tip), refused in words when it has none.
- `hole`: `occurrence`, the path from the Build host to the hole's component (`""` for the host's own bodies); `geometry`, the hole's round wall (a cylinder face with the material outside) or its rim (a round edge); `point`, the click in the Build host's coordinates. A wall opens at the end past which its body has no material (probed one radius past each end of the wall on its axis, so that a drill point counts as closed): a blind hole from its open end; a hole open at both ends at the end nearer `point` (without it, the end its axis points to). A rim opens where it is, into the round wall of its diameter it bounds, else away from the flat face it lies on. A hole in the component mounted itself is refused in words.
- `depth` (mm or a text with its unit): how far the tip goes into the hole past its mouth; 0, the default, puts the tip's end flush with the mouth; negative leaves it out by that much.
- `joint`: `revolute` (the default: the shaft turns freely about its axis) or `rigid`; `angle`, a rigid joint's turn about the axis (a number in radians, or a text with its unit).
- `clearance` (mm, 0.5 when left out): how much smaller than the hole the shaft may be without a warning.
- `point` (top level): the preview's only, refused by the command.

The joint: side `a` on the shaft (the round edge at its tip, else a fixed frame there; with the shaft frame, that frame), side `b` on the hole (the round edge at its mouth, else a fixed frame there, in the hole component's coordinates), so that both follow their geometry's edits; `offset` the depth and `flip` set so that the tip's way points into the hole along its axis.

Warnings (answer `warnings`, in words; the mount is made): the shaft larger than the hole (`The shaft (Ø8 mm) is larger than the hole (Ø7.8 mm): it does not fit.`), smaller by more than the clearance (`The shaft (Ø8 mm) is 2 mm smaller than the hole (Ø10 mm), more than the clearance of 0.5 mm.`), deeper than a blind hole (`The shaft goes 5 mm deeper than the hole, which is 15 mm deep.`). With the shaft frame, its `diameter` (when it gives one) is the shaft's.

Answer: as `build_mount`'s (`component`, `occurrence`, `joint`, empty `points`, `holes` and `hardware`, `warnings`).

The record: the component's Build record (role `mounted`) keeps the joint and no `adds`, its `mount` the fields with `kind` `shaft` (`build_mounts`' `mount.kind`). `build_mounts` lists it, the timeline's mount cell holds its joint, `build_mount_dissolve` and `build_mount_remove` take it as any mount. `build_mount_edit` (and Build's edit of a mounted component) mounts it again with the fields given over its record's (`hole`, `flip`; a profile mount's field is refused in words: `a shaft mount is changed by its shaft, hole, depth, joint, angle, flip and clearance`). A repeat or a pattern of a shaft mount is refused in words. Replace Component of a shaft-mounted component needs no mount setup: the record goes to the replacement with its joint as Replace kept it, without the old component's round face (its edit then uses the replacement's shaft frame, or a face picked anew).

The setup's refusal of a round face (`build_mount_setup`, Mount Face): `the face picked is round: a component picked by a round face is mounted as a shaft into a hole, without a mount setup; click the hole to put it in` instead of `the mount face is flat`.

## Also described in

- [Mount Component: a shaft into a hole › `build_mount_shaft_preview` (query)](../topics/mount-component-a-shaft-into-a-hole.md#build_mount_shaft_preview-query)
