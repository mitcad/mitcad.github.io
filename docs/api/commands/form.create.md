# `form.create`

Adds a Form at the timeline marker: a body whose surface is the Catmull-Clark limit surface of a control cage made from a primitive (a solid when the cage is closed, a surface body when open).

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.create", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `primitive` | object | mm |  | yes | The cage it starts from, by its type: box {size [x, y, z], segments [nx, ny, nz] (default 1 each)}, cylinder about z {diameter, height, segments (round, default 8), rows (default 1)}, sphere {diameter, segments (default 2)}, plane facing +z {size [x, y], segments [nx, ny]}, face {body, face, thickness} (a planar face's outline; with thickness a slab), cage {cage} (a cage given whole), kept_cage {body} (the cage kept with an imported body); sizes in mm |
| `center` | array of number | mm | `[0,0,0]` | no | Where a box, cylinder, sphere or plane is centred, mm (a face's outline stays where it is) |
| `name` | string |  |  | no | Its name; default the next Form<n> |
| `operation` | one of `new_body`, `join`, `cut`, `intersect`, `new_component` |  | `new_body` | no | What it does with the bodies (an open cage: new_body only) |
| `participants` | array of string |  |  | no | The bodies (F2.b0) a join, cut or intersect acts on |
| `symmetry` | one of `x`, `y`, `z` or object |  |  | no | A symmetry plane; with an axis name the primitive's segments along it are made even so that vertices lie on it: "x", "y" or "z" (the plane square to that axis through center), or {"origin": [x, y, z], "normal": [x, y, z]} (the half on the side the normal points to is kept) |

## Example

```json
{
  "cmd": "form.create",
  "primitive": {
    "segments": [
      2,
      2,
      1
    ],
    "size": [
      40,
      30,
      20
    ],
    "type": "box"
  }
}
```

```json
{
  "cmd": "form.create",
  "name": "Handle",
  "primitive": {
    "diameter": 30,
    "height": 50,
    "type": "cylinder"
  },
  "symmetry": "x"
}
```

## Result

uid, name, vertices, faces (the stored half's counts), closed, error when the Form failed.

`uid`, `name` (`Form1`), `vertices`, `faces` (the stored half's counts), `closed`, `error` when the Form failed

## Refusals and errors

- An edit is one undo step (`Extrude in Form1`, `Insert Edge Loop in Form1`, ...); one that is refused (an id the cage does not have, a cage the edit would leave invalid) or whose Form would then fail to evaluate leaves the document as it was.

## In the reference

Every edit but `form.create` names its Form (`"form": "F3"`) and the vertices, edges and faces by their ids in the whole cage. On a symmetric cage an edit keeps the halves equal: a mirrored vertex moves its stored one by the mirror image of the motion, a vertex on the plane moves along the plane only, and extrusions and edge loops are made on the whole cage with their mirror images and the stored half cut from the result. An edit is one undo step (`Extrude in Form1`, `Insert Edge Loop in Form1`, ...); one that is refused (an id the cage does not have, a cage the edit would leave invalid) or whose Form would then fail to evaluate leaves the document as it was. With `preview` nothing changes: the answer has `preview`, the edited `cage` (as `form_cage` gives it) and its `limit` mesh (as `form_limit` gives it, 3 steps), for an editor's drag.

## Also described in

- [Forms from imported cages](../topics/forms-from-imported-cages.md)
- [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md)
