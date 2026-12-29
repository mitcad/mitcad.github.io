# `cam_tool_shape`

Gives a CAM tool as it would be kept, with the outlines of a turning tool's insert and holder, or a milling tool's outline and its holder of the holder library.

A query of [CAM: tool shapes, holders, machine tables and fixtures](../topics/cam-tool-shapes-holders-machine-tables-and-fixtures.md). Asked as `{"query": "cam_tool_shape", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `tool` |  |  |  |  | (as `cam_tool_put`'s) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "query": "cam_tool_shape",
  "tool": {
    "diameter": "6 mm",
    "flutes": 3,
    "name": "6 mm flat end mill",
    "number": 3,
    "shape": {
      "kind": "flat"
    }
  }
}
```

## Result

`{tool, back_angle, insert, holder, nose_radius_from_code, outline: {insert, holder}}`: the tool as `cam_tool_put` would keep it, resolved by the same rules and refused in the same words; for a turning tool or boring bar with an insert, its back angle (180 − approach − tip, degrees: the steepest wall falling towards the chuck it can follow down without its trailing edge cutting the wall behind it), the codes as read (`insert`: `{text, shape, shape_name, tip_angle, clearance, edge_length, inscribed_circle, thickness, nose_radius}`, `holder`: `{text, bar, clamping, shape, style, approach_angle, hand, size}`, null without a code), whether the nose radius is the insert code's, and the outline of the insert and of its holder as `[x, z]` polygons from the controlled point: a boring bar below the axis (the bore's side), a left-hand tool towards −Z ([CAM: a turning tool's insert and holder](../topics/cam-a-turning-tools-insert-and-holder.md)). For a grooving, parting or threading tool `tool` and `outline`: its insert and holder from the same point (a grooving or parting insert's corner towards the chuck, a threading insert's tip), to size in the insert's width and corners or the thread's angle and tip, the depth of cut and the holder's size, the rest in usual proportions; right hand, or left hand when the part number (without one, the name) starts with a left-hand holder's or insert's code such as MGEHL, SEL or 16EL. For a turning tool or boring bar without an insert only `tool`, and for a milling tool `profile`: its revolved outline as `[r, h]` points in millimetres from the tip up (tip, neck, shank; null for a router bit), `tool_holder`: its holder of the holder library as `cam_holders` gives it (null without one) and `holder_note`: a shank outside what the holder grips ("BT40-ER16-70 grips shanks of 1 to 10 mm, not 12 mm.") or a holder named in words ("Shrink fit is not in the holder library: the simulation draws the machine's spindle nose above the tool."), null otherwise. Nothing is kept, and the design is unchanged

## Refusals and errors

- `{tool, back_angle, insert, holder, nose_radius_from_code, outline: {insert, holder}}`: the tool as `cam_tool_put` would keep it, resolved by the same rules and refused in the same words; for a turning tool or boring bar with an insert, its back angle (180 − approach − tip, degrees: the steepest wall falling towards the chuck it can follow down without its trailing edge cutting the wall behind it), the codes as read (`insert`: `{text, shape, shape_name, tip_angle, clearance, edge_length, inscribed_circle, thickness, nose_radius}`, `holder`: `{text, bar, clamping, shape, style, approach_angle, hand, size}`, null without a code), whether the nose radius is the insert code's, and the outline of the insert and of its holder as `[x, z]` polygons from the controlled point: a boring bar below the axis (the bore's side), a left-hand tool towards −Z ([CAM: a turning tool's insert and holder](../topics/cam-a-turning-tools-insert-and-holder.md)).

## Also described in

- [CAM: a turning tool's insert and holder](../topics/cam-a-turning-tools-insert-and-holder.md)
- [CAM: a lathe tool's own offset number](../topics/cam-a-lathe-tools-own-offset-number.md)
