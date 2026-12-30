# `drafting_overkill`

Removes duplicates among entities of a drawing's model space, or with sheet a sheet's paper space, as one undo step: entities agreeing within tolerance and in their properties (those ignored aside), the first in draw order staying; collinear lines and arcs of one circle within another erased, overlapping ones combined (overlaps), meeting ones too (end_to_end). Bound entities stay.

A command of [2D drafting › Purge, audit and overkill › `drafting_overkill`](../topics/2d-drafting.md#drafting_overkill). Run as `{"cmd": "drafting_overkill", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` | string |  |  | yes | The drawing, by id (D1) or name |
| `end_to_end` | boolean |  |  | no | Whether lines and arcs meeting end to end are combined; left out, false |
| `handles` | array of string |  |  | no | The entities to compare; left out, every entity of the space |
| `ignore` | array of one of `color`, `layer`, `linetype`, `linetype_scale`, `lineweight`, `transparency`, `plot_style` |  |  | no | Properties left out of the comparison |
| `overlaps` | boolean |  |  | no | Whether partly overlapping lines and arcs are combined; left out, true |
| `sheet` | integer |  |  | no | A sheet (from 0): its paper space; left out, the model space |
| `tolerance` | number |  |  | no | How far numbers may be apart and agree, in the space's unit; left out, 0.000001 |

## Example

```json
{
  "cmd": "drafting_overkill",
  "drawing": "D1"
}
```

```json
{
  "cmd": "drafting_overkill",
  "drawing": "D1",
  "end_to_end": true,
  "handles": [
    "2A",
    "2B"
  ],
  "ignore": [
    "layer"
  ],
  "sheet": 0,
  "tolerance": 0.01
}
```

## Result

drawing, duplicates, combined, changed, message.

## Refusals and errors

- duplicates, of one kind and agreeing within `tolerance` (0.000001 when left out; a negative one is refused) and in their properties (`ignore`: `color`, `layer`, `linetype`, `linetype_scale`, `lineweight`, `transparency`, `plot_style`), a line drawn the other way round too: the first in draw order stays;

## In the reference

```json
{"cmd": "drafting_overkill", "drawing": "D1", "sheet": 0, "handles": ["2A", "2B"],
 "tolerance": 0.01, "ignore": ["layer"], "end_to_end": true}
```

- Compares the entities given (`handles`; every entity of the space when left out; `sheet` from 0 for a sheet's paper space, else the model space):
  - duplicates, of one kind and agreeing within `tolerance` (0.000001 when left out; a negative one is refused) and in their properties (`ignore`: `color`, `layer`, `linetype`, `linetype_scale`, `lineweight`, `transparency`, `plot_style`), a line drawn the other way round too: the first in draw order stays;
  - collinear lines and arcs of one circle: one within another is erased; partly overlapping ones are combined (`overlaps`, true when left out), and ones meeting end to end too (`end_to_end`, false when left out); the longest is made to reach over the others; arcs closing the circle become a circle.
- An entity bound to others (a hatch's boundary, a dimension's measured entity, an entity under a constraint) is never erased or changed: of two duplicates it stays.
- Answer: `drawing`, `duplicates`, `combined` (erased), `changed` (grown), `message`. Undo label `Overkill in the model space of Drawing1`.

On the command line: **Purge** asks `Unused entries to purge` (All, Layers, Line Types, Text Styles, Dimension Styles, Blocks, Multiline Styles, Multileader Styles, Table Styles, Groups, Zero-Length Geometry, Empty Texts; All by Enter, the named kinds), then for table entries `Names to purge (* for all)`, several separated by commas; the report: `Purged` and a row per kind. **Audit** asks `Fix the defects found?` (No by Enter: the check alone); the report: `Defects found` and a row per defect found, `1 found`, `1 fixed`. **Overkill** asks `Select entities to remove duplicates from`, then `Press Enter to remove the duplicates, or change a setting` (Tolerance, Ignore, Overlaps, End to End; Ignore lists the properties ignored and switches the one picked); the report: `Entities erased`, `Duplicates`, `Overlaps combined`. Purge keeps the layers the sheets' model space views freeze.
