# `drawing_pick`

Tells what a click at a place on a drawing sheet picks: a point, a line, a circle or a dimension of a view.

A query of [Drawing annotations' commands and queries › `drawing_pick`](../topics/drawing-annotations-commands-and-queries.md#drawing_pick). Asked as `{"query": "drawing_pick", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `drawing` |  |  |  |  |  |
| `sheet` |  |  |  |  | (0) |
| `view` |  |  |  |  | (the smallest drawn view there when left out) |
| `at` |  |  |  |  | (a sheet point) |
| `type` |  |  |  |  | (an annotation type: what it picks) or `want` (`any`, `point`, `line`, `circle`, `snap`, `datum`, `edge`, `dimension`, `round`, `straight`; neither given: `dimension`, the Dimension tool's Auto) |
| `outline` |  |  |  |  |  |
| `from` |  |  |  |  |  |
| `from_edge` |  |  |  |  |  |
| `tangent` |  |  |  |  |  |
| `choices` |  |  |  |  |  |
| `quadrants` |  |  |  |  |  |
| `break` |  |  |  |  |  |
| `pick` |  |  |  |  |  |
| `prepare` |  |  |  |  |  |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "at": [
    150.2,
    153.4
  ],
  "drawing": "D1",
  "quadrants": true,
  "query": "drawing_pick",
  "view": 1,
  "want": "snap"
}
```

```json
{
  "at": [
    60,
    40.4
  ],
  "drawing": "D1",
  "query": "drawing_pick",
  "sheet": 0,
  "view": 0,
  "want": "dimension"
}
```

## Result

`view`, `pick`, `seen`, `at`, `items`, and what the pick is (below); `"pick": null` where the click picks nothing

## In the reference

**Prepared ahead.** `drawing_pick` keeps a view's candidates in the drawing cache (by its bodies, spec, place and projection); a failed projection is not asked again until what it shows changes (a cancelled one is).

```json
{"query": "drawing_pick", "drawing": "D1", "view": 1, "at": [150.2, 153.4],
 "want": "snap", "quadrants": true}
```

## Also described in

- [Views › Auxiliary views](../topics/views.md#auxiliary-views)
- [Views › Hidden views](../topics/views.md#hidden-views)
- [Section views › A fillet's cut in a section through its axis](../topics/section-views.md#a-fillets-cut-in-a-section-through-its-axis)
- [Local sections › A local section's depth picked on a view across it](../topics/local-sections.md#a-local-sections-depth-picked-on-a-view-across-it)
- [Detail views › Edges a detail's circle cuts](../topics/detail-views.md#edges-a-details-circle-cuts)
- [Line styles in drawing views](../topics/line-styles-in-drawing-views.md)
- [Lines, arcs, texts, centre patterns and edge extensions › Centre patterns and edge extensions](../topics/lines-arcs-texts-centre-patterns-and-edge-extensions.md#centre-patterns-and-edge-extensions)
- [Picks on drawing views](../topics/picks-on-drawing-views.md)
- [Picks on drawing views › What a click takes](../topics/picks-on-drawing-views.md#what-a-click-takes)
- [Picks on drawing views › Edges and faces stored as splines](../topics/picks-on-drawing-views.md#edges-and-faces-stored-as-splines)
- [Picks on drawing views › Silhouettes and extreme points](../topics/picks-on-drawing-views.md#silhouettes-and-extreme-points)
- [Picks on drawing views › Tangent Near and Tangent Far](../topics/picks-on-drawing-views.md#tangent-near-and-tangent-far)
- [Picks on drawing views › Centre lines and centre pattern circles](../topics/picks-on-drawing-views.md#centre-lines-and-centre-pattern-circles)
- [Picks on drawing views › The choices of a press held still](../topics/picks-on-drawing-views.md#the-choices-of-a-press-held-still)
- [Picks on drawing views › The hovered body's outline](../topics/picks-on-drawing-views.md#the-hovered-bodys-outline)
- [Picks on drawing views › Pick marks as wide as their lines](../topics/picks-on-drawing-views.md#pick-marks-as-wide-as-their-lines)
- [Picks on drawing views › The corners a sheet shows](../topics/picks-on-drawing-views.md#the-corners-a-sheet-shows)
- [Picks on drawing views › Where a Break's clicks snap](../topics/picks-on-drawing-views.md#where-a-breaks-clicks-snap)
- [Picks on drawing views › Picks kept between picks](../topics/picks-on-drawing-views.md#picks-kept-between-picks)
- [Annotations on drawing views](../topics/annotations-on-drawing-views.md)
