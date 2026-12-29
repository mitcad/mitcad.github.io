# `sheet_folding`

Gives a sheet-metal body at a stage of its folding, between its flat pattern and the finished part: by a percentage or by a fold's number and angle, with each fold's angle there, the volume and box, its triangles when asked for, and the first stage at which the sheet runs into itself.

A query of [Insert Sheet Parts › sheet_swept_flange › Folding: a sheet between its flat pattern and the finished part](../topics/insert-sheet-parts.md#folding-a-sheet-between-its-flat-pattern-and-the-finished-part). Asked as `{"query": "sheet_folding", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "body": "F3.b0",
  "percent": 40,
  "query": "sheet_folding"
}
```

```json
{
  "body": "F3.b0",
  "collision": true,
  "degrees": 45,
  "fold": 2,
  "query": "sheet_folding"
}
```

## Refusals and errors

- **Refused**, in words: a body that is no sheet or whose Flat Pattern is not valid, a sheet with no folds, one laid flat approximately (by triangles), one folded along a curved line or with a swept flange, a ring of walls that does not stay closed while its folds turn, a fold there is not and an angle past the fold's own.

## In the reference

The `sheet_folding` query gives a sheet body at a stage of its folding. It reads the body and its Flat Pattern as they are (a new item's settings when it has none) and changes nothing.

```json
{"query": "sheet_folding", "body": "F3.b0", "percent": 40}
{"query": "sheet_folding", "body": "F3.b0", "fold": 2, "degrees": 45, "collision": true}
```

| Field | Meaning |
|---|---|
| `body` | the sheet-metal body |
| `percent` | the place on the way: 0 the flat pattern, 100 (the default) the finished part. Each step has an equal part of it |
| `fold`, `degrees` | instead of `percent`: a fold by its number in the Bend Order turned by so many degrees (its whole angle when left out), the folds before it done |
| `together` | true: every fold by the same share of its angle. Not with `fold` |
| `mesh` | `none` (the default), `full` (lists), `packed` (base64 of 32-bit little-endian numbers) or `moved` (packed `points` and `normals` alone: the triangles are the same at every stage) |
| `collision` | true: also look for the first stage, from the flat pattern to this one, at which the sheet runs into itself |

The answer:

| Field | Meaning |
|---|---|
| `percent`, `together`, `steps` | the place, and how many steps the folding has |
| `folds` | each fold: `number` in the Bend Order (null without a bend line, and for rolled and formed faces together), `bend`, `degrees` in the finished part (signed as the bend's angle), `turned` at this stage, `open` (an Unfold leaves it flat), `from` and `to` (the part of the way it turns in, percent) |
| `fold` | the step under way: `step`, `numbers`, `degrees` now, `of` the whole angle, `walls` (indices of the bends and faces that turn); null with `together` |
| `volume`, `bounds` | of the stage, mm³ and mm, in the body's component |
| `notes` | what the stage does not show, or shows another way, in words |
| `mesh` | `points`, `normals`, `triangles`, `owners` (each triangle's panel or bend), `lines` (the sheet's edges as pairs of points), `walls` (`domain` and `name` of each owner) |
| `collision` | null, or the first one: `percent`, `fold` as above, `at` (where they meet), `walls` (the two: `owner`, `domain`, `name`) |
| `collision_notes` | what the search does not look at, in words |

**The stage.** A bend turned by the share `s` of its angle lies on the neutral radius `Rn / s`, so its developed length `BA = |angle| Rn` is the same at every stage whatever the allowance method; at 0 it is the Flat Pattern's strip and at 100 the bend's cylinder. A stage's volume differs from the part's by `BA width t (t/2 - K t) / Rn (1 - s)` for each bend. A rolled face turns the same way, a cone and a lofted transition strip by strip between their generators or rulings; both ends are exact. Folds on one line that hold the same two walls turn together.

**The collision.** The walls are looked at 0.01 mm in from their surfaces and free edges, so that walls that only touch pass. Tools and dies are not looked at. With `collision` a live query runs as a model job ([Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)).

**Refused**, in words: a body that is no sheet or whose Flat Pattern is not valid, a sheet with no folds, one laid flat approximately (by triangles), one folded along a curved line or with a swept flange, a ring of walls that does not stay closed while its folds turn, a fold there is not and an angle past the fold's own.

## Also described in

- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
