# `form.symmetry`

Makes the cage symmetric about a plane, or takes the symmetry away; refused when a face crosses the plane.

A command of [Form: subdivision surfaces from a control cage: `form` and `form.*`](../topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md). Run as `{"cmd": "form.symmetry", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `form` | string |  |  | yes | The Form (its uid) |
| `center` | array of number |  |  | no | Where an axis name puts the plane; left out: the middle of the cage's box |
| `plane` | one of `x`, `y`, `z` or object or null |  |  | no | The plane; null (or left out): none, the mirrored half becomes the cage's own |
| `preview` | boolean |  | `false` | no | Nothing changes: the answer has the edited cage and its limit mesh (3 steps), for an editor's drag |

## Example

```json
{
  "cmd": "form.symmetry",
  "form": "F1",
  "plane": "x"
}
```

```json
{
  "cmd": "form.symmetry",
  "form": "F1",
  "plane": null
}
```

## Result

refused when a face crosses the plane (`a face of the cage crosses the symmetry plane: insert an edge loop on the plane first`)

## Refusals and errors

- refused when a face crosses the plane (`a face of the cage crosses the symmetry plane: insert an edge loop on the plane first`)
- Makes the cage symmetric about a plane, or takes the symmetry away; refused when a face crosses the plane.
