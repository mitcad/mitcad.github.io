# `form_limit`

Gives the limit surface of a Form's control cage as a triangle mesh, for a quick preview.

A query of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Asked as `{"query": "form_limit", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `uid` |  |  |  |  | (a Form) or `cage` (a cage as the definition has it) |
| `levels` |  |  | `3` | no | (1 to 5, default 3) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

a triangle mesh of the limit surface without the kernel: `positions` and `normals` (flat x, y, z), `triangles` (flat, three indices each, counter-clockwise seen from outside), `faces` (each triangle's cage face id), `closed`

## Refusals and errors

- An edit is one undo step (`Extrude in Form1`, `Insert Edge Loop in Form1`, ...); one that is refused (an id the cage does not have, a cage the edit would leave invalid) or whose Form would then fail to evaluate leaves the document as it was.

## In the reference

Every edit but `form.create` names its Form (`"form": "F3"`) and the vertices, edges and faces by their ids in the whole cage. On a symmetric cage an edit keeps the halves equal: a mirrored vertex moves its stored one by the mirror image of the motion, a vertex on the plane moves along the plane only, and extrusions and edge loops are made on the whole cage with their mirror images and the stored half cut from the result. An edit is one undo step (`Extrude in Form1`, `Insert Edge Loop in Form1`, ...); one that is refused (an id the cage does not have, a cage the edit would leave invalid) or whose Form would then fail to evaluate leaves the document as it was. With `preview` nothing changes: the answer has `preview`, the edited `cage` (as `form_cage` gives it) and its `limit` mesh (as `form_limit` gives it, 3 steps), for an editor's drag.

## Also described in

- [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md)
