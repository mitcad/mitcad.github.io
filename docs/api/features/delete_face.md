# `delete_face`

Removes the faces of one body and heals it (the geometry kernel's defeaturing): the neighbouring faces extend, and are trimmed by each other, until they close the gap.

A feature definition of type `delete_face` is the `def` of [add_feature](../commands/add_feature.md) and [edit_feature](../commands/edit_feature.md), and what the `feature` query gives; its section: [Feature definitions › delete_face](../topics/feature-definitions.md#delete_face).

## Fields

The section below describes its fields.

## Example

```json
{
  "cmd": "add_feature",
  "def": {
    "body": "F2.b0",
    "faces": [
      "F3:fillet(E{…})"
    ],
    "type": "delete_face"
  }
}
```

## In the reference

```json
{"type": "delete_face", "body": "F2.b0", "faces": ["F3:fillet(E{…})"]}
```

Removes the faces of one body and heals it (the geometry kernel's defeaturing): the neighbouring faces extend, and are trimmed by each other, until they close the gap. The other faces keep their names.

- Where a neighbour has to grow until it meets a face that is not next to the deleted ones (the underside of an overhang deleted: the wall below it rises to the top above), the delete is tried once more with the neighbours' extensions trimmed also by the faces next to the neighbours, so the overhang goes and the faces around it lose their parts above the gap. A neighbour that grows all the way round its surface (a rounding beside the wall) keeps its seam out of its own region, and two faces of one surface that the body keeps apart (two pieces of a hole's wall meeting across its seam) are not joined into one face.
- **A wall of a closed channel.** Where the faces cannot be deleted on their own, the delete looks for a ring of faces round a thin channel through the body that a deleted face is a wall of (a tunnel whose walls meet each other at concave edges all round it, as a pipe's cut leaves beside a corner of the body): the face and two to five others, each meeting the next at an edge concave all along, those edges apart from each other (faces round one corner meet at its vertex: a channel's end). The ring's walls are deleted with the face, and so is an end face that only the walls bound (a blind channel's end). The faces at the channel's ends and beside it close it, each extended by half the walls' extent at most; the narrowest ring that gives a valid solid is taken (at most four are tried), and the result has none of the ring's faces.
- **Closed over.** Where the faces around lie on the same surfaces as the deleted faces (a region `split_face` cut out of a face), they close over them and the body keeps its shape: only the edges around the deleted faces go. The feature then has a remark (shown in the command panel while it is open, an `info` notice in the results of `add_feature` and `edit_feature`, nothing in the timeline's level): `The faces around lie on the same surfaces as the deleted faces and close over them, so the body's shape is unchanged: only the edges around the deleted faces are gone.` It is given where points inside each deleted face (every face the name stands for) all lie within 1e-5 mm of the healed body's faces; a kernel that cannot list or measure the points says nothing.
- A rounding between faces a file stores as B-splines (planar B-spline patches, an extruded side as a B-spline surface closed but not periodic round the outline) is taken away as on a body of planes.
- Several parts deleted together (faces that do not touch each other) are closed each as it is alone, so their order in `faces` does not change the body, also where they border one free-form face and one of them is many times longer than another.
- Refused, the body keeping its faces: "the faces cannot be deleted: the neighbouring faces do not close the gap" (two opposite sides of a box), "a face could not be deleted".

The `.f3d` import reads the file's deletes so (an overhang's underside, a channel's wall) as parametric items checked against the file's states.
