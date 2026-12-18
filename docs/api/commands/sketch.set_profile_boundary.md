# `sketch.set_profile_boundary`

Profile Boundary: curves of the face outline a sketch got when it was made (a projection marked automatic) bound profiles as the user's own curves do, or no longer. A chosen circle of the outline inside an area the user's curves close (an inset of the outline) makes a hole in it; the curves stay linked to the face's edges. The choice is saved in the projection's boundaries. Refused in words for a curve that is not of the automatic outline.

A command of [Profiles › Profile Boundary](../topics/profiles.md#profile-boundary). Run as `{"cmd": "sketch.set_profile_boundary", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `curves` | array of string |  |  | yes | The outline's curves (c<n>) |
| `sketch` | string |  |  | yes | The sketch (a planar sketch's uid) |
| `boundary` | boolean |  | `true` | no | They bound profiles |

## Example

```json
{
  "cmd": "sketch.set_profile_boundary",
  "curves": [
    "c12",
    "c14"
  ],
  "sketch": "F3"
}
```

## Result

the editing commands' fields; one undo step `Profile Boundary in Sketch3`; a curve that is not of the automatic outline (a drawn curve, a projection the user made, which bounds profiles already) is refused in words (`only curves of the face's outline that the sketch got when it was made can be chosen to bound profiles`, the curve's id in the detail) and nothing changes

## Refusals and errors

- the editing commands' fields; one undo step `Profile Boundary in Sketch3`; a curve that is not of the automatic outline (a drawn curve, a projection the user made, which bounds profiles already) is refused in words (`only curves of the face's outline that the sketch got when it was made can be chosen to bound profiles`, the curve's id in the detail) and nothing changes
- Refused in words for a curve that is not of the automatic outline.

## Also described in

- [Sketch commands › Sketch offsets › An outward offset of the automatic face outline bounds a band](../topics/sketch-commands.md#an-outward-offset-of-the-automatic-face-outline-bounds-a-band)
- [Profiles › Profile selections](../topics/profiles.md#profile-selections)
