# `drafting_add_constraint`

Adds a constraint to entities of a drawing's 2D drafting and solves its group, one undo step. Geometric: coincident, collinear, concentric, fix, parallel, perpendicular, horizontal, vertical, tangent, symmetric (two parts and a line), equal. Dimensional: aligned, horizontal_distance, vertical_distance, angular, radius, diameter, named d1, ang1, rad1, dia1 with an expression of the design's parameters and the drawing's other dimensional constraints (lengths in the drawing's unit, angles in degrees). Refused when it cannot hold with the constraints there or they hold it already.

A command of [2D drafting › `drafting_add_constraint`](../topics/2d-drafting.md#drafting_add_constraint). Run as `{"cmd": "drafting_add_constraint", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `kind` | one of `coincident`, `collinear`, `concentric`, `fix`, `parallel`, `perpendicular`, `horizontal`, `vertical`, `tangent`, `symmetric`, `equal`, `aligned`, `horizontal_distance`, `vertical_distance`, `angular`, `radius`, `diameter` |  |  | yes |  |
| `refs` | array of object |  |  | yes | The parts it holds, in order |
| `expression` | string |  |  | no | A dimensional constraint's value or expression (width/2, d1*2); left out, its value as drawn |
| `form` | one of `dynamic`, `annotational` |  |  | no | Dynamic: shown at a fixed size on the screen, not plotted; annotational: drawn with a dimension style and plotted |
| `name` | string |  |  | no | A dimensional constraint's name; left out, the next free one (d3) |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |
| `style` | string |  |  | no | An annotational constraint's dimension style, by name or handle |
| `text_at` | array of number |  |  | no | Where its value is shown, in the space's coordinates |

## Example

```json
{
  "cmd": "drafting_add_constraint",
  "drawing": "D1",
  "kind": "horizontal",
  "refs": [
    {
      "entity": "2A"
    }
  ]
}
```

```json
{
  "cmd": "drafting_add_constraint",
  "drawing": "D1",
  "expression": "width/2",
  "kind": "aligned",
  "refs": [
    {
      "entity": "2A",
      "part": "start"
    },
    {
      "entity": "2B",
      "part": "end"
    }
  ]
}
```

## Result

drawing, constraint, groups (dof, fully_constrained, redundant, conflicting, solved).

## Refusals and errors

- Refused when it cannot hold with the constraints there or they hold it already.

## In the reference

```json
{"cmd": "drafting_add_constraint", "drawing": "D1", "kind": "aligned",
 "refs": [{"entity": "2A", "part": "start"}, {"entity": "2B", "part": "end"}],
 "expression": "width/2"}
```

- `sheet` (from 0): its paper space; else the model space. `expression`, `name`, `form`, `style` (an annotational one's dimension style, by name or handle), `text_at`: a dimensional one's.
- The `expression` follows the design's parameters, and the tables it looks values up in itself (`INDEX(Sizes.Value; 1)`): an edit of a cell or an import of the table's CSV gives the constraint its new value and solves its group again, in the edit's undo step.
- One undo step, `Add Aligned constraint to Drawing1`. Answer: `drawing`, `constraint` (`handle`, `kind`, `refs`, `dimensional` with `name`, `expression`, `value`: drawing unit or radians, `form`), `groups` (as `drafting_constraints`).

## Also described in

- [2D drafting: Sketch Mode's Dimension on the Model tab](../topics/2d-drafting-sketch-modes-dimension-on-the-model-tab.md)
