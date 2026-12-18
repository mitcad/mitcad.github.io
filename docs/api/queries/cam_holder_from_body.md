# `cam_holder_from_body`

Gives the tool holder a body would save as: modelled with its axis on Z, the gauge line on the XY plane and the holder down along -Z; its outline, gauge length and diameter.

A query of [CAM: a turning tool's insert and holder](../topics/cam-a-turning-tools-insert-and-holder.md). Asked as `{"query": "cam_holder_from_body", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `body` |  |  |  |  |  |
| `deviation` | value | mm |  | no | (optional, mm) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`{name, gauge_length, diameter, outline, triangles}` (TL6b, Save as Holder…): the holder a body makes, modelled as it sits in the spindle (its axis on Z, the gauge line on the XY plane, the holder down along −Z; one drawn standing nose up on XY is turned over): `outline` its revolved outline below the gauge line, `[r, h]` mm up from the nose's face, starting and ending on the axis; `name` the body's. Meshed within `deviation`, else the finest of 0.01 to 0.2 mm whose mesh has at most 20,000 triangles. Refused in words when nothing is below the gauge line, it is not round about Z, or its mesh has more than 100,000 triangles. The design is unchanged

## Refusals and errors

- Refused in words when nothing is below the gauge line, it is not round about Z, or its mesh has more than 100,000 triangles.

## Also described in

- [CAM: posts of your own and the changed lines of a repeat post](../topics/cam-posts-of-your-own-and-the-changed-lines-of-a-repeat-post.md)
