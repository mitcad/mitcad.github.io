# `plan_saw_cuts`

A saw plan: rectangular sheet parts cut from sheets with straight cuts from edge to edge, for a table or panel saw, on the fewest sheets; then the largest useful piece is left over in one, with the least sawing (sheets ripped into strips, few cuts and fence settings). Without drawing a new plan of every visible sheet part of the design, kept in the component's Drawings folder with a page for each different sheet; with drawing that plan with the given fields changed. With drawing alone the plan is computed again from the design as it is now. Parts of each thickness and material get sheets of their own. The grain runs along a sheet's longer side.

A command of [Saw plans: plan_saw_cuts, saw_plan and search_saw_savings](../topics/saw-plans-plan_saw_cuts-saw_plan-and-search_saw_savings.md). Run as `{"cmd": "plan_saw_cuts", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `component` | string |  |  | no | The component whose Drawings folder a new plan goes to; the root when left out |
| `drawing` | string |  |  | no | The saw plan to change, by id or name; left out, a new one |
| `kerf` | number or string | mm or rad |  | no | The saw's kerf; 4 mm in a new plan: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `name` | string |  |  | no | Its name |
| `narrow` | number or string | mm or rad |  | no | A strip over narrower than this is warned about; 10 mm in a new plan: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |
| `parts` | array or null |  |  | no | The parts; null, or left out of a new plan, for every visible sheet part of the design |
| `stocks` | array of object |  |  | no | The sheets there are; one of 1220 x 2440 when a new plan gives none |
| `trim` | number or string | mm or rad |  | no | What is trimmed off each edge of a sheet first; 0 in a new plan: a number in mm (a length) or radians (an angle), or text read as an expression with units and parameters ("40 mm", "w / 2", "90 deg") |

## Example

```json
{
  "cmd": "plan_saw_cuts",
  "stocks": [
    {
      "height": 2440,
      "width": 1220
    }
  ]
}
```

```json
{
  "cmd": "plan_saw_cuts",
  "drawing": "Saw Plan 1"
}
```

## Result

drawing, name, component, count, groups (thickness, material, count, bound, optimal, used, largest_left_over, sheets with their parts, steps and notes), warnings.

## Refusals and errors

- A part that is not a rectangle is refused unless `around` saws the rectangle around it.
- A part larger than every sheet is refused by name.

## In the reference

A saw plan is a cut sheet of another kind: rectangular sheet parts cut from sheets with straight cuts from edge to edge, as a table or panel saw cuts them. It lies among the drawings (`kind` `cut_sheet`, `saw_plan` true) with a page for each different sheet. Cut sheets of outlines are laid out as before.

```json
{"cmd": "plan_saw_cuts", "name": "Plywood", "kerf": 4, "trim": 0,
 "stocks": [{"width": 1220, "height": 2215, "count": 10}],
 "parts": [{"body": "F3.b0", "grain": "length"}, {"body": "F4.b0", "count": 14},
           {"body": "F5.b0", "left_out": true}]}
{"cmd": "plan_saw_cuts", "drawing": "D1"}
{"cmd": "search_saw_savings", "drawing": "D1", "parameter": "depth", "from": 600, "to": 610, "step": 1}
{"cmd": "export_saw_plan", "drawing": "D1", "path": "plan.pdf"}
```

`plan_saw_cuts` without `drawing` makes a plan, of every visible sheet part when `parts` is left out; with it, the fields given are changed and the plan is computed again, with `drawing` alone from the design as it is now.

| Field | Meaning | A new plan's |
|---|---|---|
| `stocks` | The sheets there are: `width`, `height`, `count` (for each thickness and material; as many as needed when left out), `thickness` (only for parts of it) | one of 1220 × 2440 |
| `kerf` | What the saw takes away | 4 mm |
| `trim` | What is sawn off each edge of a sheet first | 0 |
| `narrow` | A strip over narrower than this is warned about | 10 mm |
| `parts` | `body`, `count` (the design's when left out), `grain`, `left_out`, `around` | every visible sheet part |

`grain` is the side of the part that runs along the sheet's longer side: `length`, `width` or `free`. A part `left_out` is listed, not sawn. A part that is not a rectangle is refused unless `around` saws the rectangle around it. Lengths may be expressions with parameters. Parts of each thickness and material get sheets of their own.

The layout takes the fewest sheets (of several sizes then the least area), then leaves the largest piece over in one when it is at least a quarter of its sheet, then has the least sawing: few cuts and fence settings, a sheet ripped into strips rather than cut across whole. The same plan always gives the same layout. `bound` is a number of sheets no plan can go below: `optimal` says that `count` reaches it. A part larger than every sheet is refused by name.

The answer, and the query `{"query": "saw_plan", "drawing": "D1"}`: `count`, `groups` (`thickness`, `material`, `count`, `bound`, `optimal`, `used`, `largest_left_over`, `sheets` with `title`, `copies`, `parts`, `left_over`, `steps` and `notes`), `warnings`; the query also has the plan's fields, `not_in_plan` (visible sheet parts the plan does not know), `out_of_date` (what has changed since it was computed) and `plates_to_convert`. The query `saw_plan_parts` answers what a new plan would start with.

`search_saw_savings` tries a parameter's values and answers `values` (`value`, `sheets`, `bound`, or a `problem`) and `changes`, where the number of sheets changes (`last`, `sheets`, `next`, `next_sheets`). The design is as it was afterwards. `export_saw_plan` writes the pages as a PDF; `export_drawing` writes them as PDF or SVG.
