# `tolerance_stack`

Gives the least and largest gap a chain of dimensions leaves within their tolerances, in the worst case, by statistics and by simulation, for a kept tolerance stack or a given definition: whether each passes, which rows matter most, whether they add up to the gap in the model, and what stops a row.

A query of [Tolerance stack](../topics/tolerance-stack.md). Asked as `{"query": "tolerance_stack", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "name": "ToleranceStack1",
  "query": "tolerance_stack"
}
```

## Refusals and errors

- `add_analysis` and `edit_analysis` refuse a row whose pick is gone, an expression that gives no length and a least gap over the largest.
- A row that does not run along the direction is refused in words: a face or an edge that slants, an annotation or a sketch's dimension that measures another way, an extrusion's distance along another direction.

## In the reference

Does it still go together when every dimension is off within its tolerance? A tolerance stack is a chain of dimensions in one direction, each of which opens a gap or closes it, and the gap they leave: in the worst case, by statistics and by a simulation of random assemblies. It is kept as an analysis of `"type": "tolerance_stack"` ([Analyses](../topics/analyses.md)), changes no body, is never shown in the view, and is calculated by the `tolerance_stack` query. Stacks in two or three directions (turning parts, slanted chains) are not calculated.

```json
{"cmd": "add_analysis", "name": "End play", "def": {
  "type": "tolerance_stack",
  "gap": {"a": {"body": "F8.b0", "face": "F8:end"}, "b": {"body": "F2.b0", "face": "F2:end"}},
  "rows": [
    {"name": "Housing", "sign": "opens", "from": {"type": "dimension", "parameter": "depth"},
     "tolerance": {"type": "symmetric", "value": "0.15"}},
    {"name": "Bearing", "sign": "closes", "from": {"type": "value", "value": "15"},
     "tolerance": {"type": "deviations", "upper": "0", "lower": "-0.12"}},
    {"name": "Ring", "sign": "closes", "from": {"type": "annotation", "annotation": "Distance1"}}],
  "general": {"type": "iso2768", "class": "m"},
  "least": "0.05", "largest": "0.6"}}
```

| Field | Value |
|---|---|
| `direction`, `occurrence` | a plane's normal or a line's direction, as a draft analysis' `pull`; left out: between the gap's two picks, else between the first and the last pick of the rows (the normal of a planar one) |
| `gap` | `a` and `b`, the gap's two sides in the model: picks as `measure` takes them (a face, edge or vertex of a body, or a datum) |
| `rows` | the chain, 1 to 200 rows |
| `general` | the tolerance of the rows that have none: `{"type": "iso2768", "class": "f"\|"m"\|"c"\|"v"}` or `{"type": "value", "value": "0.1"}` |
| `least`, `largest` | the gap allowed, either or both |
| `cpk` | the process capability, over 0 up to 10, default 1 |
| `tries` | the simulation's random assemblies, 1000 to 1000000, default 100000 |

A row has a `sign` (`opens` or `closes`), a `name` (what it is picked from when left out), a `distribution` for the simulation (`normal`, the default, or `even`), a `tolerance` of its own and a `from`:

| `from` | Fields | Nominal value |
|---|---|---|
| `annotation` | `annotation` (its name) | the length the annotation shows, and its tolerance unless the row has one |
| `dimension` | `parameter` | a sketch's dimension or a feature's value, by its parameter |
| `measured` | `a`, `b` (picks) | their distance along the direction |
| `value` | `value` | typed |
| `coating` | `thickness`, `times` (1 or 2) | typed; with 2 the same thickness on both sides, off by the same amount |

| `tolerance` | Fields |
|---|---|
| `symmetric` | `value` |
| `deviations` | `upper`, `lower`, signed |
| `fit` | `code`, ISO 286 (`H7`, `g6`) at the row's nominal value; of a radius, half its diameter's |

- Values, tolerances and limits are expressions of the design's parameters; a bare number is in the design's length unit. A rename rewrites them, and a parameter or table they use is not deleted.
- A row picked from an annotation or a dimension follows its rename. When it is deleted the row gets `"gone": true` and stays broken until it is picked again; a later one of the same name does not take its place. Undo brings both back.
- `add_analysis` and `edit_analysis` refuse a row whose pick is gone, an expression that gives no length and a least gap over the largest.

**The query** `tolerance_stack` takes a kept stack's `name` or a `def`.

| Answer |  |
|---|---|
| `calculated`, `error` | whether the gap was calculated, or why not |
| `rows` | each row's `row`, `name`, `sign`, `times`, `distribution`, `nominal`, `upper`, `lower`, `tolerance_from` (`row`, `annotation`, `general` or null), `arrow` (two points, the way it counts: where a measured row is, the others end to end from the gap's first side, or from its second when the first row opens the gap); or its `error`, with `broken` when its pick is gone |
| `without_tolerance` | the rows that lack a tolerance |
| `direction`, `direction_from` | the unit direction or null; `picked`, `picks` or `none` |
| `nominal` | the gap of the nominal values |
| `gap`, `gap_arrow` | with a `gap`: `measured` (less than 0 where two faces have passed each other), `difference` (the rows' gap less the measured one), `adds_up` (within 0.001 mm) |
| `target` | `least`, `largest` in mm, or null |
| `worst_case`, `statistical`, `simulated` | each `minimum`, `maximum`, `passed` (null without a target), `under` and `over`: how much it misses the target |
| `matters_most` | each row's share of the worst case and of the variance, 0 to 1, the largest first |
| `shown_for` | in a design with options: the `configuration`'s row (null between rows) and the `options` it was calculated for |

- A row that does not run along the direction is refused in words: a face or an edge that slants, an annotation or a sketch's dimension that measures another way, an extrusion's distance along another direction. `direction_unknown` marks a dimension whose direction MitCad does not know (a value of another feature, a component placed several times).
- A row without a tolerance and without a general one leaves the stack uncalculated.
- A chain that does not add up to the measured gap is calculated, and its `passed` is false by every method.
- *Worst case*: every row at the end that makes the gap least, or largest; unequal deviations as they are.
- *Statistical*: root sum of squares about the middle of each tolerance. A row's standard deviation is half its tolerance over 3 `cpk`; the range is the `mean` ± 3 standard deviations (`deviation`), 99.73 % of the assemblies; `outside` is the share outside the target. It assumes independent dimensions and centered processes (`assumes`).
- *Simulated*: `tries` random assemblies from a fixed `seed`, so that the same stack gives the same numbers; the range holds 99.73 % of them, `least_seen` and `largest_seen` are the extremes, `outside` the counted share.

## Also described in

- [Analyses](../topics/analyses.md)
