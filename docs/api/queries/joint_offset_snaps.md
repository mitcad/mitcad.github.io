# `joint_offset_snaps`

Lists the values of a joint's offset at which a planar face of one side lies flush with a parallel face of the other, with the faces.

A query of [Offsets measured from faces › The joint_offset_snaps query](../topics/offsets-measured-from-faces.md#the-joint_offset_snaps-query). Asked as `{"query": "joint_offset_snaps", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "a": {
    "geometry": "xy",
    "occurrence": "Box:1"
  },
  "angle": 0,
  "b": {
    "geometry": "xy",
    "occurrence": "Plate:1"
  },
  "field": "x_offset",
  "flip": true,
  "query": "joint_offset_snaps"
}
```

## In the reference

`{"query": "joint_offset_snaps", "a": <origin>, "b": <origin>, "field": "x_offset", "angle": 0, "flip": false, "from": {"a", "b"}, "component": "Root"}` gives where a drag of one offset of a joint being made or edited lies flush: `{"snaps": [{"value", "a", "b"}], "shift"}`. Each snap is the plain offset (mm) at which a planar face of side A's component square to the offset's axis lies in the plane of a parallel planar face of side B's component, with the two faces (`a`, `b`: `occurrence` path and `geometry`), sorted, each value once; `shift` is what the offset's reference now (`from`, left out for a plain offset) adds to its value, so that a panel shows a snap at `value − shift`. `field` is `x_offset`, `y_offset` or `offset`; `angle` (radians) and `flip` as the joint has them; `component` where the origins' paths start (the active one when left out). Errors: `field: … is none of x_offset, y_offset and offset`, `angle must be finite`, an origin's error prefixed with `a:` or `b:`.

```json
{"query": "joint_offset_snaps", "a": {"occurrence": "Box:1", "geometry": "xy"}, "b": {"occurrence": "Plate:1", "geometry": "xy"}, "field": "x_offset", "angle": 0, "flip": true}
→ {"snaps": [{"value": 40, "a": {"occurrence": "Box:1", "geometry": {"body": "F2.b0", "face": …}},
              "b": {"occurrence": "Plate:1", "geometry": {"body": "F1.b0", "face": …}}}],
   "shift": 0}
```

The Joint panel asks it once per state its handles are made in: a drag of an offset's arrow snaps to these places within 10 px, and released there the row takes the two faces as its reference at 0 mm (app/COMMANDS.md, "Joint: face points, offsets from faces and icon rows"). A row measured from two planar faces at a distance d other than 0 also snaps at each `value − shift + d`, where that snap's faces lie d apart measured the same way, and released there takes them at d (from the same answer, no other query).

## Also described in

- [Gap: joints of threaded ends](../topics/gap-joints-of-threaded-ends.md)
