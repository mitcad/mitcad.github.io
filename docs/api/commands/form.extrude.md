# `form.extrude`

Extrudes cage faces along their normals.

A command of [Feature definitions › form › Form commands](../topics/feature-definitions.md#form-commands). Run as `{"cmd": "form.extrude", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `distance` | number | mm |  | yes | mm along the faces' normals; negative: inwards |
| `faces` | array of integer |  |  | yes | The faces: ids in the whole cage (a negative id is the mirror image of a stored one on a symmetric cage; form_cage lists them) |
| `form` | string |  |  | yes | The Form (its uid) |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |

## Example

```json
{
  "cmd": "form.extrude",
  "distance": 10,
  "faces": [
    3
  ],
  "form": "F1"
}
```

## Result

vertices, faces (the side faces); the faces moved keep their ids.

`vertices`, `faces` (the side faces on the edges round the selection); the faces moved keep their ids

## Refusals and errors

- An edit is one undo step (`Extrude in Form1`, `Insert Edge Loop in Form1`, ...); one that is refused (an id the cage does not have, a cage the edit would leave invalid) or whose Form would then fail to evaluate leaves the document as it was.

## In the reference

```json
{"cmd": "form.create", "primitive": {"type": "box", "size": [40, 30, 20], "segments": [2, 2, 1]}}
{"cmd": "form.extrude", "form": "F1", "faces": [3], "distance": 10}
{"cmd": "form.fill_hole", "form": "F1", "edge": [5, 6], "quads": true}
```

Every edit but `form.create` names its Form (`"form": "F3"`) and the vertices, edges and faces by their ids in the whole cage. On a symmetric cage an edit keeps the halves equal: a mirrored vertex moves its stored one by the mirror image of the motion, a vertex on the plane moves along the plane only, and extrusions and edge loops are made on the whole cage with their mirror images and the stored half cut from the result. An edit is one undo step (`Extrude in Form1`, `Insert Edge Loop in Form1`, ...); one that is refused (an id the cage does not have, a cage the edit would leave invalid) or whose Form would then fail to evaluate leaves the document as it was. With `preview` nothing changes: the answer has `preview`, the edited `cage` (as `form_cage` gives it) and its `limit` mesh (as `form_limit` gives it, 3 steps), for an editor's drag.

## Also described in

- [Feature definitions › form › Form commands](../topics/feature-definitions.md#form-commands)
